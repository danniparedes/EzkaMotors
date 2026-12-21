# Site Versions

Self-contained snapshots of the **Ezka Motors** web page stored separately from the active root workspace so you can preview, compare, or restore previous milestones at any time.

## Saved Snapshots

| Version | Saved At | Entry Point | Summary |
| --- | --- | --- | --- |
| `v1` | 2026-12-21 | `versions/v1/index.html` | Full Ezka Motors landing page with organized `assets/` folders and aligned bottom-baseline buttons in both the three-pillar and FAQ sections. |

## Folder Structure

```text
versions/
├── README.md          # Snapshot log and restore instructions
└── v1/                # Standalone copy of the site as of 2026-12-21
    ├── index.html
    ├── styles/
    ├── scripts/
    └── assets/
```

## How to Use a Snapshot

- **Preview:** Open `versions/v1/index.html` directly in any browser; all paths inside the snapshot are relative and self-contained.
- **Restore:** Copy `index.html`, `styles/`, `scripts/`, and `assets/` from `versions/v1/` back into the project root, replacing the active files.
