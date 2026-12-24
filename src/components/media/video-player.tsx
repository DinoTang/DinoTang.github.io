"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** 16:9 frame. The file is requested only after Play, and portrait footage is shown whole. */
export function VideoPlayer({ src, poster, label }: { src: string; poster?: string | null; label: string }) {
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (playing) video.current?.focus();
  }, [playing]);

  return (
    <div className="relative aspect-video overflow-hidden rounded-card border border-line bg-bg-2">
      {playing ? (
        <video ref={video} src={src} controls autoPlay playsInline aria-label={label} className="size-full object-contain" />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play video: ${label}`}>
          {poster && <Image src={poster} alt="" fill sizes="(min-width: 1280px) 1280px, 100vw" className="object-contain" />}
          <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-bg transition-colors duration-200 group-hover:bg-accent-hover">
            <Play className="size-7 translate-x-0.5" fill="currentColor" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}
