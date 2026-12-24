/**
 * One prepared turn, computed with the rules described in the architecture case study:
 * swap, match, plan, clear, fall, refill. Used only by the TurnStepper illustration.
 */
export type PieceKind = "R" | "B" | "G" | "Y" | "P" | "rocket-v" | "box1";

export interface Piece {
  id: number;
  kind: PieceKind;
  x: number;
  y: number;
  state: "idle" | "claimed" | "matched" | "gone";
}

export interface Frame {
  title: string;
  text: string;
  owner: string;
  pieces: Piece[];
}

export const columns = 6;
export const rows = 5;

const start = ["YBGPYB", "BGPYBR", "RRBRPG", "GxPYGB", "YPBPRY"];
const from = { x: 2, y: 2 };
/** The red piece that completes the line comes from the cell below the gap. */
const to = { x: 2, y: 3 };
const refill: Record<number, PieceKind[]> = { 0: ["P"], 1: ["Y", "R"], 3: ["G"] };

function at(pieces: Piece[], x: number, y: number) {
  return pieces.find((piece) => piece.x === x && piece.y === y && piece.state !== "gone");
}

export function buildFrames(): Frame[] {
  const letters = start.map((row) => [...row]);
  letters[to.y][to.x] = "R";
  let pieces: Piece[] = letters.flatMap((row, y) =>
    row.map((letter, x) => ({
      id: y * columns + x,
      kind: (letter === "x" ? "box1" : letter) as PieceKind,
      x,
      y,
      state: "idle" as const,
    })),
  );
  const frames: Frame[] = [];
  const push = (title: string, owner: string, text: string) => frames.push({ title, owner, text, pieces });
  const change = (edit: (piece: Piece) => Piece) => (pieces = pieces.map(edit));

  push("Waiting", "BoardManager", "The board is settled. A red hat below the gap can complete a line of four.");

  const a = at(pieces, from.x, from.y)!.id;
  const b = at(pieces, to.x, to.y)!.id;
  change((p) => (p.id === a ? { ...p, ...to, state: "claimed" } : p.id === b ? { ...p, ...from, state: "claimed" } : p));
  push("Swap", "BoardSwapHandler", "The move is legal, so it commits and uses one move. Both cells are claimed by this action.");

  const matched = new Set([0, 1, 2, 3].map((x) => at(pieces, x, from.y)!.id));
  change((p) => ({ ...p, state: matched.has(p.id) ? "matched" : "idle" }));
  push("Plan", "MatchFinder, SpecialMergePlanner", "Four in a row are found. The planner turns the swapped piece into a rocket that fires across the line.");

  change((p) => {
    if (p.id === b) return { ...p, kind: "rocket-v", state: "idle" };
    if (matched.has(p.id) || p.kind === "box1") return { ...p, state: "gone" };
    return p;
  });
  push("Clear", "BoardResolveHandler", "Three pieces leave the board and count toward goals. The crate beside the match loses its only layer.");

  change((p) => {
    if (p.state === "gone") return p;
    let empty = 0;
    for (let y = p.y + 1; y < rows; y++) if (!at(pieces, p.x, y)) empty++;
    return { ...p, y: p.y + empty };
  });
  push("Fall", "GravityResolver", "Pieces drop into the open cells. The space the crate left behind is filled too.");

  const added = Object.entries(refill).flatMap(([x, kinds]) =>
    kinds.map((kind, y): Piece => ({ id: 100 + Number(x) * 10 + y, kind, x: Number(x), y, state: "idle" })),
  );
  pieces = [...pieces.filter((p) => p.state !== "gone"), ...added];
  push("Refill", "BoardRefill", "New pieces enter from the top. The board is scanned again, finds no match, and waits for the next move.");
  return frames;
}

/** Cells that belong to a line of three or a two by two square. Used to check the prepared turn. */
export function findMatches(pieces: Piece[]): string[] {
  const color = (x: number, y: number) => {
    const kind = at(pieces, x, y)?.kind;
    return kind && kind.length === 1 ? kind : null;
  };
  const found: string[] = [];
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < columns; x++) {
      const c = color(x, y);
      if (!c) continue;
      if (color(x + 1, y) === c && color(x + 2, y) === c) found.push(`row ${x},${y}`);
      if (color(x, y + 1) === c && color(x, y + 2) === c) found.push(`column ${x},${y}`);
      if (color(x + 1, y) === c && color(x, y + 1) === c && color(x + 1, y + 1) === c) found.push(`square ${x},${y}`);
    }
  return found;
}
