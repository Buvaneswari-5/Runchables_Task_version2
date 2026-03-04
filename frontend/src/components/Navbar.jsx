import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const isActive = (path) => location.pathname === path;

  const base = "px-3 py-2 rounded-md text-sm font-medium transition";
  const active = "bg-white text-blue-600";
  const inactive = "text-white hover:bg-white/10";

  const handleLogout = async () => {
    try {
      await API.post("/api/auth/logout");
    } catch {
      // ignore
    }
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-white font-bold text-lg">Runchables Task</h1>

        <div className="flex gap-2 items-center flex-wrap">
          <Link to="/" className={`${base} ${isActive("/") ? active : inactive}`}>
            Create Message
          </Link>
          <Link
            to="/database-messages"
            className={`${base} ${isActive("/database-messages") ? active : inactive}`}
          >
            Database Messages
          </Link>
          <Link
            to="/redis-messages"
            className={`${base} ${isActive("/redis-messages") ? active : inactive}`}
          >
            Redis Messages
          </Link>
          <Link
            to="/queue-monitor"
            className={`${base} ${isActive("/queue-monitor") ? active : inactive}`}
          >
            📡 Queue Monitor
          </Link>

          {user && (
            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/30">
              <div className="flex items-center gap-2">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border-2 border-white/50"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold">
                    {user.name?.charAt(0)}
                  </div>
                )}
                <span className="text-white text-sm font-medium hidden md:block">
                  {user.name}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-md text-sm font-medium bg-white/10 hover:bg-white/20 text-white transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
