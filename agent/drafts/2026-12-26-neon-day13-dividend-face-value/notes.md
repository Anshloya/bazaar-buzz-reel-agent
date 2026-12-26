# Day 13: dividends are quoted as a percent of face value, so check rupees per share

Run: 2026-12-26 morning run (Saturday; scheduled 9:00, started 22:38 IST). It's an explainer because there was no big news. Markets were shut on the 25th (Christmas) and today (Saturday). Web searches for 26 Dec turned up no RBI or SEBI decisions. The last close in NSE's header was Nifty 50 at 25,280.40 on 24 Dec, down 0.96%, with no single big event attached.

## Topic and why
Day 12 (listing day) overlaps with the posted 16 Dec Reel on IPO listing-day returns (Tempsens, Bharat Coking Coal, Shree Ram Twistex). The topic list bans repeats, so I ticked Day 12 as covered, following the Day 7 and Day 10 precedent, and made Day 13 (dividends). The angle beginners trip on is the percent. Headlines quote dividends as a percent of face value, so a bigger percent can mean less cash. NSE's own December corporate actions show this. Patanjali Foods paid ₹1.25 a share on a ₹2 face value, which is 62.5%. GAIL paid ₹5 on a ₹10 face value, which is 50% but four times the cash. The fix: check rupees per share, then dividend yield.

## Hooks (hookscore.py)
- 63.8 · Wrong Way, Right Way · "You are reading dividend percentages wrong. Here is the 40 second fix." Its weakest property was FRONTLOAD (40). Rewritten → "Wrong number! Your dividend percent hides the cash. 40 second fix." scored **83.0** (10 words) ← used. On screen: "Your dividend % / WRONG / hides the cash".
- 63.4 · Head To Head · "A 62.5% dividend versus 50%. The 50% paid four times more cash."
- 55.4 · Contrarian Flip · "A bigger dividend percent can pay you less cash."
- Other rewrites I scored: "Your dividend percent is the wrong number. Here is the 40 second fix." 78.0 (13 words, over 12). "Wrong way to judge your dividend: the percent..." 78.7 (14 words).
- The last 4 Reels used Negative Command, The Statistic, Permission and Nobody Tells You. Wrong Way, Right Way hasn't been used before.

## Sources (read this run)
- NSE corporate actions API (equities, 1 to 31 Dec 2026), read in the built-in browser on nseindia.com: PATANJALI, "Interim Dividend - Rs 1.25 Per Share", face value 2, ex/record date 11-Dec-2026. GAIL, "Interim Dividend - Rs 5 Per Share", face value 10, ex/record date 22-Dec-2026. The face values 2, 5 and 10 also appear in the same list (MLKFOOD 5, STEELCITY 10, CANFINHOME 2). The NSE header showed Nifty 50 at 25,280.40, -245.60 (-0.96%), on 24-Dec-2026.
- Angel One, "Dividend Per Share (DPS): Meaning, Formula, and Calculation", updated 26 Oct 2026: https://www.angelone.in/knowledge-center/share-market/dividend-per-share . It says companies "often declare them as a percentage of the share's face value rather than the market price", and "Dividend yield expresses annual dividend per share as a percentage of the share's market price". Read via a fetch agent.
- Capitalmind (Deepak Shenoy), "Quick Note: 9000% Dividend Means Nothing", 22 Jan 2014: https://premium.capitalmind.in/2014/01/quick-note-9000-dividend-means-nothing/ . It says the "percentage of face value" dividend is misleading, and yields should be a percentage of the share price. Read via a fetch agent.
- Searches for 26 Dec market news and for RBI/SEBI announcements found nothing dated that day.

## Unsure of
- 62.5% and 50% are my arithmetic from NSE's rupee amount and face value (1.25/2, 5/10). They aren't the companies' own wording.
- "Four times the cash" means per share (₹5 vs ₹1.25).
- "₹5 on a ₹500 share is 1%" is a made-up round example of the yield formula, not a real stock.
- Angel One and Capitalmind are a broker and a research firm, not one of the named outlets. They back only the definition, and the real numbers come from NSE.
- Upstox (read by the fetch agent) says the ex-date usually falls one day before the record date. NSE's own data shows them on the same day. The Reel leaves ex-dates out.

## Humanize (ig-human)
- Caption, on-screen text and subtitles: 65.9 REVIEW before and after. Slop density 100, fingerprint 100. The one flag (emoji bullet) is the standard "🤖 AI-generated explainer." line, kept as in earlier Reels.
- Voice: 71.7 REVIEW before and after. Slop density 100, fingerprint 100. The only suggested change was capital letters after the deliberate "..." pauses, which I didn't apply.
- Voice total is 115 words and the longest scene is 25. Subtitles match the voice lines word for word, with money written as words, since "₹10" would change the word count.

## Render
- Edge en-IN-PrabhatNeural failed twice (ConnectionClosedBeforeAudio on scene 1), so I switched to **Voicebox**, as AGENT.md says, and make.mjs rendered without timeouts. The video is 43.6 s at 1080x1920.
- The Voicebox voice speaks faster than Edge (about 2.6 words/s overall). Every scene clip ends in silence (-91 dB over its last 0.25 s), so no line was cut off. I couldn't listen to it myself because no transcriber is installed.

## Frames
- I checked 8 frames (1.5, 7, 12, 19, 27, 33, 38, 43.3 s). Text sat inside every box, nothing was cut off, and the word-by-word subtitles were readable and below the boxes. "Example, not a tip" shows on the Patanjali scene, and the disclaimer shows on the end card. Scene 3's 🏷️ tag emoji is pale beige on yellow but recognisable. No re-render.
- frame-1 is the hook (2 s), frame-2 is GAIL 50% = ₹5 a share (27 s), and frame-3 is the end card with the disclaimer (43.3 s).

## Final check
- Every number in the video and caption comes from a source I read this run? Yes. ₹1.25, ₹2, ₹5, ₹10 and the December dates come from NSE corporate actions. 62.5%, 50% and "four times" are arithmetic on those. ₹5 / ₹500 = 1% is a labelled formula example. "Day 14" and "40 second" aren't market facts.
- No buy/sell/hold call, tip or prediction? Yes. Both companies are shown as examples of past payouts only, with "Example, not a tip" on screen and "examples, not tips" in the caption. No prices, yields or future dividends are given for any named stock.
- The hook scores 70+ and lands in the first 2 seconds? Yes. It scores 83.0, and "WRONG" shows at once while the line is spoken in scene 1 (4.4 s clip).
- Frames checked: nothing cut off, subtitles readable, disclaimer visible? Yes.
- Topic not in agent/topics.md? Yes. No earlier Reel covered dividends or face value.

status: posted 2026-12-26 (YouTube)

instagram: not connected (video in output/ for manual posting)
youtube: https://youtube.com/shorts/XG662NqMWCU
