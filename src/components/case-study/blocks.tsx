import Image from "next/image";
import { VideoPlayer } from "@/components/media/video-player";
import type { Block } from "@/content/types";
import { publicFile } from "@/lib/assets";
import { Flow, LayerDiagram, Specials, Timeline } from "./diagrams";
import { LevelBoard } from "./level-board";
import { PerformanceReport } from "./performance-report";
import { TurnStepper } from "./turn-stepper";

const prose = "max-w-[70ch]";

export function CaseBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return <p className={`${prose} text-ink-2`}>{block.text}</p>;
    case "heading":
      return <h3 className="pt-4 text-xl font-medium">{block.text}</h3>;
    case "list":
      return (
        <ul className={`${prose} list-disc space-y-2 pl-5 text-ink-2 marker:text-accent`}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "definitions":
      return (
        <dl className="divide-y divide-line border-y border-line">
          {block.items.map((item) => (
            <div key={item.term} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[13rem_minmax(0,1fr)]">
              <dt className="font-medium">{item.term}</dt>
              <dd className="text-ink-2">{item.text}</dd>
            </div>
          ))}
        </dl>
      );
    case "flow":
      return <Flow label={block.label} steps={block.steps} />;
    case "layers":
      return <LayerDiagram label={block.label} layers={block.layers} />;
    case "timeline":
      return <Timeline caption={block.caption} total={block.total} bars={block.bars} />;
    case "turn":
      return <TurnStepper />;
    case "specials":
      return <Specials />;
    case "performance":
      return <PerformanceReport />;
    case "table":
      return (
        <div className="overflow-x-auto rounded-lg border border-line" tabIndex={0} role="region" aria-label={block.caption}>
          <table className="w-full min-w-md text-left text-[15px]">
            <caption className="border-b border-line bg-card px-4 py-3 text-left text-sm text-ink-2">{block.caption}</caption>
            <thead>
              <tr className="border-b border-line bg-card">
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-2.5 font-medium">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {block.rows.map((row) => (
                <tr key={row.join()}>
                  {row.map((cell, i) => (
                    <td key={i} className={`px-4 py-3 align-top ${i === 0 ? "" : "text-ink-2"}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "code":
      return (
        <figure className="overflow-hidden rounded-lg border border-line bg-bg-2">
          <figcaption className="border-b border-line px-4 py-2.5 text-sm text-ink-2">{block.caption}</figcaption>
          <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed" tabIndex={0}>
            <code>
              {block.code.split("\n").map((line, i) => (
                <span key={i} className={line.trimStart().startsWith("//") ? "text-ink-2" : undefined}>
                  {line + "\n"}
                </span>
              ))}
            </code>
          </pre>
        </figure>
      );
    case "level":
      return (
        <figure className="max-w-md">
          <LevelBoard level={block.level} label={block.caption} />
          <figcaption className="mt-3 text-sm text-ink-2">{block.caption}</figcaption>
        </figure>
      );
    case "image":
      return (
        <figure>
          <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-bg-2">
            <Image src={block.src} alt={block.alt} fill sizes="(min-width: 1024px) 900px, 100vw" className="object-contain" />
          </div>
          <figcaption className="mt-3 text-sm text-ink-2">{block.caption}</figcaption>
        </figure>
      );
    case "video":
      return (
        <figure>
          <VideoPlayer src={block.src} poster={block.poster && publicFile(block.poster)} label={block.caption} />
          <figcaption className="mt-3 text-sm text-ink-2">{block.caption}</figcaption>
        </figure>
      );
  }
}
