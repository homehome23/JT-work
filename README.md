# Joakim's Tools

Personal engineering calculator suite. Single-file web app — open `index.html` in any browser, no build step, no dependencies.

## Current tools

| Tool | Status | Category |
|------|--------|----------|
| Packing repair | ✅ Active | Calculations |
| Pressure drop | 🔜 Soon | Calculations |
| Leakage rate | 🔜 Soon | Calculations |
| Material specs | 🔜 Soon | Reference |
| Torque table | 🔜 Soon | Reference |
| Unit converter | 🔜 Soon | Conversions |

## Packing repair — features

- Cup outer diameter selector (four budget price tiers, all doubled from list price)
- Global markup factor with per-line markup override
- Per-line price override with amber highlight and reset button
- Intermediate and oil wiper toggles
- Dynamic stage add/remove with inline stage renaming
- Three tables shown simultaneously: Repair · Ring sets · Combined
- **Export ext.** — clean tab-separated output for customer offers
- **Export int.** — full detail output for internal review (includes cups, markup, tier)

## Pricing tiers (doubled from list)

| Diameter | List price | Tool price |
|----------|-----------|------------|
| OD < 80 mm | €52.95 | €105.90 |
| 80 mm ≤ OD < 150 mm | €83.36 | €166.72 |
| OD ≥ 150 mm | €107.03 | €214.06 |
| New chamber | €278.73 | €557.46 |

## Usage

```
Open index.html in Chrome, Firefox, Edge or Safari
```

No server required. Export buttons use the browser clipboard API.

## Development workflow

1. Open `index.html` in browser
2. Make changes in a text editor
3. Refresh browser to test
4. Commit with a descriptive message
5. Update `CHANGELOG.md` with what changed and which version

## Versioning

`MAJOR.MINOR.PATCH`

- **MAJOR** — new tool added or major restructure
- **MINOR** — new feature within an existing tool
- **PATCH** — bug fix or small visual tweak

See [CHANGELOG.md](./CHANGELOG.md) for full history.
