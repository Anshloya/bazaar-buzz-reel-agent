# Day 4: what a broker does and how NSE matches your order

Run: 2026-12-20 morning (Sunday). Series day, because there was no big Indian market news (market closed on the weekend; the latest close was Friday 18 Dec).

## Topic and why
Day 4 of plan.md: what a broker does, how an order gets placed. Angle: the question beginners actually ask, "why didn't my order go through?", answered with NSE's own rules: your broker (a trading member) sends the order in, NSE numbers and time-stamps it, the best buy meets the best sell, at the same price the earlier order wins, market vs limit, a day order with no match is cancelled, matched shares are paid out to your demat account (links back to Day 3).

Note: a script file for Day 4 was already in the repo (untracked, written 19 Dec evening, never rendered or logged). I reused its scene layout but re-checked every fact this run, wrote a new hook and rewrote the voice lines.

## Hooks (hookscore.py)
- 80.8 · The Verbatim Question · "Why didn't my order go through?" Here is how NSE decides. (on screen: "My order didn't go?") ← used
- 64.8 · Head To Head · Two buyers, same price on NSE. Only one gets the shares first. (on screen: "2 buyers. Same price.")
- 38.0 · Mid-Sentence Start · ...same stock, same price, and the other buyer still got the shares first. (on screen: "Same price. Not yours.")
Last 4 Reels used Nobody Tells You, Contrarian Flip, Negative Command, If This Then Watch: not reused.

## Sources (read this run, in the built-in browser)
- NSE, Equity Market Trading System (Order Books, Order Matching Rules, Order Conditions; updated 28/02/2024): https://www.nseindia.com/static/products-services/equity-market-trading-system
  - "Orders are first numbered and time-stamped on receipt and then immediately processed for potential match."
  - price-time priority: best price first; at the same price, the order entered first gets higher priority; best buy = highest price, best sell = lowest price
  - Limit order: price specified; Market order: best price obtainable at the time of entering
  - DAY order: cancelled automatically at the end of the trading day if not matched
  - orders are entered by Trading Members
- NSE, Securities Settlement, "Direct payout to client demat accounts" (SEBI circular SEBI/HO/MIRSD/MIRSD-PoD1/P/CIR/2024/75, 5 June 2024): https://www.nseindia.com/static/products-services/equity-market-securities-settlement

## Unsure of
- Direct payout has exceptions (custodian clients, no verified primary demat account, proprietary trades), so the voice says "go to your demat account" rather than "always, directly".
- "Check your price" in the last scene is a general how-it-works pointer (an unfilled limit order), not advice on what to buy or sell.

## Humanize (ig-human)
- Caption + on-screen text + subtitles: 79.8 PASS before and after; slop density 100, fingerprint 100. One flag (emoji bullet) is the standard "🤖 AI-generated explainer." line every post carries; kept.
- Voice: 42.5 FLAGGED (uniform sentence length) → rewrote scenes 2, 3, 5, 6 → 71.6 PASS; slop density 100, fingerprint 100.

## Render
- Voice: Edge en-IN-PrabhatNeural, first try. 114 spoken words, 45.7 s, 1080x1920.
- make.mjs's Remotion step timed out twice (frame 364 at 120 s timeout, then frame 634 at 400 s with concurrency 2). Third try (concurrency 1, same props/audio) rendered in about 2 minutes. Caption file written the same way make.mjs does.

## Frames
frame-1 (hook, 2.5 s), frame-2 (matching, 22 s), frame-3 (end card) plus scenes 2, 5, 6 checked: all text inside the boxes, nothing cut off, subtitles readable and clear of the boxes, disclaimer visible on the end card.

## Final check
- Every number in the video and caption is in a source read this run? Yes (only numbers: "Day 4/5", the 5 June 2024 circular date).
- No buy/sell/hold call, tip or prediction? Yes, none.
- Hook scores 70+ and lands in the first 2 seconds? Yes, 80.8, scene 1 opens with it.
- Frames checked: nothing cut off, subtitles readable, disclaimer visible? Yes.
- Topic not in agent/topics.md? Yes (no broker / order matching entry).

status: posted 2026-12-20

youtube: https://youtube.com/shorts/M-5xjf2UATU
instagram: not connected (video in output/ for manual posting)
