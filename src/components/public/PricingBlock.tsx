// src/components/public/PricingBlock.tsx
import type { Pricing } from "../../types";
import styles from "./PricingBlock.module.css";

interface PricingBlockProps {
  pricing: Pricing;
}

export const PricingBlock = ({ pricing }: PricingBlockProps) => {
  const formatPrice = (price: number): string => {
    if (price === 0) return "Free";
    return `${price} ${pricing.currency}`;
  };

  return (
    <div className={styles.pricing}>
      <div className={styles.item}>
        <span className={styles.label}>Adult</span>
        <span
          className={`${styles.price} ${pricing.adult === 0 ? styles.free : ""}`}
        >
          {formatPrice(pricing.adult)}
        </span>
      </div>

      {pricing.child !== undefined && (
        <div className={styles.item}>
          <span className={styles.label}>Child</span>
          <span
            className={`${styles.price} ${pricing.child === 0 ? styles.free : ""}`}
          >
            {formatPrice(pricing.child)}
          </span>
        </div>
      )}

      {pricing.senior !== undefined && (
        <div className={styles.item}>
          <span className={styles.label}>Senior</span>
          <span
            className={`${styles.price} ${pricing.senior === 0 ? styles.free : ""}`}
          >
            {formatPrice(pricing.senior)}
          </span>
        </div>
      )}

      {pricing.freeUnder !== undefined && (
        <div className={styles.item}>
          <span className={styles.label}>Free for under</span>
          <span className={styles.price}>{pricing.freeUnder} years</span>
        </div>
      )}

      {pricing.notes && (
        <div className={styles.notes}>
          <strong>Note:</strong> {pricing.notes}
        </div>
      )}
    </div>
  );
};
