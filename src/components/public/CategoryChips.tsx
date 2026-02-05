// src/components/public/CategoryChips.tsx
import type { Category } from "../../types";
import styles from "./CategoryChips.module.css";

interface CategoryChipsProps {
  categories: Category[];
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

export const CategoryChips = ({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryChipsProps) => {
  return (
    <div className={styles.container}>
      <button
        className={`${styles.chip} ${styles.all} ${selectedCategory === null ? styles.active : ""}`}
        onClick={() => onSelectCategory(null)}
      >
        All Places
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          className={`${styles.chip} ${selectedCategory === category.id ? styles.active : ""}`}
          onClick={() => onSelectCategory(category.id)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};
