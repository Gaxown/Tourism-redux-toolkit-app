// src/components/public/AddressBlock.tsx
import type { Address } from "../../types";
import styles from "./AddressBlock.module.css";

interface AddressBlockProps {
  address: Address;
}

export const AddressBlock = ({ address }: AddressBlockProps) => {
  const getMapsUrl = (): string => {
    if (address.coordinates) {
      return `https://www.google.com/maps?q=${address.coordinates.lat},${address.coordinates.lng}`;
    }
    const query = encodeURIComponent(
      `${address.street}, ${address.city}, ${address.country}`,
    );
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
  };

  return (
    <div className={styles.address}>
      <p className={styles.street}>{address.street}</p>
      <p className={styles.city}>
        {address.postalCode && `${address.postalCode} `}
        {address.city}
        {address.region && `, ${address.region}`}
      </p>
      <p>{address.country}</p>

      <a
        href={getMapsUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.mapLink}
      >
        📍 View on Google Maps
      </a>
    </div>
  );
};
