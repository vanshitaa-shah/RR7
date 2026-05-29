import { useLoaderData, Link } from "react-router-dom";
import type { User } from "../router/user-loaders";

export default function UsersConfig() {
  const users = useLoaderData() as User[];

  return (
    <div className="page">
      <h1>Users</h1>
      <p className="badge">Approach 1 - data loaded via route loader</p>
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
