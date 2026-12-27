# Day 14: bonus shares and stock splits (Bosch 1 share became 20; the "95% crash" on some apps)

Run: 2026-12-27 morning run (Sunday; scheduled 9:00, started 9:23 IST). It's an explainer. Markets were shut (Sunday), and searches for 27 Dec found no RBI, SEBI, Budget or big IPO news. NSE's header still showed the last close, Nifty 50 at 25,280.40 (-0.96%) on 24 Dec.

## Topic and why
This is plan Day 14, bonus shares and stock splits. I picked the angle from this week's real case. On 23 Dec 2026 Bosch did a 1:5 face value split (₹10 to ₹2) and a 3:1 bonus on the same record date, so 1 share became 20. Business Today reported that some trading apps showed a fall of nearly 95% until they adjusted the old price. A beginner who sees that on their app panics. The lesson: a split or bonus multiplies the share count and divides the price, so value stays the same, and you should check for one before reading a "crash". No earlier Reel covered splits or bonuses (Day 13 only explained face value for dividends).

## Hooks (hookscore.py)
- **81.4 · The Callout** · "Bosch holders, that 95% crash on your app was not a loss." (11 words) ← used. On screen: "Bosch on some apps / -95% / not a loss". The first draft, "...was never real.", also scored 81.4. I changed it because the per-share price drop was real, only the loss wasn't.
- 57.6 · The Statistic · "Some apps showed Bosch down 95% this week. Nobody lost a rupee."
- 49.2 · Before And After, On Screen · "1 Bosch share on Tuesday. 20 shares on Wednesday. Same money."
- Also scored: "Bosch holders, your app showed a 95% crash. You lost nothing." 79.4.
- The last 4 Reels used Permission, Nobody Tells You, Contrarian Flip and Wrong Way, Right Way. The Callout hasn't been used before.

## Sources (read this run)
- Business Today, "Bosch stock split, bonus issue: record date set for December 23; how 1 share will become 20", 27 Nov 2026: https://www.businesstoday.in/markets/trending-stocks/story/bosch-stock-split-bonus-issue-record-date-set-for-december-23-how-1-share-will-become-20-569922-2026-11-27 . It covers the 1:5 split (₹10 face value into five ₹2 shares), the 3:1 bonus and the 23 Dec 2026 record date, and says one share "will hold 20 shares with a face value of Rs 2 each".
- DSIJ, "Bosch Bonus Issue: 1 Share to Become 20; Record Date December 23", 18 Dec 2026: https://insights.dsij.in/dsijarticledetail/bosch-bonus-issue-1-share-to-become-20-record-date-december-23-61067 . It confirms the ratios and record date, and says the split changes share count and face value "without changing the total value of their holding" and that "No automatic gain arises from a bonus issue or stock split". Bonus allotment is 24 Dec and trading starts 28 Dec.
- Business Today, "From ₹55,800 to ₹2,800: why Bosch shares are indicating 95% fall in some trading apps today", 23 Dec 2026, 9:15 AM: https://www.businesstoday.in/markets/trending-stocks/story/from-rs55800-to-rs2800-why-bosch-shares-are-indicating-95-fall-in-some-trading-apps-today-575183-2026-12-23 . It says the stock showed "a nearly 95% fall", and that "The indicated fall was due to the stock split and bonus issue".
- Business Today, "Bosch shares jump ... why some platforms may show 95% fall", 23 Dec 2026: https://www.businesstoday.in/markets/stocks/story/bosch-shares-jump-5-after-stock-split-bonus-issue-why-some-platforms-may-show-95-fall-575193-2026-12-23 . It says "some trading platforms may temporarily show a decline of around 94% ... until the historical price is adjusted", and describes the change as "equivalent to a 1:20 adjustment".
- Angel One, "Bosch stock split and bonus issue record date today", 23 Dec 2026: https://www.angelone.in/news/stocks/bosch-stock-split-and-bonus-issue-record-date-today-december-23-2026 . It says the closing price was adjusted "downward by 20 times", the bonus shares are credited by 24 Dec, and trading starts 28 Dec.
- NSE corporate actions API for BOSCHLTD, read in the built-in browser: "Face Value Split (Sub-Division) - From Rs 10/- Per Share To Rs 2/- Per Share" and "Bonus 3:1", both with ex and record date 23-Dec-2026. Note: the browser landed on www.nseindia.in, not .com (the 26 Dec evening run saw the same redirect). The same facts are in three outlets, so the Reel doesn't rely on NSE alone.
- The articles were read through fetch agents and the NSE API in the browser.

## Unsure of
- The previous close before the change differs between sources (Business Today ₹55,800 vs Angel One ₹54,735 on 22 Dec). The Reel gives no Bosch price at all.
- "1,000 rupees becomes 20 shares at 50 rupees" is a made-up round example of the price adjustment, labelled "Example numbers" on screen.
- 95% vs 94% is rounding of the same unadjusted comparison. The Reel says 95%, as in Business Today's headline and text ("nearly 95%").
- "Five plus 15 is 20": I read the 3:1 bonus as 3 bonus shares for each post-split ₹2 share (DSIJ: "three bonus shares for every one post-split share held"; Business Today: three bonus shares of ₹2 "for every share with a face value of Rs 2"). 5 + 15 = 20 matches every source's 1-to-20.

## Humanize (ig-human)
- Caption, on-screen text and subtitles: 60.5 REVIEW before and after. Slop density 100, fingerprint 100. It flagged three → arrows (typography). I rewrote them by hand ("1 share became 20", "Split: 1 into 5", "Face value ₹10 to ₹2", background word "20X"). The one structural flag (emoji bullet) is the standard "🤖 AI-generated explainer." line, kept as in earlier Reels. VOICE is low because the hook keeps "was not" (the scored wording).
- Voice: 59.3 REVIEW before and after. Slop density 100, fingerprint 100. The only suggested change was a capital letter after the deliberate "..." pause, which I didn't apply.
- Voice total is 116 words and the longest scene is 20. Subtitles match the voice lines word for word, with money written as words.

## Render
- Edge en-IN-PrabhatNeural worked on the first try for all 7 scenes.
- make.mjs's Remotion step timed out at frame 182 (120 s timeout). Two direct renders with --concurrency=1 --timeout=300000 timed out at frames 352 and 782, even after I quit Voicebox (left running by an earlier run). What worked: rendering 300-frame chunks (--frames=a-b, each finished on its first try, though one hung for about 20 min before finishing) and joining them with the ffmpeg concat demuxer. The joins left 20-30 ms audio dropouts (AAC priming), so I rendered the audio track alone in one Remotion pass (--codec=wav) and muxed it over the joined video. Silencedetect shows no dropouts left at 20 s and 40 s. The remaining short silences sit at natural pauses.
- Final: 50.3 s, 1080x1920. I also wrote the caption file by hand in make.mjs's format, because make.mjs exited before it got there.
- One re-render: the 📅 emoji in scene 2 always shows "JUL 17", which sat next to "Record date: 23 Dec" and could read as a wrong date. I swapped it for 🔢 and re-rendered only the first two chunks.

## Frames
- I checked frames at 1.5, 7, 12, 14.5, 18, 21, 25, 33, 41 and 49.9 s. Text sat inside every box, nothing was cut off, and the word-by-word subtitles were readable and below the boxes. "Example, not a tip" shows on scene 2, "Example numbers" on the ₹1,000 scene, and the disclaimer on the end card.
- frame-1 is the hook "-95% / not a loss" (1.5 s), frame-2 is "20 × ₹50 = ₹1,000 same as before" (25 s), and frame-3 is the end card with the disclaimer (49.9 s).

## Final check
- Every number in the video and caption comes from a source I read this run? Yes. 1 to 20, ₹10 to ₹2, 1 into 5, bonus 3:1 and 23 Dec come from Business Today (27 Nov), DSIJ, Angel One and NSE corporate actions. 95% comes from Business Today (23 Dec). 5 + 15 = 20 is arithmetic. ₹1,000 / ₹50 is a labelled example. "Day 14" isn't a market fact.
- No buy/sell/hold call, tip or prediction? Yes. Bosch is shown only as an example of a past corporate action, with "Example, not a tip" on screen and "an example, not a tip" in the caption. No Bosch price or forecast is given.
- The hook scores 70+ and lands in the first 2 seconds? Yes. It scores 81.4, and "-95% / not a loss" shows at once while the line is spoken in scene 1 (4.9 s clip).
- Frames checked: nothing cut off, subtitles readable, disclaimer visible? Yes.
- Topic not in agent/topics.md? Yes. No earlier Reel covered bonus shares or splits.

status: posted 2026-12-27 (YouTube)

instagram: not connected (video in output/ for manual posting)
youtube: https://youtube.com/shorts/oPQ_hk33ZVk
