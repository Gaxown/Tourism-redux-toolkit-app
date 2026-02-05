// src/routes/index.tsx
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Layouts
import { PublicLayout } from "../layouts/PublicLayout";
import { AdminLayout } from "../layouts/AdminLayout";

// Public Pages
import { HomePage } from "../pages/public/HomePage";
import { PlacesPage } from "../pages/public/PlacesPage";
import { PlaceDetailsPage } from "../pages/public/PlaceDetailsPage";

// Admin Pages
import { AdminLoginPage } from "../pages/admin/AdminLoginPage";
import { AdminDashboardPage } from "../pages/admin/AdminDashboardPage";
import { AdminPlacesPage } from "../pages/admin/AdminPlacesPage";
import { AdminPlaceFormPage } from "../pages/admin/AdminPlaceFormPage";
import { AdminPlaceDetailsPage } from "../pages/admin/AdminPlaceDetailsPage";

// Route Protection
import { PrivateRoute } from "./PrivateRoute";

const router = createBrowserRouter([
  // Public Routes
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "places",
        element: <PlacesPage />,
      },
      {
        path: "places/:id",
        element: <PlaceDetailsPage />,
      },
    ],
  },
  // Admin Login (outside protected routes)
  {
    path: "/admin/login",
    element: <AdminLoginPage />,
  },
  // Protected Admin Routes
  {
    path: "/admin",
    element: <PrivateRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <AdminDashboardPage />,
          },
          {
            path: "dashboard",
            element: <AdminDashboardPage />,
          },
          {
            path: "places",
            element: <AdminPlacesPage />,
          },
          {
            path: "places/new",
            element: <AdminPlaceFormPage />,
          },
          {
            path: "places/:id",
            element: <AdminPlaceDetailsPage />,
          },
          {
            path: "places/:id/edit",
            element: <AdminPlaceFormPage />,
          },
        ],
      },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
