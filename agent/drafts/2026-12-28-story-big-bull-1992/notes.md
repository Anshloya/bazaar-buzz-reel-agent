# 2026-12-28 morning · story-big-bull-1992 (MONEY STORIES)

## Topic
The 1992 "Big Bull" securities scam: ACC from ₹200 (1991) to nearly ₹9,000 in three months; banks paid crores against bank receipts (BRs), many of them fake; Sensex about 2,000 (Jan 1992) to 4,467 (April); exposed by Sucheta Dalal in The Times of India on 23 April 1992; banks left holding about ₹4,000 crore of worthless receipts; Sensex down to 2,529 by August; the broker died in 2001 aged 47 with cases still pending. Lesson: when a share doubles overnight, ask where the money came from.

## Why this story
Morning run, Monday 28 Dec (started 09:10 IST, before the open). stories.md says this one was already made and checked on 27 Dec but not posted, and the next morning run should file and post it. I re-checked it this run instead of posting it as it was, and changed it before posting:
- Its "4,500 to 2,500" Sensex figures weren't in any source I read. Business Today gives 4,467 (April) and 2,529 (August), so the Reel now uses those.
- Its "₹5,000 crore" appears only in Wikipedia's scam article. Wikipedia's Harshad Mehta article says ₹30,000 crore and the Tribune says "over Rs 4,000 crore". Wikipedia (both articles) and the Tribune agree on about ₹4,000 crore as what the banks were swindled out of, so the Reel uses that.
- Its old hook ("...Then you lost it all") wasn't accurate and had no hook notes, so I rewrote and re-scored it.
- Its old last line said "still facing trial", but he had been convicted in 1999 (Bombay High Court). The new line says "with cases still pending" (Business Today: 27 cases pending; Wikipedia: several litigations pending).

## Hooks (hookscore.py)
Final round (same set):
1. Before And After, On Screen: "Your share hits 9,000 from 200. Then banks lose 4,000 crore." → **80.8 (WINNER)**, on screen "₹200 TO ₹9,000"
2. The Superlative: "You've never seen a bull run like 1992. It ran on fake receipts." → 75.0
3. The Superlative: "1992's biggest bull run? Paid for with fake bank receipts. Not cash." → 64.8
Earlier rounds: Someone Else's Result / Mid-Sentence Start / The Statistic versions scored 35–69 (weak on STAKES and ADDRESS); rewrote with "your" and a loss word.
This formula wasn't used by any of the last 4 Reels (Cost Confession, The Callout, Wrong Way Right Way, Contrarian Flip).

## Sources (read this run)
- Wikipedia, "Harshad Mehta": https://en.wikipedia.org/wiki/Harshad_Mehta: ACC "trading in 1991 for ₹200/share, skyrocketing to nearly ₹9,000 in just 3 months"; nickname "Big Bull" (1990–91); bank receipts "uncollateralised"; "On 23 April 1992, journalist Sucheta Dalal exposed illegal methods in a column in The Times of India"; banking system "swindled out of ₹40 billion" (₹4,000 crore); died 31 December 2001 at age 47; "many litigations still pending".
- Wikipedia, "1992 Indian stock market scam": https://en.wikipedia.org/wiki/1992_Indian_stock_market_scam: fake BRs not backed by government securities; banks gave money "assuming that they were lending against government securities"; "swindled of a whopping ₹4,000 crore"; 1999 conviction; died 2001 with several litigations pending.
- Business Today, "1992: The Securities Scam": https://businesstoday.in/bt/story/year-1992-round-up/1/11663.html: "The BSE Sensex rose from around 2,000 points in January 1992 to 4,467 points in April that year." "The Sensex tanked to 2,529 points in August". "Mehta died in a hospital with 27 cases still pending against him."
- The Tribune, "Harshad Mehta: The Big Bull of Dalal Street" (31 Dec 2024): https://www.tribuneindia.com/news/anniversary/harshad-mehta-the-big-bull-of-dalal-street/amp: ACC "traded at Rs 200, soared to Rs 9,000 within months"; "estimated at over Rs 4,000 crore"; Sucheta Dalal exposé in April 1992 in The Times of India; died December 31, 2001 in judicial custody.
- Failed (not used): Business Standard (403), ThePrint (bot check).

## Unsure / choices
- Scam size differs a lot between sources (₹500 cr, over ₹1,000 cr deployed, ₹3,500 cr, ₹4,000 cr, ₹5,000 cr, ₹30,000 cr). I used "about ₹4,000 crore" only as the banks' loss on worthless receipts, the figure two separate sources agree on.
- "Your share hits..." is a dramatised second-person hook. The next scene names ACC and 1991 straight away.
- Real people: the broker is never named (only "a Bombay stockbroker" / "he"). Sucheta Dalal is named as the journalist (public fact from both sources). No faces of real people: the silhouette in s2 is from behind, and s7 is a back view on a street.

## Humanize (ig-human)
- Text (caption + subtitles + titles): 56.8 → 62.3. SLOP 0 stock terms, FINGERPRINT 100. Fixed both flags: the → arrow in the title (now "₹200 TO ₹9,000") and the "Follow for more" closer (now "A new true money story every day on @bazaaar.buzz."). Ignored its capitalising after "..." (deliberate pauses).
- Voice: 56.9 → 56.9. SLOP 0, FINGERPRINT 100, no changes.

## Render
- 56.6 s, 127 voice words, 7 scenes. Voice: Edge en-US-ChristopherNeural +4% (first try).
- Images: s2–s5 and s7 are reused from the 27 Dec Big Bull render. The old s1 had garbled sign text ("BOWLBAL") and the old s6 had a garbled board and 1990s-wrong computer monitors. I tried to regenerate them, but Z-Image Turbo hung on the GPU twice (40+ min each, waiting on Metal; it hung again even after quitting Voicebox). So I cropped the garbled parts out instead (s1: top cut, digits only; s6: lower half, chairs and papers) and kept the original prompts in the script.
- make.mjs: Remotion timed out at frame 943, so I rendered directly with `--concurrency=1 --timeout=300000` (OK) and wrote the caption file from the script.
- Audio: mean -19.6 dB, max -3.3 dB.

## Final check
- Every number in the video and caption is in a source read this run? YES (₹200, ₹9,000, three months, 1991: Wikipedia + Tribune; 2,000 / 4,467 / 2,529 / August: Business Today; 23 April 1992: Wikipedia; ₹4,000 crore: Wikipedia + Tribune; 2001, 47: Wikipedia; cases pending: Wikipedia + Business Today).
- No buy/sell/hold call, tip or prediction? YES (the lesson is "ask where the money came from").
- Hook scores 70+ and lands in the first 2 seconds? YES (80.8; "₹9,000 FROM ₹200" is on screen at 1.5 s).
- Frames and all images checked: no real person's face, nothing cut off, captions readable, disclaimer visible? YES (8 frames across all scenes checked. The s3 receipt has a tiny blurred header that isn't readable. The s4 brokers are generic AI faces, not real people).
- Topic not in agent/topics.md? YES (Satyam is the only Money Story posted. The Big Bull was made on 27 Dec but never posted or logged).

status: posted 2026-12-28
instagram: not connected (video in output/ for manual posting)
youtube: https://youtube.com/shorts/OzZyZrmjSQA
