// src/layouts/AdminLayout.tsx
import { Outlet } from "react-router-dom";
import { AdminSidebar } from "../components/admin/AdminSidebar";
import { AdminTopbar } from "../components/admin/AdminTopbar";
import { useAppSelector } from "../app/hooks";
import styles from "./AdminLayout.module.css";

export const AdminLayout = () => {
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);

  return (
    <div className={styles.layout}>
      <aside
        className={`${styles.sidebar} ${sidebarOpen ? styles.open : styles.collapsed}`}
      >
        <AdminSidebar />
      </aside>
      <div className={styles.content}>
        <AdminTopbar />
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
