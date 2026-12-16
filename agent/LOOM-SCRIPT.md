# Loom script: Bazaar Buzz agent (target 6:30, one take)

**Set up before you press record**
- Open Voicebox (not needed for the live run, but shows the real pipeline).
- Have a Terminal in `~/Documents/instagram`, plus Finder on `agent/drafts/`.
- Have these open in tabs: the agent page link, `agent/AGENT.md`, `agent/log.md`,
  one finished draft (`agent/drafts/2026-12-08-neon-day02-sensex-vs-nifty/video.mp4`).
- Pick a **fresh topic** you've never used, ideally a headline from today
  (e.g. an IPO opening today, an SEBI circular this week). Don't rehearse with it.
- Type the command but don't press Enter yet:
  `agent/run-live.sh "<today's headline>"`

The live run takes about 3–4 minutes, so you **start it at 1:00 and explain "how it works"
while it runs**. That keeps the input, run and output in one uncut take.

---

## 1. Walkthrough (0:00 – 1:00)

> "This is Bazaar Buzz: an Instagram page teaching the Indian share market in Hinglish to
> beginners. I didn't want to spend hours a day making Reels, so I built an agent that makes
> one every morning, and my only job is to approve it.
>
> It's for me as the creator, and for the audience: Hindi-speaking first-time investors.
>
> How the parts connect: *(show the diagram on the agent page)*
> A scheduled task fires at 7 AM → it starts Claude with these instructions, AGENT.md →
> Claude picks a topic from the 30-day plan, or today's news → searches the web for facts and
> sources → writes a scene-by-scene script as JSON → runs my video maker, make.mjs, which
> sends every line to a local voice model, Voicebox, and renders the animation with Remotion →
> Claude checks frames of the finished video → files a draft with sources, marked pending.
> Then I review it here in chat and approve. Here's one it made: *(play 5 s of Day 2)*"

## 2. Live test, start (1:00 – 1:20)

> "Now a topic it has never seen. This is today's headline: ___. I'm giving it as input."

*Press Enter.* Point at the first lines: the input, then it reading AGENT.md and searching.

> "For the live demo it uses the fast draft voice and 4 scenes so it finishes on camera.
> The daily run uses the real voice and takes much longer; that's fault number one."

## 3. How it works: talk while it runs (1:20 – 4:00)

Point at each 🔧 line as it appears:

- **Reading AGENT.md**: "That file is the agent's brain. It holds the rules (education only,
  no buy/sell calls, every fact needs a source), the steps, and the JSON format."
- **WebSearch**: "Here the LLM decides what to search and *judges* the results. In my Day 2
  run it found sources that disagreed on Nifty's free-float coverage, so it left the
  number out and wrote that in the notes. That's a judgment call, not a script."
- **Write scripts/…json**: "This is the LLM's main job: turning facts into a story: a
  hook, 2–3 teaching scenes, a call to action. It also writes the on-screen text in Hinglish
  but the voice lines fully in Devanagari, spelling English words the way they sound (एन एस ई,
  सेबी), because the voice model mispronounces mixed scripts. I learned that the hard way
  and wrote it into the instructions."
- **Bash: node make.mjs**: "Now the LLM steps back. Voice and video are ordinary code
  with no AI decisions: the same JSON always gives the same video. The LLM only orchestrates."
- **Reading the frame**: "The LLM is multimodal: it looks at the rendered frame to check text
  isn't cut off. On Day 3 the first render came out 71 seconds, too long, so it shortened
  the script and re-rendered to 54. *(show that line in log.md)*"

> "So, in short: the LLM does the deciding, researching, writing, translating and checking.
> Plain code does everything that has to be exact and repeatable."

## 4. Live test, output (≈4:00 – 4:45)

When it prints ✅ and the video opens:

> "Done in ___ seconds. Here's the output: *(play the video)*. It's in drafts with the
> caption, sources and status pending *(open notes.md)*. Nothing posted: I approve first."

If something is off in the output, **say so**: it's honest and counts as a real fault.

## 5. Two faults (4:45 – 6:15)

**Fault 1: it silently misses days.** *(show log.md: last entry 9 Dec)*
> "It was meant to run daily from 8 December. It ran twice, then nothing for a week. Why: the
> scheduled task runs on my Mac and only fires if the Mac is awake and the Claude app is
> open, and nobody gets told when a day is missed. Fix: move the run to the cloud (or wake the
> Mac with a schedule), and add a check that pings my phone if there's no new draft by 9 AM."

**Fault 2: it's slow and guesses length blind.** *(show log line "first was 71s")*
> "A full daily run took about an hour, mostly the local Hindi voice model rendering each
> line, plus re-renders. And the LLM can't *hear* its script, so it guesses how long the
> voice will be: Day 3 came out 71 seconds against a 40–60 target and had to be redone.
> Fix: estimate length *before* rendering from a measured speaking rate (my voice speaks
> about N words per second), make the agent trim until it fits, and only then render. That
> cuts most re-renders."

*(Optional, if time: drafts pile up. Day 2 and Day 3 are both still pending because
nothing makes me review them. Fix: a daily approval reminder.)*

## 6. Close (6:15 – 6:30)

> "So: an agent that researches, writes, voices and checks a Reel daily, with a human approving
> every post. The link to the agent is below. Thanks!"
