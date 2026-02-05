// src/types/index.ts

// ==================== Place Related Types ====================

export type PlaceStatus = "active" | "inactive";

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  isPrimary?: boolean;
}

export interface DayHours {
  open: string;
  close: string;
  isClosed?: boolean;
}

export interface OpeningHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface Pricing {
  currency: string;
  adult: number;
  child?: number;
  senior?: number;
  freeUnder?: number;
  notes?: string;
}

export interface Address {
  street: string;
  city: string;
  postalCode?: string;
  region?: string;
  country: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface TransportOption {
  id: string;
  type: "bus" | "taxi" | "train" | "walking" | "car" | "other";
  description: string;
  details?: string;
}

export interface Place {
  id: string;
  name: string;
  category: Category;
  description: string;
  excerpt: string;
  status: PlaceStatus;
  gallery: GalleryImage[];
  openingHours?: OpeningHours;
  pricing?: Pricing;
  address?: Address;
  transportOptions?: TransportOption[];
  createdAt: string;
  updatedAt: string;
}

// ==================== User Related Types ====================

export interface AdminUser {
  id: string;
  email: string;
  role: "admin" | "superadmin";
  name?: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  createdAt: string;
}

// ==================== Event Type (for newsletter) ====================

export interface NewsletterEvent {
  id: string;
  type: "subscription" | "unsubscription";
  email: string;
  timestamp: string;
}

// ==================== API Response Types ====================

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

// ==================== Dashboard Stats ====================

export interface DashboardStats {
  totalPlaces: number;
  activePlaces: number;
  inactivePlaces: number;
  placesByCategory: { category: string; count: number }[];
  newsletterSubscribers: number;
}

// ==================== Form Types ====================

export interface PlaceFormData {
  name: string;
  categoryId: string;
  description: string;
  excerpt: string;
  status: PlaceStatus;
  gallery: GalleryImage[];
  openingHours?: OpeningHours;
  pricing?: Pricing;
  address?: Address;
  transportOptions?: TransportOption[];
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface NewsletterFormData {
  email: string;
}
