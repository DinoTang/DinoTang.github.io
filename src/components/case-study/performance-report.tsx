import { performanceEnvironment } from "@/content/performance";
import { measuredRows } from "@/lib/performance";

export function PerformanceReport() {
  return (
    <div className="space-y-8">
      <dl className="grid gap-4 sm:grid-cols-2">
        {Object.entries(performanceEnvironment).map(([term, value]) => (
          <div key={term}>
            <dt className="text-sm text-ink-2">{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <ul className="space-y-6">
        {measuredRows().map((row) => {
          const top = Math.max(row.before, row.after) || 1;
          const improved = row.lowerIsBetter ? row.after < row.before : row.after > row.before;
          return (
            <li key={row.metric}>
              <p className="mb-2 font-medium">{row.metric}</p>
              {(["before", "after"] as const).map((key) => (
                <div key={key} className="grid grid-cols-[3.5rem_minmax(0,1fr)_7rem] items-center gap-3 text-sm">
                  <span className="capitalize text-ink-2">{key}</span>
                  <span className="h-2.5 rounded-full bg-raised">
                    <span
                      className={`block h-full rounded-full ${key === "before" ? "bg-muted" : improved ? "bg-success" : "bg-warning"}`}
                      style={{ width: `${(row[key] / top) * 100}%` }}
                    />
                  </span>
                  <span className="font-mono">
                    {row[key]} {row.unit}
                  </span>
                </div>
              ))}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
