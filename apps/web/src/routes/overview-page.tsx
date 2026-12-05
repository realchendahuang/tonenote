import {
  ToneBadge,
  ToneButton,
  ToneProgress,
  ToneSlider,
  ToneSwitch,
  ToneTabs,
} from "@registry/systems/brands/tone/primitives";
import { Link, useNavigate } from "@tanstack/react-router";
import { TONE_UI_VERSION } from "@tonenote/core";
import {
  ArrowDownUp,
  ArrowRight,
  Blocks,
  Check,
  Copy,
  Layers,
  LayoutGrid,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG } from "@/components/docs/component-catalog";
import { formatShadcnAddCommand, type PackageManager } from "@/components/docs/install-command";
import {
  resolveToneGlassOptics,
  ToneGlass,
  type ToneGlassClarity,
  type ToneGlassTone,
} from "@/components/tone-chrome";
import {
  getLocalizedComponentsRoute,
  getLocalizedFoundationsRoute,
  getLocalizedShowcasesRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const TONE_UI_SHORT_VERSION = `v${TONE_UI_VERSION.split(".").slice(0, 2).join(".")}`;
const BASE_REGISTRY_URL = "https://tonenote.chendahuang.com/r/tone/base.json";
const PACKAGE_MANAGERS: readonly PackageManager[] = ["pnpm", "npm", "yarn", "bun"] as const;

const GLASS_PRESETS: ReadonlyArray<{
  id: "clear" | "regular" | "frosted";
  frost: number;
  zh: string;
  en: string;
}> = [
  { id: "clear", frost: 6, zh: "清透", en: "Clear" },
  { id: "regular", frost: 22, zh: "标准", en: "Regular" },
  { id: "frosted", frost: 67, zh: "磨砂", en: "Frosted" },
] as const;

const CLARITY_CODE: Record<ToneGlassClarity, string> = {
  clear: "CLR",
  regular: "REG",
  frosted: "FRS",
  tinted: "TNT",
};

/**
 * Monochrome Swiss architectural coordinate field + single #0B7FFF optical refraction axis.
 * Adapts natively to Light (porcelain) and Dark (obsidian) without loud clipart or rainbow clutter.
 */
function ArchitecturalOpticalBackdrop({ isDark }: { isDark: boolean }) {
  const strokeMain = isDark ? "#fafafa" : "#09090b";
  const accent = isDark ? "#4099ff" : "#0b7fff";

  return (
    <svg
      viewBox="0 0 640 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[180px] w-full select-none"
    >
      <defs>
        <radialGradient id="ov-arch-glow" cx="76%" cy="22%" r="54%">
          <stop offset="0%" stopColor={accent} stopOpacity={isDark ? 0.22 : 0.14} />
          <stop offset="65%" stopColor={accent} stopOpacity={isDark ? 0.04 : 0.03} />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ov-arch-axis" x1="0" y1="0" x2="1" y2="0.25">
          <stop offset="0%" stopColor={accent} stopOpacity="0.1" />
          <stop offset="38%" stopColor={accent} stopOpacity={isDark ? 0.85 : 0.72} />
          <stop offset="72%" stopColor={strokeMain} stopOpacity={isDark ? 0.42 : 0.28} />
          <stop offset="100%" stopColor={strokeMain} stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="ov-arch-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="72%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <mask id="ov-arch-mask">
          <rect width="640" height="220" fill="url(#ov-arch-fade)" />
        </mask>
      </defs>

      <g mask="url(#ov-arch-mask)">
        <rect width="640" height="220" fill="url(#ov-arch-glow)" />

        {/* Architectural drafting grid lines behind floating glass bezel */}
        <g stroke={strokeMain} strokeOpacity={isDark ? 0.1 : 0.075} strokeWidth="1">
          <line x1="0" y1="32" x2="640" y2="32" />
          <line x1="0" y1="64" x2="640" y2="64" />
          <line x1="0" y1="96" x2="640" y2="96" />
          <line x1="96" y1="0" x2="96" y2="180" />
          <line x1="224" y1="0" x2="224" y2="180" />
          <line x1="352" y1="0" x2="352" y2="180" />
          <line x1="480" y1="0" x2="480" y2="180" />
        </g>

        {/* Concentric optical reference arcs that refract cleanly along the convex glass edge */}
        <g fill="none" stroke={strokeMain} strokeOpacity={isDark ? 0.2 : 0.14} strokeWidth="1">
          <circle cx="480" cy="36" r="46" />
          <circle cx="480" cy="36" r="88" strokeDasharray="3 4" />
          <circle cx="480" cy="36" r="134" />
        </g>

        {/* Single crisp signal-blue refraction ray */}
        <path d="M-12 52 L286 24 L652 58" fill="none" stroke="url(#ov-arch-axis)" strokeWidth="2" />
        <path
          d="M-12 66 L286 38 L652 74"
          fill="none"
          stroke={strokeMain}
          strokeOpacity={isDark ? 0.22 : 0.16}
          strokeWidth="1"
        />

        {/* Subtle geometric fiducial marks */}
        <g stroke={strokeMain} strokeOpacity={isDark ? 0.34 : 0.26} strokeWidth="1">
          <path d="M220 32 h8 M224 28 v8" />
          <path d="M476 32 h8 M480 28 v8" />
        </g>
        <circle cx="286" cy="24" r="3" fill={accent} />
      </g>
    </svg>
  );
}

/**
 * Unified Monochrome Architectural Blueprint thumbnails for all 3 entry pillars.
 * Same Zinc surface/border grammar + single restrained --tone-accent focal point.
 */
function PillarBlueprint({ kind }: { kind: "components" | "foundations" | "showcases" }) {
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
            <span>IOR 1.52 · Zinc</span>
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
  const { locale, mode, openDeliveryFor } = useGallery();
  const navigate = useNavigate();
  const isZh = locale === "zh";
  const isHostDark = mode === "dark";

  const [pm, setPm] = React.useState<PackageManager>("pnpm");
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const [glassEnabled, setGlassEnabled] = React.useState(true);
  const [frost, setFrost] = React.useState(22);
  const [stageTab, setStageTab] = React.useState<"controls" | "optics" | "status">("controls");
  const [deploying, setDeploying] = React.useState(false);
  const [scrollTop, setScrollTop] = React.useState(0);
  const [filterQuery, setFilterQuery] = React.useState("");
  const viewportRef = React.useRef<HTMLDivElement | null>(null);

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
    window.setTimeout(() => setDeploying(false), 850);
  }, []);

  const handleGlideViewport = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const nextTop = el.scrollTop < 140 ? 264 : 0;
    el.scrollTo({ top: nextTop, behavior: "smooth" });
  }, []);

  const optics = React.useMemo(() => resolveToneGlassOptics(frost), [frost]);
  const activePresetId: "clear" | "regular" | "frosted" | null = !glassEnabled
    ? null
    : optics.clarity === "clear"
      ? "clear"
      : optics.clarity === "regular"
        ? "regular"
        : "frosted";

  // Flip top floating glass bar to crisp white ink when the dark obsidian datum band glides underneath
  const toolbarTone: ToneGlassTone =
    glassEnabled && scrollTop >= 225 && scrollTop < 325 && frost < 60 ? "dark" : "auto";

  const architectureSpecs = React.useMemo(
    () => [
      {
        key: "chrome",
        label: isZh ? "悬浮材质" : "Chrome Layer",
        value: glassEnabled ? "Liquid Glass" : "Solid Surface",
      },
      {
        key: "plane",
        label: isZh ? "内容平面" : "Content Plane",
        value: "Zinc Opaque · AAA",
      },
      {
        key: "refraction",
        label: isZh ? "光学折射" : "Refraction",
        value: glassEnabled
          ? `Snell ${optics.refractionScale}px · ±${optics.dispersionPx}px`
          : "Disabled",
      },
      {
        key: "controls",
        label: isZh ? "控件标尺" : "Control Scale",
        value: "32 / 36 / 42px",
      },
      {
        key: "motion",
        label: isZh ? "弹簧物理" : "Motion Physics",
        value: "Spring 520 / 38",
      },
      {
        key: "a11y",
        label: isZh ? "无障碍基座" : "Primitives",
        value: "@base-ui/react",
      },
    ],
    [glassEnabled, isZh, optics]
  );

  const visibleSpecs = React.useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return architectureSpecs;
    return architectureSpecs.filter(
      (row) =>
        row.label.toLowerCase().includes(q) ||
        row.value.toLowerCase().includes(q) ||
        row.key.includes(q)
    );
  }, [architectureSpecs, filterQuery]);

  const componentCount = COMPONENT_CATALOG.length;

  const pillars = [
    {
      kind: "components" as const,
      to: getLocalizedComponentsRoute(locale),
      icon: Blocks,
      title: isZh ? "组件库" : "Components",
      count: `${componentCount}`,
      summary: isZh ? "Base UI 原语 · 源码直落" : "Base UI primitives · owned source",
    },
    {
      kind: "foundations" as const,
      to: getLocalizedFoundationsRoute(locale),
      icon: Layers,
      title: isZh ? "设计系统" : "Foundations",
      count: "Tokens",
      summary: isZh ? "Zinc 色阶 · 液态玻璃 · 动效" : "Zinc scale · Liquid Glass · motion",
    },
    {
      kind: "showcases" as const,
      to: getLocalizedShowcasesRoute(locale),
      icon: LayoutGrid,
      title: isZh ? "样板房" : "Showcases",
      count: "7",
      summary: isZh ? "桌面与移动端全场景参考" : "Desktop & mobile reference apps",
    },
  ] as const;

  const nativeExports = [
    { label: "SwiftUI", file: "Tokens.swift", href: "/packs/tone/native/Tokens.swift" },
    { label: "Compose", file: "Theme.kt", href: "/packs/tone/native/Theme.kt" },
    { label: "MiniProgram", file: "tokens.wxss", href: "/packs/tone/native/tokens.wxss" },
    { label: "Registry", file: "registry.json", href: "/r/tone/registry.json" },
    { label: "AI Skill", file: "SKILL.md", href: "/packs/tone/SKILL.md" },
    { label: "MCP", file: "/mcp", href: "/mcp" },
  ] as const;

  return (
    <div className="space-y-14 py-2 sm:space-y-16 sm:py-6">
      {/* Flagship Asymmetric Hero: Restrained Authority + Live Monochrome Optical Workbench */}
      <section className="relative overflow-x-clip">
        <div
          aria-hidden="true"
          className="tone-precision-grid pointer-events-none absolute inset-x-0 -top-8 -bottom-6 -z-10 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_20%,transparent_80%)] opacity-45 sm:-inset-x-6"
        />

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Precision Eyebrow, Sculptural Title, Positioning Line, Actions & Unclipped CLI */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1 font-mono text-xs text-[var(--tone-ink-muted)] shadow-[var(--tone-shadow-xs)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
                <span className="tone-tabular">
                  {TONE_UI_SHORT_VERSION} · {componentCount} {isZh ? "组件" : "Components"} · MIT
                </span>
              </div>

              <h1 className="tone-display-heading text-4xl leading-[1.03] font-semibold tracking-[-0.04em] text-[var(--tone-ink)] sm:text-5xl lg:text-[54px]">
                Tone UI
              </h1>

              <p className="max-w-[40ch] text-[15px] leading-[1.65] text-[var(--tone-ink-secondary)]">
                {isZh
                  ? "克制、高对比的跨端液态玻璃设计系统。基于 React 19、Base UI 与 Tailwind v4，源码按需落入你的代码库。"
                  : "A restrained, high-contrast Liquid Glass design system. Built on React 19, Base UI, and Tailwind v4 — installed directly into your codebase."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <ToneButton
                variant="primary"
                size="lg"
                style={{ boxShadow: "var(--tone-bevel-primary)" }}
                onClick={() => void navigate({ to: getLocalizedComponentsRoute(locale) })}
              >
                <span>{isZh ? "浏览组件库" : "Components"}</span>
                <ArrowRight className="h-4 w-4" />
              </ToneButton>

              <ToneButton
                variant="outline"
                size="lg"
                onClick={() => void navigate({ to: getLocalizedShowcasesRoute(locale) })}
              >
                <span>{isZh ? "探索样板房" : "Showcases"}</span>
              </ToneButton>

              <button
                type="button"
                onClick={() => openDeliveryFor("tone")}
                className="tone-pressable tone-focus inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-[13.5px] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--tone-accent)]" />
                <span>{isZh ? "交付 AI" : "Use with AI"}</span>
              </button>
            </div>

            {/* Full-Visibility Wrapped CLI Command Box (Never Clips at 1440px / 1024px / 390px) */}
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

          {/* Right Column: Live Monochrome Optical & Interactive Tone UI Workbench */}
          <div className="min-w-0 lg:col-span-7">
            <div className="space-y-3.5 rounded-[24px] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-3 shadow-[var(--tone-shadow-sm)] sm:p-4">
              {/* Scrollable Optical Viewport — Top Floating Glass Bar ONLY (Zero Bottom Overlap) */}
              <div
                data-tone-surface={glassEnabled ? undefined : "solid"}
                className="relative h-[348px] overflow-hidden rounded-[18px] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] sm:h-[364px]"
              >
                {/* Top Floating Liquid Glass Toolbar */}
                <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center gap-2">
                  <ToneGlass
                    frost={frost}
                    tone={toolbarTone}
                    rounded="pill"
                    interactive
                    bezelWidth={13}
                    className="pointer-events-auto flex h-9 min-w-0 flex-1 items-center gap-2 px-3 text-[var(--tone-ink)] transition-colors duration-200"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-accent)]" />
                    <Search className="h-3.5 w-3.5 shrink-0 opacity-65" />
                    <input
                      type="text"
                      value={filterQuery}
                      onChange={(e) => setFilterQuery(e.target.value)}
                      placeholder={isZh ? "筛选规格参数…" : "Filter specifications…"}
                      aria-label={isZh ? "筛选规格参数" : "Filter specifications"}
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
                    ) : null}
                  </ToneGlass>

                  <ToneGlass
                    frost={frost}
                    tone={toolbarTone}
                    rounded="pill"
                    interactive
                    bezelWidth={12}
                    className="pointer-events-auto inline-flex h-9 shrink-0 items-center gap-0.5 px-1.5 text-[var(--tone-ink)] transition-colors duration-200"
                  >
                    <button
                      type="button"
                      onClick={handleGlideViewport}
                      aria-label={isZh ? "滚动检视折射" : "Glide optical viewport"}
                      title={isZh ? "滚动检视折射" : "Glide optical viewport"}
                      className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                    >
                      <ArrowDownUp className="h-3.5 w-3.5" />
                    </button>
                    <span
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular px-2 text-[11px] font-medium"
                    >
                      {glassEnabled ? `${CLARITY_CODE[optics.clarity]} ${frost}%` : "SOLID"}
                    </span>
                  </ToneGlass>
                </div>

                {/* Scrollable Native Light/Dark Architectural Canvas (Safe pt-16 Clearance) */}
                <div
                  ref={viewportRef}
                  onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
                  className="tone-no-scrollbar relative h-full overflow-y-auto overscroll-contain"
                >
                  {/* Top Interactive Product Specimen Band */}
                  <div className="relative overflow-hidden border-b border-[var(--tone-border-subtle)] px-4 pt-16 pb-4">
                    <ArchitecturalOpticalBackdrop isDark={isHostDark} />

                    <div className="relative space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                            {isZh ? "设计系统工作台" : "System Workbench"}
                          </span>
                          <ToneBadge tone="neutral" variant="soft">
                            Base UI
                          </ToneBadge>
                        </div>
                        <ToneBadge tone={glassEnabled ? "info" : "neutral"} dot>
                          {glassEnabled ? "Liquid Glass" : isZh ? "实色平面" : "Solid Plane"}
                        </ToneBadge>
                      </div>

                      <ToneTabs
                        value={stageTab}
                        onChange={setStageTab}
                        size="sm"
                        items={[
                          { value: "controls", label: isZh ? "控件" : "Controls" },
                          { value: "optics", label: isZh ? "光学" : "Optics" },
                          { value: "status", label: isZh ? "反馈" : "Status" },
                        ]}
                      />

                      {stageTab === "controls" ? (
                        <div className="space-y-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]/92 p-3 shadow-[var(--tone-shadow-xs)]">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <ToneButton
                                variant="primary"
                                size="sm"
                                loading={deploying}
                                onClick={handleDeployDemo}
                              >
                                {isZh ? "发布组件" : "Deploy"}
                              </ToneButton>
                              <ToneButton variant="outline" size="sm" onClick={handleGlideViewport}>
                                {isZh ? "检视折射" : "Inspect"}
                              </ToneButton>
                              <ToneButton
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setGlassEnabled(true);
                                  setFrost(22);
                                  setFilterQuery("");
                                }}
                              >
                                {isZh ? "重置" : "Reset"}
                              </ToneButton>
                            </div>
                            <span className="tone-tabular font-mono text-[11px] text-[var(--tone-ink-faint)]">
                              19.9:1 AAA
                            </span>
                          </div>

                          <div className="grid grid-cols-3 divide-x divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/75 py-2 text-center">
                            <div>
                              <span className="block font-mono text-[10px] text-[var(--tone-ink-faint)]">
                                BLUR
                              </span>
                              <span className="tone-tabular text-xs font-semibold text-[var(--tone-ink)]">
                                {glassEnabled ? `${optics.blurPx}px` : "0px"}
                              </span>
                            </div>
                            <div>
                              <span className="block font-mono text-[10px] text-[var(--tone-ink-faint)]">
                                SNELL
                              </span>
                              <span className="tone-tabular text-xs font-semibold text-[var(--tone-ink)]">
                                {glassEnabled ? `${optics.refractionScale}px` : "0px"}
                              </span>
                            </div>
                            <div>
                              <span className="block font-mono text-[10px] text-[var(--tone-ink-faint)]">
                                RGB
                              </span>
                              <span className="tone-tabular text-xs font-semibold text-[var(--tone-ink)]">
                                {glassEnabled && optics.dispersionPx >= 0.4
                                  ? `±${optics.dispersionPx}px`
                                  : "0px"}
                              </span>
                            </div>
                          </div>
                        </div>
                      ) : stageTab === "optics" ? (
                        <div className="grid grid-cols-2 gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]/92 p-3 shadow-[var(--tone-shadow-xs)] sm:grid-cols-4">
                          {[
                            { k: "IOR", v: "1.52 nD" },
                            { k: "BLUR", v: glassEnabled ? `${optics.blurPx}px` : "0px" },
                            {
                              k: "TINT",
                              v: glassEnabled ? `${optics.tintPercent}%` : "100%",
                            },
                            {
                              k: "SAT",
                              v: glassEnabled ? `${Math.round(optics.saturate * 100)}%` : "100%",
                            },
                          ].map((metric) => (
                            <div
                              key={metric.k}
                              className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/75 px-2.5 py-2"
                            >
                              <span className="block font-mono text-[10px] text-[var(--tone-ink-faint)]">
                                {metric.k}
                              </span>
                              <span className="tone-tabular mt-0.5 block font-mono text-xs font-semibold text-[var(--tone-ink)]">
                                {metric.v}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]/92 p-3 shadow-[var(--tone-shadow-xs)]">
                          <ToneProgress
                            value={frost}
                            tone="accent"
                            label={isZh ? "光学雾度标定" : "Optical Calibration"}
                            showValue
                          />
                          <div className="flex flex-wrap items-center gap-1.5">
                            <ToneBadge tone="success" dot>
                              {isZh ? "静态门禁通过" : "Registry Valid"}
                            </ToneBadge>
                            <ToneBadge tone="neutral" variant="soft">
                              WCAG AAA
                            </ToneBadge>
                            <ToneBadge tone="info" dot>
                              {isZh ? "零外部依赖" : "Zero Lock-in"}
                            </ToneBadge>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Lower Scrollable Monochrome Architectural Spec Band (Glides Behind Top Glass) */}
                  <div className="space-y-3 bg-[var(--tone-bg-surface)] px-4 pt-3.5 pb-20">
                    {/* Crisp Monochrome Obsidian Datum Bar with Single Signal-Blue Hairline */}
                    <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[#09090b] px-3.5 py-3 text-[#fafafa] dark:bg-[#18181b]">
                      <div className="mb-2 h-[2px] w-12 rounded-full bg-[#0b7fff]" />
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <span className="block font-mono text-[10px] tracking-[0.06em] text-white/60 uppercase">
                            Snell Convex Bezel · IOR 1.52 nD
                          </span>
                          <span className="mt-0.5 block text-xs font-medium text-white">
                            {isZh
                              ? "单色锌灰内容平面 · 悬浮态真实光学折射"
                              : "Opaque Zinc content plane · optical floating chrome"}
                          </span>
                        </div>
                        <span className="tone-tabular shrink-0 font-mono text-xs font-semibold text-white/90">
                          {glassEnabled ? `${optics.refractionScale}px` : "0px"}
                        </span>
                      </div>
                    </div>

                    {/* Filterable Architectural Spec Rows */}
                    <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]/55">
                      {visibleSpecs.length > 0 ? (
                        visibleSpecs.map((row) => (
                          <div
                            key={row.key}
                            className="flex items-center justify-between gap-3 px-3 py-2 text-xs"
                          >
                            <span className="text-[var(--tone-ink-muted)]">{row.label}</span>
                            <span
                              style={{ fontFamily: "var(--tone-font-mono)" }}
                              className="tone-tabular text-[11px] font-medium text-[var(--tone-ink)]"
                            >
                              {row.value}
                            </span>
                          </div>
                        ))
                      ) : (
                        <div className="px-3 py-3 text-center text-xs text-[var(--tone-ink-faint)]">
                          {isZh ? "无匹配项" : "No match"}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tactile Optical Calibration Bar (Cleanly Below Viewport — Zero Overlap) */}
              <div className="space-y-3 px-1">
                <ToneSlider
                  value={frost}
                  onValueChange={(next) => {
                    if (!glassEnabled) setGlassEnabled(true);
                    setFrost(next);
                  }}
                  min={0}
                  max={100}
                  label={isZh ? "光学雾度" : "Optical Frost"}
                  showValue
                  formatValue={(v) => `${v}%`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--tone-border-subtle)] pt-3">
                  <ToneSwitch
                    checked={glassEnabled}
                    onCheckedChange={setGlassEnabled}
                    label="Liquid Glass"
                  />

                  <div
                    role="group"
                    aria-label={isZh ? "光学通透档位" : "Optical clarity presets"}
                    className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5"
                  >
                    {GLASS_PRESETS.map((preset) => {
                      const active = activePresetId === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            if (!glassEnabled) setGlassEnabled(true);
                            setFrost(preset.frost);
                          }}
                          aria-pressed={active}
                          className={[
                            "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                            active
                              ? "border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                              : "border border-transparent text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          {isZh ? preset.zh : preset.en}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Monochrome Architectural Blueprint Entry Cards */}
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
                <div className="space-y-1.5 px-5 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]" />
                      <h2 className="text-sm font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                        {pillar.title}
                      </h2>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="tone-tabular font-mono text-xs font-medium text-[var(--tone-ink-faint)]">
                        {pillar.count}
                      </span>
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

      {/* Precision 1px Hairline Cross-Platform & Protocol Strip */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
            {isZh ? "多端导出与开放协议" : "Native Exports & Protocols"}
          </h2>
          <span className="font-mono text-[11px] text-[var(--tone-ink-faint)]">
            W3C DTCG · shadcn v3 · MCP
          </span>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-border)] sm:grid-cols-3 lg:grid-cols-6">
          {nativeExports.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="tone-focus group flex flex-col justify-between gap-1 bg-[var(--tone-bg-surface)] px-4 py-3.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-medium text-[var(--tone-ink)]">{item.label}</span>
                <ArrowRight className="h-3 w-3 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
              </div>
              <span className="truncate font-mono text-[11px] text-[var(--tone-ink-faint)]">
                {item.file}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
