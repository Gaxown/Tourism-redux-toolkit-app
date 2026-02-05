// src/pages/public/PlacesPage.tsx
import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchBar } from "../../components/common/SearchBar";
import { CategoryChips } from "../../components/public/CategoryChips";
import { PlaceGrid } from "../../components/public/PlaceGrid";
import { Pagination } from "../../components/common/Pagination";
import { Loader } from "../../components/common/Loader";
import { mockCategories, mockPlaces } from "../../mocks/data";
import styles from "./PlacesPage.module.css";

const ITEMS_PER_PAGE = 9;

export const PlacesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading] = useState(false); // TODO: Connect to Redux loading state

  // Get filter values from URL
  const searchQuery = searchParams.get("search") || "";
  const selectedCategory = searchParams.get("category") || null;
  const currentPage = parseInt(searchParams.get("page") || "1", 10);

  // TODO: Fetch places from API with filters
  // TODO: Connect to Redux state for places

  // Filter places based on search and category
  const filteredPlaces = useMemo(() => {
    return mockPlaces.filter((place) => {
      const matchesSearch =
        searchQuery === "" ||
        place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        place.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === null || place.category.slug === selectedCategory;

      const isActive = place.status === "active";

      return matchesSearch && matchesCategory && isActive;
    });
  }, [searchQuery, selectedCategory]);

  // Paginate
  const totalPages = Math.ceil(filteredPlaces.length / ITEMS_PER_PAGE);
  const paginatedPlaces = filteredPlaces.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleSearch = (query: string) => {
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set("search", query);
    } else {
      params.delete("search");
    }
    params.set("page", "1");
    setSearchParams(params);
  };

  const handleCategorySelect = (categoryId: string | null) => {
    const params = new URLSearchParams(searchParams);
    if (categoryId) {
      params.set("category", categoryId);
    } else {
      params.delete("category");
    }
    params.set("page", "1");
    setSearchParams(params);
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    setSearchParams(params);
  };

  if (isLoading) {
    return <Loader size="large" text="Loading places..." />;
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Discover Nador</h1>
        <p className={styles.subtitle}>
          Explore the best places to visit, eat, and stay in Nador
        </p>
      </header>

      <div className={styles.controls}>
        <div className={styles.searchWrapper}>
          <SearchBar
            placeholder="Search places..."
            onSearch={handleSearch}
            initialValue={searchQuery}
          />
        </div>

        <CategoryChips
          categories={mockCategories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
        />
      </div>

      <p className={styles.resultsInfo}>
        {filteredPlaces.length} place{filteredPlaces.length !== 1 ? "s" : ""}{" "}
        found
        {searchQuery && ` for "${searchQuery}"`}
        {selectedCategory && ` in ${selectedCategory}`}
      </p>

      <PlaceGrid places={paginatedPlaces} />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        totalItems={filteredPlaces.length}
        itemsPerPage={ITEMS_PER_PAGE}
      />
    </div>
  );
};
