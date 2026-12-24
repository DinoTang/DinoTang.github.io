import Image from "next/image";
import level7 from "@/content/levels/Level_7.json";
import type { LevelName } from "@/content/types";

const levels = { Level_7: level7 };
const sprite = (name: string) => `/images/pirate-match/sprites/${name}.webp`;

/** Codes used by the game's level files. Stacked codes (a to f) draw the crate, which hides the seaweed. */
const obstacles: Record<string, string> = {
  "1": "box1", "2": "box2", "3": "box2", a: "box1", b: "box2", c: "box2", d: "box1", e: "box2", f: "box2", g: "grass1", h: "grass2",
};

/** Draws a level from the JSON file the game loads. */
export function LevelBoard({ level, label }: { level: LevelName; label: string }) {
  const { board, obstacles: layer } = levels[level];
  const width = board[0].length;
  return (
    <div
      role="img"
      aria-label={label}
      className="grid w-full gap-px overflow-hidden rounded-lg border border-line bg-line"
      style={{ gridTemplateColumns: `repeat(${width}, minmax(0, 1fr))` }}
    >
      {board.flatMap((row, y) =>
        [...row].map((piece, x) => {
          const obstacle = obstacles[layer[y][x]];
          const name = obstacle ?? (piece === "." || piece === "#" ? null : piece);
          return (
            <span key={`${x}-${y}`} className={`relative aspect-square ${piece === "#" ? "bg-bg" : "bg-raised"}`}>
              {name && <Image src={sprite(name)} alt="" fill sizes="64px" className={name.startsWith("grass") ? "" : "p-[6%]"} />}
            </span>
          );
        }),
      )}
    </div>
  );
}
