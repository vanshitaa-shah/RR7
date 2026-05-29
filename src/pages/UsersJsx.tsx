import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchUsers, type User } from "../router/user-loaders";

export default function UsersJsx() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadUsers = async () => {
      try {
        const data = await fetchUsers(controller.signal);
        setUsers(data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Failed to load users");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();

    return () => controller.abort();
  }, []);

  if (loading) return <p className="status">Loading users…</p>;
  if (error) return <p className="status error">Error: {error}</p>;

  return (
    <div className="page">
      <h1>Users</h1>
      <p className="badge">Approach 2 - data fetched via useEffect</p>
      <ul className="user-list">
        {users.map((u) => (
          <li key={u.id}>
            <Link to={`/users/${u.id}`}>
              <strong>{u.name}</strong>
              <span>{u.email}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
