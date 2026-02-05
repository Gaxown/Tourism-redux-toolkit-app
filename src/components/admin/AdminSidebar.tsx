// src/components/admin/AdminSidebar.tsx
import { NavLink, useNavigate } from "react-router-dom";
import styles from "./AdminSidebar.module.css";

const navItems = [
  { path: "/admin/dashboard", icon: "📊", label: "Dashboard" },
  { path: "/admin/places", icon: "📍", label: "Places" },
];

export const AdminSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // TODO: Implement logout logic
    // TODO: Clear JWT from localStorage
    // TODO: Clear Redux auth state
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <NavLink to="/admin">🌴 Nador Admin</NavLink>
      </div>

      <nav className={styles.nav}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ""}`
            }
          >
            <span className={styles.navIcon}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.footer}>
        <button className={styles.logoutButton} onClick={handleLogout}>
          <span className={styles.navIcon}>🚪</span>
          Logout
        </button>
      </div>
    </aside>
  );
};
