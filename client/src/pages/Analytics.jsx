import { providers, colors, total } from "../data/inventory";
import { formatCurrency as usd } from "../utils/formatCurrency";

export default function Analytics({ rows, sampleControl }) {
  const cost = total(rows);
  const groups = providers.map((name, i) => {
    const subset = rows.filter((r) => r.provider === name);
    return {
      name,
      color: colors[i],
      count: subset.length,
      amount: total(subset),
    };
  });
  return (
    <div className="space-y-6">
      <>
        <h1 className="text-3xl font-bold">Analytics</h1>
        {sampleControl}
        <div className="grid gap-4 md:grid-cols-3">
          {Object.entries({
            "Monthly estimate": cost,
            "Annual projection": cost * 12,
            "Average per resource": rows.length ? cost / rows.length : 0,
          }).map(([label, value]) => (
            <div
              className="rounded-2xl bg-slate-900 p-6 text-white"
              key={label}
            >
              {label}
              <div className="mt-3 text-2xl font-bold">{usd(value)}</div>
            </div>
          ))}
        </div>
        <p className="text-sm text-slate-500">
          Projection assumes 12 months at current costs, including stopped
          resources.
        </p>
      </>
      <div className="grid gap-5 xl:grid-cols-2">
        {["Monthly cost by provider", "Resource distribution"].map(
          (title, i) => (
            <section
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-bold">{title}</h2>
              {groups.map((g) => {
                const percent =
                  100 *
                  (i ? g.count / (rows.length || 1) : g.amount / (cost || 1));
                return (
                  <div key={g.name} className="mt-5 text-sm">
                    <div className="mb-2 flex justify-between">
                      <strong>{g.name}</strong>
                      <span>
                        {i ? g.count : usd(g.amount)} · {percent.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full"
                        style={{ width: percent + "%", background: g.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </section>
          ),
        )}
      </div>
    </div>
  );
}
