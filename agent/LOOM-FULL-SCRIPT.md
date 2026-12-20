# Loom: complete word-for-word script (about 6½ minutes)

Words in **[brackets]** are actions, not things you say. Fill in the blanks (___) live.

---

## PART 1: Walkthrough (0:00 – 1:00)

**[Screen: GitHub repo page, README at the top]**

"Hi, I'm Ansh. This is Bazaar Buzz, an AI agent I built to run a YouTube Shorts and Instagram page that teaches the Indian share market to complete beginners, in short English videos.

Making one good video by hand takes me hours: research, script, voice, animation, upload. So I built an agent that does all of it by itself, twice a day.

It's for two people. First, me as the creator: I don't have to make the videos anymore. Second, my audience: first-time investors who find the market confusing.

**[Scroll to the 'How it works' diagram]**

Here's how the parts connect. Two scheduled tasks fire every day, one at 9 AM and one at 6:30 PM. Each one starts Claude with my instruction file, AGENT.md. Claude picks a topic it hasn't covered before, or that day's market news. It searches the web for facts and sources, writes three opening hooks and scores them, then writes a scene-by-scene script. Then it runs my video maker, which creates the voice and renders the animation. Claude looks at the finished video, checks its own work, and if everything passes, it uploads the Short to YouTube by itself.

**[Switch to the YouTube Shorts tab]**

These are Shorts it made and posted on its own over the last few days. I didn't touch any of them."

---

## PART 2: Live test starts (1:00 – 1:20)

**[Switch to the Claude chat with the prompt already typed]**

"Now let's test it live with something it has never seen. Today's headline is: ___. That's my input. I'm giving it to the agent now."

**[Press Enter]**

"For this demo it makes a shorter, four-scene video with a quick voice and doesn't post, so it finishes while we watch."

---

## PART 3: How it works (1:20 – 4:00), say this while it runs

**[When it opens AGENT.md]**

"First it reads AGENT.md. This file is basically the agent's brain. It has the hard rules: education only, never give buy or sell tips, every number needs a source, never repeat a topic. It also has the steps and the exact format of the script.

**[When it starts searching the web]**

Now it's searching the web. This is the first place the LLM really matters. It decides what to search for, reads the results, and judges them. If two sources disagree, or it can't verify a number, it leaves that number out and writes down why in its notes. A normal script can't make that judgment.

**[When it writes the hooks]**

Next it writes three different opening lines, using three different hook formulas, and scores them with a scoring tool. On short videos the first two seconds decide whether people scroll away, so it keeps the highest-scoring hook.

**[When it writes the script file]**

This is the LLM's main job: turning dry facts into a short story. A hook, two or three simple teaching scenes, and a call to action at the end. It also writes the on-screen text, the subtitles and the caption, and it keeps the length right, about 40 to 55 seconds.

**[When it runs make.mjs]**

Now the LLM steps back. The voice and the animation are made by plain code, not AI decisions. The same script always produces the same video. So the LLM is the orchestrator: it decides what to make, and normal code makes it.

**[When it looks at the frame, or while waiting for the render]**

The LLM can also see. After rendering, it looks at frames of the video to check that nothing is cut off and the subtitles are readable. And it checks the meaning too.

**[Switch to the log.md tab and point at the 18 Dec line]**

On 18 December it noticed that a chart it had drawn next to some stock names looked like it was predicting their prices. That would break my 'no tips' rule, so it replaced the chart and rendered again, all by itself.

**[Back to the Claude chat]**

So to sum up: the LLM does the deciding, the research, the writing and the checking. Plain code does everything that has to be exact and repeatable."

---

## PART 4: Live test output (about 4:00 – 4:45)

**[When it finishes and the video opens, play it]**

"And here's the output, made from a headline it had never seen, in about ___ minutes.

**[Open the draft folder and notes.md]**

It filed it in the drafts folder with the caption, the sources it used, and its notes. In the daily run, this is the point where it would upload to YouTube automatically."

**[If anything in the video is wrong, say:]** "You can see ___ isn't right here. That's a real weakness and I'll add it to my fixes."

---

## PART 5: Two faults (4:45 – 6:15)

**[Show log.md, the 20 Dec line]**

"Now two things that are wrong or weak.

**Fault one: the video step is fragile.** The free voice service sometimes drops the connection, and the animation render sometimes times out. On 20 December the render failed twice before it worked on the third try. The agent recovers by retrying, but it wastes time and one day it could miss a slot. It happens because I rely on one free online voice and a heavy render on a laptop. To fix it, I'll build the retries and a backup voice into the code itself instead of leaving it to the agent, and make it render at a lower load by default.

**[Show agent/POSTING.md on GitHub]**

**Fault two: posting depends on a browser and on my laptop.** YouTube uploads go through YouTube Studio in a browser where I'm signed in. If YouTube changes its page or I get logged out, posting stops. Instagram isn't connected at all yet: Meta needs a one-time approval that I haven't finished. And the whole thing only runs while my Mac is on and the Claude app is open. To fix it, I'll switch YouTube to the official YouTube API (the uploader is already written, it's youtube.mjs), finish the Instagram token, and move the schedule to a cloud machine so it runs even when my laptop is off."

---

## PART 6: Close (6:15 – 6:30)

**[Back to the GitHub repo]**

"So that's Bazaar Buzz: an agent that researches, writes, voices, checks and posts two videos a day, by itself. The code is at the link below. Thanks for watching!"

**[Stop recording]**
