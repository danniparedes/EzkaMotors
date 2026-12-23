# Site Versions

Self-contained snapshots of the **Ezka Motors** web page stored separately from the active root workspace so you can preview, compare, or restore previous milestones at any time.

## Saved Snapshots

| Version | Saved At | Entry Point | Summary |
| --- | --- | --- | --- |
| `v1` | 2026-12-21 | `versions/v1/index.html` | Full Ezka Motors landing page with organized `assets/` folders and aligned bottom-baseline buttons in both the three-pillar and FAQ sections. |
| `v2` | 2026-12-22 | `versions/v2/index.html` | 2-scene hero slider (**Skyworth EV6 II** + **BAW 212**), hidden three-pillar *Ver más* buttons, local designer fonts (**Bliss Pro**, **Manrope**, **Source Sans Variable**), upgraded high-res photos & hero cutout, interactive Google Maps embed with driving directions, scroll/hero entrance animations, and animated CSS gradient shifts. |
| `v3` | 2026-12-23 | `versions/v3/index.html` | Branded dual-ring **EZKA Motors** preloader synced with hero entrances, verified & expanded **EV6 II** and **BAW 212 Machinist** spec modals with downloadable PDF spec sheets (`assets/docs/`), updated pricing (`+ IVA` removed), EV6 II / FAQ imagery, and EV Guide/FAQ/warranty copy, CSS/asset cleanup, shorter mobile model backdrops, cleaner stacked mobile FAQ spacing, and a single unified diagonal inclination angle (`~17.65°`) shared across all slanted buttons, hero/route/agenda bands, and editorial split photos at every breakpoint. |
| `v4` | 2026-12-23 | `versions/v4/index.html` | Updated official Quito showroom contact details (`Av. Eloy Alfaro N33-231 y Av. 6 de Diciembre. Edificio Monasterio Plaza, PB.`, WhatsApp `+593 96 282 5736`, `ventas@ezkamotors.com`) with `AutoDealer` JSON-LD structured data, contact blocks in the mobile drawer, footer, and modals (with prefilled WhatsApp/`mailto:` actions), plus removal of the diagonal slant on the **Agenda tu cita** band for tablet and mobile viewports (`≤ 1040px`) while preserving desktop styling. |

## Folder Structure

```text
versions/
├── README.md          # Snapshot log and restore instructions
├── v1/                # Standalone copy of the site as of 2026-12-21
│   ├── index.html
│   ├── styles/
│   ├── scripts/
│   └── assets/
├── v2/                # Standalone copy of the site as of 2026-12-22
│   ├── index.html
│   ├── styles/
│   ├── scripts/
│   └── assets/
├── v3/                # Standalone copy of the site as of 2026-12-23
│   ├── index.html
│   ├── styles/
│   ├── scripts/
│   └── assets/
└── v4/                # Standalone copy of the site as of 2026-12-23
    ├── index.html
    ├── styles/
    ├── scripts/
    └── assets/
```

## How to Use a Snapshot

- **Preview:** Open `versions/v1/index.html`, `versions/v2/index.html`, `versions/v3/index.html`, or `versions/v4/index.html` directly in any browser; all paths inside each snapshot are relative and self-contained.
- **Restore:** Copy `index.html`, `styles/`, `scripts/`, and `assets/` from the desired version folder (for example `versions/v4/`) back into the project root, replacing the active files.
