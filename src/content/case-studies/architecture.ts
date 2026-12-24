import { Layers } from "lucide-react";
import type { CaseStudy } from "../types";

export const architecture: CaseStudy = {
  slug: "architecture",
  published: true,
  prominent: true,
  title: "Gameplay architecture",
  category: "Gameplay architecture",
  icon: Layers,
  summary: "Rules plan, one owner writes, views present. How a single swap travels through the board.",
  visual: "phases",
  sections: {
    overview: [
      { type: "text", text: "A match-3 move looks simple: swap two pieces, clear three, let the rest fall. Behind it, the board has to find matches, decide which special pieces are born, chain explosions, damage obstacles, drop pieces around holes, refill, and repeat until nothing matches." },
      { type: "text", text: "This study covers how Pirate Match! divides that work: rule classes read the board and return a plan, a small number of handlers are allowed to apply it, and animation shows what has already been decided." },
    ],
    problem: [
      { type: "text", text: "When matching, animation, sound and scoring all touch the same grid, every new mechanic can break an old one. A gem might be counted twice, cleared while it is still falling, or replaced before its explosion plays." },
      { type: "text", text: "The game also needed to accept a second move while the first is still resolving. A single \"board is busy\" flag would make that impossible." },
    ],
    requirements: [
      { type: "list", items: [
        "Boards of different shapes, with holes, up to 32 cells per side.",
        "Swap legality, hints and shuffle must all follow the same matching rule.",
        "Moves are accepted while other pieces clear and fall.",
        "Sound and effects can be added without editing gameplay classes.",
        "The same rules must run in the editor without a scene.",
      ] },
    ],
    architecture: [
      { type: "layers", label: "Who may read and who may write the board", layers: [
        { title: "Input", parts: ["GemHitBox", "BoardInputHandler"], note: "Turns a drag or tap into a request" },
        { title: "Turn", parts: ["BoardManager", "BoardSwapHandler", "BoardClaims"], note: "Owns the phase, grants write access, reserves cells" },
        { title: "Rules", parts: ["MatchFinder", "SpecialMergePlanner", "MatchResolver", "GravityResolver", "BoardRefill"], note: "Read the board and return plans" },
        { title: "Commit", parts: ["BoardResolveHandler", "GridModel", "ObstacleResolver"], note: "Applies a plan and reports cleared pieces" },
        { title: "Present", parts: ["BoardAnimationHandler", "VFXSpawner", "AudioManager"], note: "Shows a decision that has already been made" },
      ] },
      { type: "text", text: "Rule classes receive the board as IReadOnlyGrid, which has no setter. Write access to the underlying GridModel is handed to the swap and resolve handlers when the board starts." },
      { type: "heading", text: "One turn, step by step" },
      { type: "turn" },
    ],
    decisions: [
      { type: "definitions", items: [
        { term: "A read-only grid interface", text: "Matching, hints, targeting and shuffle need to look at the board, never change it. The interface makes an accidental write a compile error." },
        { term: "Cell claims in place of a global lock", text: "Each running action reserves the cells it uses. Other actions see those cells as empty, gravity stops above them, and a swap elsewhere on the board can start at once." },
        { term: "Plans before effects", text: "A special piece returns the cells it hits and the reason each one clears. The resolve step applies the plan, then the animation handler plays it." },
        { term: "Event channels for sound", text: "Gameplay raises ScriptableObject events such as MatchCleared or BoxBroken. AudioManager listens and picks the clip, so neither side references the other." },
      ] },
    ],
    implementation: [
      { type: "text", text: "Claims are a dictionary from cell to owner. An action can only see cells that are free or its own." },
      { type: "code", caption: "BoardClaims.cs, excerpt", code: `internal bool IsAvailableTo(Vector2Int cell, object owner) =>
    !this.owners.TryGetValue(cell, out object holder) || holder == owner;

/// <summary>Does nothing when another action already holds the cell.</summary>
internal void Claim(object owner, Vector2Int cell) =>
    this.owners.TryAdd(cell, owner);` },
      { type: "text", text: "A move creates at most one special piece per group, and the planner claims cells in a fixed order so that overlapping patterns always resolve the same way." },
      { type: "table", caption: "Order in which patterns claim cells", head: ["Order", "Pattern", "Special piece"], rows: [
        ["1", "Five or more in a line", "Light Ball"],
        ["2", "Horizontal and vertical lines that cross", "Bomb"],
        ["3", "Four in a line", "Rocket, firing across the line"],
        ["4", "Two by two square", "Propeller"],
      ] },
    ],
    challenges: [
      { type: "definitions", items: [
        { term: "Falling around obstacles", text: "Pieces drop straight first. Cells under a crate can only be fed from the side, so the resolver alternates between compacting columns and sliding diagonally. Every move goes down a row, which guarantees that the loop ends." },
        { term: "Destinations that are still occupied", text: "A piece may fall into a slot that another moving piece is leaving. Gravity lifts all moving pieces off the grid before it places any of them." },
        { term: "Cascades that never settle", text: "The resolve loop stops after 128 waves and puts the board into a Faulted phase with a reason, so a rule error is reported and does not freeze the game." },
      ] },
    ],
    "trade-offs": [
      { type: "list", items: [
        "Rules still read Unity components (GemCtrl) and not plain C# pieces. That kept prefabs and pooling simple, but the rules need Unity's main thread.",
        "Turns are coroutines. They read in order, at the cost of careful cleanup when a scene is left halfway through a turn.",
        "Claims make the resolve handler the most complex class in the project. Moving while the board falls was worth that cost.",
      ] },
    ],
    testing: [
      { type: "text", text: "Two suites run from the Unity menu. The first checks rules without a scene; the second plays real turns in Play Mode." },
      { type: "list", items: [
        "Rules: board masks, matches, gravity around obstacles, chains, combos, weighted spawns, and hint agreement across generated boards.",
        "Play Mode: legal and rejected swaps, parallel moves, pause and resume, shuffle, special pieces, win reward and pooled piece state.",
      ] },
    ],
    results: [
      { type: "list", items: [
        "The player can move while other matches clear and fall.",
        "Four special pieces and two obstacle types share one resolve path.",
        "The level editor's simulator reuses the same rule classes as the game.",
      ] },
    ],
    lessons: [
      { type: "text", text: "Deciding who may write the board mattered more than any single pattern. Once only two handlers could change it, bugs had a short list of places to hide." },
    ],
  },
};
