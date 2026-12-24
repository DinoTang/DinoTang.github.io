import { Bomb } from "lucide-react";
import type { CaseStudy } from "../types";

export const mechanics: CaseStudy = {
  slug: "mechanics",
  published: true,
  prominent: false,
  title: "Special pieces and obstacles",
  category: "Special piece and obstacle systems",
  icon: Bomb,
  summary: "Four special pieces, their combinations, and obstacles with layers that change how the board falls.",
  visual: "specials",
  sections: {
    overview: [
      { type: "text", text: "Bigger matches create special pieces. Each one fires when tapped or swapped, and two of them together produce a stronger effect. Crates and seaweed give those effects something to break." },
      { type: "specials" },
      { type: "text", text: "Player boosters such as the hammer are laid out in the interface but not finished, so they are not covered here." },
    ],
    problem: [
      { type: "text", text: "Special pieces multiply. Every new one can meet every other one, be caught in an explosion, or be created and destroyed in the same wave. Handling each case with its own branch would grow out of control." },
    ],
    requirements: [
      { type: "list", items: [
        "A special piece hit by another one fires exactly once.",
        "Combinations behave the same whichever piece is dragged.",
        "An obstacle loses at most one layer per wave.",
        "Holes in the board never stop a rocket that passes over them.",
      ] },
    ],
    architecture: [
      { type: "flow", label: "From a swap to a cleared board", steps: [
        { title: "Swap or tap", text: "Two pieces, or one" },
        { title: "Combo lookup", text: "Registry keyed by the pair" },
        { title: "Plan", text: "Cells, reasons, beams" },
        { title: "Chain", text: "Queue of specials hit" },
        { title: "Damage", text: "Obstacles lose a layer" },
        { title: "Settle", text: "Gravity and refill" },
      ] },
    ],
    decisions: [
      { type: "definitions", items: [
        { term: "Patterns behind one interface", text: "Rocket and Bomb patterns implement ISpecialPattern: given a piece and a board, return the cells it hits." },
        { term: "A registry for pairs", text: "Rocket and Bomb combinations are registered once and stored in both orders, so the lookup does not care which piece moved." },
        { term: "Obstacle state as a value", text: "A cell holds a small read-only struct with crate and seaweed layers. Damage returns a new state, which makes before and after easy to compare and animate." },
      ] },
    ],
    implementation: [
      { type: "text", text: "Matches damage crates beside them and seaweed beneath them. Special pieces damage whatever they reach." },
      { type: "code", caption: "ObstacleState.cs, excerpt", code: `internal ObstacleState RemoveLayer() => this.BlocksGem
    ? new ObstacleState(this.BoxLayers - 1, this.GrassLayers)
    : this.GrassLayers > 1
        ? new ObstacleState(0, this.GrassLayers - 1)
        : default;` },
      { type: "heading", text: "How the Propeller picks a target" },
      { type: "table", caption: "Target priority, highest first", head: ["Priority", "Target"], rows: [
        ["1", "A piece or obstacle the level still needs"],
        ["2", "A crate that covers something the level needs"],
        ["3", "Another special piece"],
        ["4", "An ordinary piece"],
      ] },
    ],
    challenges: [
      { type: "definitions", items: [
        { term: "Several Propellers in the air", text: "Each one reserves its target at takeoff, so they spread out. If another effect clears that target first, the Propeller chooses again in flight." },
        { term: "Seaweed under a crate", text: "Both can share a cell. The crate takes damage first, and the seaweed only becomes reachable when the crate is gone." },
        { term: "Light Balls caught in a blast", text: "They keep their cell and fire at the end of the action, one after another, so each effect can be read." },
      ] },
    ],
    "trade-offs": [
      { type: "list", items: [
        "Light Ball and Propeller have their own planners because they depend on goals and board contents. They do not fit the simple pattern interface.",
        "Rockets clear cells as they pass and not all at once. That looks better and needs a timeline that tracks when each cell is hit.",
      ] },
    ],
    testing: [
      { type: "text", text: "Rule checks cover blast areas, combinations, Light Ball plans, Propeller flights and timed rockets. A Play Mode run fires each special case on a prepared board and compares the result." },
    ],
    results: [
      { type: "list", items: ["Rocket, Bomb, Propeller and Light Ball, alone and in pairs.", "Crates with one to three layers, seaweed with one or two, and both stacked in one cell."] },
    ],
    lessons: [
      { type: "text", text: "Giving every cleared cell a reason paid off quickly. Effects, sounds and goals can each react to why a piece left the board without guessing." },
    ],
  },
};
