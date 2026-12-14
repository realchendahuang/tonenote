import { RouterProvider } from "@tanstack/react-router";
import * as React from "react";
import * as ReactDOM from "react-dom/client";
import "./styles/globals.css";
import { router } from "./router";
import { preloadInitialRoute } from "./routes/route-loaders";

async function mount() {
  const rootEl = document.getElementById("root")!;
  // Keep prerendered static HTML visibly painted until the active route chunk finishes loading.
  await Promise.all([preloadInitialRoute(window.location.pathname), router.load()]);
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  );
}

void mount();
