import { useSearchParams } from "react-router-dom";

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
  const q = searchParams.get("q") ?? "";

  const filtered = ITEMS.filter((item) =>
    item.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="page">
      <h1>Search Params</h1>
      <p className="badge">useSearchParams - URL updates on every keystroke</p>
      <input
        className="search-input"
        type="text"
        placeholder="Filter…"
        value={q}
        onChange={(e) =>
          setSearchParams(e.target.value ? { q: e.target.value } : {})
        }
      />
      <p className="url-display">
        Current URL param: <code>{q ? `?q=${q}` : "(empty)"}</code>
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
