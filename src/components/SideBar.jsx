import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  UserCheck,
  Stethoscope,
  Users,
  FolderPlus,
  Calendar,
  User,
  LogOut,
} from "lucide-react";

function SideBar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const adminMenu = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    {
      name: "Pending Doctors",
      path: "/admin/pendingdoctors",
      icon: UserCheck,
    },
    { name: "All Doctors", path: "/admin/doctors", icon: Stethoscope },
    { name: "Patients", path: "/admin/patients", icon: Users },
    { name: "Categories", path: "/admin/categories", icon: FolderPlus },
  ];

  const doctorMenu = [
    { name: "Dashboard", path: "/doctor/dashboard", icon: LayoutDashboard },
    { name: "My Profile", path: "/doctor/profile", icon: User },
    { name: "Appointments", path: "/doctor/appointments", icon: Calendar },
  ];

  const menu = user?.role === "admin" ? adminMenu : doctorMenu;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="min-h-screen w-64 bg-slate-950 text-white flex flex-col">
      {/* Header */}
      <div className="px-6 py-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold">AIDoctor</h1>
        <p className="text-sm text-slate-400 mt-1 capitalize">
          {user?.role} panel
        </p>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  isActive ? "bg-blue-600" : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-red-600"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default SideBar;
