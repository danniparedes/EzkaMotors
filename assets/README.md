# Ezka Motors — Assets Directory Guide

Place designer-supplied files into the matching folders below. Replacing an existing file with the **same filename** updates the page automatically with no code edits required.

## Directory Structure

```text
assets/
├── fonts/                     # Designer typography (.woff2, .woff, .ttf, .otf)
├── logos/                     # Brand wordmarks & partner marks (.svg, .png)
├── icons/                     # Value-pillar & UI icons (.svg)
└── images/
    ├── hero/                  # Hero vehicle & banner visuals
    ├── route/                 # "¿Cómo es tu ruta?" carousel photography
    ├── models/                # EV6 II & BAW 212 comparison cutouts / shots
    ├── editorial/             # Split-section photos (EV guide & financing)
    ├── faq/                   # FAQ carousel card photography
    └── showroom/              # Quito showroom map & location photos
```

## Drop-in File Map

| Folder | Current File | Used In |
| --- | --- | --- |
| `assets/logos/` | `logo-ezka.svg` | Sticky header & mobile drawer |
| `assets/logos/` | `logo-ezka-footer.svg` | Footer (inverted / light) |
| `assets/logos/` | `logo-skyworth.svg` | Hero slider — Scene 1 ribbon |
| `assets/icons/` | `icon-asia-motors.svg` | Value pillar — Respaldo Asia Motors |
| `assets/icons/` | `icon-garantia.svg` | Value pillar — Garantía |
| `assets/icons/` | `icon-repuestos.svg` | Value pillar — Repuestos |
| `assets/images/hero/` | `hero-ev6-ii.png` | Hero slider — Scene 1 (Skyworth EV6 II) |
| `assets/images/route/` | `route-baw-212.jpg` | "¿Cómo es tu ruta?" slide 1 |
| `assets/images/models/` | `model-ev6-ii.png` | Model comparison — EV6 II |
| `assets/images/models/` | `model-baw-212.png` | Model comparison & Hero slider — Scene 2 (BAW 212) |
| `assets/images/editorial/` | `editorial-ev-charging.jpg` | "¿Tu primer eléctrico?" split |
| `assets/images/editorial/` | `editorial-financing.jpg` | "Elige cómo pagar" split |
| `assets/images/faq/` | `faq-ev6-range.jpg` | FAQ card 1 (Autonomía) |
| `assets/images/faq/` | `faq-ev6-origin.jpg` | FAQ card 2 (Origen) & Route slide 2 |
| `assets/images/faq/` | `faq-ev6-battery.jpg` | FAQ card 3 (Batería) |
| `assets/images/showroom/` | `quito-showroom-map.jpg` | "Visítanos en Quito." map |

## Adding Local Fonts

1. Drop the designer's font files (`.woff2`, `.woff`, `.ttf`, or `.otf`) into `assets/fonts/`.
2. Declare each weight with `@font-face` in `styles/fonts.css`.
3. Update `--font-display`, `--font-nav`, and `--font-sans` in `styles/tokens.css` (and remove the Google Fonts `<link>` in `index.html` once fully local).
