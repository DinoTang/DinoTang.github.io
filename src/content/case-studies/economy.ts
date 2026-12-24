import { Coins } from "lucide-react";
import type { CaseStudy } from "../types";

export const economy: CaseStudy = {
  slug: "economy",
  published: true,
  prominent: false,
  title: "Economy and persistence",
  category: "Economy and persistence",
  icon: Coins,
  summary: "Coins, lives that refill with time, and a save file that survives a crash or a bad edit.",
  visual: "save",
  sections: {
    overview: [
      { type: "text", text: "Coins, lives, unlocked levels and settings live in one local player profile. This study covers how the profile changes, how lives refill while the game is closed, and what happens when the save file is damaged." },
    ],
    problem: [
      { type: "text", text: "A reward can be lost if it depends on a popup finishing its animation, and duplicated if a level completes twice. A save file can be cut short by a crash. Both cost the player something they earned." },
    ],
    requirements: [
      { type: "list", items: [
        "A win pays its reward once, even if the win screen never opens.",
        "Up to five lives, with one returning every five minutes, including while the game is closed.",
        "Leaving a level without winning costs a life, even by quitting the app.",
        "A damaged save must not stop the game from starting.",
      ] },
    ],
    architecture: [
      { type: "flow", label: "Data flow after a win", steps: [
        { title: "Goals met", text: "Result fixed for this run" },
        { title: "SaveManager", text: "Coins added, next level unlocked" },
        { title: "File", text: "Temporary file, then replace" },
        { title: "Snapshot", text: "Read-only copy of the profile" },
        { title: "Interface", text: "Home, shop and settings update" },
      ] },
      { type: "text", text: "Only SaveManager can change the profile. Screens receive a read-only snapshot and an event when it changes." },
    ],
    decisions: [
      { type: "definitions", items: [
        { term: "Save first, celebrate later", text: "The reward is stored before the victory sequence starts. The coins flying across the screen are presentation." },
        { term: "Store when the timer started", text: "Lives are calculated from a UTC start time when they are needed. Nothing has to run in the background." },
        { term: "Versioned data", text: "The profile records its schema version. A file from a newer version is left untouched and the session runs on default progress." },
      ] },
    ],
    implementation: [
      { type: "code", caption: "LivesRules.cs, excerpt", code: `long regained = Math.Min(
    (now - regenStartedAt) / SecondsPerLife,
    MaxLives - lives);
lives += (int)regained;
// Keep the remainder, so partial progress is not lost.
regenStartedAt += regained * SecondsPerLife;` },
      { type: "table", caption: "Ways to spend and earn coins", head: ["Action", "Coins", "Rule"], rows: [
        ["Win a level", "Set per level", "Added once per win"],
        ["Continue with 5 more moves", "900", "Offered when moves run out"],
        ["Refill all lives", "900", "Refused when lives are full"],
      ] },
      { type: "text", text: "The shop shows its catalog from a ScriptableObject. Real-money purchase is not connected: pressing Buy shows a notice and adds nothing." },
    ],
    challenges: [
      { type: "definitions", items: [
        { term: "Interrupted writes", text: "Data goes to a temporary file that then replaces the save. A crash during writing leaves the previous save intact." },
        { term: "Damaged files", text: "An unreadable save is copied aside with a timestamp before anything overwrites it, and the game starts with default progress." },
        { term: "Clock moved backwards", text: "If the saved start time is in the future, counting restarts from now, so nobody waits longer than one full refill." },
        { term: "Quitting mid-level", text: "A flag is saved when a level starts. If it is still set at the next launch, the life is taken then." },
      ] },
    ],
    "trade-offs": [
      { type: "list", items: [
        "Everything is local. A player can move the device clock forward to gain lives, and preventing that needs a server.",
        "The profile is readable JSON. That is easy to debug and easy to edit.",
        "The whole profile is written on each change, which is acceptable at its current size.",
      ] },
    ],
    testing: [
      { type: "text", text: "Checks cover the lives rules, older save data and level boundaries. The Play Mode suite covers win rewards, coin rewards and continuing after the moves run out." },
    ],
    results: [
      { type: "list", items: ["Coins, lives, unlocks, settings and seen tutorials persist in one versioned file.", "The reward no longer depends on the win popup, which was a bug in an earlier version."] },
    ],
    lessons: [
      { type: "text", text: "Treating the reward as data and the celebration as a view of it fixed a whole group of bugs at once." },
    ],
  },
};
