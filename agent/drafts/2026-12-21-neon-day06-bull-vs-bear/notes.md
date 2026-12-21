# Day 6: bull vs bear market

Run: 2026-12-21 morning (Monday). I made an explainer because there was no big news. Early trade showed the Sensex down about 300 points (Business Standard live blog, Kotak Neo) and a routine week of IPOs (six issues 21 to 24 Dec, per Kotak Neo). There was no RBI or SEBI decision and no Budget. So I made the next unchecked series day, Day 6.

## Topic and why
Day 6 of plan.md: bull vs bear market. Instead of a textbook "bull up, bear down", the angle is the number behind the words. NISM's rule says a bear market is a close at least 20% below the last high, a correction is 10% to 19.9%, and a bull market is a close 20% above the low. That is backed by NISM's real Nifty history: the worst fall (2008, -59.85%), an average fall of about 39%, and the COVID crash (-39.57% in 63 days, 246 days to get back to the old peak).

## Hooks (hookscore.py)
- 81.6 · The Superlative · "Nifty's worst fall in 30 years? 59.85%. Could your nerves take that?" (on screen: "-59.85%" / "Worst fall in 30 years") ← used (12 words split on spaces; hookscore counts 13 because it splits 59.85)
- 72.1 · Head To Head · "Head to head: bull versus bear. One number decides which market you are in." (on screen: "Bull vs Bear")
- 54.8 · The Statistic-style · "Your Nifty fell 39% in 63 days in 2020. That's a bear." (on screen: "-39% in 63 days")
Rejected: "...You could lose that." (88.0). It reads like a prediction about the viewer's money.
The last 4 Reels used Nobody Tells You, The Verbatim Question, If This Then Watch and Negative Command. The Superlative hasn't been used before.

## Sources (read this run)
- NISM, "What is Bear Market? Lessons from Bear Markets", Shri Shashi Krishnan, Director, NISM, 16 Jul 2026, last updated 5 Aug 2026: https://www.nism.ac.in/lessons-from-bear-markets/ (read in full in the built-in browser)
  - bear territory: closing price at least 20% below the most recent high; correction 10% to 19.9%; new bull market: close 20% above the low
  - table of 8 Nifty 50 bear markets: Global Financial Crisis Jan-08 6,287 to Oct-08 2,524, 59.85% (the largest in the table); COVID-19 Jan-20 12,430 to Mar-20 7,511, 39.57%, 63 days to trough, 246 days to recover to the previous peak; average decline 38.97% ("roughly 39%")
- For choosing the topic only (no fact in the video): Business Standard live blog 21 Dec (https://www.business-standard.com/markets/news/stock-market-live-december-21-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-ipo-today-126122100053_1.html), Kotak Neo market update 21 Dec, Kotak Neo upcoming IPOs.

## Unsure of
- "Worst fall in 30 years" is NISM's table (Feb-96 to Mar-20). The page is about the last 30 years, and 59.85% is the largest decline in it. I didn't say "ever".
- The page title differs slightly: the browser tab says "Key Lessons from 30 Years of NIFTY Market Crashes", and the article heading says "Lessons from Bear Markets". It's the same page.
- I described NISM as "India's market institute" and didn't make any claim about who runs it, since that isn't on the page.
- "246 days to get back to its old peak" is NISM's "Days to recover to Previous Peak" column. I read it as counted from the trough, which is how the video says it ("then").
- I left out the NISM page's lines on SIPs and staying invested, because they're too close to advice. The caption adds "Past falls don't tell you what happens next."

## Humanize (ig-human)
- Caption + on-screen text + subtitles: 72.5 REVIEW, both before and after. Slop density 100, fingerprint 100. The flagged emoji bullet is the standard "🤖 AI-generated explainer." line, so I kept it.
- Voice: 71.1 REVIEW, both before and after (burstiness 52.9). Slop density 100, fingerprint 100. No changes needed for the required checks.
- Subtitles are word for word the voice lines ("percent" spelled out so the word counts match).

## Render
- Voice: Edge en-IN-PrabhatNeural. The first try failed with IncompleteAudio (Edge closed the connection). The second try got all 7 voice lines, but Remotion timed out at frame 748. I then rendered the same props directly with `npx remotion render ... --concurrency=1 --timeout=300000` (the 20 Dec fix), and that worked. I wrote out/<id>-caption.txt the same way make.mjs does. 118 spoken words, 55.4 s, 1080x1920.

## Frames
- First render: in scene 1, "-59.85%" at the default 330 px was cut off on both edges, and "63 days" (scene 6) touched the right edge. I set fontSize 200 and 240 in the script and in props.json, then re-rendered once (same voice audio).
- Re-render: frame-1 (hook, 2.5 s), frame-2 (COVID 63 days, 44 s), frame-3 (end card, 54.5 s), plus scenes at 10, 18, 26 and 33 s from the first render (those scenes didn't change). All text sits inside the boxes, nothing is cut off, subtitles are readable and clear of the boxes, and the disclaimer shows on the end card.

## Final check
- Every number in the video and caption is in a source read this run? Yes. 59.85%, Jan to Oct 2008, 30 years, 20%, 10% to 19.9%, 8 bear markets, about 39% (38.97%), 39.57%, 63 days, 246 days and 2020 all come from the NISM page. The background word "-60%" is decoration for 59.85% (NISM: "extremes near 60%"). "Day 6/7" is the series number.
- No buy/sell/hold call, tip or prediction? Yes, none. I left out NISM's SIP and "stay invested" lines, and the caption says past falls don't tell you what happens next. "Check the 20 percent rule" is about naming a fall, not about trading.
- Hook scores 70+ and lands in the first 2 seconds? Yes: 81.6, and scene 1 opens with it.
- Frames checked: nothing cut off, subtitles readable, disclaimer visible? Yes (after the one re-render).
- Topic not in agent/topics.md? Yes (no bull/bear entry).

status: posted 2026-12-21

youtube: https://youtube.com/shorts/VaM1I3Jjp4A
instagram: not connected (video in output/ for manual posting)
