import { ChartNoAxesColumn, Gauge, GraduationCap } from "lucide-react";
import type { CaseStudy } from "../types";

/** Fill in src/content/performance.ts with measured values, write the sections, then publish. */
export const performance: CaseStudy = {
  slug: "performance",
  published: false,
  prominent: true,
  title: "Performance optimization",
  category: "Performance optimization",
  icon: Gauge,
  summary: "Measured on a real device: where the frame time went and what changed.",
  visual: null,
  sections: {
    architecture: [
      { type: "flow", label: "Method", steps: [{ title: "Measure" }, { title: "Identify" }, { title: "Analyze" }, { title: "Optimize" }, { title: "Measure again" }] },
    ],
    results: [
      { type: "performance" },
      { type: "image", src: "/images/case-studies/performance/profiler-before.webp", alt: "Unity Profiler before the optimization", caption: "Profiler, before" },
      { type: "image", src: "/images/case-studies/performance/profiler-after.webp", alt: "Unity Profiler after the optimization", caption: "Profiler, after" },
      { type: "image", src: "/images/case-studies/performance/memory-profiler.webp", alt: "Memory Profiler snapshot", caption: "Memory Profiler" },
      { type: "image", src: "/images/case-studies/performance/frame-debugger.webp", alt: "Frame Debugger draw calls", caption: "Frame Debugger" },
    ],
  },
};

/** The crate tutorial exists in the project but is not finished. */
export const tutorial: CaseStudy = {
  slug: "tutorial",
  published: false,
  prominent: false,
  title: "Tutorial and first session",
  category: "Tutorial and FTUE",
  icon: GraduationCap,
  summary: "Teaching one mechanic with one guided swap.",
  visual: null,
  sections: {
    overview: [{ type: "text", text: "Draft. Describe the crate tutorial once it is finished and tested." }],
  },
};

/** No analytics SDK is integrated yet. */
export const analytics: CaseStudy = {
  slug: "analytics",
  published: false,
  prominent: false,
  title: "Analytics and SDK integration",
  category: "Analytics and SDK integration",
  icon: ChartNoAxesColumn,
  summary: "Events, Android configuration and validation.",
  visual: null,
  sections: {
    overview: [{ type: "text", text: "Draft. Write this after the SDK is integrated and events are verified in DebugView." }],
  },
};
