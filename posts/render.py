"""Renders the launch carousels in content.py to 1080x1350 PNGs plus a caption.txt per post.

Usage: python3 posts/render.py   (needs Google Chrome)
"""
import html
import shutil
import subprocess
from pathlib import Path

from content import DISCLAIMER, HANDLE, POSTS

ROOT = Path(__file__).parent
BUILD = ROOT / "build"
LOGO = (ROOT.parent / "brand" / "png" / "pfp-b-megaphone.png").as_uri()
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
W, H = 1080, 1350

CSS = """
:root { --navy:#0A1A33; --ink:#12284D; --green:#16C784; --saffron:#FF9F1C; --white:#F5F7FA; --muted:#9FB0C8; }
* { box-sizing:border-box; margin:0; padding:0; }
html, body { width:1080px; height:1350px; overflow:hidden; }
body { background:var(--navy); color:var(--white); font-family:'Avenir Next','Helvetica Neue',Arial,sans-serif;
       padding:80px 84px 70px; display:flex; flex-direction:column; }
.top { display:flex; align-items:center; gap:22px; }
.top img { width:76px; height:76px; border-radius:50%; }
.brand { font-weight:800; font-size:34px; letter-spacing:.08em; flex:1; }
.tag { background:var(--saffron); color:var(--navy); font-weight:800; font-size:26px; letter-spacing:.08em;
       padding:12px 24px; border-radius:40px; }
main { flex:1; display:flex; flex-direction:column; justify-content:center; }
.cover h1 { font-size:108px; line-height:1.04; font-weight:800; letter-spacing:-.01em; }
.cover .bar { width:160px; height:14px; border-radius:7px; background:var(--green); margin-bottom:56px; }
.cover p { font-size:46px; line-height:1.3; color:var(--muted); margin-top:44px; font-weight:500; }
.swipe { color:var(--saffron); font-size:40px; font-weight:700; margin-top:70px; }
h2 { font-size:72px; line-height:1.1; font-weight:800; margin-bottom:56px; }
ul { list-style:none; display:flex; flex-direction:column; gap:38px; }
li { font-size:46px; line-height:1.3; font-weight:500; padding-left:52px; position:relative; }
li::before { content:''; position:absolute; left:0; top:20px; width:20px; height:20px; border-radius:50%; background:var(--green); }
li.nodot { padding-left:0; }
li.nodot::before { display:none; }
.art { display:flex; justify-content:center; margin:-10px 0 50px; }
.foot { display:flex; justify-content:space-between; align-items:flex-end; color:var(--muted); font-size:28px; font-weight:600;
        border-top:2px solid var(--ink); padding-top:28px; }
.foot .handle { color:var(--white); }
"""


def page(post, body, n, total):
    e = html.escape
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<div class="top"><img src="{LOGO}" alt=""><div class="brand">BAZAAR BUZZ</div><div class="tag">{e(post['tag'])}</div></div>
<main>{body}</main>
<div class="foot"><span class="handle">{e(HANDLE)}</span><span>Education only · Not investment advice</span><span>{n}/{total}</span></div>
</body></html>"""


def slides_html(post):
    e = html.escape
    total = len(post["slides"]) + 1
    cover = (f'<div class="cover"><div class="bar"></div><h1>{e(post["title"])}</h1>'
             f'<p>{e(post["subtitle"])}</p><div class="swipe">Swipe ➜</div></div>')
    yield page(post, cover, 1, total)
    for i, s in enumerate(post["slides"], start=2):
        art = f'<div class="art">{s["svg"]}</div>' if s.get("svg") else ""
        # points that open with an emoji or arrow already have a marker, so skip the green dot
        items = "".join(f'<li{"" if p[0].isascii() else " class=nodot"}>{e(p)}</li>' for p in s["points"])
        yield page(post, f"<h2>{e(s['heading'])}</h2>{art}<ul>{items}</ul>", i, total)


def screenshot(src, dest):
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--window-size={W},{H}",
                    f"--screenshot={dest}", src.as_uri()], check=True, capture_output=True)


def main():
    shutil.rmtree(BUILD, ignore_errors=True)
    for post in sorted(POSTS, key=lambda p: p["order"]):
        name = f"{post['order']:02d}-{post['slug']}"
        out, build = ROOT / name, BUILD / name
        shutil.rmtree(out, ignore_errors=True)
        out.mkdir(parents=True)
        build.mkdir(parents=True)
        for k, doc in enumerate(slides_html(post), start=1):
            src = build / f"slide-{k}.html"
            src.write_text(doc)
            screenshot(src, out / f"slide-{k}.png")
        (out / "caption.txt").write_text(f"{post['caption']}\n\n⚠️ {DISCLAIMER}\n\n{post['hashtags']}\n")
        print("rendered", name)


if __name__ == "__main__":
    main()
