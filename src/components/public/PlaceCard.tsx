// src/components/public/PlaceCard.tsx
import { Link } from "react-router-dom";
import type { Place } from "../../types";
import styles from "./PlaceCard.module.css";

interface PlaceCardProps {
  place: Place;
}

export const PlaceCard = ({ place }: PlaceCardProps) => {
  const primaryImage =
    place.gallery.find((img) => img.isPrimary) || place.gallery[0];

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={primaryImage?.url || "/placeholder-image.jpg"}
          alt={primaryImage?.alt || place.name}
          className={styles.image}
        />
        <span className={styles.category}>{place.category.name}</span>
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{place.name}</h3>
        <p className={styles.excerpt}>{place.excerpt}</p>
        <Link to={`/places/${place.id}`} className={styles.link}>
          View Details →
        </Link>
      </div>
    </article>
  );
};
