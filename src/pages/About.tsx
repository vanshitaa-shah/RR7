export default function About() {
  return (
    <div className="page">
      <h1>React Router 7 - Demo Docs</h1>

      <section>
        <h2>Two Approaches</h2>
        <p>
          This demo implements the same route map using two different React
          Router setups. Switch between them in{" "}
          <code>src/main.tsx</code> by commenting / uncommenting the two
          blocks labelled <strong>APPROACH 1</strong> and{" "}
          <strong>APPROACH 2</strong>.
        </p>

        <table>
          <thead>
            <tr>
              <th>Approach</th>
              <th>API</th>
              <th>File</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1 - Data Router</td>
              <td>
                <code>createBrowserRouter</code> +{" "}
                <code>{"<RouterProvider>"}</code>
              </td>
              <td>
                <code>src/router/config-router.tsx</code>
              </td>
            </tr>
            <tr>
              <td>2 - JSX Routes</td>
              <td>
                <code>{"<BrowserRouter>"}</code> +{" "}
                <code>{"<Routes><Route>"}</code>
              </td>
              <td>
                <code>src/router/jsx-router.tsx</code>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Concepts Covered</h2>

        <h3>Nested Routes</h3>
        <p>
          <code>/dashboard</code> is a layout route with an{" "}
          <code>{"<Outlet>"}</code>. Its children render inside it:
        </p>
        <ul>
          <li>
            <code>/dashboard</code> → <code>DashboardHome</code> (index route)
          </li>
          <li>
            <code>/dashboard/settings</code> → <code>DashboardSettings</code>
          </li>
        </ul>

        <h3>Dynamic Routes</h3>
        <p>
          <code>/users/:id</code> captures the user ID from the URL. In
          Approach 1 it is available via the loader's{" "}
          <code>params.id</code>; in Approach 2 via{" "}
          <code>useParams()</code>.
        </p>

        <h3>Search Params</h3>
        <p>
          <code>/search</code> demonstrates <code>useSearchParams()</code>.
          Typing in the input updates <code>?q=</code> in the URL and filters
          the list live - no navigation required.
        </p>

        <h3>Route Loaders (Approach 1 only)</h3>
        <p>
          <code>createBrowserRouter</code> supports a <code>loader</code>{" "}
          function on each route. It runs before the component renders, so data
          is ready on first paint. The component reads it with{" "}
          <code>useLoaderData()</code>.
        </p>
        <pre>{`// config-router.tsx
{
  path: "/users",
  element: <UsersConfig />,
  loader: async () => {
    return fetch(\`\${import.meta.env.VITE_API_BASE_URL}/users\`);
  },
}

// UsersConfig.tsx
const users = useLoaderData() as User[];`}</pre>

        <h3>Error Handling (Approach 1 only)</h3>
        <p>
          Each data route can declare an <code>errorElement</code>. When the
          loader throws (or the component crashes), React Router renders{" "}
          <code>{"<ErrorPage>"}</code> instead. The component reads the error
          with <code>useRouteError()</code>.
        </p>
        <pre>{`{
  path: "/users",
  element: <UsersConfig />,
  errorElement: <ErrorPage />,
  loader: usersLoader,
}`}</pre>

        <p>
          In Approach 2 (JSX Routes) loaders and{" "}
          <code>errorElement</code> are not available. The{" "}
          <code>UsersJsx</code> / <code>UserJsx</code> components use{" "}
          <code>useEffect</code> to fetch data and handle errors locally with
          component state.
        </p>
      </section>

      <section>
        <h2>Route Map</h2>
        <table>
          <thead>
            <tr>
              <th>Path</th>
              <th>Component</th>
              <th>Concept</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>/</code></td>
              <td>Home</td>
              <td>Index route</td>
            </tr>
            <tr>
              <td><code>/about</code></td>
              <td>About</td>
              <td>Static / docs</td>
            </tr>
            <tr>
              <td><code>/users</code></td>
              <td>UsersConfig / UsersJsx</td>
              <td>Loader · errorElement</td>
            </tr>
            <tr>
              <td><code>/users/:id</code></td>
              <td>UserConfig / UserJsx</td>
              <td>Dynamic route · loader</td>
            </tr>
            <tr>
              <td><code>/dashboard</code></td>
              <td>Dashboard (layout)</td>
              <td>Nested routes · Outlet</td>
            </tr>
            <tr>
              <td><code>/dashboard</code> (index)</td>
              <td>DashboardHome</td>
              <td>Index child route</td>
            </tr>
            <tr>
              <td><code>/dashboard/settings</code></td>
              <td>DashboardSettings</td>
              <td>Named child route</td>
            </tr>
            <tr>
              <td><code>/search</code></td>
              <td>SearchDemo</td>
              <td>useSearchParams</td>
            </tr>
            <tr>
              <td><code>*</code></td>
              <td>NotFound</td>
              <td>Catch-all</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}
