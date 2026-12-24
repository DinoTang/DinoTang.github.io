import Image from "next/image";
import { CaseStudyGrid } from "@/components/case-study/card";
import { Flow } from "@/components/case-study/diagrams";
import { TurnStepper } from "@/components/case-study/turn-stepper";
import { Gallery } from "@/components/media/gallery";
import { ProjectFacts, ProjectLinks } from "@/components/project/facts";
import { Showcase } from "@/components/project/showcase";
import { JsonLd } from "@/components/ui/json-ld";
import { publishedCaseStudies } from "@/content/case-studies";
import { profile } from "@/content/profile";
import { gallery, galleryNote, project } from "@/content/project";
import { visibility } from "@/content/site";
import { publicFile } from "@/lib/assets";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: project.title, description: project.description, path: "/projects/pirate-match" });

function PointList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border-t border-line pt-5">
      <h3 className="text-lg font-medium">{title}</h3>
      <ul className="mt-3 space-y-2.5 text-ink-2">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ProjectPage() {
  const { overview, results } = project;
  const images = gallery.filter((item) => publicFile(item.src));
  const cover = publicFile(project.cover);
  return (
    <>
      <JsonLd
        data={{
          "@type": "VideoGame",
          name: project.title,
          description: project.description,
          genre: "Match-3 puzzle",
          author: { "@type": "Person", name: profile.fullName },
        }}
      />
      <section className="bg-[radial-gradient(60%_60%_at_70%_0%,rgb(37_99_235/0.13),transparent)] pb-16 pt-12 md:pb-24 md:pt-16">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
            <div>
              <h1 className="title-page">{project.title}</h1>
              <p className="mt-5 max-w-[60ch] text-[17px] text-ink-2">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-3 empty:hidden">
                <ProjectLinks />
              </div>
            </div>
            <ProjectFacts />
          </div>
          <div className="mt-12">
            <Showcase preload />
          </div>
          {cover && publicFile(project.trailer) && (
            <Image src={cover} alt="Pirate Match! key art" width={1920} height={1080} className="mt-6 h-auto w-full rounded-card" />
          )}
        </div>
      </section>

      <section className="section-space border-t border-line">
        <div className="shell">
          <h2 className="title-section">What the game is</h2>
          <div className="mt-5 grid gap-x-16 gap-y-4 text-[17px] text-ink-2 lg:grid-cols-2">
            {overview.game.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <PointList title="Objectives" items={overview.objectives} />
            <PointList title="Technical challenges" items={overview.challenges} />
            <PointList title="My responsibilities" items={overview.responsibilities} />
          </div>
        </div>
      </section>

      <section className="section-space border-t border-line bg-bg-2/60">
        <div className="shell">
          <h2 className="title-section mb-8">Core loop</h2>
          <Flow label="From entering a level to the next one" steps={project.loop} />
          <h3 className="mb-2 mt-16 text-2xl font-medium">Inside one move</h3>
          <p className="mb-6 max-w-[62ch] text-ink-2">
            Step through a prepared turn. It follows the order the game uses, with the class responsible for each step.
          </p>
          <TurnStepper />
        </div>
      </section>

      {images.length > 0 && (
        <section className="section-space border-t border-line">
          <div className="shell">
            <h2 className="title-section">Screens</h2>
            <p className="mb-8 mt-4 text-ink-2">{galleryNote}</p>
            <Gallery images={images} />
          </div>
        </section>
      )}

      <section className="section-space border-t border-line">
        <div className="shell">
          <h2 className="title-section mb-10">Technical case studies</h2>
          <CaseStudyGrid studies={publishedCaseStudies} />
        </div>
      </section>

      {visibility.projectResults && results.metrics.length > 0 && (
        <section className="section-space border-t border-line bg-bg-2/60">
          <div className="shell">
            <h2 className="title-section">Where the project stands</h2>
            <p className="mt-4 text-ink-2">Counted in the project on {results.asOf}.</p>
            <ul className="mt-10 grid gap-8 md:grid-cols-3">
              {results.metrics.map((metric) => (
                <li key={metric.label}>
                  <p className="font-display text-2xl font-medium">
                    <span className="font-mono text-accent">{metric.value}</span> {metric.label}
                  </p>
                  <p className="mt-2 max-w-[36ch] text-ink-2">{metric.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-14 max-w-[75ch] border-t border-line pt-6 text-sm text-ink-2">{project.credits}</p>
          </div>
        </section>
      )}
    </>
  );
}
