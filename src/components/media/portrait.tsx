import Image from "next/image";
import { profile } from "@/content/profile";
import { publicFile } from "@/lib/assets";

/** The frame keeps its size with or without the photo, so adding profile.webp never moves the layout. */
export function Portrait({ caption = true, preload = false }: { caption?: boolean; preload?: boolean }) {
  const src = publicFile(profile.portrait);
  return (
    <figure className="w-full max-w-[340px]">
      <div className="relative p-3">
        <span aria-hidden className="absolute left-0 top-0 size-8 rounded-tl-2xl border-l-2 border-t-2 border-accent/70" />
        <span aria-hidden className="absolute bottom-0 right-0 size-8 rounded-br-2xl border-b-2 border-r-2 border-accent/70" />
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-accent/30 bg-bg-2">
          {src ? (
            <Image src={src} alt={profile.portraitAlt} fill sizes="340px" preload={preload} className="object-cover" />
          ) : (
            <PortraitPlaceholder />
          )}
        </div>
      </div>
      {caption && (
        <figcaption className="px-3 pt-3">
          <p className="font-display text-lg font-medium">{profile.fullName}</p>
          <p className="text-sm text-ink-2">{profile.role}</p>
          {profile.location && <p className="text-sm text-ink-2">{profile.location}</p>}
          {profile.availability && <p className="mt-2 text-sm text-success">{profile.availability}</p>}
        </figcaption>
      )}
    </figure>
  );
}

function PortraitPlaceholder() {
  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 300 400" aria-hidden className="size-full">
        <rect width="300" height="400" fill="var(--color-bg-2)" />
        <circle cx="150" cy="164" r="58" fill="var(--color-raised)" />
        <path d="M28 400c4-88 54-138 122-138s118 50 122 138Z" fill="var(--color-raised)" />
      </svg>
      {process.env.NODE_ENV === "development" && (
        <p className="absolute inset-x-4 bottom-4 rounded-md bg-bg/90 p-2 text-center text-xs text-ink-2">
          Placeholder: add public{profile.portrait}
        </p>
      )}
    </div>
  );
}
