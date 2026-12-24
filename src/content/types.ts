import type { LucideIcon } from "lucide-react";

export interface Profile {
  wordmark: string;
  name: string;
  fullName: string;
  role: string;
  label: string;
  headline: string;
  intro: string;
  location: string | null;
  /** Shown under the portrait only when set, e.g. "Open to internships". */
  availability: string | null;
  email: string;
  social: { github: string | null; linkedin: string | null };
  portrait: string;
  portraitAlt: string;
  resumeFile: string;
  about: string[];
  interests: string[];
  learning: string[];
}

export interface SkillGroup {
  title: string;
  /** Only skills with confirmed: true are displayed. */
  skills: { name: string; confirmed: boolean }[];
}

export interface Experience {
  company: string;
  position: string;
  dates: string;
  responsibilities: string[];
  contributions: string[];
}

export interface Education {
  school: string;
  program: string;
  dates: string;
  note?: string;
}

export interface MediaImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Metric {
  value: string;
  label: string;
  detail: string;
}

export type CaseStudySlug =
  | "architecture"
  | "level-editor"
  | "performance"
  | "economy"
  | "mechanics"
  | "game-feel"
  | "tutorial"
  | "analytics";

export type SectionId =
  | "overview"
  | "problem"
  | "requirements"
  | "architecture"
  | "decisions"
  | "implementation"
  | "challenges"
  | "trade-offs"
  | "testing"
  | "results"
  | "lessons";

export type Block =
  | { type: "text"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "definitions"; items: { term: string; text: string }[] }
  | { type: "flow"; label: string; steps: { title: string; text?: string }[] }
  | { type: "layers"; label: string; layers: { title: string; parts: string[]; note: string }[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "code"; caption: string; code: string }
  | { type: "image"; src: string; alt: string; caption: string }
  | { type: "video"; src: string; poster?: string; caption: string }
  | { type: "level"; level: LevelName; caption: string }
  | { type: "turn" }
  | { type: "specials" }
  | { type: "timeline"; caption: string; total: number; bars: { label: string; start: number; end: number }[] }
  | { type: "performance" };

export type LevelName = "Level_7";
export type CardVisual = "phases" | "level" | "specials" | "save" | "timeline" | null;

export interface CaseStudy {
  slug: CaseStudySlug;
  /** false: no page, no card, no link and no sitemap entry in production. */
  published: boolean;
  /** Prominent studies get the large cards on the homepage. */
  prominent: boolean;
  title: string;
  category: string;
  icon: LucideIcon;
  summary: string;
  visual: CardVisual;
  /** Empty or missing sections are left out of the page and its contents list. */
  sections: Partial<Record<SectionId, Block[]>>;
}
