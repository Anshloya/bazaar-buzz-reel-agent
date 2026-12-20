# Loom script: Bazaar Buzz agent (target 6:30, one take)

**Set up before you press record**
- In the Claude app, open a **new chat** in the `instagram` folder. Paste this, but **don't
  press Enter yet** (replace the topic with a fresh headline from today you've never used):
  ```
  Topic: <today's headline, e.g. "SEBI's new rule for F&O traders">
  Run the Bazaar Buzz agent in live demo mode: follow agent/LIVE-DEMO.md.
  ```
- Browser tabs ready: the GitHub repo (github.com/Anshloya/bazaar-buzz-reel-agent), the
  YouTube channel's Shorts page, and `agent/log.md` on GitHub.
- Finder open on `agent/drafts/`.

The live run takes about 3–4 minutes, so you **start it at 1:00 and explain "how it works"
while it runs**. That keeps input, run and output in one uncut take.

---

## 1. Walkthrough (0:00 – 1:00)

> "This is Bazaar Buzz: Indian share-market education for beginners, in short English videos.
> Making a good Reel by hand takes hours, so I built an AI agent that makes two a day and posts
> them to YouTube Shorts by itself. It's for me as the creator, and for first-time investors.
>
> How the parts connect *(show the README diagram on GitHub)*: two scheduled tasks fire at
> 9 AM and 6:30 PM → each starts Claude with my instructions, AGENT.md → Claude picks a topic
> it hasn't done before, or that day's market news → searches the web for facts and sources →
> writes 3 hooks and scores them → writes a scene-by-scene script → runs my video maker, which
> makes the voice and renders the animation → Claude looks at the finished frames and checks
> its own work → and if everything passes, it uploads the Short.
> Here's what it posted on its own over the last few days *(show the Shorts page / log.md:
> 18, 19, 20 Dec)*."

## 2. Live test, start (1:00 – 1:20)

> "Now a topic it has never seen. This is today's headline: ___. That's the input."

*Press Enter.* Point at the first lines: reading AGENT.md, then the web search.

> "For the demo it makes 4 scenes with a quick voice and doesn't post, so it finishes on camera."

## 3. How it works: talk while it runs (1:20 – 4:00)

Point at each step as it appears:

- **Reading AGENT.md**: "This file is the agent's brain: the rules (education only, no
  buy/sell tips, every number needs a source, never repeat a topic), the steps, and the format."
- **Web search**: "The LLM decides what to search and *judges* the results. If it can't
  verify a number, it leaves it out and writes that in the notes."
- **Hooks**: "It writes 3 opening lines from different hook formulas and scores them with a
  script; the first line has to stop the scroll, so it keeps the best one."
- **Writing the script JSON**: "This is the LLM's main job: turning facts into a story: hook,
  2–3 teaching scenes, a call to action, plus subtitles and the caption."
- **node make.mjs**: "Now the LLM steps back. Voice and animation are plain code: the same
  script always gives the same video. The LLM only orchestrates."
- **Looking at the frame**: "The LLM is multimodal: it looks at frames of the rendered video.
  On 18 Dec it noticed its own chart next to stock names looked like a price prediction, so it
  swapped it and re-rendered *(show that line in log.md)*. That's it checking itself."

> "So the LLM does the deciding, researching, writing and checking. Plain code does everything
> that has to be exact and repeatable."

## 4. Live test, output (≈4:00 – 4:45)

When it finishes and the video opens:

> "Here's the output *(play it)*. It's in drafts with the caption, sources and notes
> *(open notes.md)*. In the daily run this is the moment it would upload to YouTube."

If something in the output is off, **say so**: that's honest and counts as a real fault.

## 5. Two faults (4:45 – 6:15)

**Fault 1: the video step is fragile.** *(show log.md, 18 and 20 Dec)*
> "The voice service sometimes drops the connection, and the animation render times out:
> on 20 Dec it failed twice before working. The agent recovers by retrying, but it wastes
> time and could miss a slot. Why: one free online voice and a heavy render on a laptop.
> Fix: build retries and a backup voice into the code itself, not leave it to the agent, and
> render at lower load by default."

**Fault 2: posting depends on a browser and on my Mac.** *(show POSTING.md)*
> "YouTube uploads go through YouTube Studio in a browser that's signed in, and Instagram isn't
> connected at all: Meta needs a one-time approval click I haven't finished. If YouTube changes
> its page or I'm logged out, posting stops. And it only runs while my Mac is on. Fix: switch
> to the official YouTube API (the uploader, youtube.mjs, is already written), finish the
> Instagram token, and move the schedule to a cloud machine."

## 6. Close (6:15 – 6:30)

> "So: an agent that researches, writes, voices, checks and posts two Reels a day by itself.
> The link to the agent's code is below. Thanks!"
