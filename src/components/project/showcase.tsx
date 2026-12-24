import Image from "next/image";
import { gallery, project } from "@/content/project";
import { VideoPlayer } from "@/components/media/video-player";
import { publicFile } from "@/lib/assets";

/** Trailer when the file exists; otherwise real screenshots arranged in the same 16:9 frame. */
export function Showcase({ preload = false }: { preload?: boolean }) {
  const trailer = publicFile(project.trailer);
  const cover = publicFile(project.cover);
  if (trailer) return <VideoPlayer src={trailer} poster={cover} label="Pirate Match! gameplay trailer" />;

  if (cover) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-card border border-line bg-bg-2">
        <Image src={cover} alt="Pirate Match! key art" fill sizes="(min-width: 1280px) 1280px, 100vw" preload={preload} className="object-contain" />
      </div>
    );
  }

  const shots = gallery.filter((item) => project.showcase.includes(item.src) && publicFile(item.src));
  const logo = publicFile(project.logo);
  return (
    <div className="relative grid overflow-hidden rounded-card border border-line bg-bg-2 max-md:pt-8 md:aspect-video md:grid-cols-[2fr_3fr] md:items-center">
      {logo && (
        <div className="px-8 md:pl-[14%] md:pr-0">
          <Image src={logo} alt="Pirate Match! logo" width={640} height={503} sizes="(min-width: 768px) 400px, 240px" className="mx-auto w-full max-w-60 md:max-w-none" preload={preload} />
        </div>
      )}
      <div className="flex justify-center gap-[5%] px-[6%] pt-8 max-md:h-80 md:h-full md:pt-[11%]">
        {shots.map((shot, i) => (
          <Image
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={828}
            height={1792}
            sizes="(min-width: 768px) 300px, 44vw"
            preload={preload && i === 0}
            className={`h-auto w-[44%] self-start rounded-t-xl border border-b-0 border-line md:rounded-t-2xl ${i === 1 ? "mt-6 md:mt-[8%]" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
