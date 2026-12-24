/**
 * Measurements for the performance case study. A row is displayed only when both values are filled in,
 * and the whole report stays hidden until the environment is complete. Enter measured numbers only.
 */
export interface PerformanceRow {
  metric: string;
  unit: string;
  before: number | null;
  after: number | null;
  lowerIsBetter: boolean;
}

export const performanceEnvironment: Record<string, string | null> = {
  Device: null,
  "Build version": null,
  Resolution: null,
  "Frame rate target": null,
  "Test scenario": null,
  Method: null,
};

export const performanceRows: PerformanceRow[] = [
  { metric: "Average FPS", unit: "fps", before: null, after: null, lowerIsBetter: false },
  { metric: "CPU frame time", unit: "ms", before: null, after: null, lowerIsBetter: true },
  { metric: "GPU frame time", unit: "ms", before: null, after: null, lowerIsBetter: true },
  { metric: "GC allocation", unit: "KB/frame", before: null, after: null, lowerIsBetter: true },
  { metric: "Memory usage", unit: "MB", before: null, after: null, lowerIsBetter: true },
  { metric: "Draw calls", unit: "", before: null, after: null, lowerIsBetter: true },
  { metric: "Build size", unit: "MB", before: null, after: null, lowerIsBetter: true },
];
