import { Sparkles } from "lucide-react";
import type { CaseStudy } from "../types";

export const introTimeline = {
  total: 0.62,
  bars: [
    { label: "Header and footer slide in", start: 0, end: 0.32 },
    { label: "Board slides in and settles", start: 0.2, end: 0.62 },
    { label: "Player can move", start: 0.515, end: 0.62 },
  ],
};

export const gameFeel: CaseStudy = {
  slug: "game-feel",
  published: true,
  prominent: false,
  title: "Game feel",
  category: "Game feel and polish",
  icon: Sparkles,
  summary: "Weight, timing and sound that tell the player what happened and when they can act again.",
  visual: "timeline",
  sections: {
    overview: [
      { type: "text", text: "Every action in Pirate Match! is designed in three beats: the game accepts the touch, resolves it, and shows progress. This study follows those beats through entering a level, falling pieces, special pieces and winning." },
      { type: "video", src: "/videos/pirate-match/game-feel-demo.mp4", caption: "Falling pieces, special pieces and the victory sequence" },
    ],
    problem: [
      { type: "text", text: "Animation that looks good can still feel slow. If the player has to wait for each bounce to finish, polish becomes delay." },
    ],
    requirements: [
      { type: "list", items: [
        "Accept input as soon as the result is certain, before the last bounce.",
        "Make heavier events look and sound heavier.",
        "Keep timings adjustable in the Inspector while the game runs.",
        "Stop tweens cleanly when a pooled piece is reused.",
      ] },
    ],
    decisions: [
      { type: "definitions", items: [
        { term: "Overlap, do not queue", text: "The board starts sliding before the header has landed, and input opens at 75% of the board's slide." },
        { term: "Velocity for falling pieces", text: "Pieces accelerate to a top speed and keep it when their target changes in mid-air. A long drop lands harder than a short one." },
        { term: "Landing is only visual", text: "A piece that is squashing after landing already counts as settled, so the board can match it and the player can swap it." },
      ] },
    ],
    implementation: [
      { type: "timeline", caption: "Entering a level, in seconds, from the default settings", ...introTimeline },
      { type: "table", caption: "Feedback by action", head: ["Action", "What the player sees", "Why"], rows: [
        ["Swap", "Pieces trade places in 0.18 s; an invalid swap returns", "Confirms the touch even when the move is refused"],
        ["Fall and refill", "Lowest piece leaves first, landing squash grows with speed", "Gives the column weight and a readable order"],
        ["Create a rocket", "Pieces gather, then the rocket springs open along its firing axis", "Shows the direction before it is used"],
        ["Fire a rocket", "A short flash, then both ends accelerate apart", "Separates cause from effect"],
        ["Break a crate", "Each layer comes off as its own piece of wood", "Shows how many hits remain"],
        ["Win with moves left", "Each spare move flies to the board as a beam and becomes a special piece", "Turns efficiency into a reward the player can watch"],
      ] },
      { type: "text", text: "Vibration is optional and off by default. On mobile builds it marks each move that is used." },
    ],
    challenges: [
      { type: "definitions", items: [
        { term: "The first frame after loading", text: "A long frame can swallow a 0.3 second slide. The intro waits for two steady frames, for at most twenty, before it starts." },
        { term: "The camera following the bounce", text: "The camera frames the board, so it chased the board's overshoot and the screen shook. Input and camera now unlock at separate moments." },
        { term: "Pieces returned to the pool in mid-animation", text: "Running tweens and visual state are cleared on return, so a reused piece starts clean." },
      ] },
    ],
    "trade-offs": [
      { type: "list", items: [
        "Timings were tuned by eye in the editor. They still need a pass on real phones, in the hand.",
        "More effects compete for attention. Crate and rocket sounds needed separate timing to stay clear in a cascade.",
      ] },
    ],
    testing: [
      { type: "text", text: "The Play Mode suite checks that input stays locked during the intro, that piece views match the board after a turn, and that victory and shatter sounds fire. How it feels is judged by playing." },
    ],
    results: [
      { type: "text", text: "The level intro takes 0.62 seconds on default settings, and the player can act after about 0.52 seconds, once the scene is running steadily." },
    ],
    lessons: [
      { type: "text", text: "Responsiveness comes from deciding when the player may act, separately from when the animation ends." },
    ],
  },
};
