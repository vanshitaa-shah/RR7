import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";
import Home from "../pages/Home";
import About from "../pages/About";
import UsersJsx from "../pages/UsersJsx";
import UserJsx from "../pages/UserJsx";
import Dashboard from "../pages/Dashboard";
import DashboardHome from "../pages/DashboardHome";
import DashboardSettings from "../pages/DashboardSettings";
import SearchDemo from "../pages/SearchDemo";
import NotFound from "../pages/NotFound";

// NOTE: Route loaders and errorElement are NOT available in the JSX <Routes>
// approach - they are a createBrowserRouter (data router) feature only.
// UsersJsx and UserJsx fetch data via useEffect instead.

export default function JsxRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Index route */}
          <Route index element={<Home />} />

          {/* Static route */}
          <Route path="about" element={<About />} />

          {/* Users list - useEffect fetch (no loader support here) */}
          <Route path="users" element={<UsersJsx />} />

          {/* Dynamic route - useParams + useEffect fetch */}
          <Route path="users/:id" element={<UserJsx />} />

          {/* Nested routes */}
          <Route path="dashboard" element={<Dashboard />}>
            <Route index element={<DashboardHome />} />
            <Route path="settings" element={<DashboardSettings />} />
          </Route>

          {/* Search params demo */}
          <Route path="search" element={<SearchDemo />} />

          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
