import {
  ToneBadge,
  ToneButton,
  ToneGlass,
  ToneKbd,
  ToneProgress,
  ToneSwitch,
  ToneTabs,
} from "@registry/systems/brands/tone/primitives";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Blocks,
  Check,
  Compass,
  Copy,
  Home,
  Layers,
  LayoutGrid,
  MessageSquare,
  Monitor,
  Search,
  Smartphone,
  Terminal,
  User,
  X,
} from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG } from "@/components/docs/component-catalog";
import {
  formatShadcnAddCommand,
  usePackageManagerPreference,
  type PackageManager,
} from "@/components/docs/install-command";
import {
  getLocalizedComponentsRoute,
  getLocalizedFoundationsRoute,
  getLocalizedShowcasesRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const BASE_REGISTRY_URL = "https://tonenote.chendahuang.com/r/tone/base.json";
const PACKAGE_MANAGERS: readonly PackageManager[] = ["pnpm", "npm", "yarn", "bun"] as const;

function PillarBlueprint({ kind }: { kind: "foundations" | "components" | "showcases" }) {
  if (kind === "foundations") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-28 items-center justify-center overflow-hidden border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] px-5"
      >
        <div className="tone-precision-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative flex w-48 flex-col items-center">
          <div className="grid w-full grid-cols-5 overflow-hidden rounded-[8px] border border-[var(--tone-border)] shadow-[var(--tone-shadow-xs)]">
            <span className="h-11 bg-[#09090b]" />
            <span className="h-11 bg-[#3f3f46]" />
            <span className="h-11 bg-[#a1a1aa]" />
            <span className="h-11 bg-[#e4e4e7]" />
            <span className="h-11 bg-[var(--tone-accent)]" />
          </div>
          <div className="relative -mt-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]/85 px-3 py-1 font-mono text-[10px] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-sm)] backdrop-blur-md backdrop-saturate-[180%]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
            <span>Zinc × Glass</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "components") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-28 items-center justify-center overflow-hidden border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] px-5"
      >
        <div className="tone-precision-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative w-48 space-y-2 rounded-[10px] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
          <div className="flex items-center justify-between rounded-[6px] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1">
            <span className="h-1.5 w-16 rounded-full bg-[var(--tone-ink-faint)]/45" />
            <span className="font-mono text-[9px] leading-none text-[var(--tone-ink-faint)]">
              ⌘K
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1 rounded-full border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] p-0.5">
              <span className="h-4 w-9 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]" />
              <span className="h-4 w-8 rounded-full" />
            </div>
            <span className="inline-flex h-4 w-7 items-center justify-end rounded-full bg-[var(--tone-primary)] p-0.5">
              <span className="h-3 w-3 rounded-full bg-[var(--tone-ink-on-primary)]" />
            </span>
          </div>
          <div className="flex items-center gap-1.5 pt-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
            <span className="h-1 flex-1 rounded-full bg-[var(--tone-border)]" />
            <span className="h-1 w-8 rounded-full bg-[var(--tone-border-strong)]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-28 items-end justify-center gap-2.5 overflow-hidden border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] px-5 pt-4"
    >
      <div className="tone-precision-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative h-full w-36 rounded-t-[10px] border border-b-0 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center gap-1 border-b border-[var(--tone-border-subtle)] pb-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-border-strong)]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-border-strong)]" />
          <span className="ml-auto h-1.5 w-7 rounded-full bg-[var(--tone-accent)]" />
        </div>
        <div className="mt-2 grid grid-cols-12 gap-1.5">
          <div className="col-span-4 space-y-1.5">
            <span className="block h-1.5 w-full rounded-full bg-[var(--tone-border-strong)]" />
            <span className="block h-1.5 w-3/4 rounded-full bg-[var(--tone-border)]" />
            <span className="block h-1.5 w-5/6 rounded-full bg-[var(--tone-border)]" />
          </div>
          <div className="col-span-8 space-y-1.5 rounded-[5px] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-1.5">
            <span className="block h-2 w-2/3 rounded-[2px] bg-[var(--tone-ink)]/20" />
            <span className="block h-1.5 w-full rounded-[2px] bg-[var(--tone-border)]" />
          </div>
        </div>
      </div>
      <div className="relative flex h-[84%] w-12 flex-col justify-between rounded-t-[12px] border border-b-0 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-1.5 shadow-[var(--tone-shadow-xs)]">
        <span className="mx-auto block h-1 w-4 rounded-full bg-[var(--tone-ink)]/35" />
        <div className="space-y-1">
          <span className="block h-4 rounded-[4px] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]" />
          <span className="block h-1.5 w-2/3 rounded-full bg-[var(--tone-border-strong)]" />
        </div>
        <span className="block h-2.5 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]" />
      </div>
    </div>
  );
}

export function OverviewPage() {
  const { locale } = useGallery();
  const navigate = useNavigate();
  const isZh = locale === "zh";

  const [pm, setPm] = usePackageManagerPreference("pnpm");
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const [previewForm, setPreviewForm] = React.useState<"desktop" | "mobile">("desktop");
  const [stageTab, setStageTab] = React.useState<"overview" | "releases" | "settings">("overview");
  const [mobileDockTab, setMobileDockTab] = React.useState<"home" | "explore" | "inbox" | "me">(
    "home"
  );
  const [deploying, setDeploying] = React.useState(false);
  const [autoRollback, setAutoRollback] = React.useState(true);
  const [edgeCache, setEdgeCache] = React.useState(true);
  const [filterQuery, setFilterQuery] = React.useState("");

  React.useEffect(() => {
    document.title = "Tone UI";
  }, []);

  const command = React.useMemo(() => formatShadcnAddCommand(BASE_REGISTRY_URL, pm), [pm]);
  const commandPrefix = React.useMemo(
    () => command.replace(` ${BASE_REGISTRY_URL}`, ""),
    [command]
  );

  const handleCopyCommand = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // Clipboard write unavailable in restricted context.
    }
  }, [command]);

  const handleDeployDemo = React.useCallback(() => {
    setDeploying(true);
    window.setTimeout(() => setDeploying(false), 700);
  }, []);

  const releaseRows = React.useMemo(
    () => [
      {
        id: "v12.0.4",
        region: "HKG-01",
        status: isZh ? "已上线" : "Live",
        latency: "18 ms",
        tone: "success" as const,
      },
      {
        id: "v12.0.3",
        region: "NRT-04",
        status: isZh ? "已归档" : "Archived",
        latency: "24 ms",
        tone: "neutral" as const,
      },
      {
        id: "v12.0.2",
        region: "SIN-02",
        status: isZh ? "已归档" : "Archived",
        latency: "29 ms",
        tone: "neutral" as const,
      },
      {
        id: "v12.0.1",
        region: "FRA-03",
        status: isZh ? "已归档" : "Archived",
        latency: "31 ms",
        tone: "neutral" as const,
      },
    ],
    [isZh]
  );

  const visibleReleases = React.useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return releaseRows;
    return releaseRows.filter(
      (row) =>
        row.id.toLowerCase().includes(q) ||
        row.region.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q)
    );
  }, [filterQuery, releaseRows]);

  const componentCount = COMPONENT_CATALOG.length;

  const pillars = [
    {
      kind: "foundations" as const,
      to: getLocalizedFoundationsRoute(locale),
      icon: Layers,
      title: isZh ? "样式" : "Styles",
      count: "",
      summary: isZh ? "色彩、毛玻璃、字体与动效。" : "Color, glass, type & motion.",
    },
    {
      kind: "components" as const,
      to: getLocalizedComponentsRoute(locale),
      icon: Blocks,
      title: isZh ? "组件" : "Components",
      count: `${componentCount}`,
      summary: isZh ? "原语、浮层、AI 套件与业务区块。" : "Primitives, overlays, AI & blocks.",
    },
    {
      kind: "showcases" as const,
      to: getLocalizedShowcasesRoute(locale),
      icon: LayoutGrid,
      title: isZh ? "示例" : "Examples",
      count: "7",
      summary: isZh ? "桌面与移动端完整交互页面。" : "Desktop & mobile interactive apps.",
    },
  ] as const;

  const nativeBridges = [
    {
      label: "SwiftUI (iOS 26)",
      file: "ToneTokens.swift",
      href: "/r/tone/native/ToneTokens.swift",
    },
    {
      label: "Jetpack Compose",
      file: "ToneTheme.kt",
      href: "/r/tone/native/ToneTheme.kt",
    },
    {
      label: isZh ? "微信小程序" : "MiniProgram",
      file: "tone.wxss",
      href: "/r/tone/native/tone.wxss",
    },
  ] as const;

  return (
    <div className="space-y-14 py-2 sm:space-y-16 sm:py-6">
      {/* Asymmetric Hero: Clean Left Identity + Quiet Interactive Product Preview */}
      <section className="relative overflow-x-clip">
        <div
          aria-hidden="true"
          className="tone-precision-grid pointer-events-none absolute inset-x-0 -top-8 -bottom-6 -z-10 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_20%,transparent_80%)] opacity-45 sm:-inset-x-6"
        />

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Title, One-Line Positioning, Primary Actions & CLI */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="space-y-3.5">
              <h1 className="tone-display-heading text-4xl leading-[1.03] font-semibold tracking-[-0.04em] text-[var(--tone-ink)] sm:text-5xl lg:text-[56px]">
                Tone UI
              </h1>

              <p className="max-w-[34ch] text-[15px] leading-[1.68] text-[var(--tone-ink-secondary)]">
                {isZh
                  ? "基于 Base UI 与 Tailwind v4 的界面组件库。纯色纸面承载内容，液态玻璃承载操控。"
                  : "Interface components on Base UI & Tailwind v4. Solid paper for content, Liquid Glass for chrome."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <ToneButton
                variant="primary"
                size="lg"
                style={{ boxShadow: "var(--tone-bevel-primary)" }}
                onClick={() => void navigate({ to: getLocalizedComponentsRoute(locale) })}
              >
                <span>{isZh ? "浏览组件" : "Components"}</span>
                <ArrowRight className="h-4 w-4" />
              </ToneButton>

              <ToneButton
                variant="outline"
                size="lg"
                onClick={() => void navigate({ to: getLocalizedShowcasesRoute(locale) })}
              >
                <span>{isZh ? "看示例" : "Examples"}</span>
              </ToneButton>
            </div>

            {/* Compact CLI Command Box */}
            <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/65 px-3 py-1.5">
                <div className="flex min-w-0 items-center gap-1">
                  <Terminal className="mr-1 h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-faint)]" />
                  {PACKAGE_MANAGERS.map((item) => {
                    const active = pm === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setPm(item)}
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className={[
                          "tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] px-2 py-0.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                          active
                            ? "border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                            : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                        ].join(" ")}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={handleCopyCommand}
                  aria-label={isZh ? "复制安装命令" : "Copy install command"}
                  className="tone-focus inline-flex h-6 shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] px-2 text-[11px] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  {copiedCmd ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--tone-success)]" />
                      <span>{isZh ? "已复制" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>{isZh ? "复制" : "Copy"}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="px-3.5 py-3">
                <code
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="block text-xs leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)]"
                >
                  <span>{commandPrefix} </span>
                  <span className="text-[var(--tone-accent-ink)]">{BASE_REGISTRY_URL}</span>
                </code>
              </div>
            </div>
          </div>

          {/* Right Column: Quiet Interactive Product Preview (Desktop / Mobile) */}
          <div className="min-w-0 lg:col-span-7">
            <div className="space-y-3 rounded-[24px] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-3 shadow-[var(--tone-shadow-sm)] sm:p-3.5">
              {/* Minimal Top Bar: Desktop / Mobile Switch Only */}
              <div className="flex items-center justify-between gap-2 px-1">
                <div
                  role="group"
                  aria-label={isZh ? "预览形态" : "Preview form factor"}
                  className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-0.5 shadow-[var(--tone-shadow-xs)]"
                >
                  <button
                    type="button"
                    aria-pressed={previewForm === "desktop"}
                    onClick={() => setPreviewForm("desktop")}
                    className={[
                      "tone-focus inline-flex h-6 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] px-2.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                      previewForm === "desktop"
                        ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <Monitor className="h-3 w-3" />
                    <span>{isZh ? "桌面" : "Desktop"}</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={previewForm === "mobile"}
                    onClick={() => setPreviewForm("mobile")}
                    className={[
                      "tone-focus inline-flex h-6 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] px-2.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                      previewForm === "mobile"
                        ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <Smartphone className="h-3 w-3" />
                    <span>{isZh ? "移动" : "Mobile"}</span>
                  </button>
                </div>

                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular text-[11px] text-[var(--tone-ink-faint)]"
                >
                  {componentCount} {isZh ? "组件 · MIT" : "components · MIT"}
                </span>
              </div>

              {/* Clean Product Stage */}
              <div className="relative h-[388px] overflow-hidden rounded-[18px] border border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
                {previewForm === "desktop" ? (
                  <>
                    {/* Floating Liquid Glass Command Bar */}
                    <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center gap-2">
                      <ToneGlass
                        frost={33}
                        refraction={false}
                        dispersion={0}
                        rounded="pill"
                        interactive
                        bezelWidth={13}
                        className="pointer-events-auto flex h-9 min-w-0 flex-1 items-center gap-2 px-3 text-[var(--tone-ink)]"
                      >
                        <Search className="h-3.5 w-3.5 shrink-0 opacity-60" />
                        <input
                          type="text"
                          value={filterQuery}
                          onChange={(e) => setFilterQuery(e.target.value)}
                          placeholder={isZh ? "搜索版本或节点…" : "Search releases or regions…"}
                          aria-label={isZh ? "搜索发布记录" : "Search releases"}
                          className="min-w-0 flex-1 bg-transparent text-xs text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-muted)]"
                        />
                        {filterQuery ? (
                          <button
                            type="button"
                            onClick={() => setFilterQuery("")}
                            aria-label={isZh ? "清空" : "Clear"}
                            className="tone-focus inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--tone-bg-hover)]"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        ) : (
                          <ToneKbd className="hidden sm:inline-flex">⌘K</ToneKbd>
                        )}
                      </ToneGlass>

                      <ToneButton
                        variant="primary"
                        size="sm"
                        loading={deploying}
                        onClick={handleDeployDemo}
                        className="pointer-events-auto shrink-0 rounded-full"
                      >
                        {isZh ? "发布" : "Deploy"}
                      </ToneButton>
                    </div>

                    {/* Scrollable Solid Paper Workspace */}
                    <div className="tone-no-scrollbar h-full overflow-y-auto overscroll-contain bg-[var(--tone-bg)] px-4 pt-16 pb-5">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                              edge-router
                            </span>
                            <ToneBadge tone="success" dot>
                              {isZh ? "运行中" : "Healthy"}
                            </ToneBadge>
                          </div>

                          <ToneTabs
                            value={stageTab}
                            onChange={setStageTab}
                            size="sm"
                            items={[
                              { value: "overview", label: isZh ? "概览" : "Overview" },
                              { value: "releases", label: isZh ? "版本" : "Releases" },
                              { value: "settings", label: isZh ? "设置" : "Settings" },
                            ]}
                          />
                        </div>

                        {stageTab === "overview" ? (
                          <>
                            <div className="grid grid-cols-3 gap-2.5">
                              <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
                                <span className="block text-[11px] text-[var(--tone-ink-faint)]">
                                  {isZh ? "请求量" : "Requests"}
                                </span>
                                <span className="tone-tabular mt-1 block text-base font-semibold tracking-tight text-[var(--tone-ink)]">
                                  {isZh ? "148.9万" : "1.49M"}
                                </span>
                              </div>
                              <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
                                <span className="block text-[11px] text-[var(--tone-ink-faint)]">
                                  {isZh ? "延迟 P95" : "P95 Latency"}
                                </span>
                                <span className="tone-tabular mt-1 block text-base font-semibold tracking-tight text-[var(--tone-ink)]">
                                  18 ms
                                </span>
                              </div>
                              <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
                                <span className="block text-[11px] text-[var(--tone-ink-faint)]">
                                  SLA
                                </span>
                                <span className="tone-tabular mt-1 block text-base font-semibold tracking-tight text-[var(--tone-accent-ink)]">
                                  99.98%
                                </span>
                              </div>
                            </div>

                            <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
                              {visibleReleases.length > 0 ? (
                                visibleReleases.map((row) => (
                                  <div
                                    key={row.id}
                                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                                  >
                                    <div className="flex items-center gap-2.5">
                                      <span className="tone-tabular font-mono font-medium text-[var(--tone-ink)]">
                                        {row.id}
                                      </span>
                                      <span className="font-mono text-[11px] text-[var(--tone-ink-faint)]">
                                        {row.region}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-2.5">
                                      <span className="tone-tabular font-mono text-[11px] text-[var(--tone-ink-muted)]">
                                        {row.latency}
                                      </span>
                                      <ToneBadge tone={row.tone} dot>
                                        {row.status}
                                      </ToneBadge>
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <div className="px-3 py-6 text-center text-xs text-[var(--tone-ink-faint)]">
                                  {isZh ? "没有匹配的记录" : "No matching releases"}
                                </div>
                              )}
                            </div>
                          </>
                        ) : stageTab === "releases" ? (
                          <div className="space-y-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
                            <ToneProgress
                              value={86}
                              tone="accent"
                              label={isZh ? "灰度放量 · v12.0.4" : "Canary Rollout · v12.0.4"}
                              showValue
                            />
                            <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-1">
                              {visibleReleases.map((row) => (
                                <div
                                  key={row.id}
                                  className="flex items-center justify-between py-2 text-xs"
                                >
                                  <span className="font-mono font-medium text-[var(--tone-ink)]">
                                    {row.id} · {row.region}
                                  </span>
                                  <span className="tone-tabular font-mono text-[11px] text-[var(--tone-ink-muted)]">
                                    {row.latency}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-xs font-medium text-[var(--tone-ink)]">
                                {isZh ? "异常自动回滚" : "Automatic rollback"}
                              </span>
                              <ToneSwitch
                                checked={autoRollback}
                                onCheckedChange={setAutoRollback}
                                aria-label={isZh ? "异常自动回滚" : "Automatic rollback"}
                              />
                            </div>
                            <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3">
                              <span className="text-xs font-medium text-[var(--tone-ink)]">
                                {isZh ? "边缘缓存预热" : "Edge cache warmup"}
                              </span>
                              <ToneSwitch
                                checked={edgeCache}
                                onCheckedChange={setEdgeCache}
                                aria-label={isZh ? "边缘缓存预热" : "Edge cache warmup"}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  /* Clean Mobile Form Factor Preview */
                  <div className="relative flex h-full items-center justify-center bg-[var(--tone-bg-recessed)] p-3">
                    <div className="tone-precision-grid pointer-events-none absolute inset-0 opacity-35" />
                    <div className="relative flex h-full w-full max-w-[292px] flex-col overflow-hidden rounded-[28px] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-md)]">
                      {/* Top Floating Glass Bar */}
                      <div className="pointer-events-none absolute inset-x-2.5 top-2.5 z-20">
                        <ToneGlass
                          frost={33}
                          refraction={false}
                          dispersion={0}
                          rounded="pill"
                          interactive
                          bezelWidth={10}
                          className="pointer-events-auto flex h-9 items-center justify-between gap-2 px-3 text-[var(--tone-ink)]"
                        >
                          <span className="tone-tabular font-mono text-[10px] text-[var(--tone-ink-muted)]">
                            09:41
                          </span>
                          <span className="truncate text-xs font-semibold">edge-router</span>
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-success)]" />
                        </ToneGlass>
                      </div>

                      {/* Scrollable Paper Feed */}
                      <div className="tone-no-scrollbar flex-1 space-y-2.5 overflow-y-auto px-3 pt-14 pb-16">
                        <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 shadow-[var(--tone-shadow-xs)]">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[var(--tone-ink)]">
                              {isZh ? "今日部署" : "Deployments"}
                            </span>
                            <ToneBadge tone="success" dot>
                              {isZh ? "正常" : "Live"}
                            </ToneBadge>
                          </div>
                          <div className="mt-2.5 grid grid-cols-2 gap-2">
                            <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-2.5 py-2">
                              <span className="block text-[10px] text-[var(--tone-ink-faint)]">
                                P95
                              </span>
                              <span className="tone-tabular text-sm font-semibold text-[var(--tone-ink)]">
                                18 ms
                              </span>
                            </div>
                            <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-accent-soft)] px-2.5 py-2 text-[var(--tone-accent-ink)]">
                              <span className="block text-[10px] opacity-80">SLA</span>
                              <span className="tone-tabular text-sm font-semibold">99.98%</span>
                            </div>
                          </div>
                        </div>

                        <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
                          {releaseRows.slice(0, 3).map((row) => (
                            <div
                              key={row.id}
                              className="flex items-center justify-between px-3 py-2 text-xs"
                            >
                              <div>
                                <div className="font-mono font-medium text-[var(--tone-ink)]">
                                  {row.id}
                                </div>
                                <div className="font-mono text-[10px] text-[var(--tone-ink-faint)]">
                                  {row.region}
                                </div>
                              </div>
                              <span className="tone-tabular font-mono text-[11px] text-[var(--tone-ink-muted)]">
                                {row.latency}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Floating Liquid Glass Dock */}
                      <div className="pointer-events-none absolute inset-x-3 bottom-2.5 z-20 flex justify-center">
                        <ToneGlass
                          frost={33}
                          refraction={false}
                          dispersion={0}
                          rounded="pill"
                          interactive
                          bezelWidth={10}
                          className="pointer-events-auto inline-flex items-center gap-1 px-1.5 py-1 text-[var(--tone-ink)]"
                        >
                          {(
                            [
                              { id: "home", icon: Home, zh: "概览", en: "Home" },
                              { id: "explore", icon: Compass, zh: "节点", en: "Nodes" },
                              { id: "inbox", icon: MessageSquare, zh: "日志", en: "Logs" },
                              { id: "me", icon: User, zh: "我的", en: "Me" },
                            ] as const
                          ).map((tab) => {
                            const Icon = tab.icon;
                            const active = mobileDockTab === tab.id;
                            return (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => setMobileDockTab(tab.id)}
                                aria-label={isZh ? tab.zh : tab.en}
                                className={[
                                  "tone-focus inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                                  active
                                    ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                                ].join(" ")}
                              >
                                <Icon className="h-3.5 w-3.5" />
                                {active ? <span>{isZh ? tab.zh : tab.en}</span> : null}
                              </button>
                            );
                          })}
                        </ToneGlass>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Entry Cards — Strictly Aligned With Top Navigation Order & Naming */}
      <section>
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.to}
                to={pillar.to}
                className="tone-card tone-hover-card tone-focus group overflow-hidden"
              >
                <PillarBlueprint kind={pillar.kind} />
                <div className="space-y-1 px-5 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]" />
                      <h2 className="text-sm font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                        {pillar.title}
                      </h2>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {pillar.count ? (
                        <span className="tone-tabular font-mono text-xs font-medium text-[var(--tone-ink-faint)]">
                          {pillar.count}
                        </span>
                      ) : null}
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
                    </div>
                  </div>
                  <p className="text-xs text-[var(--tone-ink-muted)]">{pillar.summary}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Compact Native Bridges Strip (Zero Duplication With Footer Links) */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
          {isZh ? "原生 Token 桥接" : "Native Bridges"}
        </h2>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-border)] sm:grid-cols-3">
          {nativeBridges.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="tone-focus group flex items-center justify-between gap-3 bg-[var(--tone-bg-surface)] px-4 py-3.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
            >
              <div className="min-w-0">
                <span className="block text-[13px] font-medium text-[var(--tone-ink)]">
                  {item.label}
                </span>
                <span className="block truncate font-mono text-[11px] text-[var(--tone-ink-faint)]">
                  {item.file}
                </span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
