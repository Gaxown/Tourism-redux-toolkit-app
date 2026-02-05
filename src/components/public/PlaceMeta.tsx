// src/components/public/PlaceMeta.tsx
import type { Place } from "../../types";
import { OpeningHoursTable } from "./OpeningHoursTable";
import { PricingBlock } from "./PricingBlock";
import { AddressBlock } from "./AddressBlock";
import { TransportList } from "./TransportList";
import styles from "./PlaceMeta.module.css";

interface PlaceMetaProps {
  place: Place;
}

export const PlaceMeta = ({ place }: PlaceMetaProps) => {
  const hasOpeningHours = place.openingHours !== undefined;
  const hasPricing = place.pricing !== undefined;
  const hasAddress = place.address !== undefined;
  const hasTransport =
    place.transportOptions && place.transportOptions.length > 0;

  if (!hasOpeningHours && !hasPricing && !hasAddress && !hasTransport) {
    return null;
  }

  return (
    <div className={styles.meta}>
      {hasOpeningHours && (
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>
            <span className={styles.icon}>🕐</span>
            Opening Hours
          </h3>
          <OpeningHoursTable hours={place.openingHours!} />
        </div>
      )}

      {hasPricing && (
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>
            <span className={styles.icon}>💰</span>
            Pricing
          </h3>
          <PricingBlock pricing={place.pricing!} />
        </div>
      )}

      {hasAddress && (
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>
            <span className={styles.icon}>📍</span>
            Location
          </h3>
          <AddressBlock address={place.address!} />
        </div>
      )}

      {hasTransport && (
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>
            <span className={styles.icon}>🚌</span>
            How to Get There
          </h3>
          <TransportList options={place.transportOptions!} />
        </div>
      )}
    </div>
  );
};
