// src/components/admin/StatCard.tsx
import styles from "./StatCard.module.css";

interface StatCardProps {
  icon: string;
  label: string;
  value: number | string;
  variant?: "primary" | "success" | "warning" | "danger" | "info";
  trend?: {
    value: number;
    direction: "up" | "down";
  };
}

export const StatCard = ({
  icon,
  label,
  value,
  variant = "primary",
  trend,
}: StatCardProps) => {
  return (
    <div className={styles.card}>
      <div className={`${styles.icon} ${styles[variant]}`}>{icon}</div>
      <div className={styles.content}>
        <p className={styles.label}>{label}</p>
        <p className={styles.value}>{value}</p>
        {trend && (
          <p className={`${styles.trend} ${styles[trend.direction]}`}>
            {trend.direction === "up" ? "↑" : "↓"} {trend.value}%
          </p>
        )}
      </div>
    </div>
  );
};
