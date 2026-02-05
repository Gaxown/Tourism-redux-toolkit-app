// src/components/public/GalleryCarousel.tsx
import { useState } from "react";
import type { GalleryImage } from "../../types";
import styles from "./GalleryCarousel.module.css";

interface GalleryCarouselProps {
  images: GalleryImage[];
}

export const GalleryCarousel = ({ images }: GalleryCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className={styles.carousel}>
        <img
          src="/placeholder-image.jpg"
          alt="No images available"
          className={styles.mainImage}
        />
      </div>
    );
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToImage = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className={styles.carousel}>
      <img
        src={images[currentIndex].url}
        alt={images[currentIndex].alt}
        className={styles.mainImage}
      />

      {images.length > 1 && (
        <>
          <div className={styles.navigation}>
            <button
              className={styles.navButton}
              onClick={goToPrevious}
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              className={styles.navButton}
              onClick={goToNext}
              aria-label="Next image"
            >
              ›
            </button>
          </div>

          <span className={styles.counter}>
            {currentIndex + 1} / {images.length}
          </span>
        </>
      )}

      {images.length > 1 && (
        <div className={styles.thumbnails}>
          {images.map((image, index) => (
            <button
              key={image.id}
              className={`${styles.thumbnail} ${index === currentIndex ? styles.active : ""}`}
              onClick={() => goToImage(index)}
            >
              <img src={image.url} alt={image.alt} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
