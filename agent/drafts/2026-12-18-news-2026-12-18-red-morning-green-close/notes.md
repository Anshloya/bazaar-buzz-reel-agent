# Evening news (18 Dec 2026): red morning, green close. The number in the news is the close

status: posted 2026-12-18
youtube: https://youtube.com/shorts/QdJgxpBrMZY
instagram: not connected (video in output/ for manual posting)

**Topic:** On Friday 18 Dec the Sensex was down 287.45 points (0.34%) at 9:19 AM, swung between losses and gains all day, and closed up 67.85 points (0.08%) at 83,654.40. The Nifty 50 closed up 68.30 points (0.27%) at 25,728.55, and the Nifty PSU Bank index was the best sector (+3.13%). The lesson for beginners: prices move all day, the number in the news is the close, and a red morning isn't the whole day.

**Why:** today's close was flat-ish, with no RBI, SEBI or big IPO news. The most useful beginner angle in the day was the morning fall turning into a green close. It's a different topic from this morning's Reel (the Sensex reshuffle) and isn't in topics.md. Considered and dropped: India VIX (no source read this run gave the 18 Dec VIX level reliably) and BSE Ltd's rise after raising options charges (too niche for beginners).

**Sources (read this run):**
- DSIJ closing bell: https://insights.dsij.in/dsijarticledetail/closing-bell-nifty-50-gains-68-points-sensex-rises-68-points-psu-bank-stocks-rally-313-61084 (close figures, 9:19 AM Sensex -287.45 / -0.34% at 83,299.10, Nifty PSU Bank +3.13%)
- Kotak Neo closing bell: https://www.kotakneo.com/news/market-news/closing-bell-18-december-2026-bse-sensex-and-nifty-50-end-in-the-positive-territory-after-a-volatile-session/ (same close levels; "swung between profit and losses throughout the day"; PSU Bank +3.13%)
- Also read: Punjab Kesari morning report (said "over 350 points" at the open but contradicted itself, so it isn't used). Scanx returned 403.
- NSE market timings page (search result only): the normal session closes at 15:30, but a Nov 2026 NSE FAQ mentions derivatives running to 15:45. So the video never states a closing time. "9:30 AM" appears only in the hook as a figure of speech.

**Unsure / left out:** Point changes are rounded to 68 in the video (67.85 and 68.30). The Nifty close is shown as 25,729 on screen (25,728.55). No intraday high or low, no VIX, no stock names.

**Hooks (ig-reel hookscore):**
- 83.2 STRONG · Negative Command · "Stop judging the market at 9:30 AM. Today proved why." (used; on screen "STOP JUDGING AT 9:30 / TODAY PROVED WHY")
- 59.8 OK · Before And After · "9:19 AM, the Sensex was down 287 points. It still closed green." (weakest: ADDRESS)
- 49.2 WEAK · Mid-Sentence Start · "...and by 3:30, the Sensex that fell 287 points closed green." (weakest: STAKES)
The last 4 Reels used number shock, Nobody Tells You, Contrarian Flip and one unrecorded formula, so Negative Command is new. Loop: the last line repeats "stop judging the market at 9:30".

**ig-human:** text: slop 100, fingerprint 100, human 55.0 (one "emoji bullet" flag = the 🤖 AI-label line, kept on purpose as in earlier Reels). Voice: slop 100, fingerprint 100, human 56.9. The only changes it made were a capital "Points" in a sub-label (kept lowercase) and a trailing newline, so nothing was copied back.

**Video:** 50.2s, 1080x1920, Pop, 111 voice words (max 21 per scene), English subtitles, no music. Voice: Edge en-IN-PrabhatNeural. The first attempt failed (ConnectionClosedBeforeAudio) and the retry worked.
- One fix + re-render: scene 3 first used an `updown` block. Its line went up and then down, with "Close ▲" on the left and "Morning ▼" on the right, so it read as the market falling into the close (the opposite of what happened). I swapped it for a "🎢 Down, then up" box.

**Final checks:**
- Every number in the video and caption is in a source read this run? Yes: 287 points, 0.34%, 9:19 AM, 67.85 / 0.08% / 83,654.40, 68.30 / 0.27% / 25,728.55, PSU Bank 3.13% (DSIJ, with Kotak Neo for the levels and PSU Bank).
- No buy/sell/hold call, tip or prediction anywhere? Yes. "Wait for the close before you judge the day" is about reading the news, not trading. No stock names or targets.
- Hook scores 70+ (83.2) and lands in the first 2 seconds? Yes. It's scene 1, spoken from the start and shown big (frame-1 at 1.5s).
- Frames checked (1.5s, 9s, 16s after the fix, 23s, 31s, 38s, 49.5s): nothing cut off, subtitles readable and clear of the boxes, disclaimer visible at the end? Yes.
- Topic not in topics.md? Yes.
