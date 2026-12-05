import { ToneButton, ToneSlider, ToneSwitch } from "@registry/systems/brands/tone/primitives";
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

type OpticalSceneId = "park" | "prism" | "horizon";

const OPTICAL_SCENES: ReadonlyArray<{ id: OpticalSceneId; zh: string; en: string }> = [
  { id: "park", zh: "林荫", en: "Park" },
  { id: "prism", zh: "夜棱", en: "Prism" },
  { id: "horizon", zh: "晴空", en: "Sky" },
] as const;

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

function OpticalSceneArtwork({ scene }: { scene: OpticalSceneId }) {
  if (scene === "prism") {
    return (
      <svg
        viewBox="0 0 640 260"
        preserveAspectRatio="xMidYMid slice"
        className="block h-[224px] w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ov-pr-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#09090b" />
            <stop offset="52%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#18181b" />
          </linearGradient>
          <linearGradient id="ov-pr-beam" x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.82" />
            <stop offset="48%" stopColor="#6366f1" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id="ov-pr-facet-a" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id="ov-pr-facet-b" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="640" height="260" fill="url(#ov-pr-bg)" />
        <polygon points="-20,164 316,38 660,96 660,140 316,92 -20,192" fill="url(#ov-pr-beam)" />
        <polygon points="136,260 288,18 468,260" fill="url(#ov-pr-facet-a)" />
        <polygon points="288,18 446,70 468,260" fill="url(#ov-pr-facet-b)" />
        <path
          d="M136 260 L288 18 L468 260 M288 18 L446 70 L468 260"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.34"
          strokeWidth="1.2"
        />
        <line
          x1="-20"
          y1="164"
          x2="660"
          y2="96"
          stroke="#e0f2fe"
          strokeOpacity="0.58"
          strokeWidth="1.5"
        />
        <line
          x1="10"
          y1="204"
          x2="640"
          y2="146"
          stroke="#93c5fd"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="56"
          x2="640"
          y2="56"
          stroke="#ffffff"
          strokeOpacity="0.09"
          strokeWidth="1"
        />
      </svg>
    );
  }

  if (scene === "horizon") {
    return (
      <svg
        viewBox="0 0 640 260"
        preserveAspectRatio="xMidYMid slice"
        className="block h-[224px] w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ov-hz-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="56%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>
          <radialGradient id="ov-hz-sun" cx="72%" cy="30%" r="36%">
            <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.98" />
            <stop offset="45%" stopColor="#fde68a" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ov-hz-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="ov-hz-deck" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fafafa" />
            <stop offset="100%" stopColor="#d4d4d8" />
          </linearGradient>
        </defs>
        <rect width="640" height="260" fill="url(#ov-hz-sky)" />
        <rect width="640" height="260" fill="url(#ov-hz-sun)" />
        <circle cx="464" cy="74" r="26" fill="#fffef7" opacity="0.96" />
        <path
          d="M0 136 L195 114 L380 128 L525 108 L640 118 L640 168 L0 168 Z"
          fill="#1e293b"
          opacity="0.34"
        />
        <rect x="0" y="156" width="640" height="104" fill="url(#ov-hz-sea)" />
        <line
          x1="0"
          y1="156"
          x2="640"
          y2="156"
          stroke="#ffffff"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <polygon points="0,192 360,156 640,180 640,260 0,260" fill="url(#ov-hz-deck)" />
        <line x1="0" y1="192" x2="360" y2="156" stroke="#ffffff" strokeWidth="1.5" />
        <line
          x1="120"
          y1="260"
          x2="360"
          y2="156"
          stroke="#64748b"
          strokeOpacity="0.38"
          strokeWidth="1"
        />
        <line
          x1="340"
          y1="260"
          x2="435"
          y2="162"
          stroke="#64748b"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 260"
      preserveAspectRatio="xMidYMid slice"
      className="block h-[224px] w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ov-pk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284c7" stopOpacity="0.48" />
          <stop offset="48%" stopColor="#bae6fd" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
        <linearGradient id="ov-pk-ring" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="46%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="ov-pk-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="52%" stopColor="#1d4ed8" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="ov-pk-lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f766e" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
        <linearGradient id="ov-pk-pool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
      </defs>
      <rect width="640" height="260" fill="#e2e8f0" />
      <rect width="640" height="260" fill="url(#ov-pk-sky)" />
      <path
        d="M0 148 C115 120, 245 130, 365 112 C475 94, 560 110, 640 98 L640 190 L0 190 Z"
        fill="#64748b"
        opacity="0.22"
      />
      {/* Curved architectural glass ring pavilion positioned so top glass pills refract crisp beams */}
      <path
        d="M270 28 C392 58, 524 74, 640 76 L640 168 C522 166, 392 150, 270 120 Z"
        fill="url(#ov-pk-glass)"
      />
      <path
        d="M254 14 C384 46, 518 64, 640 66 L640 82 C518 80, 384 62, 254 30 Z"
        fill="url(#ov-pk-ring)"
      />
      <path
        d="M266 68 C388 94, 520 108, 640 110 L640 121 C520 119, 388 105, 266 79 Z"
        fill="url(#ov-pk-ring)"
      />
      <path
        d="M276 118 C394 140, 524 152, 640 154 L640 165 C524 163, 394 151, 276 129 Z"
        fill="#f1f5f9"
      />
      <g stroke="#e0f2fe" strokeOpacity="0.45" strokeWidth="1.4">
        <line x1="336" y1="42" x2="336" y2="134" />
        <line x1="402" y1="56" x2="402" y2="144" />
        <line x1="472" y1="66" x2="472" y2="152" />
        <line x1="546" y1="72" x2="546" y2="160" />
      </g>
      {/* Sunlit courtyard ground & architectural reflecting pool */}
      <path d="M0 172 C180 154, 400 150, 640 172 L640 260 L0 260 Z" fill="url(#ov-pk-lawn)" />
      <polygon points="196,260 288,164 378,164 456,260" fill="url(#ov-pk-pool)" />
      <line
        x1="196"
        y1="260"
        x2="288"
        y2="164"
        stroke="#ffffff"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      <line
        x1="456"
        y1="260"
        x2="378"
        y2="164"
        stroke="#ffffff"
        strokeOpacity="0.24"
        strokeWidth="1.2"
      />
      <path
        d="M0 132 C58 128, 120 148, 186 188 C134 210, 62 224, 0 232 Z"
        fill="#065f46"
        opacity="0.82"
      />
      <path
        d="M0 166 C48 164, 96 180, 142 212 C92 232, 40 244, 0 248 Z"
        fill="#022c22"
        opacity="0.86"
      />
    </svg>
  );
}

function PillarSpecimen({ kind }: { kind: "components" | "foundations" | "showcases" }) {
  if (kind === "components") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-24 items-center justify-center overflow-hidden border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] px-4"
      >
        <div className="tone-precision-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative flex items-center gap-2.5">
          <span className="inline-flex h-7 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[11px] font-medium text-[var(--tone-ink-on-primary)] shadow-[var(--tone-bevel-primary)]">
            Action
          </span>
          <span className="inline-flex h-6 w-11 items-center justify-end rounded-full bg-[var(--tone-accent)] p-0.5 shadow-inner">
            <span className="h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.22)]" />
          </span>
          <div className="flex w-16 items-center">
            <div className="relative h-1.5 w-full rounded-full bg-[var(--tone-border-strong)]">
              <span className="block h-full w-3/5 rounded-full bg-[var(--tone-accent)]" />
              <span className="absolute top-1/2 left-[60%] h-3.5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/10 bg-white shadow-sm" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "foundations") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-24 items-center justify-center overflow-hidden border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] px-4"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            background:
              "linear-gradient(125deg, #0b7fff 0%, #0b7fff 28%, #0f172a 28%, #0f172a 56%, #0d9488 56%, #0d9488 80%, #f59e0b 80%, #f59e0b 100%)",
          }}
        />
        <div className="relative flex items-center gap-2 rounded-full border border-white/45 bg-white/20 px-4 py-1.5 text-[11px] font-medium text-white shadow-[0_8px_22px_-6px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.72)] backdrop-blur-md backdrop-saturate-[190%]">
          <span className="h-2 w-2 rounded-full bg-white" />
          <span className="font-mono tracking-tight">IOR 1.52 · DTCG</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-24 items-end justify-center gap-2.5 overflow-hidden border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] px-4 pt-3"
    >
      <div className="tone-precision-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative h-full w-36 rounded-t-[10px] border border-b-0 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-border-strong)]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-border-strong)]" />
          <span className="ml-auto h-1.5 w-8 rounded-full bg-[var(--tone-accent)]/75" />
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          <span className="h-8 rounded-[4px] bg-[var(--tone-bg-subtle)]" />
          <span className="col-span-2 h-8 rounded-[4px] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-card)]" />
        </div>
      </div>
      <div className="relative h-[86%] w-12 rounded-t-[11px] border border-b-0 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-1.5 shadow-[var(--tone-shadow-xs)]">
        <span className="mx-auto block h-1 w-4 rounded-full bg-[var(--tone-border-strong)]" />
        <span className="mt-2 block h-5 rounded-[4px] bg-[var(--tone-accent)]/20" />
        <span className="mt-2 block h-2.5 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]" />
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

  const [scene, setScene] = React.useState<OpticalSceneId>("park");
  const [glassEnabled, setGlassEnabled] = React.useState(true);
  const [frost, setFrost] = React.useState(22);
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
      // Clipboard write unavailable in restricted browser context.
    }
  }, [command]);

  const handleGlideViewport = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const nextTop = el.scrollTop < 120 ? 216 : 0;
    el.scrollTo({ top: nextTop, behavior: "smooth" });
  }, []);

  const handleCycleScene = React.useCallback(() => {
    setScene((prev) => {
      const idx = OPTICAL_SCENES.findIndex((item) => item.id === prev);
      return OPTICAL_SCENES[(idx + 1) % OPTICAL_SCENES.length].id;
    });
  }, []);

  const optics = React.useMemo(() => resolveToneGlassOptics(frost), [frost]);
  const activePresetId: "clear" | "regular" | "frosted" | null = !glassEnabled
    ? null
    : optics.clarity === "clear"
      ? "clear"
      : optics.clarity === "regular"
        ? "regular"
        : "frosted";

  const adaptiveToolbarDark =
    glassEnabled &&
    ((scene === "prism" && scrollTop < 185 && frost < 72) ||
      (scene === "park" && scrollTop >= 88 && scrollTop < 195 && frost < 48) ||
      (scene === "horizon" && scrollTop >= 118 && scrollTop < 185 && frost < 48) ||
      (scrollTop >= 195 && scrollTop < 285 && frost < 54));

  const adaptiveToolbarLight =
    glassEnabled &&
    !adaptiveToolbarDark &&
    isHostDark &&
    (scene === "park" || scene === "horizon") &&
    scrollTop < 88 &&
    frost < 44;

  const toolbarTone: ToneGlassTone = adaptiveToolbarDark
    ? "dark"
    : adaptiveToolbarLight
      ? "light"
      : "auto";

  const opticalSpecs = React.useMemo(
    () => [
      {
        key: "blur",
        label: isZh ? "光学模糊" : "Backdrop Blur",
        value: glassEnabled ? `${optics.blurPx}px` : "0px",
      },
      {
        key: "snell",
        label: isZh ? "边缘折射" : "Snell Bezel",
        value: glassEnabled ? `${optics.refractionScale}px · n=1.52` : "0px",
      },
      {
        key: "rgb",
        label: isZh ? "三通道色散" : "RGB Dispersion",
        value: glassEnabled && optics.dispersionPx >= 0.4 ? `±${optics.dispersionPx}px` : "0px",
      },
      {
        key: "tint",
        label: isZh ? "着色密度" : "Tint / Saturate",
        value: glassEnabled
          ? `${optics.tintPercent}% · ${Math.round(optics.saturate * 100)}%`
          : "100%",
      },
      {
        key: "chrome",
        label: isZh ? "表面层级" : "Chrome Layer",
        value: glassEnabled ? "Liquid Glass" : "Solid Surface",
      },
      {
        key: "contrast",
        label: isZh ? "内容平面" : "Content Plane",
        value: "WCAG AAA",
      },
    ],
    [glassEnabled, isZh, optics]
  );

  const visibleSpecs = React.useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return opticalSpecs;
    return opticalSpecs.filter(
      (row) =>
        row.label.toLowerCase().includes(q) ||
        row.value.toLowerCase().includes(q) ||
        row.key.includes(q)
    );
  }, [filterQuery, opticalSpecs]);

  const componentCount = COMPONENT_CATALOG.length;

  const pillars = [
    {
      kind: "components" as const,
      to: getLocalizedComponentsRoute(locale),
      icon: Blocks,
      title: isZh ? "组件库" : "Components",
      count: `${componentCount}`,
    },
    {
      kind: "foundations" as const,
      to: getLocalizedFoundationsRoute(locale),
      icon: Layers,
      title: isZh ? "设计系统" : "Foundations",
      count: "Tokens",
    },
    {
      kind: "showcases" as const,
      to: getLocalizedShowcasesRoute(locale),
      icon: LayoutGrid,
      title: isZh ? "样板房" : "Showcases",
      count: "7",
    },
  ] as const;

  const nativeExports = [
    { label: "SwiftUI", file: "Tokens.swift", href: "/packs/tone/native/Tokens.swift" },
    { label: "Jetpack Compose", file: "Theme.kt", href: "/packs/tone/native/Theme.kt" },
    { label: "WeChat MiniProgram", file: "tokens.wxss", href: "/packs/tone/native/tokens.wxss" },
    { label: "shadcn Registry", file: "registry.json", href: "/r/tone/registry.json" },
    { label: "AI Skill", file: "SKILL.md", href: "/packs/tone/SKILL.md" },
    { label: "MCP", file: "/mcp", href: "/mcp" },
  ] as const;

  return (
    <div className="space-y-12 py-2 sm:space-y-16 sm:py-6">
      {/* Flagship Asymmetric Hero: Restrained Identity + Live Optical Liquid Glass Stage */}
      <section className="relative overflow-x-clip">
        <div
          aria-hidden="true"
          className="tone-precision-grid pointer-events-none absolute inset-x-0 -top-8 -bottom-6 -z-10 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_20%,transparent_80%)] opacity-60 sm:-inset-x-6"
        />

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Clean Title, Dogfooded Actions & Unclipped CLI */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="tone-tabular inline-flex items-center gap-1.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 font-mono text-xs text-[var(--tone-ink-muted)] shadow-[var(--tone-shadow-xs)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
                  {TONE_UI_SHORT_VERSION}
                </span>
                <span className="tone-tabular inline-flex items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-0.5 font-mono text-xs text-[var(--tone-ink-faint)]">
                  {componentCount} {isZh ? "组件" : "components"}
                </span>
                <span className="inline-flex items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-0.5 font-mono text-xs text-[var(--tone-ink-faint)]">
                  Liquid Glass
                </span>
              </div>

              <h1 className="tone-display-heading text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-[var(--tone-ink)] sm:text-5xl lg:text-[54px]">
                Tone UI
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <ToneButton
                variant="primary"
                size="lg"
                style={{ boxShadow: "var(--tone-bevel-primary)" }}
                onClick={() => void navigate({ to: getLocalizedComponentsRoute(locale) })}
              >
                <span>{isZh ? "组件库" : "Components"}</span>
                <ArrowRight className="h-4 w-4" />
              </ToneButton>

              <ToneButton
                variant="outline"
                size="lg"
                onClick={() => void navigate({ to: getLocalizedShowcasesRoute(locale) })}
              >
                <span>{isZh ? "样板房" : "Showcases"}</span>
              </ToneButton>

              <ToneButton variant="glass" size="lg" onClick={() => openDeliveryFor("tone")}>
                <Sparkles className="h-4 w-4" />
                <span>{isZh ? "交付 AI" : "Use with AI"}</span>
              </ToneButton>
            </div>

            {/* Full-Visibility Wrapped CLI Command Box (Never Clips on 1440px / 1024px / 390px) */}
            <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-3 py-1.5">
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
                            ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                            : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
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
                  <span className="text-[var(--tone-accent)]">{BASE_REGISTRY_URL}</span>
                </code>
              </div>
            </div>
          </div>

          {/* Right Column: Live Optical Liquid Glass & Fluid Physics Stage */}
          <div className="min-w-0 lg:col-span-7">
            <div className="space-y-3.5 rounded-[26px] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-3 shadow-[var(--tone-shadow-sm)] sm:p-4">
              {/* Scrollable Optical Viewport */}
              <div
                data-tone-surface={glassEnabled ? undefined : "solid"}
                className="relative h-[348px] overflow-hidden rounded-[20px] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] sm:h-[364px]"
              >
                {/* Top Floating Liquid Glass Toolbar Cluster */}
                <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center gap-2">
                  <ToneGlass
                    frost={frost}
                    tone={toolbarTone}
                    rounded="pill"
                    interactive
                    bezelWidth={13}
                    className="pointer-events-auto inline-flex h-10 shrink-0 items-center gap-0.5 px-1.5 text-[var(--tone-ink)] transition-colors duration-200"
                  >
                    <button
                      type="button"
                      onClick={handleGlideViewport}
                      aria-label={isZh ? "滚动检视折射" : "Glide optical viewport"}
                      title={isZh ? "滚动检视折射" : "Glide optical viewport"}
                      className="tone-focus inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                    >
                      <ArrowDownUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleCycleScene}
                      aria-label={isZh ? "切换光学场景" : "Switch optical scene"}
                      title={isZh ? "切换光学场景" : "Switch optical scene"}
                      className="tone-focus inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                    >
                      <Layers className="h-3.5 w-3.5" />
                    </button>
                  </ToneGlass>

                  <ToneGlass
                    frost={frost}
                    tone={toolbarTone}
                    rounded="pill"
                    interactive
                    bezelWidth={14}
                    className="pointer-events-auto flex h-10 min-w-0 flex-1 items-center gap-2 px-3.5 text-[var(--tone-ink)] transition-colors duration-200"
                  >
                    <Search className="h-3.5 w-3.5 shrink-0 opacity-75" />
                    <input
                      type="text"
                      value={filterQuery}
                      onChange={(e) => setFilterQuery(e.target.value)}
                      placeholder={isZh ? "筛选参数…" : "Filter optics…"}
                      aria-label={isZh ? "筛选光学参数" : "Filter optical metrics"}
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
                    className="pointer-events-auto hidden h-10 shrink-0 items-center gap-1.5 px-3 text-[var(--tone-ink)] transition-colors duration-200 sm:inline-flex"
                  >
                    <span
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular text-[11px] font-medium"
                    >
                      {glassEnabled ? `${CLARITY_CODE[optics.clarity]} ${frost}%` : "SOLID"}
                    </span>
                  </ToneGlass>
                </div>

                {/* Bottom Floating Liquid Glass Clarity Dock */}
                <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex justify-center">
                  <ToneGlass
                    frost={frost}
                    tone="auto"
                    rounded="pill"
                    interactive
                    bezelWidth={14}
                    className="pointer-events-auto inline-flex items-center gap-1 p-1 text-[var(--tone-ink)]"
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
                            "tone-focus cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                            active
                              ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)]"
                              : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          {isZh ? preset.zh : preset.en}
                        </button>
                      );
                    })}
                  </ToneGlass>
                </div>

                {/* Truly Scrollable High-Contrast Canvas Underneath Both Floating Glass Surfaces */}
                <div
                  ref={viewportRef}
                  onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
                  className="tone-no-scrollbar h-full overflow-y-auto overscroll-contain"
                >
                  <OpticalSceneArtwork scene={scene} />

                  <div className="space-y-3 bg-[var(--tone-bg-surface)] px-3.5 pt-3.5 pb-20">
                    {/* High-Contrast Chromatic Calibration Strip */}
                    <div
                      aria-hidden="true"
                      className="grid h-2.5 grid-cols-6 overflow-hidden rounded-full"
                    >
                      <span className="bg-[#0b7fff]" />
                      <span className="bg-[#06b6d4]" />
                      <span className="bg-[#10b981]" />
                      <span className="bg-[#f59e0b]" />
                      <span className="bg-[#ef4444]" />
                      <span className="bg-[#18181b]" />
                    </div>

                    {/* Vivid High-Contrast Refraction Telemetry Blocks */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-[var(--tone-radius-lg)] bg-[#0b7fff] px-3 py-2.5 text-white">
                        <div className="font-mono text-[10px] opacity-80">IOR</div>
                        <div className="tone-tabular mt-0.5 text-sm font-semibold">1.52 nD</div>
                      </div>
                      <div className="rounded-[var(--tone-radius-lg)] bg-[#18181b] px-3 py-2.5 text-white">
                        <div className="font-mono text-[10px] opacity-75">SNELL</div>
                        <div className="tone-tabular mt-0.5 text-sm font-semibold">
                          {glassEnabled ? `${optics.refractionScale}px` : "0px"}
                        </div>
                      </div>
                      <div className="rounded-[var(--tone-radius-lg)] bg-[#0d9488] px-3 py-2.5 text-white">
                        <div className="font-mono text-[10px] opacity-80">RGB</div>
                        <div className="tone-tabular mt-0.5 text-sm font-semibold">
                          {glassEnabled && optics.dispersionPx >= 0.4
                            ? `±${optics.dispersionPx}px`
                            : "0px"}
                        </div>
                      </div>
                    </div>

                    {/* Live Optical Parameter Table */}
                    <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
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

                    {/* Secondary High-Contrast Architectural Bands for Deep Scroll Inspection */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-[var(--tone-radius-lg)] bg-[#1e293b] px-3 py-3 text-white">
                        <span className="block font-mono text-[10px] opacity-70">BEZEL</span>
                        <span className="tone-tabular mt-0.5 block text-xs font-medium">
                          Squircle · Convex SDF
                        </span>
                      </div>
                      <div className="rounded-[var(--tone-radius-lg)] bg-[#1d4ed8] px-3 py-3 text-white">
                        <span className="block font-mono text-[10px] opacity-75">FALLBACK</span>
                        <span className="mt-0.5 block text-xs font-medium">Solid / Reduced</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tactile Apple 26 Droplet Controls */}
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
                    aria-label={isZh ? "切换背景场景" : "Select optical scene"}
                    className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-0.5"
                  >
                    {OPTICAL_SCENES.map((item) => {
                      const active = scene === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setScene(item.id)}
                          aria-pressed={active}
                          className={[
                            "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                            active
                              ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                              : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          {isZh ? item.zh : item.en}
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

      {/* Three Crafted Visual Pillar Entry Cards */}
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
                <PillarSpecimen kind={pillar.kind} />
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] group-hover:border-[var(--tone-border-hover)] group-hover:text-[var(--tone-ink)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="space-y-0.5">
                      <h2 className="text-xs font-medium text-[var(--tone-ink-muted)]">
                        {pillar.title}
                      </h2>
                      <span className="tone-tabular block text-base font-semibold tracking-tight text-[var(--tone-ink)]">
                        {pillar.count}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Compact Native & Protocol Endpoints Strip */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold tracking-tight text-[var(--tone-ink)]">
          {isZh ? "导出与端点" : "Endpoints"}
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {nativeExports.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="tone-card tone-hover-card tone-focus group flex items-center justify-between px-4 py-3.5"
            >
              <div className="space-y-0.5">
                <span className="block text-sm font-medium text-[var(--tone-ink)]">
                  {item.label}
                </span>
                <span className="block font-mono text-xs text-[var(--tone-ink-faint)]">
                  {item.file}
                </span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
