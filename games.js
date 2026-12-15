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
    id: "signal-relay",
    title: "Signal Relay: Call in the Immune Cells",
    emoji: "📡",
    tagline: "Learn which cells send which cytokines, chemokines and ligands, and use them to recruit and activate immune cells in infections, allergy, lymph nodes and tumours.",
    topics: ["Immunology", "Cytokines & chemokines", "Cancer biology"],
    level: "All levels",
    minutes: 30,
    status: "live",
    added: "2026-12-15"
  },
  {
    id: "flowquest",
    title: "FlowQuest: Immune & Cancer Cell Detective",
    emoji: "🔬",
    tagline: "Be the flow cytometry scientist: build antibody panels, gate virtual patient samples and diagnose leukaemia, HIV, tumour immunity and CAR-T relapse.",
    topics: ["Flow cytometry", "Immunology", "Cancer biology", "Hematopoiesis"],
    level: "All levels",
    minutes: 45,
    status: "live",
    added: "2026-12-13"
  },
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
