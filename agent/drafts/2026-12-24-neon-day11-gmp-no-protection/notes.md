# Day 11: GMP (grey market premium) and why it has zero SEBI protection

Run: 2026-12-24 morning (Thursday; scheduled 9:00, started 11:12 IST). This is an explainer because there was no big news. The last close (23 Dec, Business Standard) was Sensex +133.77 (0.16%) at 82,965.33 and Nifty 50 +60.80 (0.24%) at 25,526, in a quiet holiday week. There was no RBI or SEBI decision and no Budget.

## Topic and why
Day 10 (how to apply for an IPO) was already covered by the 17 Dec Reel, as the 23 Dec log said, so it is ticked as covered and this run makes Day 11, "GMP and why it's no guarantee". The angle is SEBI's 23 Nov 2026 advisory. Beginners hear "GMP" every IPO week, but few know these deals sit outside the exchange, carry no settlement guarantee, and get no exchange grievance redressal or Smart ODR if they go wrong. No live GMP figures are shown for any IPO. SEBI asks intermediaries not to publish them, and they come only from unofficial aggregator sites that disagree with each other.

## Hooks (hookscore.py)
- 81.4 · Nobody Tells You · "Nobody tells you GMP deals get zero SEBI protection." (on screen: "GMP DEALS GET / ZERO / SEBI PROTECTION") ← used
- 37.8 · The Verbatim Question · "\"What's the GMP?\" SEBI says that IPO number is unofficial and unverified." (on screen: "WHAT'S THE GMP?")
- 45.8 · Permission · "You don't need the GMP to judge your IPO. SEBI says ignore it." (on screen: "YOU DON'T NEED GMP")
- First version of the winner: "Nobody tells you GMP deals get zero protection from SEBI if things go wrong." It scored 79.3 but ran 14 words (weakest: LENGTH), so I cut it to 8 words and it scored 81.4.
- The last 4 Reels used The Superlative, Contrarian Flip, Negative Command and The Statistic. Nobody Tells You was last used on 20 Dec.

## Sources (read this run)
- SEBI press release, "Advisory Regarding Unregulated Pre-listing Premium often called as Grey Market Premium (GMP) for Upcoming Initial Public Offers (IPOs)", 23 Nov 2026: https://www.sebi.gov.in/media-and-notifications/press-releases/nov-2026/advisory-regarding-unregulated-pre-listing-premium-often-called-as-grey-market-premium-gmp-for-upcoming-initial-public-offers-ipos-_105942.html . I read the full PDF (https://www.sebi.gov.in/sebi_data/attachdocs/nov-2026/1795441481174.pdf) in the built-in browser. It says the figures are "unofficial, unverified, and unregulated", traded "before they are formally listed", "executed outside the exchange framework", with "no settlement guarantee or investor protection". Investors should "Not treat GMP as an indicator of listing price or expected returns" and "Transact in IPOs exclusively through SEBI-registered intermediaries and authorized platforms". Intermediaries and market participants are told to "refrain from publishing, displaying, or broadcasting GMP figures". If a dispute comes up, there are no investor protection benefits under SEBI or exchange jurisdiction, and no exchange grievance redressal or ODR portal (smartodr.in).
- newsonair.gov.in, 23 Nov 2026 (via a fetch agent): its report matches the release.
- For the market check only: Business Standard close, 23 Dec: https://www.business-standard.com/markets/news/stock-market-live-december-23-nse-bse-sensex-today-nifty50-gift-nifty-sagar-defence-engineering-ipo-today-126122300081_1.html

## Unsure of
- The PDF's PR number reads "75/2026", but the web page says "PR No.: 76/2026". The Reel doesn't use either number.
- "Zero SEBI protection" simplifies the release's "none of the following regulatory recourses will be available: investor protection benefits under SEBI or Stock Exchange jurisdiction..." I think it's fair.
- In the voice, "registered firms and market players" is plain English for "SEBI-registered intermediaries and market participants". "SEBI registered brokers and authorised platforms" puts "intermediaries" as brokers, which is what beginners use. The caption uses SEBI's exact terms.
- "It's the extra price people quote for IPO shares before they list" paraphrases SEBI's "pre-listing premium ... at which shares are supposedly traded before they are formally listed".

## Humanize (ig-human)
- Caption, on-screen text and subtitles: 73.6 REVIEW both before and after. Slop density 100, fingerprint 100. The one flag (emoji bullet) is the standard "🤖 AI-generated explainer." line, kept as in earlier Reels.
- Voice: 65.9 REVIEW both before and after (burstiness). Slop density 100, fingerprint 100. No changes.
- Subtitles match the voice lines word for word: 112 words, and the longest scene is 21.

## Render
- Voice: Edge en-IN-PrabhatNeural, first try both times. make.mjs rendered without timeouts. The video is 51.9 s at 1080x1920.
- I re-rendered once. Scene 2's 🌫️ (fog) emoji came out as a blurry grey square, so I swapped it for 💸.

## Frames
- On the first render I checked 9 frames (2, 8, 14, 20, 27, 30.5, 34, 41, 50.9 s). All text sat inside its boxes, nothing was cut off, the subtitles were readable and clear of the boxes, and the disclaimer showed in the last scene. The only fault was the emoji.
- After the re-render: frame-1 is the hook (2 s), frame-2 is "Grey market premium" with 💸 (7 s), and frame-3 is the end card with the disclaimer (50.9 s). All OK.

## Final check
- Every number in the video and caption comes from a source I read this run? Yes. The only figures are the 23 Nov 2026 date (SEBI release) and "Day 11" (the series number). "Zero" is the protection claim, also from the release.
- No buy/sell/hold call, tip or prediction? Yes, none. No IPO is named, and no GMP figure is shown. The one piece of advice is SEBI's own: deal through registered intermediaries.
- The hook scores 70+ and lands in the first 2 seconds? Yes. It scores 81.4, is the whole first scene, and "ZERO" shows at once.
- Frames checked: nothing cut off, subtitles readable, disclaimer visible? Yes.
- Topic not in agent/topics.md? Yes. The IPO Reels so far covered listing returns, how to apply, and fresh issue vs OFS. None covered GMP.

status: posted 2026-12-26 (YouTube; step 0 retry of the 26 Dec morning run)

instagram: not connected (video in output/ for manual posting)
youtube: https://youtube.com/shorts/Nic9WbLFP3c
