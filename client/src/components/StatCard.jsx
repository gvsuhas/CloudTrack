function StatCard({ title, value, icon, color, background }) {
  return (
    <div className="bg-white rounded-2xl p-6
      border border-slate-200 shadow-sm
      hover:shadow-md transition-shadow">

      <div className="flex justify-between items-center">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className={`${background} ${color} p-3 rounded-xl`}>
          {icon}
        </div>
      </div>

      <h2 className="text-3xl font-bold text-slate-900 mt-4">
        {value}
      </h2>
    </div>
  );
}

export default StatCard;