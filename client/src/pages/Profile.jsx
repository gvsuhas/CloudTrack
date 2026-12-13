import { useState } from "react";
import { useSession } from "../context/session";
import api from "../services/api";
import { total } from "../data/inventory";
import { formatCurrency } from "../utils/formatCurrency";
import toast from "react-hot-toast";

export default function Profile({ rows }) {
  const { user, setUser, logout } = useSession();
  const [busy, setBusy] = useState(false);
  async function update(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    try {
      const result = await api.patch(
        "/auth/me",
        Object.fromEntries(new FormData(form)),
      );
      setUser(result);
      form.reset();
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="bg-slate-900 p-8 text-white">
        <h1 className="text-2xl font-bold">{user.name}</h1>
        <p>{user.email || "Demo workspace · Browser storage only"}</p>
      </div>
      <div className="space-y-6 p-8">
        <p>
          {rows.length} resources · {formatCurrency(total(rows))} per month
        </p>
        {!user.demo && (
          <form onSubmit={update} className="grid gap-4">
            <label>
              Display name
              <input
                name="name"
                required
                maxLength={80}
                defaultValue={user.name}
              />
            </label>
            <h2 className="font-bold">Change password (optional)</h2>
            <label>
              Current password
              <input
                type="password"
                name="currentPassword"
                autoComplete="current-password"
              />
            </label>
            <label>
              New password
              <input
                type="password"
                name="newPassword"
                minLength={8}
                autoComplete="new-password"
              />
            </label>
            <button
              disabled={busy}
              className="rounded-lg bg-blue-600 p-3 text-white"
            >
              Save changes
            </button>
          </form>
        )}
        <button onClick={logout} className="text-red-700">
          {user.demo ? "Exit demo" : "Sign out of all sessions"}
        </button>
      </div>
    </section>
  );
}
