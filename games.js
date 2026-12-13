/*
 * OncoArcade game registry
 * ------------------------
 * The landing page builds its game cards from this list.
 * To add a game: run `scripts/new-game.sh <slug> "<Title>"`, then add an entry below.
 *
 * Fields
 *   id        folder name under games/ (lowercase-with-dashes); also the localStorage namespace
 *   title     display name
 *   emoji     icon shown on the card
 *   tagline   one sentence shown on the card
 *   topics    tags, used by the topic filter on the landing page
 *   level     "Intro" | "Intermediate" | "Advanced"
 *   minutes   rough play time
 *   status    "live" (playable) or "soon" (card shown greyed out, not clickable)
 *   added     ISO date the game was published (newest are shown first)
 */
window.ONCOARCADE_GAMES = [
  {
    id: "immune-cell-evolution",
    title: "Immune Cell Evolution",
    emoji: "🧬",
    tagline: "Start as a hematopoietic stem cell and unlock 45 immune lineages by choosing transcription factors and cytokines.",
    topics: ["Immunology", "Hematopoiesis", "Transcription factors"],
    level: "Intermediate",
    minutes: 30,
    status: "live",
    added: "2026-12-13"
  }
];
