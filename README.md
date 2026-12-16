# 🕹️ OncoArcade

**Free browser games that teach cancer biology, immunology and cell biology, built from the primary literature.**

▶ **Play:** `https://shawlab-moffitt.github.io/OncoArcade/`

| Game | Topic | Status |
|---|---|---|
| 🧬 [Immune Cell Evolution](games/immune-cell-evolution/) | Hematopoiesis, lineage commitment, PU.1 / GATA3 / BCL11B / T-bet / FOXP3 / RORγt | Live |
| 🔬 [FlowQuest: Immune & Cancer Cell Detective](games/flowquest/) | Flow cytometry: panels, gating, leukaemia/lymphoma, tumour immunity, CAR-T | Live |
| 📡 [Signal Relay: Call in the Immune Cells](games/signal-relay/) | Cell-type-specific cytokines, chemokines and ligands; immune-cell recruitment and activation | Live |
| ⚗️ [Carbon Quest: Glycolysis & the TCA Cycle](games/carbon-quest/) | Glycolysis, PDH, TCA cycle, energy yield, regulation, cancer metabolism | Live |
| *Your next game* | | Coming soon |

---

## Repository layout
```
OncoArcade/
├── index.html                 Landing page (game cards, search, topic filters, player progress)
├── games.js                   ★ Game registry: the landing page is built from this list
├── 404.html                   Friendly not-found page
├── assets/
│   ├── favicon.svg            OncoArcade logo
│   └── oncoarcade.css         Shared theme (optional for games)
├── games/
│   ├── _template/             Starter game: copied by scripts/new-game.sh
│   └── immune-cell-evolution/
│       ├── index.html         The game (one self-contained file)
│       ├── README.md          Learning goals, references, simplifications
│       └── literature/        Supporting papers (xlsx + csv)
├── scripts/
│   ├── new-game.sh            Scaffold a new game
│   └── check-games.mjs        Validate games.js (runs before every deploy)
└── .github/workflows/pages.yml   Check, then deploy to GitHub Pages
```

## Publish (one time)
1. Create a **public** GitHub repository named `OncoArcade`.
2. Push this folder:
   ```bash
   cd OncoArcade
   git init && git add . && git commit -m "Launch OncoArcade"
   git branch -M main
   git remote add origin https://github.com/<your-username>/OncoArcade.git
   git push -u origin main
   ```
   You can also use **Add file → Upload files** in the browser. Include the hidden `.github` folder and `.nojekyll`.
3. Go to **Settings → Pages → Source: GitHub Actions**.
4. Each push to `main` now checks the registry and redeploys within about a minute.

## Add a new game
```bash
scripts/new-game.sh tumor-microenvironment "Tumor Microenvironment" 🦠
```
1. Build the game in `games/tumor-microenvironment/index.html`.
2. Add the entry the script prints to **`games.js`**. Use `status: "soon"` to tease a game before it's ready.
3. Run `node scripts/check-games.mjs`, then commit and push.

The game appears on the landing page automatically. New games get a **NEW** badge for 45 days.

## Game contract
Every game should:
- live in `games/<id>/index.html` as **one self-contained file**, with no external CDNs, so it works offline and forever
- set `const GAME_ID = "<id>"`, matching its folder and its `games.js` entry
- save state only under `oncoarcade.<id>.save`. All games share one origin on GitHub Pages, so namespacing prevents collisions.
- report progress for the landing page as `localStorage["oncoarcade.progress.<id>"] = {pct, score, updated}`
- link back to the hub (`../../`) and to the key primary papers behind its content
- state its teaching simplifications in its README

See `CONTRIBUTING.md` for the full checklist.

## License
MIT. See `LICENSE`. Games are teaching simplifications, not clinical guidance.
