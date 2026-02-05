// src/pages/admin/AdminPlacesPage.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { DataTable } from "../../components/admin/DataTable";
import { StatusBadge } from "../../components/admin/StatusBadge";
import { ConfirmModal } from "../../components/common/ConfirmModal";
import { Pagination } from "../../components/common/Pagination";
import { mockPlaces, mockCategories } from "../../mocks/data";
import type { Place } from "../../types";
import styles from "./AdminPlacesPage.module.css";

const ITEMS_PER_PAGE = 10;

export const AdminPlacesPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    place: Place | null;
  }>({
    isOpen: false,
    place: null,
  });

  // TODO: Fetch places from API
  // TODO: Connect to Redux state

  // Filter places
  const filteredPlaces = mockPlaces.filter((place) => {
    const matchesSearch =
      searchQuery === "" ||
      place.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || place.status === statusFilter;

    const matchesCategory =
      categoryFilter === "all" || place.category.id === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Paginate
  const totalPages = Math.ceil(filteredPlaces.length / ITEMS_PER_PAGE);
  const paginatedPlaces = filteredPlaces.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleDelete = (place: Place) => {
    setDeleteModal({ isOpen: true, place });
  };

  const confirmDelete = () => {
    // TODO: Implement delete API call
    // TODO: Show success toast
    console.log("Deleting place:", deleteModal.place?.id);
    setDeleteModal({ isOpen: false, place: null });
  };

  const handleToggleStatus = (place: Place) => {
    // TODO: Implement status toggle API call
    // TODO: Update Redux state
    // TODO: Show success toast
    console.log("Toggling status for:", place.id);
  };

  const columns = [
    {
      key: "name",
      header: "Place",
      render: (place: Place) => {
        const image = place.gallery[0];
        return (
          <div className={styles.placeName}>
            {image && (
              <img
                src={image.url}
                alt={place.name}
                className={styles.placeImage}
              />
            )}
            <span className={styles.placeTitle}>{place.name}</span>
          </div>
        );
      },
    },
    {
      key: "category",
      header: "Category",
      render: (place: Place) => place.category.name,
    },
    {
      key: "status",
      header: "Status",
      render: (place: Place) => <StatusBadge status={place.status} />,
    },
    {
      key: "updatedAt",
      header: "Last Updated",
      render: (place: Place) => new Date(place.updatedAt).toLocaleDateString(),
    },
  ];

  const renderActions = (place: Place) => (
    <>
      <Link to={`/admin/places/${place.id}`} className={styles.actionButton}>
        View
      </Link>
      <Link
        to={`/admin/places/${place.id}/edit`}
        className={styles.actionButton}
      >
        Edit
      </Link>
      <button
        className={styles.actionButton}
        onClick={() => handleToggleStatus(place)}
      >
        {place.status === "active" ? "Deactivate" : "Activate"}
      </button>
      <button
        className={`${styles.actionButton} ${styles.danger}`}
        onClick={() => handleDelete(place)}
      >
        Delete
      </button>
    </>
  );

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Places Management</h1>
        <Link to="/admin/places/new" className={styles.addButton}>
          ➕ Add New Place
        </Link>
      </div>

      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Search places..."
          className={styles.searchInput}
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className={styles.filterSelect}
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <select
          className={styles.filterSelect}
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="all">All Categories</option>
          {mockCategories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <DataTable
        columns={columns}
        data={paginatedPlaces}
        keyExtractor={(place) => place.id}
        actions={renderActions}
        footer={
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={filteredPlaces.length}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        }
      />

      <ConfirmModal
        isOpen={deleteModal.isOpen}
        title="Delete Place"
        message={`Are you sure you want to delete "${deleteModal.place?.name}"? This action cannot be undone.`}
        icon="🗑️"
        confirmText="Delete"
        variant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteModal({ isOpen: false, place: null })}
      />
    </div>
  );
};
