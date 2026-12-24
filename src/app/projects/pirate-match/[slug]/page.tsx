import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseBlock } from "@/components/case-study/blocks";
import { Contents } from "@/components/case-study/contents";
import { JsonLd } from "@/components/ui/json-ld";
import { caseStudies, publishedCaseStudies } from "@/content/case-studies";
import { profile } from "@/content/profile";
import { project } from "@/content/project";
import { caseStudyPath, visibleSections } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

/** Drafts can be opened by URL in development only. */
const available = process.env.NODE_ENV === "development" ? caseStudies : publishedCaseStudies;

export const generateStaticParams = () => available.map((study) => ({ slug: study.slug }));

interface Props {
  params: Promise<{ slug: string }>;
}

async function findStudy(params: Props["params"]) {
  const { slug } = await params;
  return available.find((study) => study.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const study = await findStudy(params);
  return pageMetadata({ title: `${study.title}, ${project.title}`, description: study.summary, path: caseStudyPath(study.slug) });
}

export default async function CaseStudyPage({ params }: Props) {
  const study = await findStudy(params);
  const sections = visibleSections(study);
  const index = publishedCaseStudies.indexOf(study);
  const neighbours = [
    { label: "Previous", study: index > 0 ? publishedCaseStudies[index - 1] : undefined },
    { label: "Next", study: index >= 0 ? publishedCaseStudies[index + 1] : undefined },
  ];

  return (
    <article className="shell pb-24 pt-10 md:pt-14">
      <JsonLd data={{ "@type": "TechArticle", headline: study.title, description: study.summary, author: { "@type": "Person", name: profile.fullName } }} />
      <header className="border-b border-line pb-10">
        <Link href="/projects/pirate-match" className="inline-flex min-h-11 items-center text-[15px] text-accent underline-offset-4 hover:underline">
          {project.title}
        </Link>
        {!study.published && <p className="mt-2 text-warning">Draft, visible in development only</p>}
        <h1 className="title-page mt-3">{study.title}</h1>
        <p className="mt-5 max-w-[60ch] text-lg text-ink-2">{study.summary}</p>
      </header>
      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
        <aside>
          <Contents items={sections.map(({ id, title }) => ({ id, title }))} />
        </aside>
        <div className="min-w-0 space-y-16">
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="space-y-5">
              <h2 id={`${section.id}-title`} className="text-[1.75rem] font-medium tracking-tight">{section.title}</h2>
              {section.blocks.map((block, i) => (
                <CaseBlock key={i} block={block} />
              ))}
            </section>
          ))}
          <nav aria-label="More case studies" className="grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {neighbours.map(({ label, study: other }) =>
              other ? (
                <Link
                  key={label}
                  href={caseStudyPath(other.slug)}
                  className={`rounded-lg border border-line bg-card p-5 transition-colors duration-200 hover:border-accent ${label === "Next" ? "sm:col-start-2 sm:text-right" : ""}`}
                >
                  <span className="text-sm text-ink-2">{label}</span>
                  <span className="block font-display text-lg font-medium">{other.title}</span>
                </Link>
              ) : null,
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}
