import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Resources from "./pages/Resources";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AuthProvider from "./context/AuthContext";
import { useSession } from "./context/session";
import api from "./services/api";
import { recentResources } from "./data/mockData";
import { loadRows, storageKey, upsert } from "./data/inventory";

const samples = recentResources.map(row => ({
  ...row, id: "sample-" + row.id, sample: true,
}));

function Workspace({ demo }) {
  const [includeSamples, setIncludeSamples] = useState(true);
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { logout } = useSession();
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const result = demo ? loadRows() : await api.get("/resources");
        if (active) setRows(result);
      } catch (err) {
        if (active) setError(err.message);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [demo]);
  async function save(record, action) {
    if (record.sample) return false;
    if (busy) return false;
    setBusy(true);
    try {
      let saved = record;
      if (!demo) {
        saved =
          action === "add"
            ? await api.post("/resources", record)
            : action === "edit"
              ? await api.put("/resources/" + record.id, record)
              : await api.delete("/resources/" + record.id);
      }
      const next =
        action === "delete"
          ? rows.filter((r) => r.id !== record.id)
          : upsert(rows, saved);
      if (demo) localStorage.setItem(storageKey, JSON.stringify(next));
      setRows(next);
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  }
  if (error)
    return (
      <div role="alert" className="p-8">
        {error} <button onClick={() => location.reload()}>Retry</button> ·{" "}
        <button onClick={logout}>Sign out</button>
      </div>
    );
  if (!rows) return <p className="p-8">Loading inventory…</p>;
  const combined = !demo && includeSamples;
  const inventory = {
    rows: combined ? [...rows, ...samples] : rows,
    preview: combined && !rows.length,
    sampleControl: !demo && (
      <label className="flex flex-wrap items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        <input type="checkbox" checked={includeSamples}
          onChange={event => setIncludeSamples(event.target.checked)} />
        Include {samples.length} sample resources in totals and charts
        <span className="ml-auto">Your saved resources: {rows.length}</span>
      </label>
    ),
  };
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Dashboard {...inventory} />} />
        <Route
          path="/resources"
          element={<Resources {...inventory} save={save} busy={busy} />}
        />
        <Route path="/analytics" element={<Analytics {...inventory} />} />
        <Route path="/profile" element={<Profile rows={rows} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
function Site() {
  const { user } = useSession();
  if (user) return <Workspace key={user.id} demo={!!user.demo} />;
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Toaster />
      <AuthProvider>
        <Site />
      </AuthProvider>
    </BrowserRouter>
  );
}
