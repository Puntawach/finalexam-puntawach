import { createBrowserRouter, Outlet } from "react-router";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import MainLayout from "../layouts/MainLayout";
import HealthRecord from "../pages/health/HealthRecord";
import PrivateRoute from "../components/PrivateRoute";
import { loadHealth, loadHealthId } from "../loader/health.loader";
import HealthCreate from "../pages/health/HealthCreate";
import UpdateHealthRecord from "../pages/health/UpdateHealthRecord";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "/auth",
        children: [
          { path: "login", element: <LoginPage /> },
          { path: "register", element: <RegisterPage /> },
        ],
      },
      {
        path: "/health-records",
        element: (
          <PrivateRoute>
            <Outlet />
          </PrivateRoute>
        ),
        children: [
          { index: true, loader: loadHealth, element: <HealthRecord /> },
          {
            path: "create",
            element: <HealthCreate />,
          },
          {
            path: ":id/edit",
            loader: loadHealthId,
            element: <UpdateHealthRecord />,
          },
        ],
      },
    ],
  },
]);
