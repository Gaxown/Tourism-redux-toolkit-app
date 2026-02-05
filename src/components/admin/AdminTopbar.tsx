// src/components/admin/AdminTopbar.tsx
import { useLocation } from "react-router-dom";
import { useAppDispatch } from "../../app/hooks";
import { toggleSidebar } from "../../app/slices/uiSlice";
import styles from "./AdminTopbar.module.css";

const getPageTitle = (pathname: string): string => {
  const routes: Record<string, string> = {
    "/admin": "Dashboard",
    "/admin/dashboard": "Dashboard",
    "/admin/places": "Places Management",
    "/admin/places/new": "Create New Place",
  };

  if (pathname.match(/\/admin\/places\/[^/]+\/edit/)) {
    return "Edit Place";
  }

  if (pathname.match(/\/admin\/places\/[^/]+$/)) {
    return "Place Details";
  }

  return routes[pathname] || "Admin";
};

export const AdminTopbar = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);

  // TODO: Get real user data from Redux auth state
  const user = {
    name: "Admin User",
    role: "Administrator",
  };

  const handleToggleSidebar = () => {
    dispatch(toggleSidebar());
  };

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <button
          className={styles.menuButton}
          onClick={handleToggleSidebar}
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
        <h1 className={styles.title}>{pageTitle}</h1>
      </div>

      <div className={styles.right}>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className={styles.userName}>{user.name}</p>
            <p className={styles.userRole}>{user.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
};
