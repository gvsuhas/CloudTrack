import { useSession } from "../context/session";
import { Server, Activity, CircleStop, Wallet } from "lucide-react";
import StatCard from "../components/StatCard";
import ResourceTable from "../components/ResourceTable";
import ProviderChart from "../components/ProviderChart";
import CostChart from "../components/CostChart";
import { total } from "../data/inventory";
import { formatCurrency } from "../utils/formatCurrency";

export default function Dashboard({ rows, preview, sampleControl }) {
  const { user } = useSession();
  const count = (status) => rows.filter((r) => r.status === status).length;
  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-2 text-slate-500">
          Welcome back, {user.name}! {preview ? "Sample inventory" : "Inventory"} · {count("Pending")} pending
        </p>
      </div>
      {sampleControl}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total resources"
          value={rows.length}
          icon={<Server />}
          color="text-blue-600"
          background="bg-blue-50"
        />
        <StatCard
          title="Running"
          value={count("Running")}
          icon={<Activity />}
          color="text-emerald-600"
          background="bg-emerald-50"
        />
        <StatCard
          title="Stopped"
          value={count("Stopped")}
          icon={<CircleStop />}
          color="text-red-600"
          background="bg-red-50"
        />
        <StatCard
          title="Estimated monthly cost"
          value={formatCurrency(total(rows))}
          icon={<Wallet />}
          color="text-purple-600"
          background="bg-purple-50"
        />
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <CostChart rows={rows} demo={preview || user.demo} />
        </div>
        <ProviderChart rows={rows} />
      </div>
      <p className="text-sm text-slate-500">
        {preview ? "These sample resources and illustrative costs are for preview only." : user.demo
          ? "The six-month curve is illustrative. Inventory edits update current totals only."
          : "Estimates include the entered cost of every resource, including stopped resources."}
      </p>
      <ResourceTable preview={preview} rows={rows.slice(0, 10)} />
    </div>
  );
}
