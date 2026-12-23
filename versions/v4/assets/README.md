# Ezka Motors — Assets Directory Guide

Place designer-supplied files into the matching folders below. Replacing an existing file with the **same filename** updates the page automatically with no code edits required.

## Directory Structure

```text
assets/
├── docs/                      # Downloadable vehicle spec sheets (.pdf)
├── fonts/                     # Designer typography (Bliss Pro, Manrope, Source Sans Variable)
├── logos/                     # Brand wordmarks & partner marks (.svg, .png)
├── icons/                     # Value-pillar & UI icons (.svg)
└── images/
    ├── hero/                  # Hero vehicle & banner visuals
    ├── route/                 # "¿Cómo es tu ruta?" carousel photography
    ├── models/                # EV6 II & BAW 212 comparison cutouts / shots
    ├── editorial/             # Split-section photos (EV guide & financing)
    └── faq/                   # FAQ carousel card photography
```

## Active Local Fonts (`assets/fonts/`)

Registered in `styles/fonts.css` and mapped in `styles/tokens.css`:

| Family | File(s) | Weight(s) | Used For |
| --- | --- | --- | --- |
| `Bliss Pro` | `bliss-pro-extra-light.ttf`, `bliss-pro-light.ttf`, `bliss-pro-bold.ttf`, `blisspro_heavy.otf` | 200, 300, 700, 900 | Pillars, cards, steps, FAQ headings/answers, CTA buttons |
| `Manrope` | `Manrope-VariableFont_wght.ttf` | 200–800 (variable) | Navigation links, hero subtitle, step numerals |
| `Source Sans Variable` | `SourceSansVariable-Roman.otf` | 200–900 (variable) | Body copy, vehicle specs, showroom details, forms |

*Note: `Archivo Black` (display section titles) still loads via Google Fonts until a local font file is dropped into `assets/fonts/`.*

## Drop-in File Map

| Folder | Current File | Used In |
| --- | --- | --- |
| `assets/logos/` | `logo-ezka.svg` | Sticky header & mobile drawer |
| `assets/logos/` | `logo-ezka-footer.svg` | Footer (inverted / light) |
| `assets/logos/` | `logo-skyworth.svg` | Hero slider — Scene 1 ribbon |
| `assets/icons/` | `icon-asia-motors.svg` | Value pillar — Respaldo Asia Motors |
| `assets/icons/` | `icon-garantia.svg` | Value pillar — Garantía |
| `assets/icons/` | `icon-repuestos.svg` | Value pillar — Repuestos |
| `assets/images/hero/` | `hero-ev6-ii.png` (`1800×856`) | Hero slider — Scene 1 (Skyworth EV6 II, exported from `Skyworth.psd`) |
| `assets/images/route/` | `route-baw-212.jpg` | "¿Cómo es tu ruta?" slide 1 |
| `assets/images/models/` | `model-ev6-ii.png` (`785×350`) | Model comparison — EV6 II |
| `assets/images/models/` | `model-baw-212.png` (`940×444`) | Model comparison & Hero slider — Scene 2 (BAW 212) |
| `assets/images/editorial/` | `editorial-ev-charging.jpg` | "¿Tu primer eléctrico?" split |
| `assets/images/editorial/` | `editorial-financing.jpg` (`1800×1013`) | "Elige cómo pagar" split (optimized from `Car service.jpg`) |
| `assets/images/faq/` | `faq-ev6-range.jpg` | FAQ card 1 (Autonomía) |
| `assets/images/faq/` | `faq-ev6-origin.jpg` | FAQ card 2 (Origen) & Route slide 2 |
| `assets/images/faq/` | `faq-ev6-battery.jpg` (`1600×1067`) | FAQ card 3 (Batería, optimized from `ki-hybrid-engine.jpg`) |
| `assets/docs/` | `ficha-tecnica-skyworth-ev6-ii.pdf` | Skyworth EV6 II model card & spec modal PDF download |
| `assets/docs/` | `ficha-tecnica-baw-212.pdf` | BAW 212 Machinist model card & spec modal PDF download |

*The Quito showroom section renders a live Google Maps embed, so no static map image is required. Raw Photoshop working files (`*.psd`) and original high-weight source JPGs (`Car service.jpg`, `ki-hybrid-engine.jpg`) are kept locally and ignored by Git in `.gitignore` so the repository stays fast and clean.*
