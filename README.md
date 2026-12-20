# Bazaar Buzz: an English share-market Reel agent

An AI agent that turns a topic into a finished Instagram Reel for
[@bazaaar.buzz](https://www.instagram.com/bazaaar.buzz/), a page teaching Indian share-market
basics to first-time investors, in English. It researches the topic, writes a scene-by-scene
script, voices it in Indian English, animates it with English subtitles, checks its own frames, and files
a draft. If it passes the agent's checks, the agent posts it to Instagram and YouTube Shorts itself.

Finished videos are in [`output/`](output/).

## One command: topic → video

```bash
./make-video.sh "Stock split kya hota hai"
```

The video lands in `output/video-<date>-<slug>.mp4`, with the Instagram caption beside it.
Add `--fast` for a quick draft (macOS voice, 4 scenes, about 3–4 minutes):

```bash
./make-video.sh --fast "SEBI ka naya KYC rule"
```

It runs **on autopilot, twice a day** (Claude desktop app scheduled tasks): a **9 AM** run makes an
explainer (next topic in [`agent/plan.md`](agent/plan.md), or big news) and a **6:30 PM** run makes
a news Reel about that day's market. Each run picks something not in
[`agent/topics.md`](agent/topics.md), writes a scroll-stopping first line (scored with ig-reel,
70+), checks facts and frames, and if every check passes **posts the Reel to Instagram and YouTube
Shorts by itself**. A failed check puts the draft on hold instead.

## Auto-posting: Instagram + YouTube Shorts

```bash
node agent/post.mjs agent/drafts/<folder>          # both platforms
node agent/post.mjs --all --only instagram          # every approved draft, one platform
```

- **Instagram:** `agent/post.mjs` commits the video to `output/`, pushes it so Instagram can
  download it from this public repo, creates the Reel through the official Instagram API
  (`/media` with `media_type=REELS`, then `/media_publish`), waits for processing, and writes the
  link into the draft's notes and `agent/log.md`. Token: `IG_ACCESS_TOKEN` + `IG_USER_ID` in `.env`
  (Meta app with the Instagram use case, Unified login, system-user token).
- **YouTube Shorts:** `agent/youtube.mjs` uploads through the YouTube Data API v3 once
  `YT_CLIENT_ID` / `YT_CLIENT_SECRET` are in `.env` and `node agent/youtube.mjs auth` has run.
  Until then the agent uploads in YouTube Studio through the browser
  ([`agent/POSTING.md`](agent/POSTING.md)).
- Each platform is tracked separately in the draft's notes, so a failure is retried on the next run
  without double-posting. Drafts that aren't approved (by the agent's own checks) are never posted.

## How it works

```
topic ─▶ Claude (follows agent/AGENT.md)
           ├─ web search: facts + sources (unverified numbers are dropped)
           ├─ ig-reel: 3 hooks from 26 formulas, scored, best one kept
           ├─ writes animated/scripts/<id>.json
           │     voice lines, on-screen text + subtitles, all in English
           ├─ length check: 90–120 words (about 40–55 s)
           ├─ ig-human: strips stock AI phrasing
           ├─ runs animated/make.mjs ─▶ Edge en-IN voice (free) ─▶ Remotion render
           ├─ looks at frames of the video, re-renders once if something's off
           ├─ files agent/drafts/<date>-<id>/ + output/<id>.mp4
           └─ all checks pass ─▶ posts the Short to YouTube (Instagram when connected)
```

- **The LLM (Claude)** makes every judgement call: the topic, the research, the story, the
  wording, and checking the frames.
- **Plain code** does everything that must be exact: voice generation, scene timing, animation,
  subtitles, and the SEBI disclaimer, which code adds so the LLM can't forget it.

| Path | What it is |
| --- | --- |
| `make-video.sh` | the one command |
| `agent/AGENT.md` | the agent's instructions and hard rules |
| `agent/plan.md` | the 30-day topic plan |
| `agent/log.md` | every run and review; rejection reasons are read by the next run |
| `animated/make.mjs` | script JSON → voice → Remotion render |
| `animated/src/Neon.jsx` | the animated neon style and word-by-word subtitles |
| `animated/scripts/` | every Reel script the agent wrote |

## Setup (macOS)

1. Install [Claude Code](https://claude.com/claude-code) and run `claude` once to sign in,
   **or** copy `.env.example` to `.env` and set `ANTHROPIC_API_KEY`.
2. Install tools: `brew install node ffmpeg jq`, and have Google Chrome installed
   (Remotion renders with it).
3. Install dependencies: `cd animated && npm install`.
4. Voice: copy `animated/.env.example` to `animated/.env` and set
   `EDGE_VOICE=en-IN-PrabhatNeural` (free Microsoft Edge voice; install with
   `python3 -m venv .venv && .venv/bin/pip install edge-tts` in `animated/`).
   Without it, `--fast` uses the built-in macOS voice.
5. The ig-reel and ig-human steps use the
   [instagram-agent](https://github.com/Jakeschincariol/instagram-agent-skill) Claude Code plugin:
   `claude plugin marketplace add Jakeschincariol/instagram-agent-skill`, then
   `claude plugin install instagram-agent@instagram-agent-skill`.

## Guardrails

Education and news only: no buy/sell calls or target prices (Bazaar Buzz isn't
SEBI-registered). Every fact comes from a source the agent read during that run, and the sources go
in the caption. Every video carries the disclaimer and is labelled AI-made. Nothing is posted
unless every fact, hook and frame check passes; otherwise the draft is held.

## Known limits

- A full-quality run takes a long time (several minutes, mostly the animation render). `--fast`
  takes minutes.
- Subtitles are spread evenly across each voice line, not synced word by word.
- The schedule only fires while the Mac is awake and the Claude app is open.

No API keys or passwords are in this repo: they live in `.env` files, which `.gitignore` excludes.
