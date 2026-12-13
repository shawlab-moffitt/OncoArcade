# Contributing a game to OncoArcade

## Checklist for a new game
- [ ] Scaffolded with `scripts/new-game.sh <id> "<Title>" <emoji>`
- [ ] One self-contained `index.html` (inline CSS/JS, no external scripts, fonts or images from CDNs)
- [ ] `GAME_ID` matches the folder name and the `games.js` entry
- [ ] State saved under `oncoarcade.<id>.save`; progress reported to `oncoarcade.progress.<id>` as `{pct, score, updated}`
- [ ] Every `localStorage` call wrapped in `try/catch`
- [ ] "◀ OncoArcade" link back to `../../`
- [ ] Works on a phone (around 380 px wide) and with keyboard only
- [ ] Key claims link to primary papers (DOI links); citations checked
- [ ] `README.md` lists learning goals, references and simplifications
- [ ] Entry added to `games.js`, and `node scripts/check-games.mjs` passes

## Content standards
- Prefer primary papers and well-cited reviews; link each with `https://doi.org/…`.
- Say where the game simplifies the biology.
- No patient-identifying data, no clinical dosing advice.

## Naming
- `id`: lowercase-with-dashes (`car-t-design`, `tumor-microenvironment`)
- Title: short and playful; the tagline says what the player learns.

## Local preview
Open `index.html` directly in a browser, or serve the folder so links behave exactly as on GitHub Pages:
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
