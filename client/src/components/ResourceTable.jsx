import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import { formatCurrency } from "../utils/formatCurrency";

export default function ResourceTable({ rows, edit, remove, preview = false, inventoryPage = false }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {!inventoryPage && !edit && (
        <div className="flex justify-between p-5">
          <h2 className="font-bold">{preview ? "Sample resources" : "Recent resources"}</h2>
          <Link className="text-blue-700" to="/resources">
            {preview ? "View samples →" : "View all →"}
          </Link>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              {[
                "Resource",
                "Provider",
                "Region",
                "Status",
                "Monthly cost",
                ...(edit ? ["Actions"] : []),
              ].map((x) => (
                <th key={x} className="p-4">
                  {x}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={r.id}
                className="border-t border-slate-100 hover:bg-blue-50/30"
              >
                <td className="p-4 font-semibold">
                  {r.name}
                  {r.sample && <span className="ml-2 rounded bg-blue-50 px-2 py-1 text-xs text-blue-700">Sample</span>}
                  <div className="text-xs font-normal text-slate-500">
                    {r.type}
                  </div>
                </td>
                <td className="p-4">{r.provider}</td>
                <td className="p-4">{r.region}</td>
                <td className="p-4">
                  <StatusBadge status={r.status} />
                </td>
                <td className="p-4 font-semibold tabular-nums">
                  {formatCurrency(r.monthlyCost)}
                </td>
                {edit && (r.sample ? <td className="p-4 text-slate-500">Read only</td> : (
                  <td className="p-4">
                    <button
                      className="mr-4 text-blue-700"
                      onClick={() => edit(r)}
                    >
                      Edit
                    </button>
                    <button className="text-red-700" onClick={() => remove(r)}>
                      Delete
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && (
        <p className="p-8 text-center text-slate-500">
          No resources to display.
        </p>
      )}
    </section>
  );
}
