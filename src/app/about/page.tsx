import { InterestLists } from "@/components/home/sections";
import { Portrait } from "@/components/media/portrait";
import { ExperienceTimeline } from "@/components/timeline";
import { ButtonLink } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: "Information Technology student at Saigon University and Unity gameplay developer in Ho Chi Minh City.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="shell pb-24 pt-12 md:pt-16">
      <div className="grid items-start gap-12 md:grid-cols-[3fr_2fr]">
        <div>
          <h1 className="title-page">About me</h1>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="mt-6 max-w-[62ch] text-[17px] text-ink-2">{paragraph}</p>
          ))}
          <div className="mt-10">
            <InterestLists level="h2" />
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/projects/pirate-match">Explore Pirate Match!</ButtonLink>
            <ButtonLink href="/#contact" variant="secondary">Contact me</ButtonLink>
          </div>
        </div>
        <div className="flex md:justify-end">
          <Portrait preload />
        </div>
      </div>
      <div className="mt-20">
        <ExperienceTimeline />
      </div>
    </div>
  );
}
