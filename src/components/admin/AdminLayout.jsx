import { useState } from "react";

import {
  NavLink,
  Outlet,
} from "react-router-dom";

import {
  LayoutDashboard,
  ClipboardList,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import {
  useAdminAuth,
} from "../../context/adminAuthContext";

import "../../pages/admin/AdminDashboard.css";

const navigation = [
  {
    label: "Overview",
    path: "/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "Enquiries",
    path: "/admin/enquiries",
    icon: ClipboardList,
  },
];

export default function AdminLayout() {
  const { admin, logout } = useAdminAuth();

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [logoutError, setLogoutError] =
    useState("");

  const [loggingOut, setLoggingOut] =
    useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    setLogoutError("");

    try {
      await logout();
    } catch (error) {
      setLogoutError(
        error.message || "Unable to sign out."
      );
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="admin-workspace">
      <aside
        className={`admin-sidebar ${
          menuOpen ? "admin-sidebar-open" : ""
        }`}
      >
        <div className="admin-sidebar-brand">
          SHARANGA
          <span>EXPORTS</span>
        </div>

        <nav aria-label="Admin navigation">
          {navigation.map(
            ({ label, path, icon: Icon, end }) => (
              <NavLink
                key={path}
                to={path}
                end={end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `admin-nav-link ${
                    isActive ? "active" : ""
                  }`
                }
              >
                <Icon size={20} />
                {label}
              </NavLink>
            )
          )}
        </nav>

        <button
          type="button"
          className="admin-sidebar-logout"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          <LogOut size={19} />

          {loggingOut ? "Signing out..." : "Logout"}
        </button>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            className="admin-menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <span>Administration</span>

          <div className="admin-user">
            <strong>{admin?.fullName}</strong>

            <small>
              {admin?.role?.replaceAll("_", " ")}
            </small>
          </div>
        </header>

        {logoutError && (
          <p role="alert" className="admin-error">
            {logoutError}
          </p>
        )}

        <div className="admin-page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}