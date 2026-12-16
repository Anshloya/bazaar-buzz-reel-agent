# Bazaar Buzz: a Hinglish share-market Reel agent

An AI agent that turns a topic into a finished Instagram Reel for
[@bazaaar.buzz](https://www.instagram.com/bazaaar.buzz/), a page teaching Indian share-market
basics to first-time investors in Hinglish. It researches the topic, writes a scene-by-scene
script, voices it in Hindi, animates it with Hinglish subtitles, checks its own frames, and files
a draft. Once a human approves it, the agent posts it to Instagram through Instagram's official API.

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

It also runs **on a schedule**: a daily 7 AM task in the Claude desktop app runs the same agent on
the next topic in [`agent/plan.md`](agent/plan.md) (or big news from the last 24 hours).

## Auto-posting to Instagram

```bash
node agent/post.mjs --all      # posts every draft marked "status: approved"
```

`agent/post.mjs` commits the video to `output/`, pushes it so Instagram can download it from this
public repo, creates the Reel through the **Instagram API with Instagram Login**
(`graph.instagram.com`: `/media` with `media_type=REELS`, then `/media_publish`), waits for
Instagram to process it, and writes the post link into the draft's notes and `agent/log.md`.
Drafts that aren't approved are never posted.

Setup (once): create a Meta developer app with the Instagram product, add your professional
Instagram account, generate a token with `instagram_business_content_publish`, and put it in
`.env` as `IG_ACCESS_TOKEN` (see `.env.example`). Long-lived tokens last 60 days.

## How it works

```
topic ─▶ Claude (follows agent/AGENT.md)
           ├─ web search: facts + sources (unverified numbers are dropped)
           ├─ ig-reel: 3 hooks from 26 formulas, scored, best one kept
           ├─ writes animated/scripts/<id>.json
           │     voice lines in Devanagari, on-screen text + subtitles in Roman Hinglish
           ├─ length check: 95–125 words (the voice speaks 2.2–2.8 words/s)
           ├─ ig-human: strips stock AI phrasing
           ├─ runs animated/make.mjs ─▶ Voicebox (local Hindi voice) ─▶ Remotion render
           ├─ looks at frames of the video, re-renders once if something's off
           └─ files agent/drafts/<date>-<id>/ (status: pending) + output/<id>.mp4
```

- **The LLM (Claude)** makes every judgement call: the topic, the research, the story, the
  Hindi/Hinglish wording, and checking the frames.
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
4. For the full-quality voice: install the Voicebox desktop app, add the Kokoro Hindi
   preset "AI Male - omega", and copy `animated/.env.example` to `animated/.env` with
   `VOICEBOX_PROFILE=AI Male - omega`, `VOICEBOX_ENGINE=kokoro`, `VOICEBOX_LANGUAGE=hi`.
   Without it, use `--fast`.
5. The ig-reel and ig-human steps use the
   [instagram-agent](https://github.com/Jakeschincariol/instagram-agent-skill) Claude Code plugin:
   `claude plugin marketplace add Jakeschincariol/instagram-agent-skill`, then
   `claude plugin install instagram-agent@instagram-agent-skill`.

## Guardrails

Education and news only: no buy/sell calls or target prices (Bazaar Buzz isn't
SEBI-registered). Every fact comes from a source the agent read during that run, and the sources go
in the caption. Every video carries the disclaimer and is labelled AI-made. Nothing is posted
without human approval.

## Known limits

- A full-quality run takes a long time (about an hour, mostly the local Hindi voice). `--fast`
  takes minutes.
- Subtitles are spread evenly across each voice line, not synced word by word.
- The schedule only fires while the Mac is awake and the Claude app is open.

No API keys or passwords are in this repo: they live in `.env` files, which `.gitignore` excludes.
