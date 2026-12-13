import {
  Server,
  Activity,
  CircleStop,
  Wallet,
} from "lucide-react";

import StatCard from "../components/StatCard";
import CostChart from "../components/CostChart";
import ProviderChart from "../components/ProviderChart";
import ResourceTable from "../components/ResourceTable";

import { monthlyCosts, providerData } from "../data/mockData";
import { formatCurrency } from "../utils/formatCurrency";

function Dashboard() {
  // Calculate total resources
  const totalResources = providerData.reduce(
    (sum, provider) => sum + provider.value,
    0
  );

  // Sample resource statistics
  const runningResources = 18;
  const stoppedResources = totalResources - runningResources;

  // Get latest monthly cost
  const currentCost = monthlyCosts.at(-1)?.cost ?? 0;

  const statistics = [
    {
      title: "Total Resources",
      value: totalResources,
      icon: <Server size={23} />,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Running Resources",
      value: runningResources,
      icon: <Activity size={23} />,
      color: "text-emerald-600",
      background: "bg-emerald-50",
    },
    {
      title: "Stopped Resources",
      value: stoppedResources,
      icon: <CircleStop size={23} />,
      color: "text-red-500",
      background: "bg-red-50",
    },
    {
      title: "Estimated Monthly Cost",
      value: formatCurrency(currentCost),
      icon: <Wallet size={23} />,
      color: "text-purple-600",
      background: "bg-purple-50",
    },
  ];

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome back, Suhas! Here's your cloud overview.
        </p>

        <p className="text-xs text-slate-400 mt-1">
          Showing sample data
        </p>
      </div>

      {/* Statistics Cards */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2
        xl:grid-cols-4 gap-5"
      >
        {statistics.map((item) => (
          <StatCard
            key={item.title}
            {...item}
          />
        ))}
      </div>

      {/* Interactive Analytics Charts */}
      <div
        className="grid grid-cols-1 xl:grid-cols-3 gap-6"
      >
        {/* Monthly Cost Chart */}
        <div className="xl:col-span-2 min-w-0">
          <CostChart />
        </div>

        {/* Cloud Provider Distribution */}
        <div className="min-w-0">
          <ProviderChart />
        </div>
      </div>

      {/* Recent Cloud Resources */}
      <div>
        <ResourceTable />
      </div>

    </div>
  );
}

export default Dashboard;