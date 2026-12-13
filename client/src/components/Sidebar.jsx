import { useSession } from "../context/session";
import { NavLink } from "react-router-dom";
import {
  Cloud,
  LayoutDashboard,
  Server,
  ChartNoAxesCombined,
  UserRound,
  X,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Resources",
    path: "/resources",
    icon: Server,
  },
  {
    name: "Analytics",
    path: "/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    name: "Profile",
    path: "/profile",
    icon: UserRound,
  },
];

function Sidebar({ isOpen, onClose }) {
  const { user } = useSession();
  return (
    <>
      {isOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-screen w-64
          bg-[#0F172A] text-white z-50
          flex flex-col transition-transform duration-300
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 h-20 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl">
              <Cloud size={25} />
            </div>

            <h1 className="text-2xl font-bold tracking-tight">
              Cloud<span className="text-blue-400">Track</span>
            </h1>
          </div>

          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-8">
          <p className="text-slate-500 text-xs font-semibold tracking-widest px-4 mb-4">
            MAIN MENU
          </p>

          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3.5
                    rounded-xl text-sm font-medium
                    transition-all duration-200 ${
                      isActive
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <Icon size={21} />
                  {item.name}
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* User Information */}
        <div className="p-5 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-semibold">
              {user.name.slice(0, 2).toUpperCase()}
            </div>

            <div>
              <p className="text-sm font-semibold">{user.name}</p>

              <p className="text-xs text-slate-400">
                {user.demo ? "Demo Account" : "Personal account"}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
