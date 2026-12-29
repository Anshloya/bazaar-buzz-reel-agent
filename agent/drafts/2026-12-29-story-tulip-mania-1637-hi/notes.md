# Tulip mania, Holland 1637 (Money Story, Hindi)

status: held (image generator hung: Z-Image Turbo made s1, then hung at 0% CPU on s2 three times, 20-30 min each, even after quitting Voicebox; no video rendered, nothing posted)

## Topic and why
29 Dec morning run, second video of the day (IndusInd was the first). Alternation says "other story" after the IndusInd bank scam. Next unticked other story was Ketan Parekh: skipped again because the sources still disagree (Wikipedia gives an arrest on 30 March 2001, the Madhavpura bank article says August 2004; conviction dated 2012 vs 2014; Business Standard 403, The Hindu and India Today refused automated reads). So the next story: Tulip mania.

Note: the scheduled task prompt still says "English only, explainer Reel", but AGENT.md (updated 29 Dec) says Hindi Money Stories, so AGENT.md was followed.

## Hooks (hookscore, on English translations)
- 81.6 STRONG · Someone Else's Result · "In 1637, one flower cost 16 years of salary. You'd have bought it." → Hindi: "1637 में, एक फूल की कीमत थी... एक कारीगर की 16 साल की कमाई। और आप भी खरीद लेते।" (used)
- 81.6 · "A tulip cost 16 years of a craftsman's pay. Would you buy it?" (rejected: same number + "would you" question formula as the Ponzi hook, which is in the last 4)
- 75.7 · "The first market crash in history was over a flower. You'd have bought too." (rejected: "first crash" not in a source read this run)
- 58.2 · "They bought tulips that never existed. Then nobody showed up."

16 years = 5,000 guilders (Goldgar's most expensive receipt, History.com) / about 300 guilders a year for a skilled artisan (Wikipedia; History.com says 300 guilders = what a skilled craftsman earned in a year).

## Sources (read this run)
- https://en.wikipedia.org/wiki/Tulip_mania : peak Feb 1637; artisan ~ƒ300/yr; trades in taverns; windhandel ("air trade"), no bulbs changing hands; contracts changing hands five times at the peak; satire says crisis started 3 Feb in Haarlem when an auctioneer found no buyers; collapse by end of first week of Feb 1637.
- https://www.history.com/articles/tulip-mania-financial-crash-holland (updated 27 May 2025): prices spiked Dec 1636 to Feb 1637; Goldgar's most expensive receipts 5,000 guilders, "the going rate for a nice house in 1637"; 300 guilders = a skilled craftsman's year; she found no individual who went bankrupt after the crash.

## Humanize
Caption (English translation): 74.1 PASS, slop density 100, fingerprint 100. Voice lines: 65.4 REVIEW (burstiness only), slop density 100, fingerprint 100. Hindi checked by eye: no em dashes, no invisible characters.

## Script
animated/scripts/story-tulip-mania-1637-hi.json: 8 scenes, 119 words, Madhur +15%.
Image s1 (tulip, coins, candle, canal) checked: fine. s2-s8 not made.

## Final check
- Numbers sourced: yes
- No buy/sell call: yes
- Hook 70+: yes (81.6)
- Frames/images checked: NO, video not rendered
- Topic not in topics.md: yes
→ held. Next run: re-run `node make.mjs scripts/story-tulip-mania-1637-hi.json` from animated/ (it keeps s1.png); if Z-Image still hangs, a Mac restart is probably needed.
