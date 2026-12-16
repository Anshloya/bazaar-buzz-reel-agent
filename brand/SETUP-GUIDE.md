# Bazaar Buzz — Instagram Setup Guide

Everything you need to create the page, in order. Files are in this `brand/` folder.

---

## 1. Name & handle

| Field | Value | Notes |
|---|---|---|
| **Username (handle)** | `@bazaaar.buzz` (three a's) | `@bazaarbuzz` and `@bazaar.buzz` were taken |
| **Name field** | `Bazaar Buzz \| Share Market` | 26 chars (limit 30). The Name field is searchable, so "Share Market" helps people find you. Instagram only lets you change it twice in 14 days, so set it once. |

**Why "Bazaar Buzz":** *Bazaar* is how most Indians say "the market" (share bazaar), and *Buzz* says news and what everyone's talking about. It's catchy, alliterative and works in Hindi and English. A web search found no existing finance page using it.
I deliberately **avoided "Nifty" and "Sensex"** in the name because they're trademarks of NSE Indices and BSE.

**Other names considered:** Chart Chai · Rupee Radar · Arth Daily · Market Mitra · Dalal Daily.

---

## 2. Profile picture

Upload **`png/pfp-b-megaphone.png`** (chosen): a megaphone shouting out a rising green chart, meaning market news announced loud and clear. Backups: `png/pfp-c-rupee-bubble.png`, `png/pfp-a-b-waves.png`.
All are 1080×1080 and designed to stay readable when Instagram crops them to a small circle.

## 3. Bio (fits the 150-character limit)

```
📈 Indian stock market, made simple
🔔 IPOs • RBI • SEBI • Budget • News
🎙️ AI explainers in 60 sec
⚠️ Education only. Not SEBI-registered. No tips
```

Keep the last line. It protects you under SEBI's finfluencer rules and tells people up front what the page is.

**Link:** Leave it empty for now. Later, add a Telegram/WhatsApp channel or a simple link page.

---

## 4. Brand style (all future videos will follow this)

| Use | Colour | Hex |
|---|---|---|
| Background | Navy | `#0A1A33` |
| Cards / panels | Ink | `#12284D` |
| Gains / positive | Green | `#16C784` |
| Highlight / accent | Saffron | `#FF9F1C` |
| Losses / negative | Red | `#EA3943` |
| Text | Off-white | `#F5F7FA` |

**Font:** Avenir Next (bold for headlines). **Tone:** calm, factual, no hype, never "buy this".

---

## 5. Step-by-step: create the account (you do this; I can't enter passwords)

1. **Create the account.** Use a new email address just for this page (e.g. a new Gmail) instead of your personal one. Set the username to `@bazaaar.buzz`.
2. **Profile.** Go to Edit profile and set the name, bio and profile picture from above.
3. **Switch to Professional.** Go to Settings → *Account type and tools* → *Switch to professional account* → **Creator**.
   - Category: **Education**. You can also pick *News & Media Website*, but Education fits the "no tips" positioning better.
   - Turn **off** "Display category" if you prefer a cleaner look.
4. **Security.** Go to Accounts Centre → Password and security and turn on **two-factor authentication** (an authenticator app is safest). Save the backup codes somewhere safe.
5. **Facebook Page.** This is required for automatic posting later.
   - Create a Facebook Page named "Bazaar Buzz" with the same logo.
   - Then link it in Instagram: Accounts Centre → Accounts → add the Facebook account, and connect the Page under Edit profile → Page.
6. **Story highlights.**
   - Post one story each with the images in `png/hl-*.png`. Then tap **New** on your profile to make these highlights:
     | Highlight name | Cover file |
     |---|---|
     | Market | `hl-1-market-wrap.png` |
     | IPOs | `hl-2-ipo.png` |
     | RBI | `hl-3-rbi-rates.png` |
     | Budget | `hl-4-budget.png` |
     | Learn | `hl-5-explainers.png` |
     | About | `hl-6-about.png` |
   - Tip: if you don't want followers to see these stories in their feed yet, use Close Friends with an empty list.
7. **Don't post yet.** I'll make the first 9 posts so the grid looks complete before you start promoting the page (see the plan in `profile-preview.png`).

## 6. Rules for every post

- Turn on **"AI info" / Label as AI** when uploading AI-made videos. India's IT rules also require AI content to be labelled.
- Never give buy/sell calls, target prices, or "guaranteed listing gain" claims. That needs SEBI RA/IA registration.
- Every number comes from an official source (NSE/BSE, RBI, SEBI, MoSPI). The source goes in the caption.
- End each caption with: *"For education only. Not investment advice. Do your own research."*

---

## Files in this folder

- `png/` — final images to upload (3 profile picture options + 6 highlight covers)
- `profile-preview.png` / `profile-preview.html` — mock-up of the finished profile
- `src/make_assets.py` — regenerates the SVGs if we tweak colours/shapes
