import type { Locale } from "@tonenote/core";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Cpu,
  FileText,
  Layers,
  LayoutGrid,
  Lock,
  Plus,
  Send,
  Terminal,
} from "lucide-react";
import type * as React from "react";
import {
  CatalogFrame,
  HAIRLINE_GRID_STYLE,
  SpecimenAvatar,
  SpecimenBar,
  SpecimenDot,
  SpecimenPill,
  T12,
  T16,
} from "./thumbnails/shared";

/**
 * Pure-static, zero-prose, language-neutral architectural layout miniatures
 * for the 10 active Tone UI v1.3 `/patterns` full-page showcase cards.
 *
 * - Consumes `--tone-*` semantic tokens exclusively (Light + Dark reactive).
 * - Preserves Tone UI's 90 / 9 / 1 color order, Pure Ink Monochrome polarity,
 *   and hard 12px typography floor (`T12` / `T16`).
 */

function ToggleTrack({ checked }: { checked: boolean }): React.ReactElement {
  return (
    <span
      aria-hidden="true"
      className={`flex h-4 w-7 shrink-0 items-center rounded-[var(--tone-radius-pill)] p-0.5 ${
        checked
          ? "justify-end bg-[var(--tone-primary)]"
          : "justify-start bg-[var(--tone-border-strong)]"
      }`}
    >
      <span
        className={`size-3 rounded-full ${
          checked ? "bg-[var(--tone-ink-on-primary)]" : "bg-[var(--tone-bg-surface)]"
        }`}
      />
    </span>
  );
}

/* ── 1. auth-glass-block ── */

function AuthGlassThumb(): React.ReactElement {
  return (
    <CatalogFrame
      style={HAIRLINE_GRID_STYLE}
      className="relative flex h-full w-full items-center justify-center bg-[var(--tone-bg-subtle)] p-4"
    >
      {/* Subtle architectural drafting rings & soft tinted geometric orbs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 240"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle cx="112" cy="76" r="56" fill="var(--tone-info-solid)" fillOpacity="0.12" />
        <circle cx="314" cy="170" r="64" fill="var(--tone-ai-solid)" fillOpacity="0.11" />
        <circle
          cx="210"
          cy="120"
          r="94"
          fill="none"
          stroke="var(--tone-border-strong)"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="28"
          y1="120"
          x2="392"
          y2="120"
          stroke="var(--tone-border)"
          strokeOpacity="0.6"
          strokeWidth="1"
        />
        <line
          x1="210"
          y1="18"
          x2="210"
          y2="222"
          stroke="var(--tone-border)"
          strokeOpacity="0.6"
          strokeWidth="1"
        />
      </svg>

      {/* Centered translucent glass auth card */}
      <div className="tone-glass-media relative flex w-full max-w-[216px] flex-col items-center gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] p-4 shadow-[var(--tone-shadow-md)]">
        <span
          aria-hidden="true"
          className="flex size-8 items-center justify-center rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
        >
          <Lock className="size-3.5 shrink-0" strokeWidth={1.75} absoluteStrokeWidth />
        </span>

        <div className="flex flex-col items-center gap-1">
          <SpecimenBar tone="ink" width="w-20" height="h-2" />
          <SpecimenBar tone="faint" width="w-28" height="h-1.5" />
        </div>

        <div className="flex w-full flex-col gap-1.5">
          <div className="flex h-7 w-full items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5">
            <SpecimenBar tone="muted" width="w-24" height="h-1.5" />
          </div>
          <div className="flex h-7 w-full items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5">
            <span
              aria-hidden="true"
              className={`${T12} leading-none tracking-[0.14em] text-[var(--tone-ink-muted)]`}
            >
              • • • •
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="flex h-7 w-full items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]"
        >
          <SpecimenBar tone="on-primary" width="w-14" height="h-1.5" />
        </div>

        <div aria-hidden="true" className="flex items-center gap-1.5 pt-0.5">
          <SpecimenDot tone="ink" size="xs" />
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenDot tone="muted" size="xs" />
        </div>
      </div>
    </CatalogFrame>
  );
}

/* ── 2. settings-workspace-block ── */

const SETTINGS_NAV_WIDTHS = ["w-12", "w-14", "w-10", "w-12"] as const;

function SettingsWorkspaceThumb(): React.ReactElement {
  return (
    <CatalogFrame className="grid h-full w-full grid-cols-[92px_minmax(0,1fr)] bg-[var(--tone-bg-surface)] sm:grid-cols-[112px_minmax(0,1fr)]">
      {/* Left navigation rail */}
      <div className="flex flex-col gap-1.5 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-2.5">
        <div className="mb-1 flex items-center gap-1.5 px-1.5">
          <span
            aria-hidden="true"
            className="size-3 shrink-0 rounded-[calc(var(--tone-radius-sm)*0.45)] bg-[var(--tone-primary)]"
          />
          <SpecimenBar tone="ink" width="w-10" height="h-2" />
        </div>

        <div className="flex h-6 items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2">
          <SpecimenDot tone="primary" size="xs" />
          <SpecimenBar tone="ink" width="w-12" height="h-1.5" />
        </div>

        {SETTINGS_NAV_WIDTHS.map((width, idx) => (
          <div key={idx} className="flex h-5 items-center gap-1.5 px-2">
            <SpecimenDot tone="muted" size="xs" />
            <SpecimenBar tone={idx === 0 ? "secondary" : "faint"} width={width} height="h-1.5" />
          </div>
        ))}
      </div>

      {/* Right settings form pane */}
      <div className="flex min-w-0 flex-col justify-between p-3">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <SpecimenAvatar size="md" tone="neutral" />
            <div className="flex flex-col gap-1.5">
              <SpecimenBar tone="ink" width="w-20" height="h-2" />
              <SpecimenBar tone="faint" width="w-28" height="h-1.5" />
            </div>
          </div>
          <SpecimenPill tone="neutral" />
        </div>

        <div className="flex flex-1 flex-col justify-center divide-y divide-[var(--tone-border-subtle)]">
          <div className="flex items-center justify-between gap-3 py-2">
            <div className="flex flex-col gap-1">
              <SpecimenBar tone="secondary" width="w-24" height="h-1.5" />
              <SpecimenBar tone="faint" width="w-32" height="h-1.5" />
            </div>
            <ToggleTrack checked />
          </div>

          <div className="flex items-center justify-between gap-3 py-2">
            <div className="flex flex-col gap-1">
              <SpecimenBar tone="secondary" width="w-20" height="h-1.5" />
              <SpecimenBar tone="faint" width="w-28" height="h-1.5" />
            </div>
            <ToggleTrack checked={false} />
          </div>

          <div className="flex items-center justify-between gap-3 py-2">
            <SpecimenBar tone="muted" width="w-16" height="h-1.5" />
            <SpecimenBar tone="ink" width="w-24" height="h-1.5" />
          </div>
        </div>

        <div className="flex items-center justify-end gap-1.5 border-t border-[var(--tone-border-subtle)] pt-2">
          <SpecimenPill tone="neutral" />
          <SpecimenPill tone="primary" />
        </div>
      </div>
    </CatalogFrame>
  );
}

/* ── 3. ai-workspace-block ── */

const AI_THREAD_WIDTHS = ["w-11", "w-14", "w-9"] as const;

function AiWorkspaceThumb(): React.ReactElement {
  return (
    <CatalogFrame className="grid h-full w-full grid-cols-[84px_minmax(0,1fr)] bg-[var(--tone-bg-surface)] sm:grid-cols-[104px_minmax(0,1fr)]">
      {/* Left thread sidebar */}
      <div className="flex flex-col gap-1.5 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-2.5">
        <div className="mb-1 flex h-6 items-center justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2">
          <SpecimenBar tone="secondary" width="w-9" height="h-1.5" />
          <Plus
            aria-hidden="true"
            className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
        </div>

        <div className="flex flex-col gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-1.5">
          <SpecimenBar tone="ink" width="w-12" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-8" height="h-1" />
        </div>

        {AI_THREAD_WIDTHS.map((width, idx) => (
          <div key={idx} className="flex flex-col gap-1 px-2 py-1">
            <SpecimenBar tone="muted" width={width} height="h-1.5" />
            <SpecimenBar tone="faint" width="w-7" height="h-1" />
          </div>
        ))}
      </div>

      {/* Center conversation stream & composer */}
      <div className="flex min-w-0 flex-col justify-between gap-2 p-2.5 sm:p-3">
        <div className="flex flex-col gap-2.5">
          {/* User right-aligned bubble */}
          <div className="flex flex-col items-end gap-1 self-end rounded-[calc(var(--tone-radius-md)*0.8)] bg-[var(--tone-primary)] px-2.5 py-2">
            <SpecimenBar tone="on-primary" width="w-24" height="h-1.5" />
            <SpecimenBar tone="on-primary" width="w-16" height="h-1.5" className="opacity-70" />
          </div>

          {/* Assistant response card */}
          <div className="flex min-w-0 items-start gap-2">
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
            >
              <Cpu className="size-3.5 shrink-0" strokeWidth={1.75} absoluteStrokeWidth />
            </span>

            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <SpecimenBar tone="ink" width="w-[82%]" height="h-1.5" />
              <SpecimenBar tone="muted" width="w-[64%]" height="h-1.5" />

              {/* Code / diff accent block */}
              <div className="mt-0.5 flex flex-col gap-1.5 rounded-[var(--tone-radius-sm)] border-s-2 border-[var(--tone-ai-solid)] bg-[var(--tone-bg-recessed)] px-2.5 py-2">
                <div className="flex items-center gap-1.5">
                  <SpecimenDot tone="success" size="xs" />
                  <SpecimenBar tone="secondary" width="w-[68%]" height="h-1.5" />
                </div>
                <div className="flex items-center gap-1.5 ps-2">
                  <SpecimenDot tone="info" size="xs" />
                  <SpecimenBar tone="muted" width="w-[54%]" height="h-1.5" />
                </div>
                <SpecimenBar tone="faint" width="w-[42%]" height="h-1.5" className="ms-2" />
              </div>
            </div>
          </div>
        </div>

        {/* Prompt composer bar */}
        <div className="flex h-8 shrink-0 items-center justify-between gap-2 rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] ps-2.5 pe-1.5">
          <SpecimenBar tone="muted" width="w-28" height="h-1.5" />
          <span
            aria-hidden="true"
            className="flex size-5 shrink-0 items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.7)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
          >
            <Send className="size-2.5 shrink-0" strokeWidth={2} absoluteStrokeWidth />
          </span>
        </div>
      </div>
    </CatalogFrame>
  );
}

/* ── 4. analytics-dashboard-block ── */

const ANALYTICS_KPIS = [
  { value: "99.9%", dot: "success" as const, barWidth: "w-10" },
  { value: "142", dot: "info" as const, barWidth: "w-12" },
  { value: "24ms", dot: "warning" as const, barWidth: "w-9" },
] as const;

const ANALYTICS_BAR_HEIGHTS = [22, 34, 28, 44, 38, 52, 48, 60, 56, 68, 62, 74] as const;

function AnalyticsDashboardThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-full w-full flex-col justify-between gap-2.5 bg-[var(--tone-bg-surface)] p-3">
      {/* Top range-selector row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SpecimenBar tone="ink" width="w-20" height="h-2" />
          <SpecimenDot tone="success" size="xs" />
        </div>

        <div className="flex items-center gap-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)] p-0.5">
          <span className="flex h-4 items-center rounded-[var(--tone-radius-pill)] px-2">
            <SpecimenBar tone="faint" width="w-4" height="h-1.5" />
          </span>
          <span className="flex h-4 items-center rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-surface)] px-2 shadow-[var(--tone-shadow-xs)]">
            <SpecimenBar tone="ink" width="w-5" height="h-1.5" />
          </span>
          <span className="flex h-4 items-center rounded-[var(--tone-radius-pill)] px-2">
            <SpecimenBar tone="faint" width="w-4" height="h-1.5" />
          </span>
        </div>
      </div>

      {/* 3 KPI metric tiles */}
      <div className="grid grid-cols-3 gap-2">
        {ANALYTICS_KPIS.map((kpi) => (
          <div
            key={kpi.value}
            className="flex flex-col gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-2"
          >
            <div className="flex items-center justify-between gap-1">
              <SpecimenBar tone="muted" width={kpi.barWidth} height="h-1.5" />
              <SpecimenDot tone={kpi.dot} size="xs" />
            </div>
            <span
              className={`${T16} tone-tabular leading-tight font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]`}
            >
              {kpi.value}
            </span>
          </div>
        ))}
      </div>

      {/* Lower area / bar telemetry chart */}
      <div className="flex min-h-0 flex-1 items-end rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 pt-2.5 pb-1.5">
        <svg
          aria-hidden="true"
          viewBox="0 0 360 92"
          preserveAspectRatio="none"
          className="block h-full w-full"
        >
          {/* Baseline grid */}
          <line x1="0" y1="20" x2="360" y2="20" stroke="var(--tone-border)" strokeWidth="0.75" />
          <line x1="0" y1="50" x2="360" y2="50" stroke="var(--tone-border)" strokeWidth="0.75" />
          <line x1="0" y1="80" x2="360" y2="80" stroke="var(--tone-border)" strokeWidth="0.75" />

          {/* Background metric bars */}
          {ANALYTICS_BAR_HEIGHTS.map((h, idx) => {
            const x = 10 + idx * 29;
            return (
              <rect
                key={idx}
                x={x}
                y={82 - h * 0.72}
                width="14"
                height={h * 0.72}
                rx="2.5"
                fill="var(--tone-border-strong)"
                fillOpacity="0.45"
              />
            );
          })}

          {/* Area fill under trend polyline */}
          <polygon
            points="17,64 46,54 75,58 104,44 133,48 162,36 191,40 220,28 249,32 278,20 307,24 336,14 336,82 17,82"
            fill="var(--tone-info-solid)"
            fillOpacity="0.14"
          />

          {/* Trend polyline */}
          <polyline
            points="17,64 46,54 75,58 104,44 133,48 162,36 191,40 220,28 249,32 278,20 307,24 336,14"
            fill="none"
            stroke="var(--tone-ink)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Focal endpoint markers */}
          <circle
            cx="278"
            cy="20"
            r="2.5"
            fill="var(--tone-bg-surface)"
            stroke="var(--tone-ink)"
            strokeWidth="1.5"
          />
          <circle cx="336" cy="14" r="3" fill="var(--tone-info-solid)" />
        </svg>
      </div>
    </CatalogFrame>
  );
}

/* ── 5. editorial-portal-block ── */

const EDITORIAL_CARDS = [
  { id: "docs", Icon: BookOpen, titleW: "w-14", bodyW: "w-[86%]" },
  { id: "layers", Icon: Layers, titleW: "w-12", bodyW: "w-[74%]" },
  { id: "cli", Icon: Terminal, titleW: "w-16", bodyW: "w-[80%]" },
] as const;

function EditorialPortalThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-full w-full flex-col justify-between bg-[var(--tone-bg-surface)]">
      {/* Clean top header bar */}
      <div className="flex h-8 shrink-0 items-center justify-between border-b border-[var(--tone-border-subtle)] px-3">
        <div className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="size-3.5 shrink-0 rounded-[calc(var(--tone-radius-sm)*0.45)] bg-[var(--tone-primary)]"
          />
          <SpecimenBar tone="ink" width="w-10" height="h-1.5" />
        </div>

        <div className="flex items-center gap-2.5">
          <SpecimenBar tone="secondary" width="w-7" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-7" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-7" height="h-1.5" />
        </div>

        <SpecimenPill tone="subtle" />
      </div>

      {/* Centered editorial hero */}
      <div className="flex flex-col items-center gap-1.5 px-4 pt-3 pb-2">
        <SpecimenBar tone="ink" width="w-40" height="h-2.5" />
        <SpecimenBar tone="muted" width="w-56" height="h-1.5" />
        <div className="mt-1 flex items-center gap-2">
          <SpecimenPill tone="primary" />
          <SpecimenPill tone="neutral" />
        </div>
      </div>

      {/* 3-column feature / doc card grid */}
      <div className="grid grid-cols-3 gap-2 px-3 pb-3">
        {EDITORIAL_CARDS.map(({ id, Icon, titleW, bodyW }) => (
          <div
            key={id}
            className="flex flex-col gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-2.5"
          >
            <Icon
              aria-hidden="true"
              className="size-3.5 shrink-0 text-[var(--tone-ink-secondary)]"
              strokeWidth={1.65}
              absoluteStrokeWidth
            />
            <SpecimenBar tone="ink" width={titleW} height="h-1.5" />
            <SpecimenBar tone="muted" width="w-full" height="h-1.5" />
            <SpecimenBar tone="faint" width={bodyW} height="h-1.5" />
          </div>
        ))}
      </div>
    </CatalogFrame>
  );
}

/* ── 6. agent-studio-block ── */

const AGENT_STEPS = [
  { id: "s1", dot: "success" as const, bar: "secondary" as const, width: "w-10" },
  { id: "s2", dot: "success" as const, bar: "secondary" as const, width: "w-9" },
  { id: "s3", dot: "info" as const, bar: "ink" as const, width: "w-11" },
  { id: "s4", dot: "muted" as const, bar: "faint" as const, width: "w-8" },
] as const;

const AGENT_METERS = [
  { id: "m1", labelW: "w-10", fillClass: "w-[78%] bg-[var(--tone-primary)]" },
  { id: "m2", labelW: "w-12", fillClass: "w-[56%] bg-[var(--tone-info-solid)]" },
  { id: "m3", labelW: "w-8", fillClass: "w-[38%] bg-[var(--tone-success-solid)]" },
] as const;

function AgentStudioThumb(): React.ReactElement {
  return (
    <CatalogFrame className="grid h-full w-full grid-cols-[76px_minmax(0,1fr)_82px] bg-[var(--tone-bg-surface)] sm:grid-cols-[90px_minmax(0,1fr)_96px]">
      {/* Left pipeline step rail */}
      <div className="flex flex-col gap-2.5 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-2.5">
        <SpecimenBar tone="ink" width="w-10" height="h-2" />

        <div className="relative flex flex-1 flex-col justify-between py-1">
          <span
            aria-hidden="true"
            className="absolute start-[3.5px] top-2.5 bottom-2.5 w-px bg-[var(--tone-border-strong)]"
          />
          {AGENT_STEPS.map((step) => (
            <div key={step.id} className="relative flex items-center gap-2">
              <SpecimenDot tone={step.dot} size="sm" />
              <SpecimenBar tone={step.bar} width={step.width} height="h-1.5" />
            </div>
          ))}
        </div>
      </div>

      {/* Center architectural node-graph canvas */}
      <div
        style={HAIRLINE_GRID_STYLE}
        className="flex min-w-0 flex-col items-center justify-center bg-[var(--tone-bg-subtle)] p-2.5"
      >
        <div className="flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 shadow-[var(--tone-shadow-xs)]">
          <SpecimenDot tone="success" size="xs" />
          <SpecimenBar tone="secondary" width="w-12" height="h-1.5" />
        </div>

        <span aria-hidden="true" className="h-3.5 w-px bg-[var(--tone-border-strong)]" />

        <div className="flex items-center gap-2 rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 py-2 shadow-[var(--tone-shadow-sm)]">
          <Cpu
            aria-hidden="true"
            className="size-3.5 shrink-0 text-[var(--tone-ink)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="ink" width="w-14" height="h-2" />
          <SpecimenDot tone="info" size="xs" />
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 132 18"
          className="block h-[18px] w-[132px]"
          fill="none"
        >
          <path
            d="M66 0V9M66 9H28V18M66 9H104V18"
            stroke="var(--tone-border-strong)"
            strokeWidth="1.25"
          />
          <circle cx="66" cy="9" r="2" fill="var(--tone-ink)" />
        </svg>

        <div className="grid w-full max-w-[168px] grid-cols-2 gap-2">
          <div className="flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2 py-1.5 shadow-[var(--tone-shadow-xs)]">
            <SpecimenDot tone="info" size="xs" />
            <SpecimenBar tone="muted" width="w-10" height="h-1.5" />
          </div>
          <div className="flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2 py-1.5 shadow-[var(--tone-shadow-xs)]">
            <SpecimenDot tone="muted" size="xs" />
            <SpecimenBar tone="faint" width="w-10" height="h-1.5" />
          </div>
        </div>
      </div>

      {/* Right inspector pane */}
      <div className="flex flex-col justify-between border-s border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] p-2.5">
        <SpecimenBar tone="ink" width="w-11" height="h-2" />

        <div className="flex flex-col gap-3">
          {AGENT_METERS.map((meter) => (
            <div key={meter.id} className="flex flex-col gap-1">
              <SpecimenBar tone="muted" width={meter.labelW} height="h-1.5" />
              <div className="h-1.5 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
                <span
                  className={`block h-full rounded-[var(--tone-radius-pill)] ${meter.fillClass}`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-2">
          <SpecimenDot tone="success" size="xs" />
          <SpecimenBar tone="secondary" width="w-10" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

/* ── 7. issue-workspace-block ── */

const ISSUE_ROWS = [
  { id: "#104", dot: "danger" as const, titleW: "w-[74%]", avatarTone: "neutral" as const },
  { id: "#108", dot: "warning" as const, titleW: "w-[58%]", avatarTone: "subtle" as const },
  { id: "#112", dot: "info" as const, titleW: "w-[68%]", avatarTone: "neutral" as const },
  { id: "#119", dot: "success" as const, titleW: "w-[50%]", avatarTone: "subtle" as const },
] as const;

function IssueWorkspaceThumb(): React.ReactElement {
  return (
    <CatalogFrame className="grid h-full w-full grid-cols-[74px_minmax(0,1fr)] bg-[var(--tone-bg-surface)] sm:grid-cols-[90px_minmax(0,1fr)]">
      {/* Left project sidebar */}
      <div className="flex flex-col gap-1.5 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-2.5">
        <div className="mb-1 flex items-center gap-1.5 px-1">
          <span
            aria-hidden="true"
            className="size-3.5 shrink-0 rounded-[calc(var(--tone-radius-sm)*0.45)] bg-[var(--tone-primary)]"
          />
          <SpecimenBar tone="ink" width="w-9" height="h-2" />
        </div>

        <div className="flex h-6 items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5">
          <SpecimenDot tone="ink" size="xs" />
          <SpecimenBar tone="ink" width="w-10" height="h-1.5" />
        </div>

        <div className="flex h-5 items-center gap-1.5 px-1.5">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="muted" width="w-11" height="h-1.5" />
        </div>
        <div className="flex h-5 items-center gap-1.5 px-1.5">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="faint" width="w-8" height="h-1.5" />
        </div>
        <div className="flex h-5 items-center gap-1.5 px-1.5">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="faint" width="w-10" height="h-1.5" />
        </div>
      </div>

      {/* Main filter bar & structured issue rows */}
      <div className="flex min-w-0 flex-col">
        <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-2.5">
          <div className="flex items-center gap-1.5">
            <SpecimenPill tone="selected" />
            <SpecimenPill tone="subtle" />
            <SpecimenPill tone="subtle" className="hidden sm:inline-flex" />
          </div>
          <SpecimenPill tone="primary" />
        </div>

        <div className="flex flex-1 flex-col divide-y divide-[var(--tone-border-subtle)] px-2.5">
          {ISSUE_ROWS.map((row) => (
            <div key={row.id} className="flex flex-1 items-center gap-2 py-1.5">
              <SpecimenDot tone={row.dot} size="sm" />
              <span
                className={`${T12} tone-tabular shrink-0 font-mono leading-none text-[var(--tone-ink-muted)]`}
              >
                {row.id}
              </span>
              <div className="min-w-0 flex-1">
                <SpecimenBar tone="ink" width={row.titleW} height="h-1.5" />
              </div>
              <SpecimenAvatar size="xs" tone={row.avatarTone} />
            </div>
          ))}
        </div>
      </div>
    </CatalogFrame>
  );
}

/* ── 8. billing-team-block ── */

const BILLING_TIERS = [
  { price: "$0", featured: false, labelW: "w-10" },
  { price: "$29", featured: true, labelW: "w-12" },
  { price: "$99", featured: false, labelW: "w-11" },
] as const;

const TEAM_SEAT_ROWS = [
  { id: "m1", barW: "w-20", dot: "success" as const },
  { id: "m2", barW: "w-16", dot: "info" as const },
] as const;

function BillingTeamThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-full w-full flex-col justify-between gap-2.5 bg-[var(--tone-bg-surface)] p-3">
      {/* Top 3-tier plan comparison cards */}
      <div className="grid grid-cols-3 gap-2">
        {BILLING_TIERS.map((tier) => (
          <div
            key={tier.price}
            className={`flex flex-col justify-between gap-2 rounded-[var(--tone-radius-sm)] p-2.5 ${
              tier.featured
                ? "border border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                : "bg-[var(--tone-bg-subtle)]"
            }`}
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-1">
                <SpecimenBar
                  tone={tier.featured ? "primary" : "muted"}
                  width={tier.labelW}
                  height="h-1.5"
                />
                {tier.featured ? <SpecimenDot tone="primary" size="xs" /> : null}
              </div>

              <span
                className={`${T16} tone-tabular leading-tight font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]`}
              >
                {tier.price}
              </span>

              <div className="flex flex-col gap-1 pt-0.5">
                <SpecimenBar tone="secondary" width="w-[82%]" height="h-1" />
                <SpecimenBar tone="faint" width="w-[62%]" height="h-1" />
              </div>
            </div>

            <div
              aria-hidden="true"
              className={`flex h-5 w-full items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.7)] ${
                tier.featured ? "bg-[var(--tone-primary)]" : "bg-[var(--tone-bg-surface)]"
              }`}
            >
              <SpecimenBar
                tone={tier.featured ? "on-primary" : "muted"}
                width="w-8"
                height="h-1.5"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Lower member-seat progress bar & compact avatar rows */}
      <div className="flex flex-col gap-2 border-t border-[var(--tone-border-subtle)] pt-2.5">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <SpecimenBar tone="secondary" width="w-20" height="h-1.5" />
            <SpecimenBar tone="ink" width="w-8" height="h-1.5" />
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
            <span className="block h-full w-[72%] rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {TEAM_SEAT_ROWS.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1.5"
            >
              <div className="flex min-w-0 items-center gap-1.5">
                <SpecimenAvatar size="xs" tone="neutral" />
                <SpecimenBar tone="ink" width={member.barW} height="h-1.5" />
              </div>
              <SpecimenDot tone={member.dot} size="xs" />
            </div>
          ))}
        </div>
      </div>
    </CatalogFrame>
  );
}

/* ── 9. onboarding-wizard-block ── */

const WIZARD_TEMPLATES = [
  { id: "grid", Icon: LayoutGrid, selected: false, barW: "w-11" },
  { id: "layers", Icon: Layers, selected: true, barW: "w-12" },
  { id: "doc", Icon: FileText, selected: false, barW: "w-10" },
] as const;

function OnboardingWizardThumb(): React.ReactElement {
  return (
    <CatalogFrame
      style={HAIRLINE_GRID_STYLE}
      className="flex h-full w-full items-center justify-center bg-[var(--tone-bg-subtle)] p-3"
    >
      {/* Centered multi-step wizard modal */}
      <div className="flex h-full max-h-[212px] w-full max-w-[344px] flex-col justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 shadow-[var(--tone-shadow-sm)]">
        {/* Top 3-step horizontal progress stepper */}
        <div aria-hidden="true" className="flex items-center gap-2 px-4">
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
            <Check className="size-3 shrink-0" strokeWidth={2.2} absoluteStrokeWidth />
          </span>
          <span className="h-px flex-1 bg-[var(--tone-primary)]" />
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-[var(--tone-primary)] bg-[var(--tone-bg-surface)]">
            <span className="size-2 rounded-full bg-[var(--tone-primary)]" />
          </span>
          <span className="h-px flex-1 bg-[var(--tone-border)]" />
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]">
            <span className="size-1.5 rounded-full bg-[var(--tone-border-strong)]" />
          </span>
        </div>

        {/* 3 selectable template cards */}
        <div className="grid grid-cols-3 gap-2">
          {WIZARD_TEMPLATES.map(({ id, Icon, selected, barW }) => (
            <div
              key={id}
              className={`flex flex-col gap-2 rounded-[var(--tone-radius-sm)] p-2.5 ${
                selected
                  ? "border border-[var(--tone-primary)] bg-[var(--tone-bg-selected)]"
                  : "bg-[var(--tone-bg-subtle)]"
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon
                  aria-hidden="true"
                  className={`size-3.5 shrink-0 ${
                    selected ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"
                  }`}
                  strokeWidth={1.7}
                  absoluteStrokeWidth
                />
                {selected ? <SpecimenDot tone="primary" size="xs" /> : null}
              </div>
              <div className="flex flex-col gap-1">
                <SpecimenBar tone={selected ? "ink" : "secondary"} width={barW} height="h-1.5" />
                <SpecimenBar tone="faint" width="w-[78%]" height="h-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom back / next geometric pill controls */}
        <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-2">
          <SpecimenPill tone="neutral">
            <ArrowLeft className="size-3 shrink-0" strokeWidth={1.75} absoluteStrokeWidth />
            <SpecimenBar tone="muted" width="w-6" height="h-1.5" />
          </SpecimenPill>
          <SpecimenPill tone="primary">
            <SpecimenBar tone="on-primary" width="w-7" height="h-1.5" />
            <ArrowRight className="size-3 shrink-0" strokeWidth={1.75} absoluteStrokeWidth />
          </SpecimenPill>
        </div>
      </div>
    </CatalogFrame>
  );
}

/* ── 10. knowledge-docs-block ── */

function KnowledgeDocsThumb(): React.ReactElement {
  return (
    <CatalogFrame className="grid h-full w-full grid-cols-[76px_minmax(0,1fr)_56px] bg-[var(--tone-bg-surface)] sm:grid-cols-[92px_minmax(0,1fr)_68px]">
      {/* Left collapsible tree rail */}
      <div className="flex flex-col gap-1.5 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-2.5">
        <div className="flex items-center gap-1">
          <ChevronDown
            aria-hidden="true"
            className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="ink" width="w-10" height="h-1.5" />
        </div>

        <div className="ms-2 flex items-center rounded-[calc(var(--tone-radius-sm)*0.55)] bg-[var(--tone-bg-selected)] px-1.5 py-1">
          <SpecimenBar tone="ink" width="w-11" height="h-1.5" />
        </div>

        <div className="ms-3.5 py-0.5">
          <SpecimenBar tone="muted" width="w-9" height="h-1.5" />
        </div>
        <div className="ms-3.5 py-0.5">
          <SpecimenBar tone="faint" width="w-10" height="h-1.5" />
        </div>

        <div className="mt-1 flex items-center gap-1">
          <ChevronRight
            aria-hidden="true"
            className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="secondary" width="w-9" height="h-1.5" />
        </div>
        <div className="flex items-center gap-1">
          <ChevronRight
            aria-hidden="true"
            className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="faint" width="w-8" height="h-1.5" />
        </div>
      </div>

      {/* Center article surface */}
      <div className="flex min-w-0 flex-col justify-between gap-2 p-3">
        <div className="flex flex-col gap-1.5">
          <SpecimenBar tone="ink" width="w-[62%]" height="h-2.5" />
          <SpecimenBar tone="muted" width="w-full" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[82%]" height="h-1.5" />
        </div>

        {/* Callout strip with left accent border */}
        <div className="flex flex-col gap-1 rounded-[var(--tone-radius-sm)] border-s-2 border-[var(--tone-info-solid)] bg-[var(--tone-bg-subtle)] px-2.5 py-2">
          <SpecimenBar tone="secondary" width="w-[76%]" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[54%]" height="h-1.5" />
        </div>

        {/* Mini code block */}
        <div className="flex flex-col gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-recessed)] px-2.5 py-2">
          <SpecimenBar tone="info" width="w-14" height="h-1.5" />
          <SpecimenBar tone="secondary" width="w-[72%]" height="h-1.5" className="ms-3" />
          <SpecimenBar tone="muted" width="w-[48%]" height="h-1.5" className="ms-3" />
        </div>
      </div>

      {/* Right slim TOC rail */}
      <div className="flex flex-col gap-2 border-s border-[var(--tone-border-subtle)] p-2.5">
        <SpecimenBar tone="secondary" width="w-8" height="h-1.5" />

        <div className="flex flex-col gap-2 border-s border-[var(--tone-border)] ps-2">
          <div className="-ms-[9px] border-s-2 border-[var(--tone-primary)] ps-2">
            <SpecimenBar tone="ink" width="w-9" height="h-1.5" />
          </div>
          <SpecimenBar tone="faint" width="w-8" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-10" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-7" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function PatternThumbnail({
  slug,
  locale: _locale,
}: {
  slug: string;
  locale: Locale;
}): React.ReactElement | null {
  switch (slug) {
    case "auth-glass-block":
      return <AuthGlassThumb />;
    case "settings-workspace-block":
      return <SettingsWorkspaceThumb />;
    case "ai-workspace-block":
      return <AiWorkspaceThumb />;
    case "analytics-dashboard-block":
      return <AnalyticsDashboardThumb />;
    case "editorial-portal-block":
      return <EditorialPortalThumb />;
    case "agent-studio-block":
      return <AgentStudioThumb />;
    case "issue-workspace-block":
      return <IssueWorkspaceThumb />;
    case "billing-team-block":
      return <BillingTeamThumb />;
    case "onboarding-wizard-block":
      return <OnboardingWizardThumb />;
    case "knowledge-docs-block":
      return <KnowledgeDocsThumb />;
    default:
      return null;
  }
}
