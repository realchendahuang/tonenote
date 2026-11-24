import { BookOpen, Check, Copy, FileCode2, Globe, Terminal } from "lucide-react";
import * as React from "react";
import {
  ApexApertureMark,
  GeistCrosshairFrame,
  GeistIcon,
  GeistKbd,
  GeistSegmentedControl,
  GeistStatusPill,
} from "../primitives";

type PkgMgr = "pnpm" | "npm" | "yarn" | "bun";
type SdkTab = "middleware" | "route" | "config" | "cli";
type EdgeRegion = "hnd1" | "fra1" | "iad1";

const INSTALL_CMD: Record<PkgMgr, string> = {
  pnpm: "pnpm add @apex-edge/runtime",
  npm: "npm install @apex-edge/runtime",
  yarn: "yarn add @apex-edge/runtime",
  bun: "bun add @apex-edge/runtime",
};

const SDK_SNIPPETS: Record<SdkTab, { file: string; code: string }> = {
  middleware: {
    file: "middleware.ts",
    code: `import { next } from "@apex-edge/runtime";

export const config = { matcher: ["/api/:path*", "/app/:path*"] };

export default function middleware(req: Request) {
  const geo = req.headers.get("x-apex-geo-country") ?? "US";
  return next({
    headers: {
      "x-apex-cache-region": geo,
      "strict-transport-security": "max-age=63072000; includeSubDomains",
    },
  });
}`,
  },
  route: {
    file: "app/api/health/route.ts",
    code: `export const runtime = "edge";

export async function GET() {
  return Response.json(
    { ok: true, isolate: "v8-fluid", region: process.env.APEX_REGION },
    { headers: { "cache-control": "s-maxage=30, stale-while-revalidate=60" } }
  );
}`,
  },
  config: {
    file: "apex.json",
    code: `{
  "$schema": "https://apex-cloud.dev/schemas/apex.json",
  "framework": "vite",
  "regions": ["iad1", "fra1", "hnd1"],
  "headers": [
    { "source": "/assets/(.*)", "headers": [{ "key": "cache-control", "value": "public, max-age=31536000, immutable" }] }
  ]
}`,
  },
  cli: {
    file: "terminal",
    code: `# Link local repository and pull encrypted env vars
$ apex link --yes
$ apex env pull .env.local

# Ship atomic production release
$ apex deploy --prod --regions=iad1,fra1,hnd1`,
  },
};

const REGION_HEADERS: Record<
  EdgeRegion,
  { city: { zh: string; en: string }; pop: string; latency: string; cache: string }
> = {
  hnd1: {
    city: { zh: "东京 (hnd1)", en: "Tokyo (hnd1)" },
    pop: "hnd1::8f2a1",
    latency: "14ms",
    cache: "HIT (age: 12s)",
  },
  fra1: {
    city: { zh: "法兰克福 (fra1)", en: "Frankfurt (fra1)" },
    pop: "fra1::4c09e",
    latency: "17ms",
    cache: "HIT (age: 4s)",
  },
  iad1: {
    city: { zh: "阿什本 (iad1)", en: "Ashburn (iad1)" },
    pop: "iad1::2b77d",
    latency: "11ms",
    cache: "REVALIDATED",
  },
};

export default function GeistDocsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [pkgMgr, setPkgMgr] = React.useState<PkgMgr>("pnpm");
  const [sdkTab, setSdkTab] = React.useState<SdkTab>("middleware");
  const [region, setRegion] = React.useState<EdgeRegion>("hnd1");
  const [copiedPkg, setCopiedPkg] = React.useState(false);
  const [copiedCode, setCopiedCode] = React.useState(false);
  const [activeDoc, setActiveDoc] = React.useState("edge");

  const activeSnippet = SDK_SNIPPETS[sdkTab];
  const reg = REGION_HEADERS[region];

  const copyText = (text: string, which: "pkg" | "code") => {
    navigator.clipboard?.writeText(text).catch(() => {});
    if (which === "pkg") {
      setCopiedPkg(true);
      window.setTimeout(() => setCopiedPkg(false), 1400);
    } else {
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1400);
    }
  };

  const docNav = [
    { id: "intro", label: isZh ? "快速入门" : "Introduction" },
    { id: "edge", label: isZh ? "边缘中间件" : "Edge Middleware" },
    { id: "isr", label: isZh ? "增量缓存 (ISR)" : "Incremental Cache" },
    { id: "cli", label: isZh ? "CLI 命令行" : "CLI Reference" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--gst-bg-200)",
        color: "var(--gst-gray-1000)",
        fontFamily: "var(--gst-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6"
    >
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12">
        {/* Left Docs Tree */}
        <aside className="min-w-0 space-y-4 lg:col-span-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <ApexApertureMark className="h-4 w-4" />
              <span>{isZh ? "Apex MDX 文档" : "Apex MDX Docs"}</span>
            </div>
            <GeistKbd>⌘K</GeistKbd>
          </div>

          <nav className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {docNav.map((item) => {
              const active = activeDoc === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveDoc(item.id)}
                  style={{
                    backgroundColor: active ? "var(--gst-gray-100)" : "transparent",
                    color: active ? "var(--gst-gray-1000)" : "var(--gst-gray-900)",
                    boxShadow: active ? "var(--gst-shadow-ring)" : "none",
                  }}
                  className="gst-btn-snap gst-focus flex shrink-0 cursor-pointer items-center gap-2 rounded-[6px] px-3 py-2 text-left text-xs font-medium whitespace-nowrap hover:bg-[var(--gst-gray-100)]"
                >
                  <GeistIcon icon={BookOpen} size="xs" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Interactive MDX Article */}
        <article className="min-w-0 space-y-6 lg:col-span-9">
          <GeistCrosshairFrame className="space-y-6 bg-[var(--gst-bg-100)] p-5 sm:p-8">
            <div className="space-y-2 border-b border-[var(--gst-guide-color)] pb-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--gst-gray-700)]">
                <span style={{ fontFamily: "var(--gst-font-mono)" }}>
                  docs / runtime / edge-middleware.mdx
                </span>
                <GeistStatusPill tone="preview">Edge V8</GeistStatusPill>
              </div>
              <h1 className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                {isZh ? "边缘中间件与零冷启动路由" : "Edge Middleware & Zero-Cold-Start Routing"}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--gst-gray-900)]">
                {isZh
                  ? "在请求到达源站缓存之前执行轻量级 TypeScript 逻辑——动态改写响应头、按地理位置路由 A/B 实验，并在全局 35 个边缘节点保持亚毫秒级启动。"
                  : "Execute lightweight TypeScript before cache lookup to rewrite headers, steer geo-routed experiments, and respond at sub-millisecond cold start globally."}
              </p>
            </div>

            {/* Step 1: Interactive Terminal Copy Bar */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <GeistIcon icon={Terminal} size="xs" />
                  <span>{isZh ? "1. 安装运行时 SDK" : "1. Install Runtime SDK"}</span>
                </div>
                <GeistSegmentedControl
                  value={pkgMgr}
                  onChange={setPkgMgr}
                  options={[
                    { value: "pnpm", label: "pnpm" },
                    { value: "npm", label: "npm" },
                    { value: "yarn", label: "yarn" },
                    { value: "bun", label: "bun" },
                  ]}
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--gst-bg-200)",
                  boxShadow: "var(--gst-shadow-ring)",
                }}
                className="flex items-center justify-between gap-3 rounded-[6px] px-3.5 py-2.5"
              >
                <code
                  style={{ fontFamily: "var(--gst-font-mono)" }}
                  className="overflow-x-auto text-xs text-[var(--gst-gray-1000)]"
                >
                  <span className="mr-2 text-[var(--gst-gray-700)]">$</span>
                  {INSTALL_CMD[pkgMgr]}
                </code>
                <button
                  type="button"
                  onClick={() => copyText(INSTALL_CMD[pkgMgr], "pkg")}
                  className="gst-btn-snap inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[4px] bg-[var(--gst-gray-100)] px-2 py-1 text-[11px] font-medium text-[var(--gst-gray-1000)] hover:bg-[var(--gst-gray-200)]"
                >
                  {copiedPkg ? (
                    <Check size={12} className="text-[var(--gst-green-ink)]" />
                  ) : (
                    <Copy size={12} />
                  )}
                  <span>{copiedPkg ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                </button>
              </div>
            </div>

            {/* Step 2: Multi-SDK Code Tabs */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <GeistIcon icon={FileCode2} size="xs" />
                  <span>
                    {isZh ? "2. 声明边缘路由与配置" : "2. Define Edge Middleware & Config"}
                  </span>
                </div>
                <GeistSegmentedControl
                  value={sdkTab}
                  onChange={setSdkTab}
                  options={[
                    { value: "middleware", label: "Middleware" },
                    { value: "route", label: "Edge Route" },
                    { value: "config", label: "apex.json" },
                    { value: "cli", label: "CLI" },
                  ]}
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--gst-bg-200)",
                  boxShadow: "var(--gst-shadow-ring)",
                }}
                className="overflow-hidden rounded-[8px]"
              >
                <div
                  style={{ borderColor: "var(--gst-guide-color)" }}
                  className="flex items-center justify-between border-b px-3.5 py-2 text-[11px]"
                >
                  <span
                    style={{ fontFamily: "var(--gst-font-mono)" }}
                    className="text-[var(--gst-gray-900)]"
                  >
                    {activeSnippet.file}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(activeSnippet.code, "code")}
                    className="gst-btn-snap inline-flex cursor-pointer items-center gap-1 text-[var(--gst-gray-900)] hover:text-[var(--gst-gray-1000)]"
                  >
                    {copiedCode ? (
                      <Check size={12} className="text-[var(--gst-green-ink)]" />
                    ) : (
                      <Copy size={12} />
                    )}
                    <span>
                      {copiedCode ? (isZh ? "已复制" : "Copied") : isZh ? "复制代码" : "Copy"}
                    </span>
                  </button>
                </div>
                <pre
                  style={{ fontFamily: "var(--gst-font-mono)" }}
                  className="overflow-x-auto p-4 text-xs leading-relaxed text-[var(--gst-gray-1000)]"
                >
                  <code>{activeSnippet.code}</code>
                </pre>
              </div>
            </div>

            {/* Step 3: Live Edge Response Header Simulator */}
            <div
              style={{
                backgroundColor: "var(--gst-bg-200)",
                borderColor: "var(--gst-guide-color)",
              }}
              className="gst-dashed-frame space-y-3 rounded-[8px] border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <GeistIcon icon={Globe} size="xs" />
                  <span>{isZh ? "3. 边缘响应头实时模拟" : "3. Live Edge Response Inspector"}</span>
                </div>
                <GeistSegmentedControl
                  value={region}
                  onChange={setRegion}
                  options={[
                    { value: "hnd1", label: isZh ? "东京 hnd1" : "Tokyo" },
                    { value: "fra1", label: isZh ? "法兰克福 fra1" : "Frankfurt" },
                    { value: "iad1", label: isZh ? "阿什本 iad1" : "Ashburn" },
                  ]}
                />
              </div>

              <div
                style={{ fontFamily: "var(--gst-font-mono)" }}
                className="gst-tabular space-y-1 text-[11px]"
              >
                <div className="text-[var(--gst-green-ink)]">HTTP/3 200 OK · {reg.latency}</div>
                <div className="text-[var(--gst-gray-900)]">
                  x-apex-id: <span className="text-[var(--gst-gray-1000)]">{reg.pop}</span>
                </div>
                <div className="text-[var(--gst-gray-900)]">
                  x-apex-cache: <span className="text-[var(--gst-blue-ink)]">{reg.cache}</span>
                </div>
                <div className="text-[var(--gst-gray-900)]">
                  x-apex-edge-city:{" "}
                  <span className="text-[var(--gst-gray-1000)]">{reg.city[locale]}</span>
                </div>
              </div>
            </div>
          </GeistCrosshairFrame>
        </article>
      </div>
    </div>
  );
}
