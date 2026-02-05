// src/components/public/OpeningHoursTable.tsx
import type { OpeningHours } from "../../types";
import styles from "./OpeningHoursTable.module.css";

interface OpeningHoursTableProps {
  hours: OpeningHours;
}

const dayOrder: (keyof OpeningHours)[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const getDayName = (day: string): string => {
  return day.charAt(0).toUpperCase() + day.slice(1);
};

const getTodayIndex = (): number => {
  const day = new Date().getDay();
  // JavaScript: Sunday = 0, Monday = 1, etc.
  // Our order: Monday = 0, Sunday = 6
  return day === 0 ? 6 : day - 1;
};

export const OpeningHoursTable = ({ hours }: OpeningHoursTableProps) => {
  const todayIndex = getTodayIndex();

  return (
    <div className={styles.table}>
      {dayOrder.map((day, index) => {
        const dayHours = hours[day];
        const isToday = index === todayIndex;

        return (
          <div
            key={day}
            className={`${styles.row} ${isToday ? styles.today : ""}`}
          >
            <span className={styles.day}>
              {getDayName(day)} {isToday && "(Today)"}
            </span>
            {dayHours.isClosed ? (
              <span className={styles.closed}>Closed</span>
            ) : (
              <span className={styles.hours}>
                {dayHours.open} - {dayHours.close}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
