# Bazaar Buzz — Launch Posts: How to Upload

There are 9 carousel posts, one folder each. Every folder has `slide-1.png … slide-N.png` plus `caption.txt`.

## Posting order

Post them **in number order (01 → 09)**. Instagram shows the newest post first, so **09 Welcome** ends up top-left on your grid, where new visitors see it first.

| # | Folder | Topic | Slides |
|---|---|---|---|
| 1 | `01-market-hours` | When is the market open? | 5 |
| 2 | `02-sensex-vs-nifty` | Sensex vs Nifty 50 | 5 |
| 3 | `03-candlestick` | How to read a candlestick | 5 |
| 4 | `04-who-is-sebi` | Who is SEBI? | 5 |
| 5 | `05-cpi-inflation` | What is CPI inflation? | 5 |
| 6 | `06-repo-rate` | Repo rate explained | 5 |
| 7 | `07-gmp-not-guarantee` | IPO GMP is not a guarantee | 5 |
| 8 | `08-how-ipo-works` | How an IPO works | 6 |
| 9 | `09-welcome` | Welcome to Bazaar Buzz | 5 |

**When:** You can post all 9 in one go today, so the page looks complete before you start promoting it. Leave a few minutes between posts.
After that, aim for **1–2 posts a day**. Good times for Indian finance audiences are usually **8–9 AM** and **7–9 PM**.

## How to upload each one (phone)

1. AirDrop the folder's PNGs to your iPhone, or open this folder in iCloud Drive or Google Drive on your phone and save them to Photos.
2. In Instagram, tap **+** → **Post** → **Select multiple**, then pick the slides **in order** (1, 2, 3…).
3. Keep the crop at **4:5 (portrait)**, so the slides fill the screen. Don't crop to a square.
4. Paste the text from `caption.txt` as the caption.
5. Before sharing, open **Advanced settings** and switch on **"AI label"**, since these were made with AI.
6. Tap **Share**.

## Before you post: quick fact check

Everything here is evergreen, so it won't go out of date. Still, read each post once, because you're the one responsible for what the page says. The sources are listed in each caption.

## Re-making the slides

To change any wording, edit `content.py`, then run:

```bash
python3 posts/render.py
```
