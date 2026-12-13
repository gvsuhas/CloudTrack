import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { providerData } from "../data/mockData";

function ProviderChart() {
  const total = providerData.reduce(
    (sum, provider) => sum + provider.value,
    0
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200
      shadow-sm p-6 min-w-0">

      <h2 className="text-lg font-bold text-slate-900">
        Cloud Providers
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        Resource distribution
      </p>

      <div className="relative h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={providerData}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
              nameKey="name"
              stroke="none"
            >
              {providerData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={entry.color}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex flex-col
          justify-center items-center pointer-events-none">
          <h3 className="text-3xl font-bold text-slate-900">
            {total}
          </h3>

          <p className="text-xs text-slate-500">
            Resources
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {providerData.map((provider) => (
          <div
            key={provider.name}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: provider.color }}
              />

              <span className="text-sm text-slate-600">
                {provider.name}
              </span>
            </div>

            <span className="text-sm font-semibold text-slate-800">
              {provider.value} (
              {total
                ? ((provider.value / total) * 100).toFixed(1)
                : 0}
              %)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProviderChart;