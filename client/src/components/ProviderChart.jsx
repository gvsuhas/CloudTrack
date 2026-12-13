import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";
import { providers, colors } from "../data/inventory";

export default function ProviderChart({ rows }) {
  const data = providers.map((name, i) => ({
    name,
    fill: colors[i],
    value: rows.filter((r) => r.provider === name).length,
  }));
  return (
    <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold">Cloud providers</h2>
      <p className="text-sm text-slate-500">Resource distribution</p>
      <div className="relative h-56">
        {rows.length > 0 && (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.filter((x) => x.value)}
                dataKey="value"
                nameKey="name"
                innerRadius="60%"
                outerRadius="85%"
                paddingAngle={3}
              />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )}
        <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
          <strong className="text-3xl">{rows.length}</strong>Resources
        </div>
      </div>
      {data.map((g) => (
        <div key={g.name} className="mt-3 flex items-center gap-2 text-sm">
          <span
            className="size-3 rounded-full"
            style={{ background: g.fill }}
          />
          {g.name}
          <span className="ml-auto">
            {g.value} ({((100 * g.value) / (rows.length || 1)).toFixed(1)}%)
          </span>
        </div>
      ))}
    </section>
  );
}
