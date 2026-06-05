import { useSearchParams } from "react-router";

const ITEMS = [
  "React Router",
  "Nested Routes",
  "Dynamic Routes",
  "Search Params",
  "Route Loaders",
  "Error Handling",
  "NavLink",
  "Outlet",
  "useParams",
  "useLoaderData",
];

export default function SearchDemo() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") ?? "";

  const filtered = ITEMS.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="page">
      <h1>Search Params</h1>
      <p className="badge">useSearchParams - URL updates on every keystroke</p>
      <input
        className="search-input"
        type="text"
        placeholder="Filter…"
        value={query}
        onChange={(e) =>
          setSearchParams(e.target.value ? { query: e.target.value } : {})
        }
      />
      <p className="url-display">
        Current URL param: <code>{query ? `?query=${query}` : "(empty)"}</code>
      </p>
      <ul className="simple-list">
        {filtered.length > 0 ? (
          filtered.map((item) => <li key={item}>{item}</li>)
        ) : (
          <li className="empty">No results</li>
        )}
      </ul>
    </div>
  );
}
