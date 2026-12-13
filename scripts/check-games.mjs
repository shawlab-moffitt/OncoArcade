// Validates games.js before deploy: every live game has a folder with index.html,
// ids are unique, required fields exist, and each game uses its own storage namespace.
// Usage: node scripts/check-games.mjs
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "games.js"), "utf8"), ctx);
const games = ctx.window.ONCOARCADE_GAMES || [];
const errors = [], seen = new Set();
for (const g of games) {
  const tag = g.id || "(missing id)";
  for (const k of ["id", "title", "tagline", "status"]) if (!g[k]) errors.push(`${tag}: missing "${k}"`);
  if (g.id && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.id)) errors.push(`${tag}: id must be lowercase-with-dashes`);
  if (seen.has(g.id)) errors.push(`${tag}: duplicate id`); seen.add(g.id);
  if (!["live", "soon"].includes(g.status)) errors.push(`${tag}: status must be "live" or "soon"`);
  if (g.added && isNaN(Date.parse(g.added))) errors.push(`${tag}: "added" is not a date`);
  if (g.status === "live") {
    const file = path.join(root, "games", g.id, "index.html");
    if (!fs.existsSync(file)) { errors.push(`${tag}: games/${g.id}/index.html not found`); continue; }
    const html = fs.readFileSync(file, "utf8");
    if (!html.includes(`"${g.id}"`)) errors.push(`${tag}: index.html should set GAME_ID = "${g.id}"`);
    if (html.includes("__SLUG__") || html.includes("__TITLE__")) errors.push(`${tag}: template placeholders left in index.html`);
  }
}
if (errors.length) { console.error("✗ games.js check failed:\n  " + errors.join("\n  ")); process.exit(1); }
console.log(`✓ ${games.length} game(s) OK: ${games.map(g => g.id).join(", ")}`);
