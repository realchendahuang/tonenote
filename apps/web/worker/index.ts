import { Hono } from "hono";
import { cors } from "hono/cors";
import type { Bindings } from "./lib/shared.ts";
import { apiRouter } from "./routes/api.ts";
import { mcpRouter } from "./routes/mcp.ts";
import { packsRouter } from "./routes/packs.ts";
import { registryRouter } from "./routes/registry.ts";
import { resolvePageMeta, seoRouter } from "./routes/seo.ts";
import { skillsRouter } from "./routes/skills.ts";

const app = new Hono<{ Bindings: Bindings }>();

app.use("/packs/*", cors());
app.use("/r/*", cors());
app.use("/api/*", cors());
app.use("/og/*", cors());
app.use("/llms.txt", cors());
app.use("/llms-full.txt", cors());
app.use("/mcp", cors());
app.use("/.well-known/*", cors());
app.use("/skill/*", cors());

// Redirect direct access to internal static asset backing folders to canonical Worker routes
// so every public consumer goes through consistent CORS, ETag, and security headers.
app.get("/_r/*", (c) => {
  const url = new URL(c.req.url);
  return c.redirect(`/r${url.pathname.slice("/_r".length)}${url.search}`, 301);
});
app.get("/_packs/*", (c) => {
  const url = new URL(c.req.url);
  return c.redirect(`/packs${url.pathname.slice("/_packs".length)}${url.search}`, 301);
});

app.route("/packs", packsRouter);
app.route("/r", registryRouter);
app.route("/api", apiRouter);
app.route("/mcp", mcpRouter);
app.route("/", skillsRouter);
app.route("/", seoRouter);

export { resolvePageMeta };
export type { PageMeta } from "./routes/seo.ts";
export default app;
