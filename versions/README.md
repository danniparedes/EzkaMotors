# Site Versions

Self-contained snapshots of the **Ezka Motors** web page stored separately from the active root workspace so you can preview, compare, or restore previous milestones at any time.

## Saved Snapshots

| Version | Saved At | Entry Point | Summary |
| --- | --- | --- | --- |
| `v1` | 2026-12-21 | `versions/v1/index.html` | Full Ezka Motors landing page with organized `assets/` folders and aligned bottom-baseline buttons in both the three-pillar and FAQ sections. |
| `v2` | 2026-12-22 | `versions/v2/index.html` | 2-scene hero slider (**Skyworth EV6 II** + **BAW 212**), hidden three-pillar *Ver más* buttons, local designer fonts (**Bliss Pro**, **Manrope**, **Source Sans Variable**), upgraded high-res photos & hero cutout, interactive Google Maps embed with driving directions, scroll/hero entrance animations, and animated CSS gradient shifts. |

## Folder Structure

```text
versions/
├── README.md          # Snapshot log and restore instructions
├── v1/                # Standalone copy of the site as of 2026-12-21
│   ├── index.html
│   ├── styles/
│   ├── scripts/
│   └── assets/
└── v2/                # Standalone copy of the site as of 2026-12-22
    ├── index.html
    ├── styles/
    ├── scripts/
    └── assets/
```

## How to Use a Snapshot

- **Preview:** Open `versions/v1/index.html` or `versions/v2/index.html` directly in any browser; all paths inside each snapshot are relative and self-contained.
- **Restore:** Copy `index.html`, `styles/`, `scripts/`, and `assets/` from the desired version folder (for example `versions/v2/`) back into the project root, replacing the active files.
