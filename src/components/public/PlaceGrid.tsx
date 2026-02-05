// src/components/public/PlaceGrid.tsx
import type { Place } from "../../types";
import { PlaceCard } from "./PlaceCard";
import { EmptyState } from "../common/EmptyState";
import styles from "./PlaceGrid.module.css";

interface PlaceGridProps {
  places: Place[];
}

export const PlaceGrid = ({ places }: PlaceGridProps) => {
  if (places.length === 0) {
    return (
      <EmptyState
        icon="🔍"
        title="No places found"
        description="Try adjusting your search or filter criteria to find what you're looking for."
      />
    );
  }

  return (
    <div className={styles.grid}>
      {places.map((place) => (
        <PlaceCard key={place.id} place={place} />
      ))}
    </div>
  );
};
