import { Navigate } from "react-router";
import type { ReactNode } from "react";
import { useAuthStore } from "../store/auth.store";

type PrivateRouteProps = {
  children: ReactNode;
};

export default function PrivateRoute({ children }: PrivateRouteProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) return <Navigate to="/" />;
  return <div>{children}</div>;
}
