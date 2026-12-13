function StatusBadge({ status }) {
  const statusStyles = {
    Running: "bg-emerald-50 text-emerald-700",
    Stopped: "bg-red-50 text-red-600",
    Pending: "bg-amber-50 text-amber-700",
  };

  const dotStyles = {
    Running: "bg-emerald-500",
    Stopped: "bg-red-500",
    Pending: "bg-amber-500",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1.5
      rounded-full text-xs font-semibold
      ${statusStyles[status] || "bg-slate-100 text-slate-600"}`}
    >
      <span
        className={`w-2 h-2 rounded-full
        ${dotStyles[status] || "bg-slate-400"}`}
      />

      {status}
    </span>
  );
}

export default StatusBadge;
