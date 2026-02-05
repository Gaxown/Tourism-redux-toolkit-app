// src/components/admin/DataTable.tsx
import type { ReactNode } from "react";
import styles from "./DataTable.module.css";

interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => ReactNode;
}

interface DataTableProps<T> {
  title?: string;
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string;
  actions?: (item: T) => ReactNode;
  filters?: ReactNode;
  footer?: ReactNode;
}

export const DataTable = <T extends object>({
  title,
  columns,
  data,
  keyExtractor,
  actions,
  filters,
  footer,
}: DataTableProps<T>) => {
  return (
    <div className={styles.tableContainer}>
      {(title || filters) && (
        <div className={styles.header}>
          {title && <h3 className={styles.title}>{title}</h3>}
          {filters && <div className={styles.filters}>{filters}</div>}
        </div>
      )}

      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.header}</th>
            ))}
            {actions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={keyExtractor(item)}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render
                    ? column.render(item)
                    : ((item as Record<string, unknown>)[
                        column.key
                      ] as ReactNode)}
                </td>
              ))}
              {actions && <td className={styles.actions}>{actions(item)}</td>}
            </tr>
          ))}
        </tbody>
      </table>

      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
};
