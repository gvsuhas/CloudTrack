import { useSession } from "../context/session";
import { Menu, ChevronRight, UserRound } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function Navbar({ onMenuClick }) {
  const { user } = useSession();
  const location = useLocation();

  const pageTitles = {
    "/": "Dashboard",
    "/resources": "Resources",
    "/analytics": "Analytics",
    "/profile": "Profile",
  };

  const currentPage = pageTitles[location.pathname] || "CloudTrack";

  return (
    <header
      className="sticky top-0 z-30 bg-white border-b
      border-slate-200 h-20 flex items-center
      justify-between px-5 md:px-8"
    >
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
        >
          <Menu size={24} />
        </button>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block text-sm text-slate-400">
            Workspace
          </span>

          <ChevronRight size={16} className="hidden sm:block text-slate-400" />

          <span className="font-semibold text-slate-800">{currentPage}</span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        <span
          className="hidden sm:flex items-center gap-2
          bg-blue-50 text-blue-700 text-xs font-medium
          px-3 py-1.5 rounded-full"
        >
          {user.demo ? "Demo Workspace" : "My workspace"}
        </span>

        <Link to="/profile" className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full bg-blue-100
            text-blue-600 flex items-center justify-center"
          >
            <UserRound size={21} />
          </div>

          <div className="hidden md:block">
            <p className="text-sm font-semibold text-slate-800">{user.name}</p>

            <p className="text-xs text-slate-500">
              {user.demo ? "Demo Account" : "Personal account"}
            </p>
          </div>
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
