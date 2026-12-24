import { Download } from "lucide-react";
import Link from "next/link";
import { ExperienceTimeline } from "@/components/timeline";
import { ButtonLink } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { project } from "@/content/project";
import { skillGroups } from "@/content/skills";
import { publicFile } from "@/lib/assets";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resume",
  description: "Experience, education, project work and technical skills of a Unity gameplay developer.",
  path: "/resume",
});

export default function ResumePage() {
  const file = publicFile(profile.resumeFile);
  return (
    <div className="shell pb-24 pt-12 md:pt-16">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="title-page">{profile.fullName}</h1>
          <p className="mt-3 text-lg text-ink-2">{profile.role}{profile.location && `, ${profile.location}`}</p>
          <a href={`mailto:${profile.email}`} className="mt-1 inline-flex min-h-11 items-center break-all text-accent underline-offset-4 hover:underline">{profile.email}</a>
        </div>
        {file && (
          <ButtonLink href={file} download>
            <Download className="size-4" aria-hidden /> Download resume
          </ButtonLink>
        )}
      </header>
      <div className="mt-14">
        <ExperienceTimeline />
        <h2 className="title-section mb-6 mt-12">Project</h2>
        <div className="grid gap-x-10 gap-y-2 border-t border-line py-7 md:grid-cols-[11rem_minmax(0,1fr)]">
          <p className="text-ink-2">{project.status}</p>
          <div>
            <h3 className="text-xl font-medium">
              <Link href="/projects/pirate-match" className="underline-offset-4 hover:underline">{project.title}</Link>
            </h3>
            <p className="text-accent">{project.role}</p>
            <p className="mt-3 max-w-[68ch] text-ink-2">{project.description}</p>
            <p className="mt-3 text-ink-2">{project.stack.join(", ")}</p>
          </div>
        </div>
        <h2 className="title-section mb-6 mt-12">Skills</h2>
        <dl className="border-t border-line pt-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-x-10 py-3 md:grid-cols-[11rem_minmax(0,1fr)]">
              <dt className="font-medium">{group.title}</dt>
              <dd className="text-ink-2">{group.skills.filter((skill) => skill.confirmed).map((skill) => skill.name).join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
