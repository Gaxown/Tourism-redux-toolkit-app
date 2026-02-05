// src/components/admin/StatusBadge.tsx
import type { PlaceStatus } from "../../types";
import styles from "./StatusBadge.module.css";

interface StatusBadgeProps {
  status: PlaceStatus | "pending";
}

const statusLabels: Record<PlaceStatus | "pending", string> = {
  active: "Active",
  inactive: "Inactive",
  pending: "Pending",
};

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      <span className={styles.dot}></span>
      {statusLabels[status]}
    </span>
  );
};
