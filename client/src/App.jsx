import { Cloud, CheckCircle2, Server, Database, Shield } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div className="text-center">

        {/* CloudTrack Logo */}
        <div className="flex justify-center mb-6">
          <div className="bg-blue-600/10 border border-blue-500/20 p-6 rounded-3xl">
            <Cloud size={72} className="text-blue-500" />
          </div>
        </div>

        {/* Application Name */}
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
          Cloud<span className="text-blue-500">Track</span>
        </h1>

        {/* Description */}
        <p className="text-slate-400 text-lg mt-4">
          Cloud Resource Management Dashboard
        </p>

        <p className="text-slate-500 text-sm mt-2">
          Monitor resources. Track costs. Manage infrastructure.
        </p>

        {/* Feature Icons */}
        <div className="flex justify-center gap-8 mt-10">

          <div className="flex flex-col items-center gap-2">
            <Server size={28} className="text-blue-400" />
            <span className="text-slate-400 text-sm">
              Resources
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Database size={28} className="text-purple-400" />
            <span className="text-slate-400 text-sm">
              Storage
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Shield size={28} className="text-emerald-400" />
            <span className="text-slate-400 text-sm">
              Security
            </span>
          </div>

        </div>

        {/* Setup Status */}
        <div className="inline-flex items-center gap-2 mt-10 px-5 py-3
          rounded-full bg-emerald-500/10 border border-emerald-500/20
          text-emerald-400 text-sm">

          <CheckCircle2 size={18} />
          Frontend initialized successfully

        </div>

      </div>
    </div>
  );
}

export default App;