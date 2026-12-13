import { Link } from "react-router-dom";
import { ArrowRight, Server } from "lucide-react";

import StatusBadge from "./StatusBadge";
import { recentResources } from "../data/mockData";
import { formatCurrency } from "../utils/formatCurrency";

function ResourceTable() {
  const providerStyles = {
    AWS: "bg-orange-50 text-orange-600",
    Azure: "bg-blue-50 text-blue-600",
    GCP: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="bg-white rounded-2xl border
      border-slate-200 shadow-sm overflow-hidden">

      <div className="flex items-center justify-between
        p-6 border-b border-slate-100">

        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Recent Resources
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Recently added cloud resources
          </p>
        </div>

        <Link
          to="/resources"
          className="flex items-center gap-2 text-blue-600
          text-sm font-semibold hover:text-blue-800"
        >
          View All
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left whitespace-nowrap">

          <thead className="bg-slate-50">
            <tr className="text-xs text-slate-500 uppercase tracking-wide">
              <th className="px-6 py-4">Resource Name</th>
              <th className="px-6 py-4">Provider</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Region</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Monthly Cost</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {recentResources.map((resource) => (
              <tr
                key={resource.id}
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="bg-slate-100 p-2.5
                      rounded-lg text-slate-600">
                      <Server size={18} />
                    </div>

                    <span className="text-sm font-semibold text-slate-800">
                      {resource.name}
                    </span>
                  </div>
                </td>

                <td className="px-6 py-5">
                  <span
                    className={`px-3 py-1.5 rounded-lg
                    text-xs font-semibold
                    ${providerStyles[resource.provider]}`}
                  >
                    {resource.provider}
                  </span>
                </td>

                <td className="px-6 py-5 text-sm text-slate-600">
                  {resource.type}
                </td>

                <td className="px-6 py-5 text-sm text-slate-600">
                  {resource.region}
                </td>

                <td className="px-6 py-5">
                  <StatusBadge status={resource.status} />
                </td>

                <td className="px-6 py-5 text-sm
                  font-semibold text-slate-800">
                  {formatCurrency(resource.monthlyCost)}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default ResourceTable;