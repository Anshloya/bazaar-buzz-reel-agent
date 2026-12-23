# Day 9: what an IPO is, and where your IPO money goes (fresh issue vs offer for sale)

Run: 2026-12-23 morning (Wednesday). This is an explainer because there was no big news. NSE showed the Nifty 50 at 25,409.60 (-0.22%) at 9:13 AM. Business Standard's live blog had the Sensex about 156 points lower at pre-open, after losses in global AI stocks. There was no RBI or SEBI decision and no Budget.

## Topic and why
The next unchecked day in plan.md is Day 9, "what an IPO is". topics.md already has IPO returns/listing gains (16 Dec) and how to apply (17 Dec). This Reel takes a new angle on the definition: an IPO is a fresh issue, an offer for sale, or both, and only the fresh issue money goes to the company. That's useful this week because two contrasting IPOs are open now. Sagar Defence Engineering (about 65% offer for sale) and Supreet Chemicals (fresh issue only) both run 22 to 24 Dec. They are named as examples, with "Example, not a tip" on screen and in the caption. No view is given on either.

## Hooks (hookscore.py)
- 81.4 · The Statistic · "65% of your money in this IPO never reaches the company." (on screen: "OF YOUR IPO MONEY / 65% / SKIPS THE COMPANY") ← used
- 60.8 · If This, Then Watch · "Applying for an IPO this week? Check who gets your money first." (on screen: "IPO THIS WEEK?")
- 55.5 · Mid-Sentence Start · "...and 2,209 crore of this IPO goes to the old owners, not the company." (on screen: "₹2,209 CR TO OLD OWNERS")
- First version of the winner: "65% of this 3,409 crore IPO never reaches the company." scored 62.6 (weak ADDRESS). Adding "your money" lifted it to 81.4.
- The last 4 posted Reels used Nobody Tells You, The Superlative, Contrarian Flip and Negative Command. The Statistic hasn't been used.

## Sources (read this run)
- NSE current IPO list (nseindia.com/market-data/all-upcoming-issues-ipo, API /api/ipo-current-issue), read 23 Dec in the built-in browser. Sagar Defence Engineering (SDE): issue 22-Dec-2026 to 24-Dec-2026, Rs.93 to Rs.98, issueType "Offer for Sale + Fresh Issue". Supreet Chemicals: 22-Dec-2026 to 24-Dec-2026, issueType "Fresh Issue".
- NSE IPO detail page for SDE (/api/ipo-detail?symbol=SDE&series=EQ): "Fresh issue aggregating up to Rs. 12,000 million and Offer for sale aggregating up to Rs. 22,095 million". That is ₹1,200 crore + ₹2,209.5 crore = ₹3,409.5 crore. The OFS share is 2,209.5 / 3,409.5 = 64.8%, rounded to 65%.
- Sagar Defence Engineering Red Herring Prospectus (16 Dec 2026), from NSE: https://nsearchives.nseindia.com/content/ipo/RHP_SDE.zip. Risk factor 89: "We will not receive any proceeds from the Offer for Sale... Proceeds from the Offer for Sale, net of the relevant share of Offer Expenses, go to the Selling Shareholders." Objects of the Offer: the fresh issue money (Net Proceeds) funds a manufacturing campus in Nellore, new machinery in Chakan, R&D, acquisitions and general corporate purposes.
- SEBI investor education, "How to invest in Initial Public Offer" (investor.sebi.gov.in PPT-3, updated 30 Sep 2022): "IPO: Fresh issue of shares / Offer for Sale of shares by existing investors / Combination of both", "Securities issued for the first time to the public", "Objects of the issue and intended utilization of funds, given by issuers in the Offer Document".
- For choosing the topic only: Business Standard live blog 23 Dec: https://www.business-standard.com/amp/markets/news/stock-market-live-december-23-nse-bse-sensex-today-nifty50-gift-nifty-sagar-defence-engineering-ipo-today-126122300081_1.html (lists Supreet Chemicals and Sagar Defence entering day 2 of subscription).

## Unsure of
- "65% of your money" treats every applicant's money as split in the same ratio as the issue (fresh vs OFS by value). That holds on aggregate. Both amounts are "up to" figures, and the final split depends on allotment. The caption gives the exact "up to" amounts.
- On screen "₹2,209 cr" is ₹2,209.5 crore with the .5 dropped. The voice says "over 2,200 crore rupees" and the caption gives ₹2,209.5 crore.
- "Old owners" is plain English for "Selling Shareholders" (promoters, promoter group and other shareholders).
- Naming two open IPOs: both are factual examples of issue type only, with no opinion on price, demand or GMP, and the on-screen pill says "Example, not a tip".

## Humanize (ig-human)
- Caption + on-screen text + subtitles: 69.4 REVIEW, both before and after. Slop density 100, fingerprint 100. The one flag (emoji bullet) is the standard "🤖 AI-generated explainer." line, kept as in earlier Reels. I ignored the capitalisation of "skips" in a sub label.
- Voice: 67.2 REVIEW, both before and after (voice/burstiness). Slop density 100, fingerprint 100. No changes.
- Subtitles are word for word the voice lines (118 words, longest scene 22).

## Render
- Voice: Edge en-IN-PrabhatNeural, first try. make.mjs rendered without timeouts. 52.2 s, 1080x1920.

## Frames
- Checked 8 frames (2.5, 8, 14, 20, 28, 37, 45, 51.5 s). frame-1 is the hook (2.5 s), frame-2 is "Offer for sale ₹2,209 cr" (28 s), frame-3 is the end card (51.5 s). All text sits inside the boxes, nothing is cut off, subtitles are readable and clear of the boxes, and the disclaimer shows on the end card. No re-render.

## Final check
- Every number in the video and caption is in a source read this run? Yes. 65% (computed from NSE's two amounts), ₹1,200 crore, ₹2,209.5 crore, ₹3,409.5 crore and the 22 to 24 Dec dates come from NSE pages. The OFS-proceeds statement is from the RHP. "Day 9" is the series number.
- No buy/sell/hold call, tip or prediction? Yes, none. The Reel explains IPO structure, says "Example, not a tip" and "Neither is good or bad by itself", and points to the prospectus.
- Hook scores 70+ and lands in the first 2 seconds? Yes: 81.4, and it's the first line of scene 1 (scene is 4.5 s, the "65%" shows at once).
- Frames checked: nothing cut off, subtitles readable, disclaimer visible? Yes.
- Topic not in agent/topics.md? Yes. The earlier IPO Reels covered listing returns and how to apply, not fresh issue vs offer for sale.

status: posted 2026-12-23

youtube: https://youtube.com/shorts/RBvfjEcIcMo
instagram: not connected (video in output/ for manual posting)
