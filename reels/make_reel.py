"""Turns a Reel script (JSON) into a 1080x1920 MP4 with voiceover.

Each scene = one branded still (rendered by Chrome) + its voiceover line. Scene length follows the
voiceover, with a slow zoom and fades so it doesn't feel static.

Usage: python3 reels/make_reel.py reels/scripts/repo-rate.json [--voice Rishi]
Output: reels/out/<script name>.mp4 (+ caption.txt next to it)
"""
import argparse
import html
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).parent
sys.path.insert(0, str(ROOT.parent / "posts"))
from content import DISCLAIMER, HANDLE  # noqa: E402  (one place for the handle and disclaimer)

BREW = "/opt/homebrew/bin"
FFMPEG, FFPROBE = f"{BREW}/ffmpeg", f"{BREW}/ffprobe"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
LOGO = (ROOT.parent / "brand" / "png" / "pfp-b-megaphone.png").as_uri()
W, H, FPS = 1080, 1920, 30
PAD = 0.45  # silence after each line, seconds

# Instagram covers roughly the top 220px and bottom 420px of a Reel with UI, so content sits in between.
CSS = """
:root { --navy:#0A1A33; --ink:#12284D; --green:#16C784; --saffron:#FF9F1C; --red:#EA3943; --white:#F5F7FA; --muted:#9FB0C8; }
* { box-sizing:border-box; margin:0; padding:0; }
html, body { width:1080px; height:1920px; overflow:hidden; }
body { background:var(--navy); color:var(--white); font-family:'Avenir Next','Helvetica Neue',Arial,sans-serif;
       padding:230px 90px 430px; display:flex; flex-direction:column; }
.top { display:flex; align-items:center; gap:22px; }
.top img { width:84px; height:84px; border-radius:50%; }
.brand { font-weight:800; font-size:38px; letter-spacing:.08em; flex:1; }
.tag { background:var(--saffron); color:var(--navy); font-weight:800; font-size:30px; letter-spacing:.08em; padding:12px 26px; border-radius:40px; }
main { flex:1; display:flex; flex-direction:column; justify-content:center; }
.bar { width:170px; height:16px; border-radius:8px; background:var(--green); margin-bottom:60px; }
h1 { font-size:120px; line-height:1.03; font-weight:800; }
.sub { font-size:52px; line-height:1.3; color:var(--muted); margin-top:48px; font-weight:500; }
h2 { font-size:84px; line-height:1.08; font-weight:800; margin-bottom:64px; }
ul { list-style:none; display:flex; flex-direction:column; gap:46px; }
li { font-size:56px; line-height:1.28; font-weight:500; padding-left:62px; position:relative; }
li::before { content:''; position:absolute; left:0; top:24px; width:24px; height:24px; border-radius:50%; background:var(--green); }
.big { font-size:190px; font-weight:800; line-height:1; letter-spacing:-.02em; }
.big.up { color:var(--green); } .big.down { color:var(--red); } .big.neutral { color:var(--saffron); }
.label { font-size:58px; font-weight:600; margin-top:40px; line-height:1.25; }
.vs { display:grid; grid-template-columns:1fr 1fr; gap:30px; }
.card { background:var(--ink); border-radius:36px; padding:50px 44px; }
.card h3 { font-size:60px; font-weight:800; margin-bottom:30px; }
.card.down h3 { color:var(--green); } .card.up h3 { color:var(--red); }
.card p { font-size:44px; line-height:1.35; margin-bottom:20px; }
.end { align-items:center; text-align:center; }
.end img { width:300px; height:300px; border-radius:50%; margin-bottom:56px; }
.end .cta { font-size:84px; font-weight:800; line-height:1.1; }
.end .handle { font-size:64px; color:var(--saffron); font-weight:700; margin-top:30px; }
.end .disc { font-size:34px; color:var(--muted); margin-top:80px; line-height:1.4; }
"""


def esc(s):
    return html.escape(s)


def scene_body(s):
    kind = s["type"]
    if kind == "title":
        return f'<div class="bar"></div><h1>{esc(s["title"])}</h1><div class="sub">{esc(s.get("subtitle", ""))}</div>'
    if kind == "bullets":
        items = "".join(f"<li>{esc(p)}</li>" for p in s["points"])
        return f'<h2>{esc(s["heading"])}</h2><ul>{items}</ul>'
    if kind == "big":
        return (f'<h2>{esc(s.get("heading", ""))}</h2><div class="big {s.get("mood", "neutral")}">{esc(s["value"])}</div>'
                f'<div class="label">{esc(s["label"])}</div>')
    if kind == "versus":
        cards = "".join(
            f'<div class="card {c["mood"]}"><h3>{esc(c["title"])}</h3>{"".join(f"<p>{esc(p)}</p>" for p in c["points"])}</div>'
            for c in s["cards"])
        return f'<h2>{esc(s["heading"])}</h2><div class="vs">{cards}</div>'
    if kind == "end":
        return (f'<img src="{LOGO}" alt=""><div class="cta">{esc(s.get("cta", "Follow for daily market updates"))}</div>'
                f'<div class="handle">{esc(HANDLE)}</div><div class="disc">{esc(DISCLAIMER)}</div>')
    raise ValueError(f"unknown scene type: {kind}")


def scene_html(script, s):
    main_cls = ' class="end"' if s["type"] == "end" else ""
    top = "" if s["type"] == "end" else (
        f'<div class="top"><img src="{LOGO}" alt=""><div class="brand">BAZAAR BUZZ</div>'
        f'<div class="tag">{esc(script["tag"])}</div></div>')
    return f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{top}<main{main_cls}>{scene_body(s)}</main></body></html>'


def run(*cmd):
    subprocess.run(cmd, check=True, capture_output=True)


def duration(path):
    out = subprocess.run([FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                         check=True, capture_output=True, text=True).stdout
    return float(out.strip())


def make_scene(script, s, i, work, voice, rate):
    page, still = work / f"s{i:02d}.html", work / f"s{i:02d}.png"
    aiff, clip = work / f"s{i:02d}.aiff", work / f"s{i:02d}.mp4"
    page.write_text(scene_html(script, s))
    run(CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--window-size={W},{H}", f"--screenshot={still}", page.as_uri())
    run("say", "-v", voice, "-r", str(rate), "-o", str(aiff), s["voice"])
    secs = duration(aiff) + PAD
    frames = int(secs * FPS)
    # Upscale before zoompan so the slow zoom doesn't jitter.
    vf = (f"scale={W * 2}:{H * 2},zoompan=z='min(zoom+0.0004,1.05)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
          f":d={frames}:s={W}x{H}:fps={FPS},fade=t=in:st=0:d=0.25,fade=t=out:st={secs - 0.25:.2f}:d=0.25,format=yuv420p")
    run(FFMPEG, "-y", "-loop", "1", "-i", str(still), "-i", str(aiff), "-filter_complex",
        f"[0:v]{vf}[v];[1:a]aresample=48000,apad=pad_dur={PAD}[a]", "-map", "[v]", "-map", "[a]",
        "-t", f"{secs:.2f}", "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-c:a", "aac", "-b:a", "192k", str(clip))
    return clip, secs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script")
    ap.add_argument("--voice", default="Rishi", help="macOS voice for drafts (Rishi/Tara/Aman = en-IN, Lekha = hi-IN)")
    ap.add_argument("--rate", type=int, default=195, help="words per minute")
    args = ap.parse_args()

    script = json.loads(Path(args.script).read_text())
    name = Path(args.script).stem
    work, out = ROOT / "build" / name, ROOT / "out"
    shutil.rmtree(work, ignore_errors=True)
    work.mkdir(parents=True)
    out.mkdir(exist_ok=True)

    clips, total = [], 0.0
    for i, s in enumerate(script["scenes"], start=1):
        clip, secs = make_scene(script, s, i, work, args.voice, args.rate)
        clips.append(clip)
        total += secs
        print(f"scene {i}/{len(script['scenes'])}: {secs:.1f}s")

    concat = work / "concat.txt"
    concat.write_text("".join(f"file '{c}'\n" for c in clips))
    video = out / f"{name}.mp4"
    run(FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", str(concat), "-c", "copy", "-movflags", "+faststart", str(video))
    (out / f"{name}-caption.txt").write_text(f"{script['caption']}\n\n⚠️ {DISCLAIMER}\n\n{script['hashtags']}\n")
    print(f"done: {video} ({total:.0f}s)")


if __name__ == "__main__":
    main()
