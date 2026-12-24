import { performanceEnvironment, performanceRows } from "@/content/performance";

export const measuredRows = () =>
  performanceRows.flatMap((row) =>
    row.before !== null && row.after !== null ? [{ ...row, before: row.before, after: row.after }] : [],
  );

export const hasPerformanceReport = () =>
  Object.values(performanceEnvironment).every((value) => value !== null) && measuredRows().length > 0;
