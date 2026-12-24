"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { MediaImage } from "@/content/types";

const control = "grid size-11 place-items-center rounded-lg border border-line bg-card transition-colors hover:border-accent";

export function Gallery({ images }: { images: MediaImage[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const image = images[index];
  const step = (by: number) => setIndex((value) => (value + by + images.length) % images.length);

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
        {images.map((item, i) => (
          <li key={item.src}>
            <button
              type="button"
              className="group block w-full text-left"
              aria-label={`View ${item.caption} full screen`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <span className="relative block aspect-[828/1792] overflow-hidden rounded-card border border-line bg-bg-2 transition-colors duration-200 group-hover:border-accent">
                <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw" className="object-contain" />
              </span>
              <span className="mt-2.5 block text-sm text-ink-2">{item.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Screenshot preview"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-bg p-4 text-ink"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="flex h-full flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <p aria-live="polite">
              {image.caption} <span className="text-ink-2">({index + 1} of {images.length})</span>
            </p>
            <button type="button" className={control} aria-label="Close preview" onClick={() => dialog.current?.close()}>
              <X aria-hidden />
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image src={image.src} alt={image.alt} fill sizes="(orientation: landscape) 40vw, 100vw" loading="eager" className="object-contain" />
          </div>
          <div className="flex justify-center gap-3">
            <button type="button" className={control} aria-label="Previous screenshot" onClick={() => step(-1)}>
              <ChevronLeft aria-hidden />
            </button>
            <button type="button" className={control} aria-label="Next screenshot" onClick={() => step(1)}>
              <ChevronRight aria-hidden />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
