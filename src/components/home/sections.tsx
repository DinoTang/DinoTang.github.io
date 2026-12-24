import { ArrowRight, Download, Mail } from "lucide-react";
import Image from "next/image";
import { CaseStudyGrid } from "@/components/case-study/card";
import { Portrait } from "@/components/media/portrait";
import { ProjectFacts, ProjectLinks } from "@/components/project/facts";
import { Showcase } from "@/components/project/showcase";
import { ButtonLink } from "@/components/ui/button";
import { CopyEmail } from "@/components/ui/copy-email";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { publishedCaseStudies } from "@/content/case-studies";
import { profile } from "@/content/profile";
import { project } from "@/content/project";
import { philosophy } from "@/content/site";
import { skillGroups } from "@/content/skills";
import { publicFile } from "@/lib/assets";

function ResumeButton() {
  const resume = publicFile(profile.resumeFile);
  return resume ? (
    <ButtonLink href={resume} variant="secondary" download>
      <Download className="size-4" aria-hidden /> Download resume
    </ButtonLink>
  ) : (
    <ButtonLink href="/resume" variant="secondary">View resume</ButtonLink>
  );
}

function SocialLinks() {
  const links = [
    { label: "GitHub", href: profile.social.github, icon: <GitHubIcon className="size-5" /> },
    { label: "LinkedIn", href: profile.social.linkedin, icon: <LinkedInIcon className="size-5" /> },
    { label: "Email", href: `mailto:${profile.email}`, icon: <Mail className="size-5" aria-hidden /> },
  ];
  return (
    <ul className="flex flex-wrap gap-x-6">
      {links.flatMap((link) =>
        link.href
          ? [
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                  className="flex min-h-11 items-center gap-2 text-[15px] text-ink-2 transition-colors duration-200 hover:text-ink"
                >
                  {link.icon} {link.label}
                </a>
              </li>,
            ]
          : [],
      )}
    </ul>
  );
}

export function Hero() {
  return (
    <section id="top" className="bg-[radial-gradient(60%_80%_at_80%_20%,rgb(37_99_235/0.13),transparent)]">
      <div className="shell grid items-center gap-12 py-14 md:grid-cols-[3fr_2fr] md:py-20 lg:min-h-[min(780px,calc(100dvh-4rem))]">
        <div>
          <p className="mb-5 font-mono text-sm text-accent">{profile.label}</p>
          <h1 className="text-[clamp(3rem,2rem+4vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Hi, I&apos;m {profile.name}.
          </h1>
          <p className="mt-4 font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.125rem)] font-medium leading-tight tracking-tight text-ink-2">
            {profile.headline}
          </p>
          <p className="mt-6 max-w-[56ch] text-[17px] text-ink-2">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/#project">Explore my work</ButtonLink>
            <ResumeButton />
          </div>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>
        <div className="flex md:justify-end">
          <Portrait preload />
        </div>
      </div>
    </section>
  );
}

export function FeaturedProject() {
  return (
    <section id="project" className="section-space border-t border-line bg-bg-2/60">
      <div className="shell">
        <Showcase />
        <div className="mt-10 grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h2 className="title-section">{project.title}</h2>
            <p className="mt-4 max-w-[62ch] text-[17px] text-ink-2">{project.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/projects/pirate-match">
                Explore project <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ProjectLinks />
            </div>
          </div>
          <ProjectFacts />
        </div>
      </div>
    </section>
  );
}

export function Highlights() {
  return (
    <section id="highlights" className="section-space">
      <div className="shell">
        <h2 className="title-section">One project, several engineering problems</h2>
        <p className="mb-10 mt-4 max-w-[62ch] text-[17px] text-ink-2">
          Each case study covers a working system in Pirate Match!: the problem, the decisions and what they cost.
        </p>
        <CaseStudyGrid studies={publishedCaseStudies} />
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section-space border-t border-line">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="title-section">Technical skills</h2>
        <dl className="divide-y divide-line border-y border-line">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-x-8 gap-y-2 py-5 sm:grid-cols-[12rem_minmax(0,1fr)]">
              <dt className="font-display text-lg font-medium">{group.title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-ink-2">
                  {group.skills.filter((skill) => skill.confirmed).map((skill) => (
                    <li key={skill.name}>{skill.name}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section id="philosophy" className="section-space border-t border-line bg-bg-2/60">
      <div className="shell">
        <h2 className="title-section">{philosophy.title}</h2>
        <ol className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {philosophy.workflow.map((step, i, steps) => (
            <li key={step} className="flex items-center justify-between gap-2 bg-card px-5 py-5 font-display text-lg font-medium">
              {step}
              {i < steps.length - 1 && <ArrowRight className="size-4 shrink-0 text-accent" aria-hidden />}
            </li>
          ))}
        </ol>
        <ul className="mt-10 grid gap-x-12 gap-y-4 text-ink-2 md:grid-cols-2">
          {philosophy.principles.map((principle) => (
            <li key={principle}>{principle}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  const portrait = publicFile(profile.portrait);
  return (
    <section id="about" className="section-space">
      <div className={`shell grid items-start gap-10 ${portrait ? "md:grid-cols-[240px_minmax(0,1fr)] md:gap-16" : ""}`}>
        {portrait && (
          <div className="relative aspect-[3/4] w-full max-w-60 overflow-hidden rounded-card border border-line">
            <Image src={portrait} alt={profile.portraitAlt} fill sizes="240px" className="object-cover" />
          </div>
        )}
        <AboutText />
      </div>
    </section>
  );
}

function AboutText() {
  return (
    <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
      <div>
        <h2 className="title-section">About me</h2>
        {profile.about.map((paragraph) => (
          <p key={paragraph} className="mt-5 max-w-[62ch] text-[17px] text-ink-2">{paragraph}</p>
        ))}
        <div className="mt-8">
          <ButtonLink href="/about" variant="secondary">More about me</ButtonLink>
        </div>
      </div>
      <InterestLists />
    </div>
  );
}

export function InterestLists({ level: Heading = "h3" }: { level?: "h2" | "h3" }) {
  return (
    <div className="space-y-8">
      {[
        ["Career interests", profile.interests],
        ["Learning now", profile.learning],
      ].map(([title, items]) => (
        <div key={title as string}>
          <Heading className="text-lg font-medium">{title}</Heading>
          <ul className="mt-3 space-y-1.5 text-ink-2">
            {(items as string[]).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section-space border-t border-line">
      <div className="shell">
        <h2 className="title-page">Let&apos;s Build Something Great.</h2>
        <p className="mt-6 break-words font-display text-[clamp(1.125rem,0.8rem+1.4vw,1.625rem)]">
          <a href={`mailto:${profile.email}`} className="text-accent underline-offset-4 hover:underline">{profile.email}</a>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CopyEmail email={profile.email} />
          <ResumeButton />
        </div>
        <div className="mt-6">
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
