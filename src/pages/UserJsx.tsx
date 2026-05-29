import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchUserById, type User } from "../router/user-loaders";

export default function UserJsx() {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {

    if (!id) {
      return;
    }

    const controller = new AbortController();

    const loadUser = async () => {
      try {
        const data = await fetchUserById(id, controller.signal);
        setUser(data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Failed to load user");
      } finally {
        setLoading(false);
      }
    };

    loadUser();

    return () => controller.abort();
  }, [id]);

  if(!id) return <p className="status error">Error: User ID is required</p>;
  if (loading) return <p className="status">Loading user…</p>;
  if (error) return <p className="status error">Error: {error}</p>;
  if (!user) return null;

  return (
    <div className="page">
      <Link to="/users" className="back-link">← Back to Users</Link>
      <h1>{user.name}</h1>
      <p className="badge">Approach 2 - data fetched via useEffect + useParams</p>
      <dl className="detail-list">
        <dt>Username</dt><dd>@{user.username}</dd>
        <dt>Email</dt><dd>{user.email}</dd>
        <dt>Phone</dt><dd>{user.phone}</dd>
        <dt>Website</dt><dd>{user.website}</dd>
        <dt>Company</dt><dd>{user.company.name}</dd>
        <dt>City</dt><dd>{user.address.city}</dd>
      </dl>
    </div>
  );
}
