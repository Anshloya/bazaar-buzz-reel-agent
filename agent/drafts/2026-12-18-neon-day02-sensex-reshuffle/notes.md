# Day 2 (morning explainer): the Sensex is a list that changes (Shriram Finance in, Trent out on 21 Dec)

status: approved (auto)
instagram: failed 2026-12-18: IG_ACCESS_TOKEN is empty in .env; next run's step 0 retries
youtube: https://youtube.com/shorts/JvGQ0X14d0c

**Topic:** Plan Day 2 ("Sensex vs Nifty: what an index is"). The 17 Dec news Reel already used the "two baskets" angle, so this one teaches a different idea: an index is a list of companies that gets reviewed and updated. Timely hook: from Monday 21 Dec 2026, Shriram Finance replaces Trent in the Sensex. Covers who decides (BSE's index team), how often (twice a year, June and December), what they look at (size counting only shares the public can trade, and trading) and why index funds have to follow.

**Why:** no big market news this morning (no RBI/SEBI decision, no Budget). Searches only found IPOs that had been open since earlier in the week and SEBI *proposals*. The reshuffle takes effect on the next trading day, so it's useful and concrete for a beginner. Not in topics.md.

**Facts and sources (read this run):**
- Shriram Finance replaces Trent in the Sensex from 21 December 2026, announced 20 Nov 2026; Sensex = 30 companies:
  https://www.angelone.in/news/market-updates/bse-sensex-reshuffle-effective-december-21-2026-trent-out-shriram-finance-in
  https://www.freepressjournal.in/business/shriram-finance-to-enter-sensex-trent-to-exit-from-21-december (attributes it to Bloomberg; "Funds tracking the benchmark may buy Shriram Finance shares and sell Trent shares")
  Also seen in search summaries only (not opened): Kotak Neo (403), Ventura, IndMoney, newkerala (names BSE Index Services as announcer).
- Semi-annual reviews, Sensex changes take effect in June and December, free-float market-cap weighting, free float and traded-value tests:
  https://www.bajajbroking.in/share-market-news/nifty-and-sensex-rebalancing-2026-changes-dates-and-eligibility-rules (written ~30 Oct 2026, before the announcement, so it says the December change was not yet confirmed. It doesn't contradict the 20 Nov news.)
- 21 Dec 2026 is a Monday (checked with `date`).

**Unsure / left out:** BSE's own notice and FAQ pages returned 403, so the change rests on two outlets read in full (plus several more in search results). No major outlet from the preferred list (ET, Mint, BS, Moneycontrol) came up, so I used Free Press Journal (citing Bloomberg) and Angel One. Left out the inflow/outflow dollar estimates (not on any page I could read), stock prices, and the 1986/base-year history.

**Hooks (ig-reel):**
- 79.4 STRONG · Contrarian Flip · "Your Sensex is not the same 30 companies forever. Monday proves it." (used; on screen "SENSEX 30 / NOT THE SAME FOREVER / CHANGES ON MONDAY")
- 40.8 WEAK · The Deadline · "The Sensex changes on Monday. One company is out. Who decides?"
- 40.8 WEAK · Mid-Sentence Start · "...and on Monday, Trent leaves the Sensex. Shriram Finance takes its seat."
- First try of the flip ("The Sensex is not the same 30 companies forever...") scored 61.2 (weakest: ADDRESS); adding "Your" got it to 79.4.
Last 4 formulas were number shock, —, —, Nobody Tells You, so Contrarian Flip is new. Loop: "same 30 / forever" returns in the last line ("Same 30? Not forever.").

**ig-human:** text: slop 100, fingerprint 100, human score 62.2 (one "emoji bullet" flag = the 🤖 AI-label line, kept on purpose, same as earlier Reels). Voice: slop 100, fingerprint 100, 62.6. Its only change was capitalising after "...", so nothing was copied back.

**Video:** 37.4s, 1080x1920, Pop, 110 voice words (no scene over 19), English subtitles, no music.
- Voice: **Voicebox** (Edge en-IN-PrabhatNeural timed out on connect). It speaks faster than Edge, which is why it's under 40s even though the word count is in range.
- The Remotion render timed out twice (frames 1024 and 390, different scenes), and passed after I quit Voicebox to free the CPU. I re-ran `npx remotion render` directly with the saved props and wrote the caption file in make.mjs's format.
- One fix + re-render: scene 3 first used an `updown` block, which draws a rising green line next to "Shriram Finance IN" and a falling red line next to "Trent OUT". That could read as a price prediction, so I swapped it for a plain IN/OUT grid. Scene 6's up/down chart names no stock ("Add new one / Drop old one") and stays.

**Final checks:**
- Every number in the video and caption is in a source read this run? Yes (30 companies, 21 December, twice a year / June and December).
- No buy/sell/hold call, tip or prediction anywhere? Yes. No prices or price direction; "funds may buy/sell" describes index funds, sourced.
- Hook scores 70+ (79.4) and lands in the first 2 seconds? Yes, it's scene 1, spoken from the first frame and shown big.
- Frames checked (start, scene 3 after the fix, scene 4, scene 6, end): nothing cut off, subtitles readable, disclaimer visible? Yes.
- Topic not in topics.md? Yes.
