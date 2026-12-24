import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";

export function Flow({ label, steps }: { label: string; steps: { title: string; text?: string }[] }) {
  return (
    <figure>
      <figcaption className="mb-3 text-sm text-ink-2">{label}</figcaption>
      <ol className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {steps.map((step, i) => (
          <li key={step.title} className="flex flex-col items-center gap-2 sm:min-w-36 sm:flex-1 sm:flex-row">
            <div className="w-full flex-1 self-stretch rounded-lg border border-line bg-card px-4 py-3">
              <p className="font-medium">{step.title}</p>
              {step.text && <p className="text-sm leading-snug text-ink-2">{step.text}</p>}
            </div>
            {i < steps.length - 1 && (
              <>
                <ArrowDown className="size-4 shrink-0 text-accent sm:hidden" aria-hidden />
                <ArrowRight className="size-4 shrink-0 text-accent max-sm:hidden" aria-hidden />
              </>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function LayerDiagram({ label, layers }: { label: string; layers: { title: string; parts: string[]; note: string }[] }) {
  return (
    <figure>
      <figcaption className="mb-3 text-sm text-ink-2">{label}</figcaption>
      <ol>
        {layers.map((layer, i) => (
          <li key={layer.title}>
            <div className="grid gap-x-6 gap-y-3 rounded-lg border border-line bg-card p-4 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
              <div>
                <p className="font-display text-lg font-medium">{layer.title}</p>
                <p className="text-sm leading-snug text-ink-2">{layer.note}</p>
              </div>
              <ul className="flex flex-wrap content-center gap-2">
                {layer.parts.map((part) => (
                  <li key={part} className="rounded-md bg-raised px-2.5 py-1 font-mono text-[13px]">
                    {part}
                  </li>
                ))}
              </ul>
            </div>
            {i < layers.length - 1 && <ArrowDown className="mx-auto my-1.5 size-4 text-accent" aria-hidden />}
          </li>
        ))}
      </ol>
    </figure>
  );
}

interface TimelineProps {
  caption: string;
  total: number;
  bars: { label: string; start: number; end: number }[];
}

export function Timeline({ caption, total, bars }: TimelineProps) {
  const seconds = (value: number) => `${value.toFixed(2)} s`;
  return (
    <figure>
      <ul className="space-y-3">
        {bars.map((bar, i) => (
          <li key={bar.label}>
            <p className="mb-1 flex flex-wrap justify-between gap-x-4 text-sm">
              <span>{bar.label}</span>
              <span className="font-mono text-[13px] text-ink-2">
                {i === bars.length - 1 ? `from ${seconds(bar.start)}` : `${seconds(bar.start)} to ${seconds(bar.end)}`}
              </span>
            </p>
            <div className="h-3 rounded-full bg-raised">
              <div
                className={`h-full rounded-full ${i === bars.length - 1 ? "bg-success" : "bg-accent"}`}
                style={{ marginLeft: `${(bar.start / total) * 100}%`, width: `${((bar.end - bar.start) / total) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      {caption && <figcaption className="mt-3 text-sm text-ink-2">{caption}</figcaption>}
    </figure>
  );
}

export const specials = [
  { name: "Rocket", sprite: "rocket-h", from: "Four in a line", effect: "Clears a row or a column" },
  { name: "Bomb", sprite: "bomb", from: "Two lines that cross", effect: "Clears the area around it" },
  { name: "Propeller", sprite: "propeller", from: "A two by two square", effect: "Flies to a cell the level needs" },
  { name: "Light Ball", sprite: "lightball", from: "Five in a line", effect: "Clears every piece of one color" },
];

export function Specials() {
  return (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {specials.map((special) => (
        <li key={special.name} className="rounded-lg border border-line bg-card p-4">
          <Image src={`/images/pirate-match/sprites/${special.sprite}.webp`} alt="" width={160} height={160} className="size-20" />
          <p className="mt-3 font-display text-lg font-medium">{special.name}</p>
          <p className="text-sm text-ink-2">{special.from}</p>
          <p className="mt-2 text-[15px] leading-snug">{special.effect}</p>
        </li>
      ))}
    </ul>
  );
}
