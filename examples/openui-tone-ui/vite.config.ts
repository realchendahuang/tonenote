import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const EXAMPLE_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(EXAMPLE_DIR, "../..");
const WEB_NODE_MODULES = resolve(REPO_ROOT, "apps/web/node_modules");

function resolvePackage(pkgName: string): string | undefined {
  const localPath = resolve(EXAMPLE_DIR, "node_modules", pkgName);
  if (existsSync(localPath)) return localPath;
  const monorepoPath = resolve(WEB_NODE_MODULES, pkgName);
  if (existsSync(monorepoPath)) return monorepoPath;
  return undefined;
}

async function loadReactPlugin(): Promise<unknown> {
  const localReq = createRequire(resolve(EXAMPLE_DIR, "package.json"));
  try {
    const resolved = localReq.resolve("@vitejs/plugin-react");
    const mod = (await import(pathToFileURL(resolved).href)) as { default: () => unknown };
    return mod.default();
  } catch {
    const webReq = createRequire(resolve(REPO_ROOT, "apps/web/package.json"));
    const resolved = webReq.resolve("@vitejs/plugin-react");
    const mod = (await import(pathToFileURL(resolved).href)) as { default: () => unknown };
    return mod.default();
  }
}

const toneCssPath = existsSync(resolve(REPO_ROOT, "packages/css/dist/tone.css"))
  ? resolve(REPO_ROOT, "packages/css/dist/tone.css")
  : resolve(REPO_ROOT, "registry/systems/brands/tone/tokens.css");

const optionalAliases: Record<string, string> = {
  "@tone-ui/tokens.css": toneCssPath,
};

for (const pkg of ["react", "react-dom", "zod"] as const) {
  const resolved = resolvePackage(pkg);
  if (resolved) {
    optionalAliases[pkg] = resolved;
  }
}

export default async function createConfig() {
  const reactPlugin = await loadReactPlugin();
  return {
    root: EXAMPLE_DIR,
    plugins: [reactPlugin],
    resolve: {
      alias: optionalAliases,
    },
    server: {
      port: 5178,
      fs: {
        allow: [REPO_ROOT],
      },
    },
    build: {
      outDir: resolve(EXAMPLE_DIR, "dist"),
      emptyOutDir: true,
    },
  };
}
