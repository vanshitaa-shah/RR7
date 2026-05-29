import { useLoaderData, Link } from "react-router-dom";
import type { User } from "../router/user-loaders";

export default function UserConfig() {
  const user = useLoaderData() as User;

  return (
    <div className="page">
      <Link to="/users" className="back-link">← Back to Users</Link>
      <h1>{user.name}</h1>
      <p className="badge">Approach 1 - data loaded via route loader</p>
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
