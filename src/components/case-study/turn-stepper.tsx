"use client";

import { LazyMotion, m, MotionConfig } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { buildFrames, columns, rows } from "@/lib/turn-demo";

const frames = buildFrames();
const startIds = new Set(frames[0].pieces.map((piece) => piece.id));
const loadFeatures = () => import("@/lib/motion-features").then((module) => module.default);

export function TurnStepper() {
  const [index, setIndex] = useState(0);
  const frame = frames[index];
  const last = index === frames.length - 1;

  return (
    <div className="grid gap-6 rounded-card border border-line bg-card p-5 sm:p-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center">
      <LazyMotion features={loadFeatures} strict>
        <MotionConfig reducedMotion="user">
          <div
            role="img"
            aria-label={`Board at step ${frame.title}. ${frame.text}`}
            className="relative w-full overflow-hidden rounded-lg border border-line bg-raised"
            style={{ aspectRatio: `${columns} / ${rows}` }}
          >
            <div
              className="absolute inset-0 grid"
              style={{ gridTemplateColumns: `repeat(${columns}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
            >
              {Array.from({ length: columns * rows }, (_, i) => (
                <span key={i} className="border-b border-r border-line/70" />
              ))}
            </div>
            {frame.pieces.map((piece) => (
              <m.div
                key={piece.id}
                className="absolute left-0 top-0"
                style={{ width: `${100 / columns}%`, height: `${100 / rows}%` }}
                initial={startIds.has(piece.id) ? false : { x: `${piece.x * 100}%`, y: "-110%", opacity: 0 }}
                animate={{
                  x: `${piece.x * 100}%`,
                  y: `${piece.y * 100}%`,
                  opacity: piece.state === "gone" ? 0 : 1,
                  scale: piece.state === "gone" ? 0.5 : 1,
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <span
                  className={`relative block size-full rounded-md transition-shadow duration-200 ${
                    piece.state === "claimed" ? "shadow-[inset_0_0_0_3px_var(--color-accent)]" : ""
                  } ${piece.state === "matched" ? "bg-accent/25 shadow-[inset_0_0_0_3px_var(--color-warning)]" : ""}`}
                >
                  <Image src={`/images/pirate-match/sprites/${piece.kind}.webp`} alt="" fill sizes="96px" className="p-[8%]" />
                </span>
              </m.div>
            ))}
          </div>
        </MotionConfig>
      </LazyMotion>
      <div>
        <ol className="mb-5 flex gap-1.5">
          {frames.map((item, i) => (
            <li key={item.title} className="flex-1">
              <button
                type="button"
                aria-label={`Step ${i + 1}: ${item.title}`}
                aria-current={i === index ? "step" : undefined}
                onClick={() => setIndex(i)}
                className="block w-full py-3"
              >
                <span className={`block h-1.5 rounded-full transition-colors duration-200 ${i <= index ? "bg-accent" : "bg-line"}`} />
              </button>
            </li>
          ))}
        </ol>
        <div aria-live="polite" className="md:min-h-44">
          <p className="font-display text-2xl font-medium">{frame.title}</p>
          <p className="mt-1 break-words font-mono text-[13px] text-accent">{frame.owner}</p>
          <p className="mt-3 text-ink-2">{frame.text}</p>
        </div>
        <div className="mt-5 flex gap-3">
          <button type="button" className={`${buttonClass("secondary")} disabled:pointer-events-none disabled:opacity-40`} disabled={index === 0} onClick={() => setIndex(index - 1)}>
            <ChevronLeft className="size-4" aria-hidden /> Back
          </button>
          <button type="button" className={buttonClass("primary")} onClick={() => setIndex(last ? 0 : index + 1)}>
            {last ? "Start again" : "Next step"} {!last && <ChevronRight className="size-4" aria-hidden />}
          </button>
        </div>
      </div>
    </div>
  );
}
