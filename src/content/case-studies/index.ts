import type { CaseStudy } from "../types";
import { architecture } from "./architecture";
import { analytics, performance, tutorial } from "./drafts";
import { economy } from "./economy";
import { gameFeel } from "./game-feel";
import { levelEditor } from "./level-editor";
import { mechanics } from "./mechanics";

/** Display order for cards and for previous / next links. */
export const caseStudies: CaseStudy[] = [
  architecture,
  levelEditor,
  performance,
  economy,
  mechanics,
  gameFeel,
  tutorial,
  analytics,
];

export const publishedCaseStudies = caseStudies.filter((study) => study.published);
