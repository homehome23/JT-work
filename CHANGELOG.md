# Changelog

All notable changes to Joakim's Tools are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [1.4.0] — 2026-04-29

### Changed
- All three panels (Repair, Ring sets, Repair & parts) now stack vertically on
  the packing repair page — no more tab switching, everything visible at once
- Totals moved out of table rows into a dedicated amber footer bar below each table
- Footer labels read "Repair total", "Ring sets total", "Combined total"

---

## [1.3.0] — 2026-04-29

### Added
- Full industrial dark theme across the entire app
- Persistent top navigation bar with breadcrumb trail on every page
- Brand mark "JT" logo with amber accent color
- Green status LED ("SYSTEM OK" / "LIVE") in the nav bar
- Module header on packing repair page with icon, title, module ID and version tag
- Configuration panel with CFG.01 identifier
- Colored left-border metric cards (green = repair, blue = ring sets, amber = total)
- Table cards with dark header row, table ID codes (TBL.01–03) and row hover states
- Amber-styled export bar at the bottom of the tool
- Category cards with arrow indicators and hover glow effect
- Welcome screen with "Active tools" and "Last used" stat cards
- "Soon" and "Active" badge styles in monospace uppercase

### Changed
- All number typography inside tables switched to monospace font
- Section labels use uppercase monospace with decorative line prefix
- Page titles use tighter letter-spacing for editorial feel

---

## [1.2.0] — 2026-04-29

### Added
- Per-line markup override column in the Repair table
- When a line uses custom markup, its markup cell turns blue
- Global markup field turns blue when any line has a custom markup override
- Reset button on each row resets both price override and markup override together
- Export int. now includes per-line markup and flags [custom price] / [custom markup]

### Changed
- Repair table column order: Stage · Cyl. · Cups · Markup · Price/ea · Total · Reset
- Spinner arrows removed from all number inputs (price per cup, markup, price/ea)
- Tier annotation "(2 × €107.03)" removed from diameter selector label

---

## [1.1.0] — 2026-04-29

### Added
- Stage labels are now editable inline (click any stage name to rename)
- Custom price/ea override on Repair rows — turns amber when overridden
- Custom price/ea override on Ring sets rows — turns amber when overridden
- Reset button per row: small labeled box reading "reset", turns amber when active
- Combined tab reset button clears both repair and ring set overrides for that stage

### Changed
- Export ext. now omits cups column entirely — clean customer-facing output
- Export int. flags overridden lines with [custom] annotations
- Export buttons moved to a dedicated bar below all calculation panels

---

## [1.0.0] — 2026-04-29

### Added — App shell
- Multi-page app structure: Home · Calculations · Reference · Conversions
- Persistent breadcrumb navigation with clickable trail
- Home screen with category grid and recent activity section
- Calculations category: Packing repair (active), Pressure drop (soon), Leakage rate (soon)
- Reference category: Material specs (soon), Torque table (soon)
- Conversions category: Unit converter (soon)

### Added — Packing repair tool
- Cup outer diameter selector with four budget price tiers (all prices doubled from list)
  - OD < 80 mm → €105.90/cup
  - 80 mm ≤ OD < 150 mm → €166.72/cup
  - OD ≥ 150 mm → €214.06/cup
  - New chamber → €557.46/cup
  - Custom (manual entry)
- Price per cup field — editing manually switches selector to "Custom"
- Global markup factor field
- Dynamic stage management: add and remove stages
- Intermediate toggle (on by default): cyl qty 6, cups 0.5, ring price €1 400
- Oil wiper toggle (off by default): cyl qty 6, cups 0.5, ring price €1 200
- Repair table: stage · cyl · cups · price/ea (auto-calculated) · total
- Ring sets table: stage · cyl · editable price/ea · total
- Combined table: stage · cyl · combined price/ea · total
- Three summary metric cards: Repair / Ring sets / Total
- Export ext. — tab-separated clipboard output for customer offers (no cups column)
- Export int. — tab-separated output with full internal detail (cups, markup, tier info)
- "Copied" toast notification on export

---

## Earlier iterations (pre-versioning) — 2026-04-29

The tool began as a standalone calculator widget built iteratively in a single
Claude conversation before being structured into the multi-tool app shell.

Key milestones in order:
1. Basic repair calculator — price per cup × markup × cups × cylinders per stage
2. Added ring sets section with fixed per-stage prices
3. Added combined (repair + parts) section
4. Added tab switcher: Repair / Ring sets / Combined
5. Added intermediate stage toggle
6. Added oil wiper toggle
7. Added diameter tier selector driving price per cup automatically
8. Added "Export ext." and "Export int." clipboard buttons
9. Wrapped in multi-tool app shell with home screen and navigation
10. Added inline stage renaming and per-line price overrides with reset buttons
11. Added per-line markup override
12. Applied industrial dark theme
13. Removed tab switcher — all three tables stacked vertically
