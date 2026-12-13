export function check(ok, message = "Invalid input", status = 400) {
  if (!ok) throw Object.assign(new Error(message), { publicStatus: status });
}
export function text(value, label) {
  check(
    typeof value === "string" &&
      value.trim().length &&
      value.trim().length <= 80,
    "Enter a valid " + label,
  );
  return value.trim();
}
export function password(value) {
  check(
    typeof value === "string" &&
      value.trim().length >= 8 &&
      Buffer.byteLength(value) <= 72,
    "Password needs at least 8 characters and at most 72 bytes",
  );
  return value;
}
export function resource(data = {}) {
  const { provider, status, monthlyCost } = data;
  check(["AWS", "Azure", "GCP"].includes(provider), "Unknown provider");
  check(["Running", "Stopped", "Pending"].includes(status), "Unknown status");
  check(
    Number.isFinite(monthlyCost) &&
      monthlyCost >= 0 &&
      monthlyCost <= 99999999.99 &&
      Number(monthlyCost.toFixed(2)) === monthlyCost,
    "Enter a valid USD cost with up to two decimals",
  );
  return {
    name: text(data.name, "name"),
    type: text(data.type, "type"),
    region: text(data.region, "region"),
    provider,
    status,
    monthlyCost,
  };
}
