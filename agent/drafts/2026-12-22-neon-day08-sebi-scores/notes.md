# Day 8: who SEBI is, and how to complain the right way (SCORES)

Run: 2026-12-22 morning (Tuesday). This is an explainer because there was no big news. Business Standard's live blog had the Sensex down about 499 points (0.6%) near 82,779 at 10 AM, on high crude prices and FII selling. That is an ordinary move, with no RBI or SEBI decision and no major IPO opening.

## Topic and why
The next unchecked day in plan.md was Day 7 (market cap: large, mid, small cap). Yesterday evening's news Reel (21 Dec, "Nifty vs midcaps") already covered SEBI's large/mid/small cap ranks, so making Day 7 would repeat a topic from topics.md. I ticked Day 7 as covered by that Reel and made Day 8: SEBI and how it protects investors.
The angle is something a beginner can use today. SEBI's own complaint portal says grievances emailed to SEBI aren't attended to. The right route is to complain to the broker or company first, then go to SCORES, with a 15-day window to ask for a review. The Reel also covers checking SEBI's list of registered brokers and advisers before trusting anyone with advice.
I left out a possible news angle, SEBI's KYC changes said to take effect 24 Dec 2026. Only a secondary article (indiaipo.in, citing CNBC TV18) could be read. The SEBI circular PDF wouldn't extract, so the details weren't verified.

## Hooks (hookscore.py)
- 80.0 · Negative Command · "Stop emailing SEBI about your broker. SEBI ignores those. Use SCORES." (on screen: "✉️ Email SEBI? No." / "Use SCORES") ← used
- 82.3 · The Statistic · "5,029 brokers in India, and one mistake could cost you. SEBI watches them all." (on screen: "5,029 brokers"). Rejected: 15 words, over the 12-word limit.
- 36.4 · The Callout · "New investors, this is the market watchdog you've been ignoring." (on screen: "The watchdog")
- Tried along the way: "Stop emailing SEBI about your broker. It won't be read. Use SCORES." (85.6). Rejected because "won't be read" overstates the source, which says "will not be attended to / entertained". "SEBI says it won't act on it." scored 53.0.
- The last 4 Reels used The Verbatim Question, Nobody Tells You, The Superlative and Contrarian Flip. Negative Command was last used on 18 Dec.

## Sources (read this run)
- SEBI, About SEBI: https://www.sebi.gov.in/about-sebi.html. It was constituted as a non-statutory body on 12 April 1988. It became a statutory body in 1992, and the SEBI Act, 1992 came into force on 30 January 1992. Its purpose: "to protect the interests of investors in securities and to promote the development of, and to regulate the securities market".
- SEBI SCORES portal: https://scores.sebi.gov.in/. SCORES is "SEBI Complaint Redressal System", an online grievance platform against SEBI-regulated entities. Investors "shall first take up their grievances for redressal with the entity concerned". Complainants can track the status. They can seek a review "within 15 days from date of receipt of ATR from the Entity". "Any Grievance sent through email to any of the SEBI e-mail addresses will not be attended to / entertained."
- SEBI Recognised Intermediaries: https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes (linked from https://www.sebi.gov.in/intermediaries.html). It has a search for intermediaries. Counts: Registered Stock Brokers in equity segment 5029, Investment Adviser 1126, updated Dec 21, 2026.
- For choosing the topic only (no fact in the video): Business Standard live blog 22 Dec: https://business-standard.com/markets/news/stock-market-live-december-22-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-olectra-greentech-share-price-ipo-today-126122200077_1.html
- All SEBI pages were read with WebFetch (through a fetch subagent).

## Unsure of
- "SEBI ignores those" is a plain-English version of "will not be attended to / entertained". The caption gives the closer wording.
- "5,029 stock brokers" is SEBI's count for the equity segment. On screen it shows as "Stock brokers 5,029" with "SEBI list, 21 Dec".
- I didn't test the search on the intermediaries page myself. It says "Search any Intermediaries across all types", which is what "search their name on SEBI's website" refers to.
- "India's market regulator" paraphrases SEBI's stated purpose ("to regulate the securities market").

## Humanize (ig-human)
- Caption + on-screen text + subtitles: 75.3 PASS, both before and after. Slop density 100, fingerprint 100. The one flag (emoji bullet) is the standard "🤖 AI-generated explainer." line, so I kept it. I ignored humanize's change of "sebi.gov.in" to "Sebi.gov.in".
- Voice: 67.2 REVIEW, both before and after (burstiness). Slop density 100, fingerprint 100. No changes.
- Subtitles are word for word the voice lines.

## Render
- Voice: Edge en-IN-PrabhatNeural. The first make.mjs run failed with ConnectionClosedBeforeAudio. The second run worked end to end, with Remotion completing too. 112 spoken words, 55.3 s, 1080x1920.

## Frames
- Checked 8 frames (2.5, 9, 16, 24, 32, 41, 49, 54.5 s). frame-1 is the hook (2.5 s), frame-2 is "15 days" (41 s), frame-3 is the end card (54.5 s). All text sits inside the boxes, nothing is cut off, subtitles are readable and clear of the boxes, and the disclaimer shows on the end card. No re-render.

## Final check
- Every number in the video and caption is in a source read this run? Yes: 1992, 5,029, 1,126, 21 Dec (list update date) and 15 days all come from SEBI pages. "Day 8/9" is the series number.
- No buy/sell/hold call, tip or prediction? Yes, none. The Reel is about the regulator, checking registration and the complaint process.
- Hook scores 70+ and lands in the first 2 seconds? Yes: 80.0, and it's the first line of scene 1.
- Frames checked: nothing cut off, subtitles readable, disclaimer visible? Yes.
- Topic not in agent/topics.md? Yes (no SEBI or complaints entry).

status: posted 2026-12-22

youtube: https://youtube.com/shorts/yvr-i5-hDrI
instagram: not connected (video in output/ for manual posting)
