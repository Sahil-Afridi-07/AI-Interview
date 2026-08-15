import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";
import toast from "react-hot-toast";

export default function Navbar() {
    const navigate = useNavigate();

    const authUser = useAuthStore((state) => state.authUser);
    const logout = useAuthStore((state) => state.logout);
    const handleLogout = async () => {
        await logout();
        toast.success("Logout Successfully")
        navigate("/login");
    };

    const navLinkClass = ({ isActive }) =>
    `px-5 py-2 rounded-lg transition ${
      isActive
        ? "bg-indigo-600 text-white"
        : "text-slate-300 hover:text-white hover:bg-slate-800"
    }`;

  return (
    <header className="bg-slate-950 border-b border-slate-800">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-white"
        >
          Prep<span className="text-indigo-500">Pilot</span>
        </Link>

        {/* Auth Buttons */}
        {authUser?(
            <div className="flex items-center gap-3">
                <Link className="px-4 py-2 rounded-lg text-slate-300 hover:text-white transition"
                 to="/dashboard"
                >
                    Dashboard
                </Link>

                <button
                 onClick={handleLogout}
                 className="px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
                >
                    Logout
                </button>
            </div>
        ):(
          <div className="flex items-center gap-3">
            <NavLink
              to="/login"
              className={navLinkClass}
            >
              Login
            </NavLink>

            <NavLink
              to="/signup"
              className={navLinkClass}
            >
              Sign Up
            </NavLink>
          </div>
        )}
      </nav>
    </header>
  );
}