import assert from "node:assert/strict";
import test from "node:test";
import { buildFrames, columns, findMatches, rows } from "../src/lib/turn-demo.ts";

const frames = buildFrames();
const live = (index: number) => frames[index].pieces.filter((piece) => piece.state !== "gone");

test("the board starts and ends full and settled", () => {
  for (const index of [0, frames.length - 1]) {
    assert.equal(live(index).length, columns * rows);
    assert.deepEqual(findMatches(frames[index].pieces), []);
  }
});

test("two pieces never share a cell", () => {
  frames.forEach((_, index) => {
    const cells = new Set(live(index).map((piece) => `${piece.x},${piece.y}`));
    assert.equal(cells.size, live(index).length);
  });
});

test("the swap creates the match of four", () => {
  assert.deepEqual(findMatches(frames[1].pieces), ["row 0,2", "row 1,2"]);
});
