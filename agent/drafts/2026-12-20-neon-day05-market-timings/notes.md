# Day 5: market timings (pre-open, normal market, closing session)

Run: 2026-12-20 evening (Sunday). Explainer instead of a news Reel: the market was closed today, and searches for 20 Dec found no fresh Indian market news (latest close Friday 18 Dec, already covered by the 18 Dec news Reel; no RBI/SEBI announcement dated today). So I made the next unchecked series day, Day 5. That's a different topic from this morning's Reel (Day 4, broker and order matching).

## Topic and why
Day 5 of plan.md: market timings. Angle: most beginners think the market starts at 9:15, but NSE's pre-open session takes orders from 9:00 and sets the opening price before 9:15. NSE's own worked example (₹105, 27,500 shares) shows how the opening price is the one where the most shares can trade. Then the normal market (9:15 to 3:30 PM) and the closing session (3:40 to 4:00 PM).

## Hooks (hookscore.py)
- 82.3 · Nobody Tells You · "Nobody tells you the share market really starts at 9:00, not 9:15." (on screen: "It starts at 9:00" / "Not 9:15") ← used (spoken as "9 AM, not 9:15", 13 words)
- 78.7 · The Reveal-style statement · "The opening price is set before 9:15. By an auction you never see." (on screen: "Set before 9:15")
- 49.9 · Wrong Way, Right Way · "You think the market opens at 9:15. Orders start at 9:00." (on screen: "Not 9:15")
Last 4 Reels used The Verbatim Question, If This Then Watch, Negative Command and Contrarian Flip, so none of those was reused. Nobody Tells You was last used on 17 Dec.

## Sources (read this run, in the built-in browser)
- NSE, Market Timings (Equities; "Updated on: 07/12/2026"): https://www.nseindia.com/static/market-data/market-timings
  - Pre-open session (Regular) Open 09:00 hrs; Normal market Open 09:15 hrs; Normal market Close 15:30 hrs; Closing session Open 15:40 hrs, Close 16:00 hrs
- NSE, Pre-Open Session ("Updated on: 04/09/2026"): https://www.nseindia.com/static/products-services/equity-market-pre-open
  - pre-open is 9:00 to 9:15; order entry 9:00 to 9:10 with random closure in the last 2 minutes; order matching and opening (equilibrium) price 9:10 to 9:12; buffer 9:12 to 9:15
  - "The equilibrium price is the price at which the maximum volume is executable"; it is the open price for the day
  - worked example: opening price 105, where a maximum of 27,500 shares can be traded
- Broker pages (Zerodha support, Rupeezy support) were read only to cross-check. They match NSE and say the current timings apply from 7 December 2026. No fact in the video depends on them alone.
- (The NSE pages redirected to nseindia.in, NSE's mirror domain. The content was the official NSE page.)

## Unsure of
- NSE's timings table says the pre-open closes at 09:08, while the pre-open page says order entry runs to 9:10 with a random close in the last 2 minutes. To stay inside both, the video says orders come in from 9 AM and "around 9:10" NSE finds the opening price, and it doesn't name an exact cut-off.
- I left out the Closing Auction Session for F&O stocks (3:30 to 3:40). It's too much for a Day 5 beginner Reel, and sources disagree on its older and newer windows.
- "Nothing trades yet" refers to the order-entry period, when no trades happen; the matching comes after it.

## Humanize (ig-human)
- Caption + on-screen text + subtitles: 65.1 REVIEW. Slop density 100, fingerprint 100 after replacing the one en dash ("9:15–3:30" became "9:15-3:30"). The flagged emoji bullet is the standard "🤖 AI-generated explainer." line, so I kept it. VOICE is low because the caption is plain explainer text.
- Voice: 54.6 REVIEW (uniform sentence length). I rewrote scenes 2, 3, 5 and 7 (one long sentence, some very short ones, "your orders"), which brought it to 70.8. Burstiness 86.7, slop density 100, fingerprint 100.

## Render
- Voice: Edge en-IN-PrabhatNeural, first try. 112 spoken words, 53.6 s, 1080x1920. make.mjs rendered in one go, with no Remotion timeouts.

## Frames
frame-1 (hook, 2.5 s), frame-2 (₹105 example, 24 s), frame-3 (end card, 52.5 s), plus every other scene (8, 14, 31, 43.8 s) checked. All text sits inside the boxes, nothing is cut off, subtitles are readable and clear of the boxes, and the disclaimer shows on the end card. No re-render needed.

## Final check
- Every number in the video and caption is in a source read this run? Yes: 9:00, 9:10, 9:15, 3:30, 3:40, 4:00, ₹105, 27,500 are all from the two NSE pages. "Day 5/6" is the series number, and 7 Dec 2026 is the NSE page's update date.
- No buy/sell/hold call, tip or prediction? Yes, none. The ₹105 figure is NSE's hypothetical example stock "xyz", not a real share.
- Hook scores 70+ and lands in the first 2 seconds? Yes: 82.3, and scene 1 opens with it.
- Frames checked: nothing cut off, subtitles readable, disclaimer visible? Yes.
- Topic not in agent/topics.md? Yes (no market timings entry).

status: posted 2026-12-20

youtube: https://youtube.com/shorts/b-6w9daNEOk
instagram: not connected (video in output/ for manual posting)
