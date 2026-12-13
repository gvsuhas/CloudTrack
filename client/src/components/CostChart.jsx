import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { TrendingUp } from "lucide-react";
import { monthlyCosts } from "../data/mockData";

import { formatCurrency } from "../utils/formatCurrency";
import { Link } from "react-router-dom";

function CostChart({ rows, demo }) {
  if (!demo) {
    const chartRows = rows.slice(0, 10);
    return (
      <section className="min-w-0 h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold">Monthly cost by resource</h2>
        <p className="mb-6 text-sm text-slate-500">
          Up to ten resources in inventory order · Current estimates
        </p>
        {!chartRows.length && (
          <Link to="/resources" className="text-blue-700">
            Add your first resource →
          </Link>
        )}
        {chartRows.length > 0 && (
          <div className="h-72 w-full overflow-x-auto">
            <div className="h-full" style={{ minWidth: 92 + chartRows.length * 118 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartRows}
                  margin={{ top: 16, right: 12, left: 0, bottom: 8 }}
                >
                  <defs>
                    <linearGradient id="resourceCostFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis
                    dataKey="name"
                    interval={0}
                    padding={{ left: 55, right: 55 }}
                    tickFormatter={(name) => name.length > 16 ? name.slice(0, 15) + "…" : name}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    tickMargin={10}
                  />
                  <YAxis
                    width={70}
                    domain={[0, (max) => max || 1]}
                    tickFormatter={(n) => "$" + n.toLocaleString("en-US", { notation: "compact" })}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    labelFormatter={(name, items) => [name, items[0]?.payload?.provider, items[0]?.payload?.sample && "Sample"].filter(Boolean).join(" · ")}
                    formatter={(value) => [formatCurrency(value), "Monthly cost"]}
                    contentStyle={{ borderRadius: 12, border: "1px solid #E2E8F0" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="monthlyCost"
                    stroke="#2563EB"
                    strokeWidth={3}
                    fill="url(#resourceCostFill)"
                    dot={{ r: 5, fill: "#2563EB", stroke: "#FFF", strokeWidth: 2 }}
                    activeDot={{ r: 7 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <ul className="sr-only">
              {chartRows.map((r) => (
                <li key={r.id}>{r.name} · {r.provider} · {formatCurrency(r.monthlyCost)}</li>
              ))}
            </ul>
          </div>
        )}
      </section>
    );
  }
  return (
    <div
      className="bg-white rounded-2xl border border-slate-200
      shadow-sm p-6 min-w-0"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Sample cost history
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Illustrative data · Independent of inventory
          </p>
        </div>

        <div
          className="flex items-center gap-2 bg-blue-50
          text-blue-600 px-3 py-2 rounded-lg text-xs font-medium"
        >
          <TrendingUp size={16} />6 Months
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={monthlyCosts}
            margin={{ top: 10, right: 15, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0.01} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E2E8F0"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 12 }}
              tickFormatter={(value) => `$${value}`}
            />

            <Tooltip
              formatter={(value) => [
                `$${Number(value).toFixed(2)}`,
                "Monthly Cost",
              ]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
            />

            <Area
              type="monotone"
              dataKey="cost"
              stroke="#2563EB"
              strokeWidth={3}
              fill="url(#costGradient)"
              dot={{
                r: 4,
                fill: "#2563EB",
                stroke: "#FFFFFF",
                strokeWidth: 2,
              }}
              activeDot={{ r: 7 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default CostChart;
