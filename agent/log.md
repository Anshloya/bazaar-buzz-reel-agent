# Agent log

One line per run or review: date · draft · status · notes.

- 2026-12-08 · drafts/2026-12-08-neon-day02-sensex-vs-nifty · pending · test run, 55s, frames OK
- 2026-12-09 · drafts/2026-12-09-neon-day03-demat-vs-trading · pending · Day 3 made because Day 2 still pending; 54s after one re-render (first was 71s); NISM source 404, broker sources only
- 2026-12-16 · Day 2 + Day 3 drafts · on hold · Ansh does not want to post them for now
- 2026-12-16 · drafts/2026-12-08-neon-day02-sensex-vs-nifty · pending · re-rendered with Hinglish subtitles, 44s
- 2026-12-16 · drafts/2026-12-09-neon-day03-demat-vs-trading · pending · re-rendered with Hinglish subtitles, 44s
- 2026-12-16 · ready-to-post/2026-12-16-ipo-returns-en · POSTED · English IPO Reel (Pop, 42s, Edge en-IN-PrabhatNeural), AI label on · https://www.instagram.com/bazaaar.buzz/reel/DhAXEJdtv2j/
- 2026-12-16 · archived all earlier Reels (Day 2, Day 3, IPO returns) to archive/2026-12-16-earlier-reels at Ansh's request; starting fresh
- 2026-12-16 · drafts/2026-12-16-news-2026-12-16-points-vs-percent · pending · new Reel (points vs percent), 45s; edge-tts failed, used Voicebox; render needed --timeout
- 2026-12-16: news-2026-12-16-points-vs-percent approved in chat; waiting for IG token to post
- 2026-12-17 · YOUTUBE SHORT POSTED · ipo-returns-en · https://youtube.com/shorts/jMNn6wSYNJw (channel @bazaaarbuzz; banner + picture published)
- 2026-12-17 · drafts/2026-12-17-ipo-how-to-apply-en · pending · English Pop Reel, 52s, Edge Prabhat; follow-up promised by the IPO returns Reel
- 2026-12-17: Ansh asked for English-only videos. Switched voice to Edge en-IN-PrabhatNeural, rewrote AGENT.md rules, re-made news-2026-12-16-points-vs-percent in English (54s); draft back to pending
- 2026-12-17: English news-2026-12-16-points-vs-percent approved; waiting for IG token to post
- 2026-12-17 · agent/drafts/2026-12-16-news-2026-12-16-points-vs-percent · youtube FAILED · YouTube is not connected: set YT_CLIENT_ID and YT_CLIENT_SECRET in .env, then run `node agent/youtube.mjs auth`.
- 2026-12-17 · agent/drafts/2026-12-16-news-2026-12-16-points-vs-percent · youtube posted (via YouTube Studio in browser) · https://youtube.com/shorts/hr2SGhh_XNA
- 2026-12-17 · evening step 0: Instagram retry of news-2026-12-16-points-vs-percent FAILED: IG_ACCESS_TOKEN is empty in .env
- 2026-12-17 · drafts/2026-12-17-news-2026-12-17-sensex-vs-nifty-split · approved (auto) · youtube posted (YouTube Studio) https://youtube.com/shorts/tRdfd7SeNuI · instagram FAILED: IG_ACCESS_TOKEN empty in .env · 56s, Edge Prabhat, hook 81.6; one re-render (scene 2 overlap)
- 2026-12-17 · drafts/2026-12-17-ipo-how-to-apply-en · POSTED · Instagram https://www.instagram.com/bazaaar.buzz/reel/DhDUCpvhhTd/ · YouTube https://youtube.com/shorts/rHSq0ORL0GA · posted from Chrome (bazaaar.buzz now signed in there), 9:16, AI label on
- 2026-12-18 · morning step 0: post.mjs --all stopped at once: IG_ACCESS_TOKEN still empty in .env (Instagram API posting blocked; news-2026-12-16-points-vs-percent and news-2026-12-17-sensex-vs-nifty-split still not on Instagram)
- 2026-12-18 · drafts/2026-12-18-neon-day02-sensex-reshuffle · approved (auto) · youtube posted (YouTube Studio) https://youtube.com/shorts/JvGQ0X14d0c · instagram FAILED: IG_ACCESS_TOKEN empty in .env · 37s; Edge timed out so Voicebox; Remotion render timed out twice until Voicebox was quit; one re-render (scene 3 up/down chart next to stock names looked like a price call, swapped for an IN/OUT grid); hook 79.4 Contrarian Flip
- 2026-12-18 · evening step 0: post.mjs --all stopped at once: IG_ACCESS_TOKEN empty in .env (Instagram not connected, as POSTING.md now expects)
- 2026-12-18 · drafts/2026-12-18-news-2026-12-18-red-morning-green-close · posted · youtube (YouTube Studio) https://youtube.com/shorts/QdJgxpBrMZY · instagram not connected (video in output/) · 50s, Edge Prabhat (first try ConnectionClosedBeforeAudio, retry OK), hook 83.2 Negative Command; one re-render (scene 3 up/down chart read as falling into the close, swapped for a "Down, then up" box)
- 2026-12-19 · morning step 0: post.mjs --all stopped at once: IG_ACCESS_TOKEN empty in .env (Instagram not connected, as POSTING.md expects)
- 2026-12-19 · drafts/2026-12-19-neon-day03-demat-vs-trading · posted · youtube (YouTube Studio) https://youtube.com/shorts/Xi5OUnYZ6HY · instagram not connected (video in output/) · 43s, Edge Prabhat first try, hook 93.8 If This, Then Watch; no re-render; Saturday, no big news so series day
- 2026-12-20 · morning step 0: post.mjs --all stopped at once: IG_ACCESS_TOKEN empty in .env (Instagram not connected, as POSTING.md expects)
- 2026-12-20 · drafts/2026-12-20-neon-day04-broker-order-match · posted · youtube (YouTube Studio) https://youtube.com/shorts/M-5xjf2UATU · instagram not connected (video in output/) · 46s, Edge Prabhat first try, hook 80.8 The Verbatim Question; Sunday, no big news so series day; Remotion timed out twice (frames 364, 634), rendered on third try with --concurrency=1; reused an unlogged Day 4 script from 19 Dec evening but re-sourced every fact from NSE pages this run
- 2026-12-20 · evening step 0: post.mjs --all stopped at once: IG_ACCESS_TOKEN empty in .env (Instagram not connected, as POSTING.md expects)
- 2026-12-20 · drafts/2026-12-20-neon-day05-market-timings · posted · youtube (YouTube Studio) https://youtube.com/shorts/b-6w9daNEOk · instagram not connected (video in output/) · 54s, Edge Prabhat first try, hook 82.3 Nobody Tells You; Sunday evening, no fresh news so series day 5 as the explainer; facts from NSE Market Timings (updated 7 Dec 2026) + Pre-Open pages, read in the built-in browser (WebFetch timed out on NSE); no re-render
- 2026-12-21 · morning step 0: post.mjs --all stopped at once: IG_ACCESS_TOKEN empty in .env (Instagram not connected, as POSTING.md expects)
- 2026-12-21 · drafts/2026-12-21-neon-day06-bull-vs-bear · posted · youtube (YouTube Studio) https://youtube.com/shorts/VaM1I3Jjp4A · instagram not connected (video in output/) · 55s; Edge Prabhat failed once (IncompleteAudio), OK on retry; make.mjs Remotion timed out at frame 748, rendered directly with --concurrency=1 --timeout=300000; one re-render (big numbers "-59.85%" and "63 days" cut off at default 330px, set fontSize 200/240); hook 81.6 The Superlative; Monday, no big news (Sensex -300 early) so series day; all facts from one NISM page read in the browser
- 2026-12-21 · evening step 0: post.mjs --all stopped at once: IG_ACCESS_TOKEN empty in .env (Instagram not connected, as POSTING.md expects)
- 2026-12-21 · drafts/2026-12-21-news-2026-12-21-nifty-vs-midcaps · posted · youtube (YouTube Studio) https://youtube.com/shorts/aDLNOnueeE4 · instagram not connected (video in output/) · 57s; Edge Prabhat failed twice (TimeoutError, IncompleteAudio), OK on third try; make.mjs Remotion timed out at frame 259, rendered directly with --concurrency=1 --timeout=300000; first git push of the 36 MB video hung 20 min (postBuffer error) but had landed on GitHub; hook 84.4 Contrarian Flip; facts from Business Standard + Kotak Neo closes and SEBI 2017 circular PDF; no re-render
