import "server-only";
import { publicFile } from "@/lib/assets";
import type { Block, CaseStudy, SectionId } from "@/content/types";
import { hasPerformanceReport } from "@/lib/performance";

export const sectionTitles: [SectionId, string][] = [
  ["overview", "Overview"],
  ["problem", "Problem"],
  ["requirements", "Requirements and constraints"],
  ["architecture", "Architecture"],
  ["decisions", "Technical decisions"],
  ["implementation", "Implementation"],
  ["challenges", "Challenges and edge cases"],
  ["trade-offs", "Trade-offs"],
  ["testing", "Testing and validation"],
  ["results", "Results"],
  ["lessons", "Lessons learned"],
];

export interface VisibleSection {
  id: SectionId;
  title: string;
  blocks: Block[];
}

function isVisible(block: Block): boolean {
  if (block.type === "image" || block.type === "video") return publicFile(block.src) !== null;
  if (block.type === "performance") return hasPerformanceReport();
  return true;
}

/** Sections with something to show, in template order. Blocks whose media is missing are dropped. */
export function visibleSections(study: CaseStudy): VisibleSection[] {
  return sectionTitles.flatMap(([id, title]) => {
    const blocks = (study.sections[id] ?? []).filter(isVisible);
    return blocks.length > 0 ? [{ id, title, blocks }] : [];
  });
}

export const caseStudyPath = (slug: string) => `/projects/pirate-match/${slug}`;
