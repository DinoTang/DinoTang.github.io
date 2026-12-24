import { Download, Play } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { project } from "@/content/project";
import { publicFile } from "@/lib/assets";

export function ProjectFacts() {
  const facts = [
    ["Type", project.type],
    ["Role", project.role],
    ["Status", project.status],
    ["Platform", project.platform],
    ["Built with", project.stack.join(", ")],
  ];
  return (
    <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {facts.map(([term, value]) => (
        <div key={term} className="last:sm:col-span-2">
          <dt className="text-sm text-ink-2">{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Buttons appear only when their file or link exists. */
export function ProjectLinks() {
  const trailer = publicFile(project.trailer) ?? project.gameplayUrl;
  const build = publicFile(project.androidBuild);
  return (
    <>
      {trailer && (
        <ButtonLink href={trailer} variant="secondary">
          <Play className="size-4" aria-hidden /> Watch gameplay
        </ButtonLink>
      )}
      {build && (
        <ButtonLink href={build} variant="secondary" download>
          <Download className="size-4" aria-hidden /> Download Android build
        </ButtonLink>
      )}
    </>
  );
}
