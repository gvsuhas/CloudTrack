import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";
import { Session } from "./session";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined);
  useEffect(() => {
    let active = true;
    function expire() {
      setUser(null);
    }
    window.addEventListener("session-ended", expire);
    api
      .get("/auth/me")
      .then((data) => {
        if (active) setUser(data);
      })
      .catch(() => {
        if (active) setUser(null);
      });
    return () => {
      active = false;
      window.removeEventListener("session-ended", expire);
    };
  }, []);
  async function authenticate(action, data) {
    const result = await api.post("/auth/" + action, data);
    setUser(result);
  }
  async function logout() {
    try {
      if (!user.demo) await api.post("/auth/logout");
      setUser(null);
    } catch (error) {
      toast.error(error.message);
    }
  }
  function demo() {
    setUser({ id: "demo", demo: true, name: "G.V. Suhas" });
  }
  return (
    <Session.Provider value={{ user, setUser, authenticate, logout, demo }}>
      {user === undefined ? (
        <p className="p-8">Opening CloudTrack…</p>
      ) : (
        children
      )}
    </Session.Provider>
  );
}
