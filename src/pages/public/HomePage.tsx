// src/pages/public/HomePage.tsx
import { Link } from "react-router-dom";
import { PlaceGrid } from "../../components/public/PlaceGrid";
import { NewsletterForm } from "../../components/public/NewsletterForm";
import { mockCategories, mockPlaces } from "../../mocks/data";
import styles from "./HomePage.module.css";

const categoryIcons: Record<string, string> = {
  beaches: "🏖️",
  restaurants: "🍽️",
  hotels: "🏨",
  attractions: "🎭",
  nature: "🌿",
  shopping: "🛍️",
};

export const HomePage = () => {
  // TODO: Fetch featured places from API
  // TODO: Fetch categories with counts from API
  const featuredPlaces = mockPlaces.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Welcome to Nador</h1>
        <p className={styles.heroSubtitle}>
          Discover the hidden gem of Morocco's Mediterranean coast. Explore
          pristine beaches, delicious cuisine, rich culture, and unforgettable
          experiences.
        </p>
        <Link to="/places" className={styles.heroButton}>
          Explore Places
        </Link>
      </section>

      {/* Categories Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Explore by Category</h2>
        <div className={styles.categories}>
          {mockCategories.map((category) => (
            <Link
              key={category.id}
              to={`/places?category=${category.slug}`}
              className={styles.categoryCard}
            >
              <span className={styles.categoryIcon}>
                {categoryIcons[category.slug] || "📍"}
              </span>
              <div>
                <p className={styles.categoryName}>{category.name}</p>
                <p className={styles.categoryCount}>
                  {/* TODO: Get actual count from API */}
                  View all
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Places Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Featured Places</h2>
        <div className={styles.featured}>
          <PlaceGrid places={featuredPlaces} />
        </div>
        <Link
          to="/places"
          className={styles.heroButton}
          style={{ marginTop: "1rem" }}
        >
          View All Places
        </Link>
      </section>

      {/* Newsletter Section */}
      <section className={styles.newsletterSection}>
        <h2 className={styles.newsletterTitle}>Stay Updated</h2>
        <p className={styles.newsletterDescription}>
          Subscribe to our newsletter and never miss updates about new places,
          events, and travel tips for Nador.
        </p>
        <div className={styles.newsletterForm}>
          <NewsletterForm variant="home" />
        </div>
      </section>
    </div>
  );
};
