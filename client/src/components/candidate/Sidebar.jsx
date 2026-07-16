import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
  { name: "Dashboard", path: "/candidate/dashboard", icon: "🏠" },
  { name: "Resume Upload", path: "/candidate/resume-upload", icon: "📄" },
  { name: "Resume Score", path: "/candidate/score", icon: "📊" },
  {name: "Assessment", path: "/candidate/assessment", icon: "📝"},
  { name: "Interview", path: "/candidate/interview", icon: "🎥" },
  { name: "Result", path: "/candidate/result", icon: "🏆" },
  { name: "Profile", path: "/candidate/profile", icon: "👤" },
];

  return (
    <div className="h-screen bg-slate-900 text-white flex flex-col">

      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-center">
          AI Hire
        </h1>
      </div>

      {/* Menu */}
      <div className="flex-1 p-4">

        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all duration-300
              ${
                location.pathname === item.path
                  ? "bg-blue-600"
                  : "hover:bg-slate-800"
              }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}

      </div>

      {/* Logout */}
      <div className="p-4 border-t border-slate-700">

        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500 hover:text-white transition"
        >
          🚪 Logout
        </Link>

      </div>

    </div>
  );
}

export default Sidebar;