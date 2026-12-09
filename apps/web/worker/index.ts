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

app.route("/packs", packsRouter);
app.route("/r", registryRouter);
app.route("/api", apiRouter);
app.route("/mcp", mcpRouter);
app.route("/", skillsRouter);
app.route("/", seoRouter);

export { resolvePageMeta };
export type { PageMeta } from "./routes/seo.ts";
export default app;
