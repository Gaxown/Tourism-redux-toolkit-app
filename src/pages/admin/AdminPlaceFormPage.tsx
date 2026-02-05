// src/pages/admin/AdminPlaceFormPage.tsx
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { mockCategories, mockPlaces } from "../../mocks/data";
import type { PlaceFormData, OpeningHours, DayHours } from "../../types";
import styles from "./AdminPlaceFormPage.module.css";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  categoryId: yup.string().required("Category is required"),
  description: yup.string().required("Description is required"),
  excerpt: yup.string().required("Short description is required"),
  status: yup.string().oneOf(["active", "inactive"]).required(),
});

const defaultHours: DayHours = {
  open: "09:00",
  close: "18:00",
  isClosed: false,
};

const defaultOpeningHours: OpeningHours = {
  monday: { ...defaultHours },
  tuesday: { ...defaultHours },
  wednesday: { ...defaultHours },
  thursday: { ...defaultHours },
  friday: { ...defaultHours },
  saturday: { ...defaultHours },
  sunday: { ...defaultHours, isClosed: true },
};

const days: (keyof OpeningHours)[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export const AdminPlaceFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [openingHours, setOpeningHours] =
    useState<OpeningHours>(defaultOpeningHours);
  const [images, setImages] = useState<string[]>([]);

  // TODO: Fetch place by ID when in edit mode
  const existingPlace = isEditMode ? mockPlaces.find((p) => p.id === id) : null;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PlaceFormData>({
    resolver: yupResolver(schema) as never,
    defaultValues: {
      status: "active",
    },
  });

  useEffect(() => {
    if (existingPlace) {
      reset({
        name: existingPlace.name,
        categoryId: existingPlace.category.id,
        description: existingPlace.description,
        excerpt: existingPlace.excerpt,
        status: existingPlace.status,
      });
      if (existingPlace.openingHours) {
        setOpeningHours(existingPlace.openingHours);
      }
      setImages(existingPlace.gallery.map((g) => g.url));
    }
  }, [existingPlace, reset]);

  const handleHoursChange = (
    day: keyof OpeningHours,
    field: keyof DayHours,
    value: string | boolean,
  ) => {
    setOpeningHours((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value,
      },
    }));
  };

  const handleImageUpload = () => {
    // TODO: Implement real image upload
    // For now, add a placeholder image
    setImages((prev) => [
      ...prev,
      `https://picsum.photos/400/300?random=${Date.now()}`,
    ]);
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: PlaceFormData) => {
    // TODO: Implement API call to create/update place
    // TODO: Upload images to storage
    // TODO: Show success toast
    console.log("Form data:", data);
    console.log("Opening hours:", openingHours);
    console.log("Images:", images);

    // Navigate back to places list
    navigate("/admin/places");
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          {isEditMode ? "Edit Place" : "Create New Place"}
        </h1>
        <Link to="/admin/places" className={styles.backButton}>
          ← Back to Places
        </Link>
      </div>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        {/* Basic Information */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Basic Information</h2>
          <div className={styles.fieldGroup}>
            <div className={styles.field}>
              <label className={styles.label}>
                Name <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                className={`${styles.input} ${errors.name ? styles.error : ""}`}
                placeholder="Enter place name"
                {...register("name")}
              />
              {errors.name && (
                <span className={styles.errorMessage}>
                  {errors.name.message}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>
                Category <span className={styles.required}>*</span>
              </label>
              <select
                className={`${styles.select} ${errors.categoryId ? styles.error : ""}`}
                {...register("categoryId")}
              >
                <option value="">Select a category</option>
                {mockCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {errors.categoryId && (
                <span className={styles.errorMessage}>
                  {errors.categoryId.message}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Status</label>
              <select className={styles.select} {...register("status")}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div className={`${styles.field} ${styles.full}`}>
              <label className={styles.label}>
                Short Description <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                className={`${styles.input} ${errors.excerpt ? styles.error : ""}`}
                placeholder="Brief description for cards (max 150 characters)"
                {...register("excerpt")}
              />
              {errors.excerpt && (
                <span className={styles.errorMessage}>
                  {errors.excerpt.message}
                </span>
              )}
            </div>

            <div className={`${styles.field} ${styles.full}`}>
              <label className={styles.label}>
                Full Description <span className={styles.required}>*</span>
              </label>
              <textarea
                className={`${styles.textarea} ${errors.description ? styles.error : ""}`}
                placeholder="Enter detailed description"
                {...register("description")}
              />
              {errors.description && (
                <span className={styles.errorMessage}>
                  {errors.description.message}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Images */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>
            Images <span className={styles.required}>*</span>
          </h2>
          <div
            className={styles.imageUpload}
            onClick={handleImageUpload}
            role="button"
            tabIndex={0}
          >
            <div className={styles.imageUploadIcon}>📷</div>
            <p className={styles.imageUploadText}>
              Click to upload images (at least one required)
            </p>
          </div>
          {images.length > 0 && (
            <div className={styles.imagePreview}>
              {images.map((url, index) => (
                <div key={index} className={styles.previewItem}>
                  <img
                    src={url}
                    alt={`Preview ${index + 1}`}
                    className={styles.previewImage}
                  />
                  <button
                    type="button"
                    className={styles.removeImage}
                    onClick={() => removeImage(index)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Opening Hours */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Opening Hours (Optional)</h2>
          <div className={styles.hoursGrid}>
            {days.map((day) => (
              <div key={day} className={styles.dayRow}>
                <span className={styles.dayLabel}>
                  {day.charAt(0).toUpperCase() + day.slice(1)}
                </span>
                <input
                  type="time"
                  className={styles.input}
                  value={openingHours[day].open}
                  onChange={(e) =>
                    handleHoursChange(day, "open", e.target.value)
                  }
                  disabled={openingHours[day].isClosed}
                />
                <input
                  type="time"
                  className={styles.input}
                  value={openingHours[day].close}
                  onChange={(e) =>
                    handleHoursChange(day, "close", e.target.value)
                  }
                  disabled={openingHours[day].isClosed}
                />
                <label className={styles.closedCheckbox}>
                  <input
                    type="checkbox"
                    checked={openingHours[day].isClosed}
                    onChange={(e) =>
                      handleHoursChange(day, "isClosed", e.target.checked)
                    }
                  />
                  Closed
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Location (Optional) */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Location (Optional)</h2>
          <div className={styles.fieldGroup}>
            <div className={`${styles.field} ${styles.full}`}>
              <label className={styles.label}>Street Address</label>
              <input
                type="text"
                className={styles.input}
                placeholder="Enter street address"
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>City</label>
              <input
                type="text"
                className={styles.input}
                placeholder="Nador"
                defaultValue="Nador"
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Postal Code</label>
              <input type="text" className={styles.input} placeholder="62000" />
            </div>
          </div>
        </div>

        {/* Pricing (Optional) */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Pricing (Optional)</h2>
          <div className={styles.fieldGroup}>
            <div className={styles.field}>
              <label className={styles.label}>Adult Price</label>
              <input
                type="number"
                className={styles.input}
                placeholder="0"
                min="0"
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Child Price</label>
              <input
                type="number"
                className={styles.input}
                placeholder="0"
                min="0"
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Currency</label>
              <select className={styles.select} defaultValue="MAD">
                <option value="MAD">MAD</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
              </select>
            </div>
            <div className={`${styles.field} ${styles.full}`}>
              <label className={styles.label}>Pricing Notes</label>
              <input
                type="text"
                className={styles.input}
                placeholder="e.g., Free entry on Sundays"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <Link to="/admin/places" className={styles.cancelButton}>
            Cancel
          </Link>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Saving..."
              : isEditMode
                ? "Update Place"
                : "Create Place"}
          </button>
        </div>
      </form>
    </div>
  );
};
