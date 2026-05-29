// APPROACH 1: Declarative Mode ──────────────────────────────────────────────
// No loaders or errorElement : data fetched via useEffect in components
// Pages used: UsersJsx, UserJsx
// import JsxRouter from "./router/jsx-router";

// APPROACH 2: Data Mode  ──────────────────────────────────────────────

import { RouterProvider } from "react-router-dom";
import { router } from "./router/config-router";

function App() {
  return (
    <>
      {/* ── APPROACH 1 (active) ── */}
      {/* <JsxRouter /> */}

      {/* ── APPROACH 2 - comment line above, uncomment line below ── */}
      <RouterProvider router={router} />
    </>
  );
}

export default App;
