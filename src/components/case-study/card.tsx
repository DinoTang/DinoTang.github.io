import Image from "next/image";
import Link from "next/link";
import { introTimeline } from "@/content/case-studies/game-feel";
import type { CardVisual, CaseStudy } from "@/content/types";
import { caseStudyPath } from "@/lib/case-studies";
import { specials, Timeline } from "./diagrams";
import { LevelBoard } from "./level-board";

const chip = "rounded-md bg-raised px-3 py-1.5 font-mono text-[13px]";

function Visual({ visual }: { visual: CardVisual }) {
  switch (visual) {
    case "phases":
      return (
        <ol className="grid grid-cols-2 gap-3">
          {[
            ["Swap", "Cells are claimed"],
            ["Match", "Rules return a plan"],
            ["Clear", "One owner applies it"],
            ["Fall", "Around holes and crates"],
            ["Refill", "Weighted by level"],
            ["Settle", "Scan again, then wait"],
          ].map(([title, text]) => (
            <li key={title} className="rounded-lg bg-raised px-4 py-3">
              <p className="font-display text-lg font-medium">{title}</p>
              <p className="text-sm leading-snug text-ink-2">{text}</p>
            </li>
          ))}
        </ol>
      );
    case "level":
      return (
        <div className="mx-auto max-w-80">
          <LevelBoard level="Level_7" label="Level 7 of the game drawn from its data file" />
        </div>
      );
    case "specials":
      return (
        <div className="grid grid-cols-4 gap-2">
          {specials.map((item) => (
            <Image key={item.name} src={`/images/pirate-match/sprites/${item.sprite}.webp`} alt={item.name} width={160} height={160} className="h-auto w-full" />
          ))}
        </div>
      );
    case "save":
      return (
        <ol className="flex flex-col items-start gap-2">
          <li className={chip}>write player_save.json.tmp</li>
          <li className={chip}>replace player_save.json</li>
          <li className={chip}>publish read-only snapshot</li>
        </ol>
      );
    case "timeline":
      return <Timeline caption="" {...introTimeline} />;
    case null:
      return null;
  }
}

export function CaseStudyCard({ study, className = "" }: { study: CaseStudy; className?: string }) {
  const Icon = study.icon;
  return (
    <article
      className={`group relative flex flex-col gap-6 rounded-card border border-line bg-card p-6 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent/60 ${study.prominent ? "lg:p-8" : ""} ${className}`}
    >
      <div>
        <Icon className="mb-4 size-6 text-accent" aria-hidden />
        <h3 className={study.prominent ? "text-2xl font-medium" : "text-xl font-medium"}>
          <Link href={caseStudyPath(study.slug)} className="after:absolute after:inset-0 after:rounded-card">
            {study.category}
          </Link>
        </h3>
        <p className="mt-2 max-w-[52ch] text-ink-2">{study.summary}</p>
      </div>
      <div className="mt-auto">
        <Visual visual={study.visual} />
      </div>
      <p className="text-[15px] font-medium text-accent group-hover:text-accent-hover" aria-hidden>
        Read case study
      </p>
    </article>
  );
}

/** Two large cards per row, then three small ones; the last row is always filled. */
export function CaseStudyGrid({ studies }: { studies: CaseStudy[] }) {
  const large = studies.filter((study) => study.prominent);
  const small = studies.filter((study) => !study.prominent);
  const largeSpan = (i: number) => (large.length % 2 === 1 && i === large.length - 1 ? "lg:col-span-6" : "lg:col-span-3");
  const smallSpan = (i: number) => {
    const rest = small.length % 3;
    if (rest === 0 || i < small.length - rest) return "lg:col-span-2";
    return rest === 1 ? "lg:col-span-6" : "lg:col-span-3";
  };
  return (
    <div className="grid gap-5 lg:grid-cols-6">
      {large.map((study, i) => (
        <CaseStudyCard key={study.slug} study={study} className={largeSpan(i)} />
      ))}
      {small.map((study, i) => (
        <CaseStudyCard key={study.slug} study={study} className={smallSpan(i)} />
      ))}
    </div>
  );
}
