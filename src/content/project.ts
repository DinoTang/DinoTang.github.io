import type { MediaImage, Metric } from "./types";

const images = "/images/pirate-match";
const videos = "/videos/pirate-match";

export const project = {
  title: "Pirate Match!",
  type: "Mobile match-3 puzzle game",
  role: "Solo developer, with an AI-assisted workflow",
  status: "In development",
  platform: "Mobile, portrait",
  description:
    "Pirate Match! is a pirate-themed mobile match-3 puzzle game focused on modular gameplay systems, data-driven level design, responsive game feel, and mobile performance.",
  stack: ["Unity 6", "C#", "uGUI and TextMesh Pro", "DOTween"],
  logo: `${images}/logo.webp`,
  cover: `${images}/cover.webp`,
  /** Two portrait screenshots beside the logo while there is no trailer or cover. */
  showcase: [`${images}/home.webp`, `${images}/gameplay.webp`],
  trailer: `${videos}/gameplay-trailer.mp4`,
  /** Android build served from /public. The button appears once the file exists. */
  androidBuild: "/downloads/pirate-match.apk",
  /** Used only when there is no trailer file, e.g. a YouTube link. */
  gameplayUrl: null as string | null,

  overview: {
    game: [
      "Swap neighbouring pieces to line up three or more, build special pieces from bigger matches, and clear the level's goals before the moves run out. Crates and seaweed cover parts of the board and change how pieces fall.",
      "Between levels the player spends coins, manages five lives and unlocks the next stop from the Home screen.",
    ],
    objectives: [
      "Keep the rules of the board separate from how they look.",
      "Describe every level as data that a tool can edit, check and play.",
      "Give each move clear feedback from touch to settled board.",
    ],
    challenges: [
      "Letting the player move while other matches are still falling.",
      "Dropping pieces around holes and crates without losing or overlapping any.",
      "Reusing the game's own rules inside the editor, so a test means something.",
    ],
    responsibilities: [
      "Gameplay systems, level tools, save data, UI flow and game feel.",
      "Level data and tuning for the first ten levels.",
      "Test menus and automated checks inside the Unity Editor.",
    ],
  },

  loop: [
    { title: "Enter level", text: "Needs one life" },
    { title: "Play match-3", text: "Limited moves" },
    { title: "Win or lose", text: "Goals decide" },
    { title: "Reward or retry", text: "Coins, or one life lost" },
    { title: "Progression", text: "Next level unlocks" },
  ],

  results: {
    asOf: "24 December 2026",
    metrics: [
      { value: "10", label: "tuned levels", detail: "Each with its own board, goals, move limit and refill settings" },
      { value: "4", label: "special pieces", detail: "Rocket, Bomb, Propeller and Light Ball, all combinable" },
      { value: "2", label: "obstacle types", detail: "Crates with up to three layers, seaweed with up to two" },
    ] satisfies Metric[],
  },

  credits:
    "Third-party tools and assets include DOTween, Cartoon FX Remaster and library sound effects. This site presents the engineering work; source code is private and available to discuss in an interview.",
};

/** A gallery entry is shown only when its file exists in /public. */
export const gallery: MediaImage[] = [
  { src: `${images}/loading.webp`, caption: "Loading screen", alt: "Loading screen with the Pirate Match! logo above a captain and a sailor opening a treasure chest" },
  { src: `${images}/home.webp`, caption: "Home", alt: "Home screen on a harbour deck with coins, lives and a Level 1 button" },
  { src: `${images}/gameplay.webp`, caption: "Gameplay, normal theme", alt: "Eight by eight match-3 board under a blue header showing the target, the captain and the moves left" },
  { src: `${images}/gameplay-hard.webp`, caption: "Gameplay, hard theme", alt: "The match-3 board with the red header used for hard levels" },
  { src: `${images}/gameplay-super-hard.webp`, caption: "Gameplay, super hard theme", alt: "The match-3 board with the purple header used for super hard levels" },
  { src: `${images}/special-items.webp`, caption: "Special pieces", alt: "Special pieces on the board" },
  { src: `${images}/boosters.webp`, caption: "Boosters", alt: "Booster in use on the board" },
  { src: `${images}/obstacles.webp`, caption: "Obstacles", alt: "Crates and seaweed on the board" },
  { src: `${images}/win.webp`, caption: "Win screen", alt: "Win screen with the coin reward" },
  { src: `${images}/lose.webp`, caption: "Lose screen", alt: "Lose screen after the moves run out" },
  { src: `${images}/shop.webp`, caption: "Shop", alt: "Shop page with coin packs" },
  { src: `${images}/tutorial.webp`, caption: "Tutorial", alt: "Tutorial hand showing a swap next to a crate" },
];

export const galleryNote = "Captured in the Unity Editor in December 2026. Art and layout are still changing.";
