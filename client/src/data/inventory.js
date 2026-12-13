import { recentResources } from "./mockData.js";

export const providers = ["AWS", "Azure", "GCP"];
export const statuses = ["Running", "Stopped", "Pending"];
export const colors = ["#f59e0b", "#2563eb", "#10b981"];
export const storageKey = "cloudtrack.demo.resources.v1";

export function loadRows() {
  const raw = localStorage.getItem(storageKey);
  if (!raw) return recentResources;
  const rows = JSON.parse(raw);
  if (
    !Array.isArray(rows) ||
    !rows.every(
      (row) =>
        row &&
        ["name", "type", "region"].every((k) => typeof row[k] === "string") &&
        providers.includes(row.provider) &&
        statuses.includes(row.status) &&
        Number.isFinite(row.monthlyCost) &&
        row.monthlyCost >= 0 &&
        row.id != null,
    )
  )
    throw new Error("Invalid inventory");
  return rows;
}

export function total(rows) {
  return (
    rows.reduce((sum, r) => sum + Math.round(r.monthlyCost * 100), 0) / 100
  );
}

export function filterRows(rows, query, provider, status) {
  const term = query.trim().toLowerCase();
  return rows.filter(
    (r) =>
      (!provider || r.provider === provider) &&
      (!status || r.status === status) &&
      [r.name, r.type, r.region].some((field) =>
        field.toLowerCase().includes(term),
      ),
  );
}

export function upsert(rows, item) {
  return rows.some((r) => r.id === item.id)
    ? rows.map((r) => (r.id === item.id ? item : r))
    : [item, ...rows];
}
