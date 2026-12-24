# Oil fell 3.47% and the Sensex climbed back: why oil matters to Indian shares (news)

Run: 2026-12-23 evening run, fired late (started 24 Dec 2026, 11:12 AM IST). The Reel is about the 23 Dec close and says "23 December", never "today", because it goes out on the 24th. The Dec 23 draft count before this one: 1 (Day 9), so this is the second and last for that date.

## Topic and why
On 23 Dec Brent crude went above $93 early (reports of attacks on Saudi energy sites and tankers in the Strait of Hormuz) and the Sensex opened lower. Oil then reversed (Brent futures -3.47% to $90.64) and the Sensex closed +133.77 at 82,965.33, ending a two-day losing streak. HDFC Sky's headline ties the rebound to crude reversing. Lesson for beginners: India imports about 9 of every 10 barrels of the crude it uses, so oil is one of the things to check when the Sensex makes a big move. It is presented as one reason, not the only one (Nifty IT -1.28% the same day). This is a different topic from the morning Reel (Day 9, IPO fresh issue vs OFS) and is not in topics.md. Note: the untracked `animated/scripts/news-2026-12-22-oil-and-sensex.json` (22 Dec, never logged or posted) had an oil angle too. It was never published, so this is no repeat. I left that file as it was.

## Hooks (hookscore.py)
- 75.2 · Permission · "You do not need to trade oil to feel a 3.47% oil drop." (on screen: "OIL, 23 DEC / -3.47% / YOU STILL FELT IT") ← used
- 53.4 · If This, Then Watch · "If oil prices confuse you, these 45 seconds explain your Sensex."
- 50.6 · The Verbatim Question style question · "Oil fell 3.47% on 23 December. Why did the Sensex cheer?"
- Retries, none better: "You do not need to trade oil. A 3.47% oil drop still moved your Sensex." 67.3; "Oil fell 3.47% on 23 December. Why did your Sensex climb back?" 55.6; "You do not need to own oil to lose money when oil jumps." 50.9.
- The last 4 Reels used The Superlative, Contrarian Flip, Negative Command and The Statistic. Permission hasn't been used.

## Sources (read this run, 24 Dec 2026, in the built-in browser)
- Kotak Neo, "Closing Bell 23 December 2026: Sensex Snaps Two-Day Losing Streak, Gains 134 Points; Nifty Above 25,500" (posted 23 Dec 2026, 5:15 PM IST): https://www.kotakneo.com/news/market-news/closing-bell-23-december-2026-sensex-snaps-two-day-losing-streak-gains-134-points-nifty-above-25500/ . Sensex +133.77 (0.16%) at 82,965.33; Nifty +60.80 (0.24%) at 25,526; Nifty IT -1.28%, Nifty Auto +0.97%; Brent crude futures (Feb 2027) -3.47% to $90.64.
- HDFC Sky, "Market Close Report Today, December 23, 2026: Sensex, Nifty Snap Two-Day Losing Streak As Crude Oil Reverses Gains" (23 Dec 2026, 4:29 PM IST): https://hdfcsky.com/news/market-close-report-today-december-23-2026-sensex-nifty-snap-two-day-losing-streak-as-crude-oil-reverses-gains . "The benchmarks had opened lower ... as Brent crude climbed above $93 a barrel"; "a reversal in oil prices helped the indices recover"; Sensex intraday low 82,630.11.
- EY India, Economy Watch, "India's petroleum economy: Import dependence and unanticipated shocks" (June 2026): https://www.ey.com/en_in/insights/tax/economy-watch/india-s-petroleum-economy-import-dependence-and-unanticipated-shocks . "India imports over 90% of its crude oil requirements with domestic production contributing only about 10%" (FY26).

## Unsure of
- Import share: EY says "over 90%" (FY26). Press reports of a government Rajya Sabha reply say 88.7% (2025-26, provisional), but ThePrint and PSU Watch showed bot checks and I didn't get past them, so that figure isn't used. "About 9 of every 10 barrels" fits both numbers.
- The $90.64 / -3.47% figure is Brent futures for February 2027 delivery (Kotak Neo). The voice says "Brent fell 3.47%, to 90.64 dollars" and the caption says "Brent futures".
- Cause and effect: HDFC Sky ties the rebound to oil reversing. The Reel says oil is "one reason, not the only one" and makes no rule or prediction.
- On screen "+134" and "82,965" are rounded; the caption gives 133.77 and 82,965.33.

## Humanize (ig-human)
- Caption + on-screen text + subtitles: 62.9 REVIEW, both before and after (VOICE weakest). Slop density 100, fingerprint 100. The one flag (emoji bullet) is the standard "🤖 AI-generated explainer." line, kept as in earlier Reels. Auto-capitalisation of sub labels ignored.
- Voice: 55.8 REVIEW, both before and after (voice/burstiness). Slop density 100, fingerprint 100. No changes.
- Subtitles match the voice lines word for word (119 words, longest scene 24).

## Render
- Voice: Edge en-IN-PrabhatNeural. Attempt 1 failed (TimeoutError), attempt 2 failed (ConnectionClosedBeforeAudio), attempt 3 OK. make.mjs rendered without Remotion timeouts. 54.4 s, 1080x1920. A Dec 24 morning session was running at the same time (neon-day11 script), which may explain the Edge throttling.

## Frames
- Checked 9 frames (2.5, 7, 13, 20, 28, 36, 43, 47, 52.5 s). frame-1 is the hook, frame-2 is "Sensex close +134" (28 s), frame-3 is the end card (52.5 s). All text sits inside the boxes and nothing is cut off. The "Companies" grid tile wraps to a second row, which is fine. Subtitles are readable and clear of the boxes, and the disclaimer shows on the end card. No re-render needed.

## Final check
- Every number in the video and caption is in a source read this run? Yes: 3.47%, $90.64, $93, 133.77/134, 82,965.33, 1.28% (Kotak Neo/HDFC Sky); 9 in 10 (EY, "over 90%").
- No buy/sell/hold call, tip or prediction? Yes, none. No stock is named; the habit is "check what oil did", which isn't a trade.
- Hook scores 70+ and lands in the first 2 seconds? Yes: 75.2, the first line of scene 1, with "-3.47%" on screen from the start.
- Frames checked: nothing cut off, subtitles readable, disclaimer visible? Yes.
- Topic not in agent/topics.md? Yes.

status: posted 2026-12-24 (approved (auto) for the 23 Dec evening run)

youtube: https://youtube.com/shorts/Mr3qMiXUMAg
instagram: not connected (video in output/ for manual posting)
