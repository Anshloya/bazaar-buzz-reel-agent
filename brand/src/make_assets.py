"""Writes the Bazaar Buzz brand SVGs (profile pictures + highlight covers)."""
import math
from pathlib import Path

OUT = Path(__file__).parent
NAVY, INK, GREEN, SAFFRON, RED, WHITE = "#0A1A33", "#12284D", "#16C784", "#FF9F1C", "#EA3943", "#F5F7FA"
FONT = "'Avenir Next', 'Helvetica Neue', Arial, sans-serif"


def svg(body, bg=NAVY):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">'
            f'<rect width="1080" height="1080" fill="{bg}"/>{body}</svg>')


def candle(x, wick_top, body_top, body_bot, wick_bot, color, w=120):
    cx = x + w / 2
    return (f'<line x1="{cx}" y1="{wick_top}" x2="{cx}" y2="{wick_bot}" stroke="{color}" stroke-width="18" stroke-linecap="round"/>'
            f'<rect x="{x}" y="{body_top}" width="{w}" height="{body_bot - body_top}" rx="14" fill="{color}"/>')


# Profile picture options. Instagram crops to a circle, so everything stays inside a ~800px circle.
def arc(cx, cy, r, a1, a2):
    x1, y1 = cx + r * math.cos(math.radians(a1)), cy + r * math.sin(math.radians(a1))
    x2, y2 = cx + r * math.cos(math.radians(a2)), cy + r * math.sin(math.radians(a2))
    return f'M{x1:.1f} {y1:.1f} A{r} {r} 0 0 1 {x2:.1f} {y2:.1f}'


waves = "".join(f'<path d="{arc(650, 430, r, -80, 0)}" fill="none" stroke="{c}" stroke-width="40" stroke-linecap="round"/>'
                for r, c in ((110, SAFFRON), (185, SAFFRON), (260, GREEN)))
pfp = {
    "pfp-a-b-waves": svg(
        f'<text x="450" y="760" text-anchor="middle" font-family="{FONT}" font-weight="800" font-size="560" fill="{WHITE}">B</text>'
        + waves),
    "pfp-b-megaphone": svg(
        '<g transform="rotate(-12 540 540)">'
        f'<path d="M220 460 H350 L620 310 V770 L350 620 H220 Z" fill="{WHITE}" stroke="{WHITE}" stroke-width="30" stroke-linejoin="round"/>'
        f'<rect x="170" y="455" width="50" height="170" rx="18" fill="{SAFFRON}"/>'
        f'<line x1="310" y1="630" x2="340" y2="775" stroke="{WHITE}" stroke-width="50" stroke-linecap="round"/>'
        f'<polyline points="680,640 760,550 815,595 900,450" fill="none" stroke="{GREEN}" stroke-width="44" '
        f'stroke-linecap="round" stroke-linejoin="round"/>'
        f'<polygon points="935,390 936,483 853,434" fill="{GREEN}" stroke="{GREEN}" stroke-width="8" stroke-linejoin="round"/>'
        '</g>'),
    "pfp-c-rupee-bubble": svg(
        f'<rect x="250" y="260" width="580" height="430" rx="110" fill="{SAFFRON}"/>'
        f'<polygon points="370,660 320,820 510,680" fill="{SAFFRON}" stroke="{SAFFRON}" stroke-width="20" stroke-linejoin="round"/>'
        f'<text x="540" y="620" text-anchor="middle" font-family="{FONT}" font-weight="800" font-size="420" fill="{NAVY}">₹</text>'),
}

# Story highlight covers: icon only, label is typed in Instagram.
S = f'fill="none" stroke="{WHITE}" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"'
ring = f'<circle cx="540" cy="540" r="400" fill="{INK}"/><circle cx="540" cy="540" r="400" fill="none" stroke="{GREEN}" stroke-width="16"/>'
highlights = {
    "hl-1-market-wrap": f'<polyline points="330,700 450,560 560,630 750,420" {S}/><polyline points="650,420 750,420 750,520" {S}/>',
    "hl-2-ipo": (f'<path d="M540 330 C450 330 390 400 390 490 V600 L340 670 H740 L690 600 V490 C690 400 630 330 540 330 Z" {S}/>'
                 f'<path d="M495 720 A45 45 0 0 0 585 720" {S}/>'),
    "hl-3-rbi-rates": (f'<polygon points="540,320 340,430 740,430" {S}/>'
                       + "".join(f'<line x1="{x}" y1="490" x2="{x}" y2="640" {S}/>' for x in (400, 493, 587, 680))
                       + f'<line x1="340" y1="710" x2="740" y2="710" {S}/>'),
    "hl-4-budget": (f'<rect x="350" y="440" width="380" height="270" rx="34" {S}/>'
                    f'<path d="M470 440 V390 Q470 360 500 360 H580 Q610 360 610 390 V440" {S}/>'
                    f'<line x1="350" y1="550" x2="730" y2="550" {S}/>'),
    "hl-5-explainers": (f'<path d="M470 640 C470 580 400 550 400 470 A140 140 0 0 1 680 470 C680 550 610 580 610 640 Z" {S}/>'
                        f'<line x1="480" y1="710" x2="600" y2="710" {S}/><line x1="500" y1="770" x2="580" y2="770" {S}/>'),
    "hl-6-about": (f'<circle cx="540" cy="400" r="26" fill="{WHITE}"/>'
                   f'<line x1="540" y1="500" x2="540" y2="730" {S}/><line x1="490" y1="500" x2="540" y2="500" {S}/>'
                   f'<line x1="480" y1="730" x2="600" y2="730" {S}/>'),
}

for name, s in pfp.items():
    (OUT / f"{name}.svg").write_text(s)
for name, body in highlights.items():
    (OUT / f"{name}.svg").write_text(svg(ring + body))
print("wrote", len(pfp) + len(highlights), "svgs")
