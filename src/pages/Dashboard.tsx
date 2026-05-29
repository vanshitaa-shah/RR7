import { Outlet, NavLink } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p className="badge">Nested routes - this is the layout route</p>
      <nav className="sub-nav">
        <NavLink to="/dashboard" end>Overview</NavLink>
        <NavLink to="/dashboard/settings">Settings</NavLink>
      </nav>
      <div className="nested-outlet">
        <Outlet />
      </div>
    </div>
  );
}
