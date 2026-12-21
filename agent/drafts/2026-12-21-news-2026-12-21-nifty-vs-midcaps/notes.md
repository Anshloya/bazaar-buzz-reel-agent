# News, 21 Dec: Nifty -0.65%, midcaps -1.29% (large cap vs midcap vs small cap)

Run: 2026-12-21 evening (Monday, after the close). This is a news Reel. This morning's Reel was Day 6, bull vs bear.

## Topic and why
Today the Sensex fell 376.58 points (-0.45%) to 83,277.82 and the Nifty 50 fell 166 points (-0.65%) to 25,562.55. The broader market fell harder: the Nifty Midcap 100 lost 1.29%, almost double the Nifty, and Nifty PSU Bank was the worst sector at -4.30%. The beginner lesson: the headline index tracks only big companies, so it may not be "your" number. I explained SEBI's large/mid/small cap ranks, with today's numbers as the proof. This isn't in topics.md. The closest entries are "Sensex vs Nifty" and "points vs percent", and this is a different idea.

## Hooks (hookscore.py)
- 84.4 · Contrarian Flip · "The market fell 0.65% today? Not if you own midcaps." (on screen: "Nifty 50, 21 Dec / -0.65% / Was that your day?") ← used
- 50.6 · Head To Head · "Nifty fell 0.65% today. Midcaps fell 1.29%. Same market?" (on screen: "-0.65% vs -1.29%")
- 48.6 · The Callout · "Own smaller companies? Today's Nifty number wasn't your number." (on screen: "Not your number")
The last 4 Reels used The Superlative, Nobody Tells You, The Verbatim Question and If This, Then Watch. Contrarian Flip was last used on 18 Dec, so it's allowed.

## Sources (read this run, in the built-in browser)
- Business Standard, "Stock Market Close: Sensex drops 377 pts, Nifty settles at 25,563; PSU Bank index plunges 4%", last updated 21 Dec 2026, 3:54 PM IST: https://www.business-standard.com/markets/news/stock-market-live-december-21-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-ipo-today-126122100053_1.html
  - Sensex -376.58 (-0.45%) to 83,277.82; Nifty50 -166 (-0.65%) to 25,562.55; Nifty MidCap 100 -1.29%, SmallCap 100 -0.91%; "Nifty PSU Bank declined the most"; headline "PSU Bank index plunges 4%"
- Kotak Neo, "Closing Bell, 21 December 2026: Domestic and Global Headwinds Pull Down BSE Sensex and Nifty 50 in Today's Trade", 21 Dec 2026, 4:23 PM IST (cites NSE Indices): https://www.kotakneo.com/news/market-news/closing-bell-21-december-2026-domestic-and-global-headwinds-pull-down-bse-sensex-and-nifty-50-in-todays-trade/
  - the same closes; Nifty Midcap 100 -1.29%; Nifty PSU Bank -4.30% (listed first among the decliners)
- SEBI circular SEBI/HO/IMD/DF3/CIR/P/2017/114, "Categorization and Rationalization of Mutual Fund Schemes", 6 Oct 2017: https://www.sebi.gov.in/legal/circulars/oct-2017/categorization-and-rationalization-of-mutual-fund-schemes_36199.html (PDF https://www.sebi.gov.in/sebi_data/attachdocs/oct-2017/1509103633344.pdf, para 7)
  - Large Cap: 1st-100th company by full market capitalization; Mid Cap: 101st-250th; Small Cap: 251st onwards

## Unsure of
- A web search result said SEBI's mutual fund categorisation circulars were revised in 2026 but still use the same cap definitions, and that a 151-300 mid cap band was proposed some time ago. I couldn't confirm a change on SEBI's site, so the video and caption say "SEBI rule, 2017" and give only what that circular says.
- "Total market value" in the voice is plain English for SEBI's "full market capitalization".
- "The Nifty 50 tracks only big companies" is general knowledge (it's a large-cap index). I didn't claim that its 50 companies are exactly SEBI's top 100.
- "About 4 percent" for PSU Bank: Kotak Neo says -4.30%, Business Standard's headline says 4%.
- I left out the analysts' views on support levels and what's next, because they're predictions.

## Humanize (ig-human)
- Caption + on-screen text + subtitles: 73.4 REVIEW, both before and after. Slop density 100, fingerprint 100. The only flag is an emoji bullet, which is the standard "🤖 AI-generated explainer." line, so I kept it.
- Voice: 62.9 REVIEW, both before and after (burstiness lowest). Slop density 100, fingerprint 100. The only suggested change was capitalising after the deliberate "..." pause, and I kept that pause as is.
- Subtitles are word for word the voice lines. Word counts match in every scene ("percent" is spelled out).

## Render
- 118 spoken words (scenes: 11/16/19/19/17/19/17), 57.0 s, 1080x1920.
- Voice: Edge en-IN-PrabhatNeural. The first try failed (TimeoutError) and the second failed on scene 7 (IncompleteAudio). The third got all 7 lines, but Remotion timed out at frame 259. I rendered the same props directly with `npx remotion render ... Pop --concurrency=1 --timeout=300000` (the fix from 20/21 Dec) and wrote out/<id>-caption.txt the same way make.mjs does.

## Frames
- frame-1 (hook, 2.5 s), frame-2 (SEBI cap grid, 18 s), frame-3 (end card, 55.5 s). I also checked 9, 30, 41 and 49 s. All text sits inside the boxes, nothing is cut off, the subtitles are readable under the boxes and don't overlap them, and the disclaimer shows on the end card. No re-render needed.

## Final check
- Every number in the video and caption is in a source read this run? Yes. 0.65%, 25,562.55, 1.29%, about 4% (4.30%) and 21 Dec come from Business Standard and Kotak Neo. 100, 101-250, 251+ and 2017 come from the SEBI circular. "Nifty 50" and "Midcap 100" are index names. "Almost double" is 1.29 / 0.65 = 1.98.
- No buy/sell/hold call, tip or prediction anywhere? Yes, none. "Check what you own" means compare the headline number with your own holdings. It isn't a trade call. I left out all the analysts' outlook lines.
- Hook scores 70+ and lands in the first 2 seconds? Yes: 84.4, and scene 1 opens with it, with "-0.65%" big on screen.
- Frames checked: nothing cut off, subtitles readable, disclaimer visible? Yes.
- Topic not in agent/topics.md? Yes.

status: posted 2026-12-21

youtube: https://youtube.com/shorts/aDLNOnueeE4
instagram: not connected (video in output/ for manual posting)
