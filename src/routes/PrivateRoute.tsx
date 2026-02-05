// src/routes/PrivateRoute.tsx
import { Navigate, Outlet } from "react-router-dom";

interface PrivateRouteProps {
  redirectTo?: string;
}

export const PrivateRoute = ({
  redirectTo = "/admin/login",
}: PrivateRouteProps) => {
  // TODO: Implement real authentication check
  // TODO: Check JWT token from localStorage
  // TODO: Verify token with backend API
  const isAuthenticated = Boolean(localStorage.getItem("token"));

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
};
