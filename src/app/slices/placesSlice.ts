// src/app/slices/placesSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Place, Category } from "../../types";

interface PlacesState {
  places: Place[];
  categories: Category[];
  selectedPlace: Place | null;
  loading: boolean;
  error: string | null;
  filters: {
    search: string;
    categoryId: string | null;
    status: string | null;
  };
  pagination: {
    currentPage: number;
    totalPages: number;
    itemsPerPage: number;
  };
}

const initialState: PlacesState = {
  places: [],
  categories: [],
  selectedPlace: null,
  loading: false,
  error: null,
  filters: {
    search: "",
    categoryId: null,
    status: null,
  },
  pagination: {
    currentPage: 1,
    totalPages: 1,
    itemsPerPage: 9,
  },
};

const placesSlice = createSlice({
  name: "places",
  initialState,
  reducers: {
    // TODO: Implement async thunks for API calls
    setPlaces: (state, action: PayloadAction<Place[]>) => {
      state.places = action.payload;
    },
    setCategories: (state, action: PayloadAction<Category[]>) => {
      state.categories = action.payload;
    },
    setSelectedPlace: (state, action: PayloadAction<Place | null>) => {
      state.selectedPlace = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setSearchFilter: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload;
      state.pagination.currentPage = 1;
    },
    setCategoryFilter: (state, action: PayloadAction<string | null>) => {
      state.filters.categoryId = action.payload;
      state.pagination.currentPage = 1;
    },
    setStatusFilter: (state, action: PayloadAction<string | null>) => {
      state.filters.status = action.payload;
      state.pagination.currentPage = 1;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.pagination.currentPage = action.payload;
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
      state.pagination.currentPage = 1;
    },
  },
});

export const {
  setPlaces,
  setCategories,
  setSelectedPlace,
  setLoading,
  setError,
  setSearchFilter,
  setCategoryFilter,
  setStatusFilter,
  setCurrentPage,
  resetFilters,
} = placesSlice.actions;

export default placesSlice.reducer;
