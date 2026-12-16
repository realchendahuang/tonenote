import { RouterProvider } from "@tanstack/react-router";
import * as React from "react";
import * as ReactDOM from "react-dom/client";
import "./styles/globals.css";
import { createAppRouter } from "./router";
import { preloadInitialRoute } from "./routes/route-loaders";

const router = createAppRouter();

async function mount() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  // Keep prerendered static HTML visibly painted until the active route chunk & locale catalog load.
  await Promise.all([
    preloadInitialRoute(window.location.pathname, window.location.search),
    router.load(),
  ]);
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  );
}

void mount();
