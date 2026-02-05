// src/pages/public/PlaceDetailsPage.tsx
import { Link, useParams } from "react-router-dom";
import { GalleryCarousel } from "../../components/public/GalleryCarousel";
import { PlaceMeta } from "../../components/public/PlaceMeta";
import { Loader } from "../../components/common/Loader";
import { mockPlaces } from "../../mocks/data";
import styles from "./PlaceDetailsPage.module.css";

export const PlaceDetailsPage = () => {
  const { id } = useParams<{ id: string }>();

  // TODO: Fetch place from API by ID
  // TODO: Connect to Redux state for selectedPlace
  const isLoading = false; // TODO: Get from Redux state

  // Find place from mock data (will be replaced with API call)
  const place = mockPlaces.find((p) => p.id === id);

  if (isLoading) {
    return <Loader size="large" text="Loading place details..." />;
  }

  if (!place) {
    return (
      <div className={styles.notFound}>
        <h1 className={styles.notFoundTitle}>Place Not Found</h1>
        <p className={styles.notFoundText}>
          The place you're looking for doesn't exist or has been removed.
        </p>
        <Link to="/places" className={styles.notFoundButton}>
          Back to Places
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Link to="/places" className={styles.backLink}>
        ← Back to Places
      </Link>

      <header className={styles.header}>
        <span className={styles.category}>{place.category.name}</span>
        <h1 className={styles.title}>{place.name}</h1>
      </header>

      <div className={styles.gallery}>
        <GalleryCarousel images={place.gallery} />
      </div>

      <div className={styles.content}>
        <p className={styles.description}>{place.description}</p>
      </div>

      <PlaceMeta place={place} />
    </div>
  );
};
