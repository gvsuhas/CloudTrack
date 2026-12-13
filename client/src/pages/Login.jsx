import { useState } from "react";
import { Link } from "react-router-dom";
import { Cloud } from "lucide-react";
import { useSession } from "../context/session";

export default function Login({ register = false }) {
  const { authenticate, demo } = useSession();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    try {
      await authenticate(register ? "register" : "login", values);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 p-5">
      <section className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <div className="flex items-center gap-2 text-2xl font-bold">
          <Cloud className="text-blue-600" />
          CloudTrack
        </div>
        <h1 className="mt-6 text-3xl font-bold">
          {register ? "Create account" : "Welcome back"}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your cloud inventory and monthly costs.
        </p>
        <form onSubmit={submit} className="my-6 grid gap-4 text-sm">
          {register && (
            <label>
              Name
              <input name="name" required autoComplete="name" maxLength={80} />
            </label>
          )}
          <label>
            Email
            <input
              name="email"
              required
              type="email"
              autoComplete="email"
              maxLength={80}
            />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              required
              minLength={8}
              placeholder="At least 8 characters"
              autoComplete={register ? "new-password" : "current-password"}
            />
          </label>
          {error && (
            <p role="alert" className="text-red-700">
              {error}
            </p>
          )}
          <button
            disabled={busy}
            className="rounded-xl bg-blue-600 p-3 font-semibold text-white"
          >
            {busy ? "Please wait…" : register ? "Register" : "Sign in"}
          </button>
        </form>
        <Link className="text-blue-700" to={register ? "/login" : "/register"}>
          {register ? "Already registered? Sign in" : "Create an account"}
        </Link>
        <button
          disabled={busy}
          onClick={demo}
          className="mt-5 block w-full rounded-xl border border-slate-300 p-3"
        >
          Explore demo
        </button>
      </section>
    </main>
  );
}
