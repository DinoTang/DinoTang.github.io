import { Grid3x3 } from "lucide-react";
import type { CaseStudy } from "../types";

export const levelEditor: CaseStudy = {
  slug: "level-editor",
  published: true,
  prominent: true,
  title: "Level editor",
  category: "Level editor and internal tools",
  icon: Grid3x3,
  summary: "Paint a board, check it, play it and let a bot estimate its difficulty, all in one Unity window.",
  visual: "level",
  sections: {
    overview: [
      { type: "text", text: "The Level Editor is a custom Unity window for building Pirate Match! levels. It covers the whole path of a level: paint the board, set goals and moves, read warnings, try it on the spot, run it in the real game, and place it in the play order." },
      { type: "level", level: "Level_7", caption: "Level 7, drawn on this page from the same JSON file the game loads. Crates with two layers wall off seaweed that has to be cleared." },
      { type: "video", src: "/videos/pirate-match/level-editor-demo.mp4", caption: "Painting, checking and playing a level in the editor" },
      { type: "image", src: "/images/case-studies/level-editor/editor.webp", alt: "Level Editor window in Unity", caption: "The Level Editor window" },
    ],
    problem: [
      { type: "text", text: "Levels began as ScriptableObjects edited field by field in the Inspector. Nobody can see a board in an array of characters, and a mistake only showed up after starting the game and playing to it." },
    ],
    requirements: [
      { type: "list", items: [
        "Show the board as it will look in the game while it is being painted.",
        "Never write a level that the game cannot load.",
        "Test an unsaved draft without changing player progress.",
        "Keep existing level files readable as the format grows.",
      ] },
    ],
    architecture: [
      { type: "flow", label: "Production workflow", steps: [
        { title: "Paint", text: "Shape, pieces, obstacles, specials" },
        { title: "Check", text: "Errors marked on the board" },
        { title: "Try", text: "Play inside the window" },
        { title: "Estimate", text: "Bot plays many seeds" },
        { title: "Play", text: "Draft runs in the real game" },
        { title: "Order", text: "Added to the level database" },
      ] },
      { type: "definitions", items: [
        { term: "LevelDraft", text: "The level being edited, as plain data. Cheap to copy, so every undo step is a snapshot." },
        { term: "LevelEditorSession", text: "Holds the draft, up to 200 undo steps and the unsaved state. Autosave protects work when Unity reloads scripts." },
        { term: "LevelEditorChecks", text: "Runs the game's own validation, then adds design warnings." },
        { term: "LevelSimulator", text: "Plays a level without a scene by calling the game's rule classes." },
        { term: "LevelDatabase", text: "Stores the play order separately from level files, so levels can move without being renamed." },
      ] },
    ],
    decisions: [
      { type: "definitions", items: [
        { term: "Text rows for the board", text: "Each layer is a list of strings, one character per cell. A level can be read in a text editor and compared in Git." },
        { term: "The editor calls the game's rules", text: "Match, gravity, refill and shuffle run from the same classes the player uses. Only the order of one turn is repeated, without animation." },
        { term: "Errors block saving, warnings do not", text: "A board the game would refuse is never written. A strange but playable board is the designer's choice." },
      ] },
    ],
    implementation: [
      { type: "heading", text: "Painting and settings" },
      { type: "list", items: [
        "Brush, fill and rectangle tools for board shape, fixed pieces, obstacles and special pieces.",
        "Flip, rotate and resize the whole board.",
        "Goals, move limit, difficulty theme and coin reward per level.",
        "Weighted piece colors and a setting that reduces natural combos during refill.",
      ] },
      { type: "heading", text: "Level data" },
      { type: "code", caption: "Level_7.json, shortened", code: `{
  "version": 6,
  "moves": 25,
  "coins": 15,
  "board":     ["YRYR.GBYR", "RGBG.GRBB", ...],
  "obstacles": ["....2....", ..., "222222222", "gggg2gggg"],
  "spawn": { "red": 1, "blue": 1, "green": 1, "yellow": 1,
             "purple": 0, "cascadeReduction": 65 }
}` },
      { type: "heading", text: "Estimating difficulty" },
      { type: "text", text: "A bot plays the draft many times, one random seed per run. For each move it tries every legal swap on a scratch board, scores the result, and keeps the best. All candidates see the same refill, so the scores compare moves and not luck." },
      { type: "code", caption: "LevelSolver.cs, excerpt", code: `for (int i = 0; i < moves.Count; i++)
{
    // A fixed seed per candidate: every move sees the same refill luck.
    this.scratch.Load(before, this.run * 7919 + this.game.MovesUsed);
    this.scratch.TrySwap(moves[i].a, moves[i].b);
    float score = Score(before, this.scratch) + Tiebreak(i);
    ...
}` },
    ],
    challenges: [
      { type: "definitions", items: [
        { term: "Cells that can never fill", text: "A pocket sealed by crates may never receive a piece. The checker breaks every crate a match could reach, again and again, then reports the cells that remain sealed." },
        { term: "A solver on the main thread", text: "Pieces are Unity objects, so the bot cannot run on a worker thread. It works in slices of 12 ms, which keeps the editor usable while it plays." },
        { term: "Files changed outside the editor", text: "Before saving, the editor compares the file with the version it opened and refuses to overwrite someone else's change." },
      ] },
    ],
    "trade-offs": [
      { type: "list", items: [
        "The bot looks one move ahead and does not plan cascades. Its win rate is a guide for comparing levels, not a prediction for real players.",
        "The simulator repeats the order of a turn. If the game's order changes, the simulator has to follow.",
        "The window uses Unity's immediate-mode GUI. It was quick to build, and less flexible to style than UI Toolkit.",
      ] },
    ],
    testing: [
      { type: "text", text: "A smoke test covers undo, saving and reloading files, warnings, database lookup, the simulator, stacked obstacles and sealed cells. Before a player build, a build step validates every level in the shipping database and stops the build on an error." },
    ],
    results: [
      { type: "text", text: "The first ten levels are stored in the editor's current format, with their own boards, goals and refill settings. I have not measured how much time the tool saves, so no figure is given here." },
    ],
    lessons: [
      { type: "text", text: "The most useful feature was not painting. It was pressing Play on an unsaved draft, because it shortened the distance between an idea and an answer." },
    ],
  },
};
