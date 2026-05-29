import { NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About / Docs", end: false },
  { to: "/users", label: "Users", end: false },
  { to: "/dashboard", label: "Dashboard", end: false }, //end prop usecase demonstration - without end, "Dashboard" link would also be active on "/dashboard/settings"
  { to: "/search", label: "Search", end: false },
];

export default function Layout() {
  return (
    <>
      <nav className="main-nav">
        {links.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} >
            {label}
          </NavLink>
        ))}
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}
