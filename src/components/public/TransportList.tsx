// src/components/public/TransportList.tsx
import type { TransportOption } from "../../types";
import styles from "./TransportList.module.css";

interface TransportListProps {
  options: TransportOption[];
}

const getTransportIcon = (type: TransportOption["type"]): string => {
  const icons: Record<TransportOption["type"], string> = {
    bus: "🚌",
    taxi: "🚕",
    train: "🚆",
    walking: "🚶",
    car: "🚗",
    other: "🚏",
  };
  return icons[type];
};

export const TransportList = ({ options }: TransportListProps) => {
  return (
    <div className={styles.list}>
      {options.map((option) => (
        <div key={option.id} className={styles.item}>
          <span className={styles.icon}>{getTransportIcon(option.type)}</span>
          <div className={styles.content}>
            <p className={styles.type}>{option.type}</p>
            <p className={styles.description}>{option.description}</p>
            {option.details && (
              <p className={styles.details}>{option.details}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
