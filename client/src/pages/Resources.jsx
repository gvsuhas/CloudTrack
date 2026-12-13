import { useState } from "react";
import toast from "react-hot-toast";
import ResourceForm from "./ResourceForm";
import ResourceTable from "../components/ResourceTable";
import { providers, statuses, filterRows, total } from "../data/inventory";
import { formatCurrency } from "../utils/formatCurrency";

const empty = { query: "", provider: "", status: "" };
const field = "rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm";

export default function Resources({ rows, save, busy, sampleControl }) {
  const [filters, setFilters] = useState(empty);
  const [page, setPage] = useState(1);
  const [item, setItem] = useState(null);
  const matches = filterRows(
    rows,
    filters.query,
    filters.provider,
    filters.status,
  );
  const pages = Math.max(1, Math.ceil(matches.length / 10));
  const current = Math.min(page, pages);

  function apply(next) {
    setFilters(next);
    setPage(1);
  }
  async function submit(record) {
    if (!(await save(record, item.id ? "edit" : "add"))) return;
    toast.success(item.id ? "Resource updated" : "Resource added");
    setItem(null);
    apply(empty);
  }
  async function remove(record) {
    if (
      window.confirm("Delete " + record.name + "?") &&
      (await save(record, "delete"))
    )
      toast.success("Resource deleted");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Resources</h1>
          <p className="mt-2 text-slate-500">
            Track resources across AWS, Azure and GCP
          </p>
        </div>
        <button
          onClick={() => setItem({})}
          className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          + Add resource
        </button>
      </div>
      {sampleControl}
      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          aria-label="Search inventory"
          placeholder="Search name, type or region"
          className={field + " min-w-0 flex-1 basis-64"}
          value={filters.query}
          onChange={(e) => apply({ ...filters, query: e.target.value })}
        />
        {Object.entries({ provider: providers, status: statuses }).map(
          ([key, options]) => (
            <select
              key={key}
              aria-label={"Filter by " + key}
              className={field}
              value={filters[key]}
              onChange={(e) => apply({ ...filters, [key]: e.target.value })}
            >
              <option value="">
                {key === "provider" ? "All providers" : "All statuses"}
              </option>
              {options.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          ),
        )}
        <button onClick={() => apply(empty)} className="text-sm text-blue-700">
          Clear filters
        </button>
      </div>
      <p aria-live="polite" className="text-sm text-slate-600">
        {matches.length} of {rows.length} resources ·{" "}
        {formatCurrency(total(matches))} per month
      </p>
      <ResourceTable
        rows={matches.slice((current - 1) * 10, current * 10)}
        inventoryPage
        edit={setItem}
        remove={remove}
      />
      {pages > 1 && (
        <div className="flex items-center justify-end gap-4 text-sm">
          <button
            className="disabled:opacity-40"
            disabled={current === 1}
            onClick={() => setPage(current - 1)}
          >
            Previous
          </button>
          {current} / {pages}
          <button
            className="disabled:opacity-40"
            disabled={current === pages}
            onClick={() => setPage(current + 1)}
          >
            Next
          </button>
        </div>
      )}
      {item && (
        <ResourceForm
          busy={busy}
          item={item}
          close={() => setItem(null)}
          submit={submit}
        />
      )}
    </div>
  );
}
