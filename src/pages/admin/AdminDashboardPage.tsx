// src/pages/admin/AdminDashboardPage.tsx
import { Link } from "react-router-dom";
import { StatCard } from "../../components/admin/StatCard";
import { mockDashboardStats, mockPlaces } from "../../mocks/data";
import styles from "./AdminDashboardPage.module.css";

export const AdminDashboardPage = () => {
  // TODO: Fetch dashboard stats from API
  // TODO: Connect to Redux state
  const stats = mockDashboardStats;
  const recentPlaces = mockPlaces.slice(0, 5);

  return (
    <div className={styles.page}>
      {/* Welcome Section */}
      <div className={styles.welcome}>
        <h1 className={styles.welcomeTitle}>Welcome back, Admin!</h1>
        <p className={styles.welcomeSubtitle}>
          Here's what's happening with your tourist guide today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        <StatCard
          icon="📍"
          label="Total Places"
          value={stats.totalPlaces}
          variant="primary"
        />
        <StatCard
          icon="✅"
          label="Active Places"
          value={stats.activePlaces}
          variant="success"
        />
        <StatCard
          icon="⏸️"
          label="Inactive Places"
          value={stats.inactivePlaces}
          variant="warning"
        />
        <StatCard
          icon="📧"
          label="Newsletter Subscribers"
          value={stats.newsletterSubscribers}
          variant="info"
        />
      </div>

      {/* Quick Actions */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Quick Actions</h2>
        <div className={styles.quickActions}>
          <Link to="/admin/places/new" className={styles.actionButton}>
            <span className={styles.actionIcon}>➕</span>
            <span className={styles.actionLabel}>Add New Place</span>
          </Link>
          <Link to="/admin/places" className={styles.actionButton}>
            <span className={styles.actionIcon}>📋</span>
            <span className={styles.actionLabel}>Manage Places</span>
          </Link>
          <Link to="/" className={styles.actionButton}>
            <span className={styles.actionIcon}>🌐</span>
            <span className={styles.actionLabel}>View Website</span>
          </Link>
        </div>
      </div>

      {/* Two Column Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {/* Places by Category */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Places by Category</h2>
          <div className={styles.categoryList}>
            {stats.placesByCategory.map((item) => (
              <div key={item.category} className={styles.categoryItem}>
                <span className={styles.categoryName}>{item.category}</span>
                <span className={styles.categoryCount}>
                  {item.count} places
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Places */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Recently Added</h2>
          <div className={styles.recentList}>
            {recentPlaces.map((place) => (
              <div key={place.id} className={styles.recentItem}>
                <span className={styles.recentName}>{place.name}</span>
                <span className={styles.recentDate}>
                  {new Date(place.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Activity Overview</h2>
        <div className={styles.chartPlaceholder}>
          📊 Chart placeholder - Will be implemented with a charting library
        </div>
      </div>
    </div>
  );
};
