import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout";
import Home from "../pages/Home";
import About from "../pages/About";
import UsersConfig from "../pages/UsersConfig";
import UserConfig from "../pages/UserConfig";
import Dashboard from "../pages/Dashboard";
import DashboardHome from "../pages/DashboardHome";
import DashboardSettings from "../pages/DashboardSettings";
import SearchDemo from "../pages/SearchDemo";
import NotFound from "../pages/NotFound";
import ErrorPage from "../pages/ErrorPage";
import { usersLoader, userLoader } from "./user-loaders";

// ── Router config ──────────────────────────────────────────────────────────

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      // Index route
      { index: true, element: <Home /> },

      // Static route
      { path: "about", element: <About /> },

      // Route with loader + errorElement
      {
        path: "users",
        element: <UsersConfig />,
        loader: usersLoader,
        errorElement: <ErrorPage />,
      },

      // Dynamic route with loader + errorElement
      {
        path: "users/:id",
        element: <UserConfig />,
        loader: userLoader,
        errorElement: <ErrorPage />,
      },

      // Nested routes
      {
        path: "dashboard",
        element: <Dashboard />,
        children: [
          { index: true, element: <DashboardHome /> },
          { path: "settings", element: <DashboardSettings /> },
        ],
      },

      // Search params demo
      {
        path: "search",
        element: <SearchDemo />,
        loader: ({ request }) => {
          // Demonstrating access to search params in loader
          const url = new URL(request.url);
          const query = url.searchParams.get("q");
          console.log("Search query:", query);
        },
      },

      // Catch-all
      { path: "*", element: <NotFound /> },
    ],
  },
]);
