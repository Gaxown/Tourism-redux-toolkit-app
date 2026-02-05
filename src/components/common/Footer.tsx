// src/components/common/Footer.tsx
import { Link } from "react-router-dom";
import { NewsletterForm } from "../public/NewsletterForm";
import styles from "./Footer.module.css";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h3>🌴 Nador Guide</h3>
          <p>
            Discover the beauty of Nador, Morocco. Your ultimate guide to
            exploring beaches, restaurants, hotels, and cultural attractions.
          </p>
        </div>

        <div className={styles.section}>
          <h3>Quick Links</h3>
          <ul className={styles.links}>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/places">Places</Link>
            </li>
            <li>
              <Link to="/places?category=beaches">Beaches</Link>
            </li>
            <li>
              <Link to="/places?category=restaurants">Restaurants</Link>
            </li>
          </ul>
        </div>

        <div className={`${styles.section} ${styles.newsletter}`}>
          <h3>Newsletter</h3>
          <p>Subscribe to get the latest updates about Nador's attractions.</p>
          <NewsletterForm variant="footer" />
        </div>
      </div>

      <div className={styles.bottom}>
        <p>&copy; {currentYear} Nador Tourist Guide. All rights reserved.</p>
      </div>
    </footer>
  );
};
