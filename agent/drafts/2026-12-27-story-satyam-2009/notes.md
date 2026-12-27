# 2026-12-27 evening · story-satyam-2009 (MONEY STORIES)

## Topic
Satyam, 2009: about ₹7,000 crore of manipulated accounts (cash that did not exist), auditors who let the company handle its own bank confirmations, confession on 7 January 2009, share from ₹544 (2008 high) to ₹6.30 (9 Jan 2009), 2015 seven-year sentences. Lesson: a famous name is not proof; ask who checked the numbers.

## Why this story
Sunday 27 Dec: no market session and no fresh market story in the last 24 hours (latest news is the 24 Dec close and the weekly wrap, already used on 26 Dec). AGENT.md switched to the MONEY STORIES format on 27 Dec (file changed on disk during this run; followed the new version), so the evening run falls back to the next item in stories.md.
- Skipped "Ketan Parekh, 2001": only Wikipedia was readable (ET and India Today refused the fetch), and Wikipedia contradicts itself on his conviction (2008 vs March 2014; cited article dated 2012). The "Pied Piper" nickname isn't in it. Can't meet two sources, so left unticked for a later run.
- Took the next one, Satyam 2009.

## Hooks (hookscore.py)
1. Cost Confession: "You trusted a 7,000 crore lie. Your auditor never checked the bank." → 83.0 (WINNER)
2. The Reveal: "7,000 crore rupees of your company's books were fake. Nobody checked." → 83.0
3. Before And After: "Your 544 rupee share fell to 6 rupees. One letter wiped you out." → 52.0
First round (59.8 / 44.2 / 28.6) was weak on ADDRESS and STAKES; rewrote with "you/your". Hook formula differs from the last 4 Reels (The Callout, Wrong Way Right Way, Contrarian Flip, Nobody Tells You).

## Sources (read this run)
- Wikipedia, "Satyam scandal": https://en.wikipedia.org/wiki/Satyam_scandal: 7 Jan 2009 resigned "confessing that he had manipulated the accounts of Rs 7,000 crore"; "cash at the bank that did not exist"; CID: 40,000 employees not 53,000, pay drawn for "13,000 non-existent employees"; shares "fell to 6.30 rupees on 9 January 2009 ... compared to a high of 544 rupees in 2008"; failed attempt to use Satyam to buy a property company "led to the scandal being uncovered"; government nominees on the board 11 Jan 2009; 2015 Hyderabad court: Raju and nine others, seven years.
- US SEC press release 2011-82 (5 Apr 2011): https://www.sec.gov/news/press/2011/2011-82.htm: PW India "routinely relinquished control of the delivery and receipt of cash confirmations entirely to their audit clients"; fraud went "undetected for several years"; "the India government seized control of the company by dissolving its board of directors".
- Failed (not used): BBC 2009, The Hindu, Livemint, ET, India Today (fetch refused).

## Unsure / choices
- Hook says "Your auditor never checked the bank." SEC: the auditors failed to properly confirm cash with banks and let the client control the confirmations. The body says "nobody outside properly checked the cash" to stay exact.
- Conviction date differs inside Wikipedia (9 vs 10 April 2015), so the Reel only says "In 2015". "Nine others" follows the conviction section.
- 13,000 employees is a police (CID) claim, said as "police said".
- No ₹5,040 crore / ₹7,136 crore split, no "riding a tiger" quote: not in sources read.
- Real person: Ramalinga Raju is not named on screen, in the voice or in the caption (only "the chairman" / "he"); the sources name him. No faces in any image prompt (look line adds "no faces").

## Humanize (ig-human)
- Text: 62.7 → 68.6 (SLOP 100, FINGERPRINT 100). Only change flagged: "Follow for more" (kept: AGENT.md requires that line) and the → arrow (kept, template style).
- Voice: 59.8 → 59.8 (SLOP 100, FINGERPRINT 100), no changes.

## Render
- 53.4 s. Voice: Edge en-US-ChristopherNeural +4% (first try, no fallback). Images: Z-Image Turbo, 8 scenes.
- Image check: first pass s3 (supposed to be empty office) showed people at desks, and s6 had garbled readable text on the board ("HIRE HKGA S"); stopped the render, rewrote both prompts (deserted office; plain red arrow, no numbers/letters) and regenerated (s8 was mid-generation and redone too). All 8 final images: no real or recognisable faces (s7 reporters are small generic figures from behind/side), no readable text, right era.
- A Big Bull prototype render from another session was running on the same Mac at the same time; it slowed image generation but didn't touch these files.

## Final check
- Every number in the video and caption is in a source read this run? YES (7,000 crore, 544, 6.30, 13,000, 7 January 2009, 2008, 2015, nine others, seven years: Wikipedia; auditors / cash confirmations / for years / board replaced: SEC 2011-82).
- No buy/sell/hold call, tip or prediction? YES (lesson is "ask who checked the numbers").
- Hook scores 70+ and lands in the first 2 seconds? YES (83.0; scene 1 starts at 0 s with the ₹7,000 CRORE title).
- Frames and all images checked: no real face, nothing cut off, captions readable, disclaimer visible? YES (title 1 is close to the edge but fully inside; disclaimer visible in frame 3).
- Topic not in topics.md? YES.

status: posted 2026-12-27
instagram: not connected (video in output/ for manual posting)
youtube: https://youtube.com/shorts/QTYLyjcjmyY
