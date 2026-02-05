// src/pages/admin/AdminPlaceDetailsPage.tsx
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { StatusBadge } from "../../components/admin/StatusBadge";
import { ConfirmModal } from "../../components/common/ConfirmModal";
import { Loader } from "../../components/common/Loader";
import { mockPlaces } from "../../mocks/data";
import type { OpeningHours } from "../../types";
import styles from "./AdminPlaceDetailsPage.module.css";

const days: (keyof OpeningHours)[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export const AdminPlaceDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [deleteModal, setDeleteModal] = useState(false);

  // TODO: Fetch place from API
  // TODO: Connect to Redux state
  const isLoading = false;

  const place = mockPlaces.find((p) => p.id === id);

  const handleDelete = () => {
    // TODO: Implement delete API call
    // TODO: Show success toast
    console.log("Deleting place:", id);
    setDeleteModal(false);
    navigate("/admin/places");
  };

  const handleToggleStatus = () => {
    // TODO: Implement status toggle API call
    console.log("Toggling status for:", id);
  };

  if (isLoading) {
    return <Loader size="large" text="Loading place details..." />;
  }

  if (!place) {
    return (
      <div className={styles.notFound}>
        <h1 className={styles.notFoundTitle}>Place Not Found</h1>
        <Link to="/admin/places" className={styles.actionButton}>
          Back to Places
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Link to="/admin/places" className={styles.backButton}>
            ← Back to Places
          </Link>
          <h1 className={styles.title}>{place.name}</h1>
          <div className={styles.meta}>
            <span className={styles.category}>{place.category.name}</span>
            <StatusBadge status={place.status} />
          </div>
        </div>

        <div className={styles.actions}>
          <Link to="/" className={styles.actionButton}>
            View on Site
          </Link>
          <button className={styles.actionButton} onClick={handleToggleStatus}>
            {place.status === "active" ? "Deactivate" : "Activate"}
          </button>
          <Link
            to={`/admin/places/${place.id}/edit`}
            className={`${styles.actionButton} ${styles.primary}`}
          >
            Edit Place
          </Link>
          <button
            className={`${styles.actionButton} ${styles.danger}`}
            onClick={() => setDeleteModal(true)}
          >
            Delete
          </button>
        </div>
      </div>

      <div className={styles.content}>
        {/* Gallery */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>
            Gallery ({place.gallery.length} images)
          </h2>
          <div className={styles.gallery}>
            {place.gallery.map((image) => (
              <img
                key={image.id}
                src={image.url}
                alt={image.alt}
                className={styles.galleryImage}
              />
            ))}
          </div>
        </div>

        {/* Description */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Description</h2>
          <p className={styles.description}>{place.description}</p>
        </div>

        {/* Quick Info */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Quick Info</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <p className={styles.infoLabel}>Created</p>
              <p className={styles.infoValue}>
                {new Date(place.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div className={styles.infoItem}>
              <p className={styles.infoLabel}>Last Updated</p>
              <p className={styles.infoValue}>
                {new Date(place.updatedAt).toLocaleDateString()}
              </p>
            </div>
            {place.pricing && (
              <div className={styles.infoItem}>
                <p className={styles.infoLabel}>Price (Adult)</p>
                <p className={styles.infoValue}>
                  {place.pricing.adult} {place.pricing.currency}
                </p>
              </div>
            )}
            {place.address && (
              <div className={styles.infoItem}>
                <p className={styles.infoLabel}>Location</p>
                <p className={styles.infoValue}>
                  {place.address.city}, {place.address.country}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Opening Hours */}
        {place.openingHours && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Opening Hours</h2>
            <div className={styles.hoursTable}>
              {days.map((day) => (
                <div key={day} className={styles.hoursRow}>
                  <span>{day.charAt(0).toUpperCase() + day.slice(1)}</span>
                  <span>
                    {place.openingHours![day].isClosed
                      ? "Closed"
                      : `${place.openingHours![day].open} - ${place.openingHours![day].close}`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Address */}
        {place.address && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Address</h2>
            <p>{place.address.street}</p>
            <p>
              {place.address.postalCode} {place.address.city}
            </p>
            <p>{place.address.country}</p>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={deleteModal}
        title="Delete Place"
        message={`Are you sure you want to delete "${place.name}"? This action cannot be undone.`}
        icon="🗑️"
        confirmText="Delete"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteModal(false)}
      />
    </div>
  );
};
