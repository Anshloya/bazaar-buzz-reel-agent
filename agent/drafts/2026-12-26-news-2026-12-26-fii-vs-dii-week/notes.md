# News: FIIs sold ₹13,805 crore, DIIs bought ₹13,358 crore (read both sides of the flow)

Run: 2026-12-26 evening (Saturday; scheduled 18:30, started 22:38 IST). The 26 Dec morning run also fired late and ran at the same time in another session (it made Day 13, dividends), so this is today's second and last draft.

## Topic and why
The market was shut today (Saturday, after the 25 Dec Christmas holiday), so there was no close. The fresh news was the weekly wrap published this morning. In the four-day week of 21 to 24 Dec, the Sensex fell 1,475.20 points (1.76%) to 82,179.20, the sharpest weekly fall in two months. Headlines led with FIIs selling ₹13,805 crore. Most of them buried the other half: DIIs bought ₹13,358 crore, so about 97% of the selling was absorbed and the net outflow was only about ₹447 crore. The beginner lesson is that every share sold has a buyer, so when a headline says foreigners are selling, look for the DII number too. FII vs DII is Day 21 in plan.md and isn't in topics.md. The 23 Dec oil Reel covered a different market driver.

Not a tip: no stock is named, and there is no call on where the market goes next.

## Hooks (hookscore.py)
First round (all under 70: weak stakes and address):
- 60.4 "The market's worst week in two months had a buyer nobody talks about."
- 46.2 "Foreign investors sold 13,805 crore rupees of shares. So who bought them?"
- 42.0 "Foreign investors ran last week. Indian institutions caught 97% of it."

Second round (fixed stakes/address):
- **88.0 Contrarian Flip** (expectation inverted): "Foreigners dumped 13,805 crore rupees, but your Sensex only lost 1.76%. Here's why." ← used. On-screen: "₹13,805 CR SOLD, YET / -1.76% / SENSEX FOR THE WEEK"
- 84.2 The Superlative: "The worst week in two months hid a buyer you never hear about."
- 78.7 The Verbatim Question: "Foreigners sold 13,805 crore of your shares. Who bought them? Not who you think."
The last 4 Reels used Negative Command, The Statistic, Permission and Nobody Tells You, so Contrarian Flip is allowed.

## Sources (read this run)
- HDFC Sky, "Sensex falls 1,475 points to 82,179 as FIIs sell ₹13,805 crore in Christmas week", 26 Dec 2026 10:09 AM IST: https://hdfcsky.com/news/sensex-falls-1475-points-to-82179-as-fiis-sell-rs13805-crore-in-christmas-week . Sensex -1,475.20 (1.76%) to 82,179.20; Nifty -448.15 (1.74%) to 25,280.40; FII net sales ₹13,804.80 cr and DII net buying ₹13,357.78 cr for 21-24 Dec (provisional cash-market data); DII buying offset about 97%, net outflow ₹447.02 cr.
- NationPress, "Sensex, Nifty post worst week in two months", 26 Dec 2026: https://www.nationpress.com/business/sensex-nifty-post-worst-week-in-two-months . Sensex -1.76%, Nifty -1.74% for the week; FIIs pulled out ₹13,805 cr; DIIs bought ₹13,358 cr.
- Marketcalls, Weekly market roundup, 26 Dec 2026: https://www.marketcalls.in/futures-and-options/weekly-market-roundup-26-december-2026.html . Same closes and points; provisional NSE FII/DII cash data FII -₹13,804.49 cr, DII +₹13,357.34 cr, net -₹447.15 cr; daily 21 Dec FII -9,429.67.

## Unsure of
- The FII/DII totals differ only in the decimals across the three pages. The video uses the rounded ₹13,805 / ₹13,358 / ₹447 crore, and the caption uses HDFC Sky's exact figures.
- I couldn't get a source page that defines FII/FPI and DII in full. HDFC Sky Learn, Kotak Neo, Business Standard and BSE returned 403, NSDL reset the connection, and the SEBI FPI circular URL 404'd. So the Reel only uses the plain names the news pages themselves use ("foreign institutional investors", "domestic institutional investors" = Indian institutions). It doesn't list which firms count as DIIs or mention SIPs.
- Opening nseindia.com/reports/fii-dii in the built-in browser redirected to **nseindia.in** (not NSE's usual .com domain). Its 24 Dec figures matched the news pages, but I didn't use it as a source.
- "Every share sold has a buyer" is basic exchange mechanics (the Day 4 Reel covered NSE order matching). No number depends on it.
- No speech-to-text tool is installed, so I couldn't check by ear that the Voicebox voice read "13,805", "1.76%" and "13,358" correctly. Clip lengths are normal for the word counts (7.6 s for the 13-word hook).

## Humanize (ig-human)
- Caption, on-screen text and subtitles: 67.3 REVIEW both before and after. Slop density 100, fingerprint 100. The one flag (emoji bullet) is the standard "🤖 AI-generated explainer." line, kept as in earlier Reels. The only auto-changes were capitals after "..." pauses, which weren't applied.
- Voice: 69.4 REVIEW both before and after (burstiness). Slop density 100, fingerprint 100. No changes.
- Subtitles match the voice lines word for word: 111 words, and the longest scene is 17.

## Render
- Edge en-IN-PrabhatNeural failed twice (ConnectionClosedBeforeAudio on scene 1), so I rendered with `--voice voicebox` (AI Male - omega). make.mjs rendered without timeouts. The video is 50.4 s at 1080x1920.
- No re-render.

## Frames
- Checked 8 frames (2, 9, 16, 23, 30, 37, 44, 50.2 s). All text sits inside its boxes, the big numbers (-1.76%, -13,805, +13,358, ₹447 cr) aren't cut off, the subtitles are readable and clear of the boxes, and the disclaimer shows in the last scene.
- frame-1 is the hook (2 s), frame-2 is "Net money out ₹447 cr" (30 s), and frame-3 is the end card with the disclaimer (50.2 s).

## Final check
- Every number in the video and caption comes from a source I read this run? Yes (HDFC Sky, NationPress, Marketcalls, all from 26 Dec 2026).
- No buy/sell/hold call, tip or prediction? Yes, none. No stock is named, and nothing is said about next week.
- The hook scores 70+ and lands in the first 2 seconds? Yes. It scores 88.0, is spoken from 0 s, and "-1.76%" with "₹13,805 CR SOLD, YET" is on screen at once.
- Frames checked: nothing cut off, subtitles readable, disclaimer visible? Yes.
- Topic not in agent/topics.md? Yes. FII/DII flows haven't been covered.

status: posted 2026-12-26 (YouTube)

instagram: not connected (video in output/ for manual posting)
youtube: https://youtube.com/shorts/j7MlnK_NdtI
