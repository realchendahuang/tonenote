import {
  Archive,
  ArrowUpDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Code2,
  Columns3,
  Copy,
  Download,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  Home,
  Inbox,
  LayoutGrid,
  Link2,
  List,
  Search,
  Settings,
  Share2,
  SlidersHorizontal,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";
import type * as React from "react";
import {
  CatalogFrame,
  SpecimenAvatar,
  SpecimenBar,
  SpecimenDot,
  SpecimenPill,
  T12,
  T16,
  T20,
} from "./shared";

/**
 * Pure-static, zero-prose, language-neutral visual specimens for all 41
 * Data Display (23) + Navigation & Layout (18) catalog cards.
 *
 * Strictly `--tone-*` tokenized, zero React state/handlers, zero interactive
 * controls, zero localized copy, >= 12px typography floor.
 */

// ═════════════════════════════════════════════════════════════════════════════
// DATA DISPLAY (23)
// ═════════════════════════════════════════════════════════════════════════════

export function AvatarThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[238px] px-3.5 py-3">
      <div className="flex items-center justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="relative shrink-0">
            <SpecimenAvatar initials="A" size="md" tone="primary" />
            <SpecimenDot
              tone="success"
              size="sm"
              className="absolute -end-0.5 -bottom-0.5 ring-2 ring-[var(--tone-bg-surface)]"
            />
          </div>
          <div className="space-y-1.5">
            <SpecimenBar tone="ink" height="h-2" width="w-16" />
            <SpecimenBar tone="faint" height="h-1.5" width="w-11" />
          </div>
        </div>
        <div className="flex shrink-0 items-center -space-x-1.5">
          <SpecimenAvatar
            initials="B"
            size="xs"
            tone="info"
            className="ring-2 ring-[var(--tone-bg-surface)]"
          />
          <SpecimenAvatar
            initials="C"
            size="xs"
            tone="neutral"
            className="ring-2 ring-[var(--tone-bg-surface)]"
          />
          <SpecimenAvatar
            initials="+3"
            size="xs"
            tone="subtle"
            className="ring-2 ring-[var(--tone-bg-surface)]"
          />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function TableThumb(): React.ReactElement {
  const rows = [
    { w1: "w-16", dot: "success" as const, w2: "w-8", selected: true },
    { w1: "w-12", dot: "success" as const, w2: "w-6", selected: false },
    { w1: "w-14", dot: "warning" as const, w2: "w-9", selected: false },
  ];
  return (
    <CatalogFrame className="max-w-[244px]">
      <div className="grid grid-cols-[1fr_24px_48px] items-center gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-1.5">
        <SpecimenBar tone="muted" height="h-1.5" width="w-10" />
        <SpecimenBar tone="faint" height="h-1.5" width="w-4" />
        <div className="flex items-center justify-end gap-1 text-[var(--tone-ink-muted)]">
          <SpecimenBar tone="muted" height="h-1.5" width="w-6" />
          <ArrowUpDown className="size-3 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        </div>
      </div>
      <div className="divide-y divide-[var(--tone-border-subtle)]">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className={`grid grid-cols-[1fr_24px_48px] items-center gap-2 px-3 py-2 ${
              row.selected ? "bg-[var(--tone-bg-selected)]" : ""
            }`}
          >
            <SpecimenBar tone={row.selected ? "ink" : "secondary"} height="h-1.5" width={row.w1} />
            <div className="flex justify-center">
              <SpecimenDot tone={row.dot} size="xs" />
            </div>
            <div className="flex justify-end">
              <SpecimenBar tone="muted" height="h-1.5" width={row.w2} />
            </div>
          </div>
        ))}
      </div>
    </CatalogFrame>
  );
}

export function DataTableThumb(): React.ReactElement {
  const rows = [
    { checked: true, w1: "w-20", dot: "success" as const, w2: "w-7" },
    { checked: false, w1: "w-16", dot: "warning" as const, w2: "w-6" },
    { checked: false, w1: "w-24", dot: "success" as const, w2: "w-8" },
  ];
  return (
    <div className="w-full max-w-[248px] space-y-1.5">
      <div className="flex items-center gap-1.5">
        <div className="flex h-6 flex-1 items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2">
          <Search
            className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="faint" height="h-1.5" width="w-16" />
        </div>
        <div className="flex h-6 items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 text-[var(--tone-ink-muted)]">
          <SlidersHorizontal className="size-3" strokeWidth={1.5} absoluteStrokeWidth />
          <span className={`tone-tabular ${T12} leading-none font-medium`}>1/3</span>
        </div>
      </div>
      <CatalogFrame>
        <div className="divide-y divide-[var(--tone-border-subtle)]">
          {rows.map((row, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between gap-2 px-2.5 py-1.5 ${
                row.checked ? "bg-[var(--tone-bg-selected)]" : ""
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`flex size-3.5 shrink-0 items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.45)] border ${
                    row.checked
                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)]"
                  }`}
                >
                  {row.checked ? (
                    <Check className="size-2.5" strokeWidth={1.5} absoluteStrokeWidth />
                  ) : null}
                </span>
                <SpecimenBar
                  tone={row.checked ? "ink" : "secondary"}
                  height="h-1.5"
                  width={row.w1}
                />
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <SpecimenDot tone={row.dot} size="xs" />
                <SpecimenBar tone="faint" height="h-1.5" width={row.w2} />
              </div>
            </div>
          ))}
        </div>
      </CatalogFrame>
    </div>
  );
}

export function VirtualDataGridThumb(): React.ReactElement {
  const rows = [
    { idx: "w-3", c1: "w-14", c2: "w-9", c3: "w-7", active: false },
    { idx: "w-3", c1: "w-16", c2: "w-7", c3: "w-8", active: true },
    { idx: "w-3", c1: "w-12", c2: "w-10", c3: "w-6", active: false },
    { idx: "w-3", c1: "w-14", c2: "w-8", c3: "w-7", active: false },
  ];
  return (
    <CatalogFrame className="max-w-[248px]">
      <div className="grid grid-cols-[24px_1fr_54px_46px_10px] items-center border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
        <div className="flex justify-center border-e border-[var(--tone-border-subtle)] py-1.5">
          <SpecimenBar tone="faint" height="h-1" width="w-2.5" />
        </div>
        <div className="border-e border-[var(--tone-border-subtle)] px-2 py-1.5">
          <SpecimenBar tone="muted" height="h-1.5" width="w-10" />
        </div>
        <div className="border-e border-[var(--tone-border-subtle)] px-2 py-1.5">
          <SpecimenBar tone="muted" height="h-1.5" width="w-7" />
        </div>
        <div className="flex items-center justify-end gap-0.5 px-1.5 py-1.5">
          <ArrowUpDown className="size-2.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        </div>
        <div />
      </div>
      <div className="flex">
        <div className="min-w-0 flex-1 divide-y divide-[var(--tone-border-subtle)]">
          {rows.map((r, i) => (
            <div
              key={i}
              className={`grid grid-cols-[24px_1fr_54px_46px] items-center ${
                r.active ? "bg-[var(--tone-bg-selected)]" : ""
              }`}
            >
              <div className="flex justify-center border-e border-[var(--tone-border-subtle)] py-1.5">
                <SpecimenBar tone="faint" height="h-1" width={r.idx} />
              </div>
              <div className="border-e border-[var(--tone-border-subtle)] px-2 py-1.5">
                <SpecimenBar tone={r.active ? "ink" : "secondary"} height="h-1.5" width={r.c1} />
              </div>
              <div className="border-e border-[var(--tone-border-subtle)] px-2 py-1.5">
                <SpecimenBar tone="muted" height="h-1.5" width={r.c2} />
              </div>
              <div className="flex justify-end px-2 py-1.5">
                <SpecimenBar tone="faint" height="h-1.5" width={r.c3} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex w-2.5 shrink-0 flex-col items-center border-s border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] py-1">
          <span className="mt-2.5 h-5 w-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function DescriptionsThumb(): React.ReactElement {
  const cells = [
    { keyW: "w-9", valW: "w-14", dot: null },
    { keyW: "w-10", valW: "w-12", dot: "success" as const },
    { keyW: "w-8", valW: "w-16", dot: null },
    { keyW: "w-11", valW: "w-10", dot: null },
  ];
  return (
    <CatalogFrame className="max-w-[244px]">
      <div className="grid grid-cols-2 gap-px bg-[var(--tone-border-subtle)]">
        {cells.map((cell, idx) => (
          <div key={idx} className="space-y-1.5 bg-[var(--tone-bg-surface)] px-3 py-2.5">
            <SpecimenBar tone="faint" height="h-1.5" width={cell.keyW} />
            <div className="flex items-center gap-1.5">
              {cell.dot ? <SpecimenDot tone={cell.dot} size="xs" /> : null}
              <SpecimenBar tone="ink" height="h-2" width={cell.valW} />
            </div>
          </div>
        ))}
      </div>
    </CatalogFrame>
  );
}

export function KpiCardThumb(): React.ReactElement {
  const bars = [26, 40, 34, 52, 48, 66, 86];
  return (
    <CatalogFrame className="max-w-[236px] space-y-2.5 px-3.5 py-3">
      <div className="flex items-center justify-between gap-2">
        <SpecimenBar tone="muted" height="h-1.5" width="w-16" />
        <span
          className={`tone-tabular inline-flex items-center gap-0.5 ${T12} leading-none font-medium text-[var(--tone-success-ink)]`}
        >
          <TrendingUp className="size-3 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          +8.4%
        </span>
      </div>
      <div className="flex items-end justify-between gap-3">
        <span
          className={`tone-tabular ${T20} leading-none font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]`}
        >
          1,482
        </span>
        <div className="flex h-6 items-end gap-1">
          {bars.map((pct, idx) => (
            <span
              key={idx}
              style={{
                height: `${pct}%`,
                backgroundColor:
                  idx === bars.length - 1 ? "var(--tone-chart-1)" : "var(--tone-border-strong)",
              }}
              className="w-1.5 rounded-t-[calc(var(--tone-radius-sm)*0.35)]"
            />
          ))}
        </div>
      </div>
    </CatalogFrame>
  );
}

export function RollingNumberThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[236px] space-y-2 px-3.5 py-3">
      <div className="flex items-center justify-between gap-2">
        <SpecimenBar tone="muted" height="h-1.5" width="w-14" />
        <span
          className={`tone-tabular inline-flex items-center gap-0.5 ${T12} leading-none font-medium text-[var(--tone-success-ink)]`}
        >
          <ArrowUpRight className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          +4.2%
        </span>
      </div>
      <div className="tone-tabular flex items-center gap-1 font-semibold text-[var(--tone-ink)]">
        <span className={`${T20} leading-none`}>24,81</span>
        <span className="relative flex h-10 w-6 flex-col items-center justify-center overflow-hidden rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
          <span className={`${T12} leading-none font-normal text-[var(--tone-ink-muted)]`}>9</span>
          <span className={`${T20} my-0.5 leading-none font-semibold text-[var(--tone-ink)]`}>
            0
          </span>
          <span className={`${T12} leading-none font-normal text-[var(--tone-ink-muted)]`}>1</span>
        </span>
      </div>
    </CatalogFrame>
  );
}

export function TimelineThumb(): React.ReactElement {
  const nodes = [
    { tone: "success" as const, w1: "w-24", w2: "w-14", done: true },
    { tone: "info" as const, w1: "w-20", w2: "w-12", done: false },
    { tone: "muted" as const, w1: "w-16", w2: "w-10", done: false },
  ];
  return (
    <CatalogFrame className="max-w-[240px] px-3.5 py-3">
      <div className="relative space-y-2.5">
        <span
          aria-hidden="true"
          className="absolute start-[7px] top-2 bottom-2 w-px bg-[var(--tone-border)]"
        />
        {nodes.map((node, idx) => (
          <div key={idx} className="relative flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border ${
                node.done
                  ? "border-[var(--tone-success-solid)] bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]"
                  : node.tone === "info"
                    ? "border-[var(--tone-info-solid)] bg-[var(--tone-bg-surface)]"
                    : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]"
              }`}
            >
              {node.done ? (
                <Check className="size-2.5" strokeWidth={1.5} absoluteStrokeWidth />
              ) : node.tone === "info" ? (
                <SpecimenDot tone="info" size="xs" />
              ) : null}
            </span>
            <div className="min-w-0 flex-1 space-y-1 pt-0.5">
              <SpecimenBar
                tone={idx === 0 ? "ink" : idx === 1 ? "secondary" : "muted"}
                height="h-1.5"
                width={node.w1}
              />
              <SpecimenBar tone="faint" height="h-1" width={node.w2} />
            </div>
          </div>
        ))}
      </div>
    </CatalogFrame>
  );
}

export function CodeBlockThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[248px] bg-[var(--tone-bg-recessed)]">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
        <div className="flex items-center gap-1.5">
          <Code2
            className="size-3.5 text-[var(--tone-ink-secondary)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-1">
            <SpecimenBar tone="ink" height="h-1.5" width="w-7" />
          </span>
          <span className="px-1.5 py-1">
            <SpecimenBar tone="muted" height="h-1.5" width="w-6" />
          </span>
        </div>
        <Copy
          className="size-3.5 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>
      <div className="space-y-1.5 px-3 py-2.5 font-mono">
        <div className="flex items-center gap-2">
          <span className={`tone-tabular w-3 ${T12} leading-none text-[var(--tone-ink-muted)]`}>
            1
          </span>
          <SpecimenBar tone="info" height="h-1.5" width="w-8" />
          <SpecimenBar tone="ink" height="h-1.5" width="w-12" />
          <SpecimenBar tone="muted" height="h-1.5" width="w-6" />
        </div>
        <div className="flex items-center gap-2">
          <span className={`tone-tabular w-3 ${T12} leading-none text-[var(--tone-ink-muted)]`}>
            2
          </span>
          <span className="w-2.5 shrink-0" />
          <SpecimenBar tone="ai" height="h-1.5" width="w-10" />
          <SpecimenBar tone="success" height="h-1.5" width="w-14" />
        </div>
        <div className="flex items-center gap-2">
          <span className={`tone-tabular w-3 ${T12} leading-none text-[var(--tone-ink-muted)]`}>
            3
          </span>
          <SpecimenBar tone="muted" height="h-1.5" width="w-5" />
          <SpecimenBar tone="secondary" height="h-1.5" width="w-11" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function ProseThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2.5 px-3.5 py-3">
      <div className="flex items-center gap-2">
        <span className={`${T16} leading-none font-semibold text-[var(--tone-ink)]`}>Aa</span>
        <SpecimenBar tone="ink" height="h-2" width="w-24" />
      </div>
      <div className="space-y-1.5">
        <SpecimenBar tone="muted" height="h-1.5" width="w-full" />
        <SpecimenBar tone="muted" height="h-1.5" width="w-11/12" />
        <SpecimenBar tone="faint" height="h-1.5" width="w-3/4" />
      </div>
      <div className="space-y-1 border-s-2 border-[var(--tone-border-strong)] ps-2.5">
        <SpecimenBar tone="secondary" height="h-1.5" width="w-4/5" />
        <SpecimenBar tone="faint" height="h-1.5" width="w-1/2" />
      </div>
    </CatalogFrame>
  );
}

export function LineAreaChartThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[248px] px-3 py-2.5">
      <svg viewBox="0 0 216 78" className="h-[78px] w-full overflow-visible" aria-hidden="true">
        {[16, 40, 64].map((y) => (
          <line
            key={y}
            x1={6}
            y1={y}
            x2={210}
            y2={y}
            stroke="var(--tone-border-subtle)"
            strokeWidth={1}
          />
        ))}
        <path
          d="M 10 56 C 36 42, 54 48, 82 32 C 110 18, 134 38, 162 22 C 180 13, 196 16, 208 10 L 208 66 L 10 66 Z"
          fill="var(--tone-chart-1)"
          fillOpacity={0.16}
        />
        <path
          d="M 10 60 C 40 54, 62 52, 92 46 C 122 40, 146 44, 174 36 C 190 31, 198 30, 208 26"
          fill="none"
          stroke="var(--tone-chart-2)"
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />
        <path
          d="M 10 56 C 36 42, 54 48, 82 32 C 110 18, 134 38, 162 22 C 180 13, 196 16, 208 10"
          fill="none"
          stroke="var(--tone-chart-1)"
          strokeWidth={2}
          strokeLinecap="round"
        />
        <line
          x1={162}
          y1={10}
          x2={162}
          y2={66}
          stroke="var(--tone-border-strong)"
          strokeWidth={1}
          strokeDasharray="2 2"
        />
        <circle
          cx={162}
          cy={22}
          r={4}
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-chart-1)"
          strokeWidth={2}
        />
      </svg>
    </CatalogFrame>
  );
}

export function BarChartThumb(): React.ReactElement {
  const groups = [
    { x: 18, a: 28, b: 18 },
    { x: 66, a: 44, b: 30 },
    { x: 114, a: 36, b: 26 },
    { x: 162, a: 56, b: 40 },
  ];
  return (
    <CatalogFrame className="max-w-[248px] px-3 py-2.5">
      <svg viewBox="0 0 216 78" className="h-[78px] w-full" aria-hidden="true">
        {[14, 40, 66].map((y) => (
          <line
            key={y}
            x1={8}
            y1={y}
            x2={208}
            y2={y}
            stroke={y === 66 ? "var(--tone-border)" : "var(--tone-border-subtle)"}
            strokeWidth={1}
          />
        ))}
        {groups.map((g, idx) => (
          <g key={idx}>
            <rect
              x={g.x}
              y={66 - g.a}
              width={15}
              height={g.a}
              rx={2.5}
              fill="var(--tone-chart-1)"
            />
            <rect
              x={g.x + 19}
              y={66 - g.b}
              width={15}
              height={g.b}
              rx={2.5}
              fill="var(--tone-chart-2)"
            />
          </g>
        ))}
      </svg>
    </CatalogFrame>
  );
}

export function DonutChartThumb(): React.ReactElement {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const segs = [
    { frac: 0.56, color: "var(--tone-chart-1)", barW: "w-16" },
    { frac: 0.27, color: "var(--tone-chart-2)", barW: "w-12" },
    { frac: 0.17, color: "var(--tone-chart-3)", barW: "w-9" },
  ];
  let offset = 0;

  return (
    <CatalogFrame className="flex max-w-[244px] items-center justify-between gap-4 px-4 py-2.5">
      <svg viewBox="0 0 76 76" className="size-[74px] shrink-0" aria-hidden="true">
        <circle cx={38} cy={38} r={r} fill="none" stroke="var(--tone-bg-subtle)" strokeWidth={9} />
        {segs.map((seg, idx) => {
          const dash = Math.max(0, seg.frac * circ - 2.5);
          const curOffset = offset;
          offset += seg.frac * circ;
          return (
            <circle
              key={idx}
              cx={38}
              cy={38}
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={9}
              strokeDasharray={`${dash} ${circ - dash}`}
              strokeDashoffset={-curOffset}
              transform="rotate(-90 38 38)"
            />
          );
        })}
        <text
          x={38}
          y={43}
          textAnchor="middle"
          fill="var(--tone-ink)"
          fontSize={15}
          fontWeight={600}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          86
        </text>
      </svg>
      <div className="min-w-0 flex-1 space-y-2.5">
        {segs.map((seg, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: seg.color }}
            />
            <SpecimenBar tone={idx === 0 ? "ink" : "muted"} height="h-1.5" width={seg.barW} />
          </div>
        ))}
      </div>
    </CatalogFrame>
  );
}

export function SparklineThumb(): React.ReactElement {
  const barHeights = [8, 12, 10, 16, 14, 19, 24];
  return (
    <CatalogFrame className="max-w-[244px] divide-y divide-[var(--tone-border-subtle)] px-3 py-1">
      <div className="flex items-center justify-between gap-3 py-2">
        <div className="space-y-1">
          <SpecimenBar tone="ink" height="h-1.5" width="w-10" />
          <SpecimenBar tone="faint" height="h-1" width="w-7" />
        </div>
        <svg viewBox="0 0 116 28" className="h-7 w-[116px] shrink-0" aria-hidden="true">
          <path
            d="M 4 22 L 22 16 L 40 19 L 58 11 L 76 13 L 94 7 L 110 5 L 110 26 L 4 26 Z"
            fill="var(--tone-chart-1)"
            fillOpacity={0.16}
          />
          <path
            d="M 4 22 L 22 16 L 40 19 L 58 11 L 76 13 L 94 7 L 110 5"
            fill="none"
            stroke="var(--tone-chart-1)"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={110} cy={5} r={2.5} fill="var(--tone-chart-1)" />
        </svg>
      </div>
      <div className="flex items-center justify-between gap-3 py-2">
        <div className="space-y-1">
          <SpecimenBar tone="secondary" height="h-1.5" width="w-9" />
          <SpecimenBar tone="faint" height="h-1" width="w-6" />
        </div>
        <svg viewBox="0 0 116 26" className="h-6 w-[116px] shrink-0" aria-hidden="true">
          {barHeights.map((h, i) => (
            <rect
              key={i}
              x={4 + i * 16}
              y={26 - h}
              width={10}
              height={h}
              rx={2}
              fill={i === barHeights.length - 1 ? "var(--tone-chart-1)" : "var(--tone-chart-2)"}
            />
          ))}
        </svg>
      </div>
    </CatalogFrame>
  );
}

const HEATMAP_CELLS = [
  0, 1, 2, 3, 1, 0, 2, 4, 2, 1, 1, 2, 4, 3, 2, 1, 0, 3, 4, 2, 0, 1, 3, 2, 4, 3, 1, 2, 3, 1, 2, 0, 1,
  2, 3, 4, 2, 1, 0, 2,
] as const;

const HEATMAP_LEVEL_BG = [
  "var(--tone-bg-subtle)",
  "var(--tone-chart-seq-1)",
  "var(--tone-chart-seq-2)",
  "var(--tone-chart-seq-3)",
  "var(--tone-chart-seq-4)",
] as const;

export function HeatmapGridThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2 px-3 py-2.5">
      <div className="grid grid-cols-10 gap-1">
        {HEATMAP_CELLS.map((lvl, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            style={{ backgroundColor: HEATMAP_LEVEL_BG[lvl] }}
            className="h-3.5 w-full rounded-[calc(var(--tone-radius-sm)*0.35)]"
          />
        ))}
      </div>
      <div className="flex items-center justify-between pt-0.5">
        <SpecimenBar tone="faint" height="h-1.5" width="w-12" />
        <div className="flex items-center gap-1">
          {HEATMAP_LEVEL_BG.map((color, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              style={{ backgroundColor: color }}
              className="size-2.5 rounded-[calc(var(--tone-radius-sm)*0.35)]"
            />
          ))}
        </div>
      </div>
    </CatalogFrame>
  );
}

export function BreakdownBarThumb(): React.ReactElement {
  const segs = [
    { pct: 52, color: "var(--tone-chart-1)", barW: "w-10" },
    { pct: 30, color: "var(--tone-chart-2)", barW: "w-8" },
    { pct: 18, color: "var(--tone-chart-3)", barW: "w-7" },
  ];
  return (
    <CatalogFrame className="max-w-[244px] space-y-3 px-3.5 py-3">
      <div className="flex items-center justify-between gap-2">
        <SpecimenBar tone="ink" height="h-1.5" width="w-16" />
        <span
          className={`tone-tabular ${T12} leading-none font-medium text-[var(--tone-ink-muted)]`}
        >
          100%
        </span>
      </div>
      <div className="flex h-3 w-full gap-0.5 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
        {segs.map((s, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            style={{ width: `${s.pct}%`, backgroundColor: s.color }}
            className="h-full"
          />
        ))}
      </div>
      <div className="flex items-center justify-between gap-2">
        {segs.map((s, idx) => (
          <div key={idx} className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: s.color }}
            />
            <SpecimenBar tone="muted" height="h-1.5" width={s.barW} />
          </div>
        ))}
      </div>
    </CatalogFrame>
  );
}

export function ComboChartThumb(): React.ReactElement {
  const bars = [20, 30, 36, 44, 52];
  const lineY = [46, 38, 33, 24, 16];
  const pts = lineY.map((y, i) => `${28 + i * 38},${y}`).join(" ");

  return (
    <CatalogFrame className="max-w-[248px] px-3 py-2.5">
      <svg viewBox="0 0 216 78" className="h-[78px] w-full overflow-visible" aria-hidden="true">
        <line
          x1={10}
          y1={28}
          x2={206}
          y2={28}
          stroke="var(--tone-border-strong)"
          strokeWidth={1}
          strokeDasharray="3 3"
        />
        <line x1={10} y1={68} x2={206} y2={68} stroke="var(--tone-border)" strokeWidth={1} />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={18 + i * 38}
            y={68 - h}
            width={20}
            height={h}
            rx={2.5}
            fill="var(--tone-chart-1)"
            fillOpacity={i === bars.length - 1 ? 0.72 : 0.35}
          />
        ))}
        <polyline
          fill="none"
          stroke="var(--tone-chart-3)"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          points={pts}
        />
        {lineY.map((y, i) => (
          <circle
            key={i}
            cx={28 + i * 38}
            cy={y}
            r={3}
            fill="var(--tone-bg-surface)"
            stroke="var(--tone-chart-3)"
            strokeWidth={1.75}
          />
        ))}
      </svg>
    </CatalogFrame>
  );
}

const MATRIX_ROWS = [
  [1, 2, 3, 4, 2],
  [2, 3, 5, 3, 2],
  [1, 4, 3, 2, 3],
] as const;

const MATRIX_TONE = [
  "var(--tone-chart-seq-1)",
  "var(--tone-chart-seq-1)",
  "var(--tone-chart-seq-2)",
  "var(--tone-chart-seq-3)",
  "var(--tone-chart-seq-4)",
  "var(--tone-chart-seq-5)",
] as const;

export function MatrixHeatmapThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-1.5 px-3 py-2.5">
      <div className="grid grid-cols-[30px_repeat(5,1fr)] items-center gap-1.5">
        <span />
        {[0, 1, 2, 3, 4].map((c) => (
          <div key={c} className="flex justify-center">
            <SpecimenBar tone="faint" height="h-1" width="w-4" />
          </div>
        ))}
      </div>
      {MATRIX_ROWS.map((row, rIdx) => (
        <div key={rIdx} className="grid grid-cols-[30px_repeat(5,1fr)] items-center gap-1.5">
          <SpecimenBar tone="muted" height="h-1.5" width="w-6" />
          {row.map((val, cIdx) => {
            const active = rIdx === 1 && cIdx === 2;
            return (
              <span
                key={cIdx}
                aria-hidden="true"
                style={{ backgroundColor: MATRIX_TONE[val] }}
                className={`h-4 w-full rounded-[calc(var(--tone-radius-sm)*0.5)] ${
                  active
                    ? "ring-1 ring-[var(--tone-ink)] ring-offset-1 ring-offset-[var(--tone-bg-surface)]"
                    : ""
                }`}
              />
            );
          })}
        </div>
      ))}
    </CatalogFrame>
  );
}

export function FunnelChartThumb(): React.ReactElement {
  const stages = [
    { w: 100, cmp: 84, opacity: 1 },
    { w: 72, cmp: 58, opacity: 0.8 },
    { w: 46, cmp: 34, opacity: 0.6 },
    { w: 24, cmp: 18, opacity: 0.42 },
  ];
  return (
    <CatalogFrame className="max-w-[244px] space-y-2 px-3.5 py-3">
      {stages.map((stage, idx) => (
        <div key={idx} className="flex flex-col items-center gap-0.5">
          <div className="flex h-2.5 w-full justify-center rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
            <span
              aria-hidden="true"
              style={{
                width: `${stage.w}%`,
                backgroundColor: "var(--tone-chart-1)",
                opacity: stage.opacity,
              }}
              className="h-full rounded-[var(--tone-radius-pill)]"
            />
          </div>
          <div className="flex h-1 w-full justify-center">
            <span
              aria-hidden="true"
              style={{
                width: `${stage.cmp}%`,
                backgroundColor: "var(--tone-chart-2)",
                opacity: 0.55,
              }}
              className="h-full rounded-[var(--tone-radius-pill)]"
            />
          </div>
        </div>
      ))}
    </CatalogFrame>
  );
}

export function RadialGaugeThumb(): React.ReactElement {
  const r = 42;
  const semiCirc = Math.PI * r;
  const filled = 0.76 * semiCirc;

  return (
    <CatalogFrame className="flex max-w-[236px] flex-col items-center justify-center px-3 py-2.5">
      <svg viewBox="0 0 120 72" className="h-[72px] w-[120px]" aria-hidden="true">
        <path
          d="M 18 58 A 42 42 0 0 1 102 58"
          fill="none"
          stroke="var(--tone-bg-subtle)"
          strokeWidth={10}
          strokeLinecap="round"
        />
        <path
          d="M 18 58 A 42 42 0 0 1 102 58"
          fill="none"
          stroke="var(--tone-chart-1)"
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={`${filled} ${semiCirc}`}
        />
        <path
          d="M 28 58 A 32 32 0 0 1 92 58"
          fill="none"
          stroke="var(--tone-border)"
          strokeWidth={1}
          strokeDasharray="2 5"
        />
        <text
          x={60}
          y={57}
          textAnchor="middle"
          fill="var(--tone-ink)"
          fontSize={18}
          fontWeight={600}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          76%
        </text>
      </svg>
    </CatalogFrame>
  );
}

export function ChartCardThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[248px]">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-3 py-2">
        <div className="space-y-1">
          <SpecimenBar tone="ink" height="h-1.5" width="w-16" />
          <SpecimenBar tone="faint" height="h-1" width="w-10" />
        </div>
        <div className="flex items-center gap-1.5 text-[var(--tone-ink-muted)]">
          <span className="flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
            <SlidersHorizontal className="size-3" strokeWidth={1.5} absoluteStrokeWidth />
          </span>
          <span className="flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
            <Download className="size-3" strokeWidth={1.5} absoluteStrokeWidth />
          </span>
        </div>
      </div>
      <div className="px-3 py-2">
        <svg viewBox="0 0 212 48" className="h-12 w-full" aria-hidden="true">
          <line
            x1={4}
            y1={14}
            x2={208}
            y2={14}
            stroke="var(--tone-border-subtle)"
            strokeWidth={1}
          />
          <line
            x1={4}
            y1={36}
            x2={208}
            y2={36}
            stroke="var(--tone-border-subtle)"
            strokeWidth={1}
          />
          <path
            d="M 6 38 L 38 30 L 70 33 L 104 20 L 138 24 L 172 13 L 204 8 L 204 42 L 6 42 Z"
            fill="var(--tone-chart-1)"
            fillOpacity={0.16}
          />
          <path
            d="M 6 38 L 38 30 L 70 33 L 104 20 L 138 24 L 172 13 L 204 8"
            fill="none"
            stroke="var(--tone-chart-1)"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </CatalogFrame>
  );
}

export function ChartSyncProviderThumb(): React.ReactElement {
  return (
    <div className="relative grid w-full max-w-[252px] grid-cols-2 gap-2">
      <CatalogFrame className="p-2">
        <SpecimenBar tone="muted" height="h-1" width="w-10" className="mb-1.5" />
        <svg viewBox="0 0 92 48" className="h-12 w-full overflow-visible" aria-hidden="true">
          <path
            d="M 4 38 L 24 28 L 46 31 L 66 15 L 88 20 L 88 44 L 4 44 Z"
            fill="var(--tone-chart-1)"
            fillOpacity={0.16}
          />
          <path
            d="M 4 38 L 24 28 L 46 31 L 66 15 L 88 20"
            fill="none"
            stroke="var(--tone-chart-1)"
            strokeWidth={1.75}
          />
          <line
            x1={66}
            y1={4}
            x2={66}
            y2={44}
            stroke="var(--tone-accent)"
            strokeWidth={1.25}
            strokeDasharray="2 2"
          />
          <circle
            cx={66}
            cy={15}
            r={3}
            fill="var(--tone-bg-surface)"
            stroke="var(--tone-accent)"
            strokeWidth={1.75}
          />
        </svg>
      </CatalogFrame>
      <CatalogFrame className="p-2">
        <SpecimenBar tone="muted" height="h-1" width="w-10" className="mb-1.5" />
        <svg viewBox="0 0 92 48" className="h-12 w-full overflow-visible" aria-hidden="true">
          {[14, 22, 18, 34, 24].map((h, i) => (
            <rect
              key={i}
              x={6 + i * 17}
              y={44 - h}
              width={11}
              height={h}
              rx={2}
              fill={i === 3 ? "var(--tone-chart-1)" : "var(--tone-chart-2)"}
              fillOpacity={i === 3 ? 1 : 0.45}
            />
          ))}
          <line
            x1={62.5}
            y1={4}
            x2={62.5}
            y2={44}
            stroke="var(--tone-accent)"
            strokeWidth={1.25}
            strokeDasharray="2 2"
          />
        </svg>
      </CatalogFrame>
      <span
        aria-hidden="true"
        className="absolute start-1/2 top-1/2 flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-accent-ink)] shadow-[var(--tone-shadow-xs)]"
      >
        <Link2 className="size-3" strokeWidth={1.5} absoluteStrokeWidth />
      </span>
    </div>
  );
}

const QR_DATA_MODULES: ReadonlyArray<readonly [number, number]> = [
  [8, 1],
  [10, 1],
  [12, 1],
  [9, 2],
  [11, 2],
  [8, 3],
  [12, 3],
  [10, 4],
  [8, 5],
  [11, 5],
  [1, 8],
  [3, 8],
  [5, 8],
  [8, 8],
  [10, 8],
  [13, 8],
  [15, 8],
  [17, 8],
  [19, 8],
  [2, 9],
  [6, 9],
  [9, 9],
  [12, 9],
  [16, 9],
  [18, 9],
  [1, 10],
  [4, 10],
  [8, 10],
  [11, 10],
  [14, 10],
  [19, 10],
  [3, 11],
  [5, 11],
  [10, 11],
  [13, 11],
  [15, 11],
  [17, 11],
  [2, 12],
  [6, 12],
  [8, 12],
  [12, 12],
  [16, 12],
  [19, 12],
  [9, 13],
  [11, 13],
  [14, 13],
  [18, 13],
  [8, 14],
  [10, 14],
  [13, 14],
  [15, 14],
  [17, 14],
  [9, 15],
  [12, 15],
  [16, 15],
  [19, 15],
  [8, 16],
  [11, 16],
  [14, 16],
  [18, 16],
  [10, 17],
  [13, 17],
  [15, 17],
  [17, 17],
  [8, 18],
  [12, 18],
  [16, 18],
  [19, 18],
  [9, 19],
  [11, 19],
  [14, 19],
  [17, 19],
];

export function QrCodeThumb(): React.ReactElement {
  const finders: ReadonlyArray<readonly [number, number]> = [
    [1, 1],
    [13, 1],
    [1, 13],
  ];
  return (
    <CatalogFrame className="flex max-w-[232px] items-center justify-center gap-4 px-4 py-3">
      <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] p-1.5">
        <svg viewBox="0 0 21 21" className="size-[68px]" aria-hidden="true">
          {finders.map(([fx, fy], idx) => (
            <g key={idx}>
              <rect
                x={fx}
                y={fy}
                width={7}
                height={7}
                rx={1.2}
                fill="none"
                stroke="var(--tone-ink)"
                strokeWidth={1.1}
              />
              <rect x={fx + 2} y={fy + 2} width={3} height={3} rx={0.6} fill="var(--tone-ink)" />
            </g>
          ))}
          {QR_DATA_MODULES.map(([x, y], idx) => (
            <rect key={idx} x={x} y={y} width={1} height={1} rx={0.25} fill="var(--tone-ink)" />
          ))}
        </svg>
      </div>
      <div className="space-y-2">
        <SpecimenBar tone="ink" height="h-2" width="w-16" />
        <SpecimenBar tone="faint" height="h-1.5" width="w-12" />
        <div className="flex items-center gap-1.5 pt-1 text-[var(--tone-ink-secondary)]">
          <span className="flex size-6 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
            <Copy className="size-3" strokeWidth={1.5} absoluteStrokeWidth />
          </span>
          <span className="flex size-6 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
            <Download className="size-3" strokeWidth={1.5} absoluteStrokeWidth />
          </span>
        </div>
      </div>
    </CatalogFrame>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// NAVIGATION & LAYOUT (18)
// ═════════════════════════════════════════════════════════════════════════════

export function TabsThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px]">
      <div className="flex items-center gap-4 border-b border-[var(--tone-border)] px-3 pt-2.5">
        <div className="border-b-2 border-[var(--tone-primary)] pb-2">
          <SpecimenBar tone="ink" height="h-1.5" width="w-10" />
        </div>
        <div className="flex items-center gap-1 pb-2">
          <SpecimenBar tone="muted" height="h-1.5" width="w-9" />
          <SpecimenDot tone="muted" size="xs" />
        </div>
        <div className="pb-2">
          <SpecimenBar tone="faint" height="h-1.5" width="w-8" />
        </div>
      </div>
      <div className="p-2.5">
        <div className="space-y-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-2.5">
          <SpecimenBar tone="secondary" height="h-1.5" width="w-4/5" />
          <SpecimenBar tone="faint" height="h-1.5" width="w-3/5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function SegmentedControlThumb(): React.ReactElement {
  return (
    <div className="grid w-full max-w-[240px] grid-cols-3 gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-1">
      <div className="flex h-8 items-center justify-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)]">
        <List className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        <SpecimenBar tone="muted" height="h-1.5" width="w-5" />
      </div>
      <div className="flex h-8 items-center justify-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
        <Columns3 className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        <SpecimenBar tone="ink" height="h-1.5" width="w-5" />
      </div>
      <div className="flex h-8 items-center justify-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)]">
        <LayoutGrid className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        <SpecimenBar tone="muted" height="h-1.5" width="w-5" />
      </div>
    </div>
  );
}

export function NavigationMenuThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[248px] space-y-1.5">
      <CatalogFrame className="flex items-center justify-between px-2.5 py-1.5">
        <SpecimenDot tone="primary" size="md" />
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-1 text-[var(--tone-ink)]">
            <SpecimenBar tone="ink" height="h-1.5" width="w-8" />
            <ChevronDown className="size-3 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          </span>
          <span className="inline-flex items-center gap-1 px-1.5 py-1 text-[var(--tone-ink-muted)]">
            <SpecimenBar tone="muted" height="h-1.5" width="w-7" />
            <ChevronDown className="size-3 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          </span>
          <span className="px-1.5 py-1">
            <SpecimenBar tone="faint" height="h-1.5" width="w-6" />
          </span>
        </div>
      </CatalogFrame>
      <CatalogFrame className="grid grid-cols-2 gap-1.5 p-2 shadow-[var(--tone-shadow-md)]">
        {[
          { active: true, w1: "w-12", w2: "w-16" },
          { active: false, w1: "w-10", w2: "w-14" },
          { active: false, w1: "w-11", w2: "w-12" },
          { active: false, w1: "w-9", w2: "w-14" },
        ].map((tile, idx) => (
          <div
            key={idx}
            className={`space-y-1 rounded-[var(--tone-radius-sm)] p-1.5 ${
              tile.active ? "bg-[var(--tone-bg-subtle)]" : ""
            }`}
          >
            <SpecimenBar tone={tile.active ? "ink" : "secondary"} height="h-1.5" width={tile.w1} />
            <SpecimenBar tone="faint" height="h-1" width={tile.w2} />
          </div>
        ))}
      </CatalogFrame>
    </div>
  );
}

export function MenubarThumb(): React.ReactElement {
  const menuRows = [
    { w: "w-12", kbd: "⌘N", active: true },
    { w: "w-10", kbd: "⌘S", active: false },
    { w: "w-14", kbd: "⌘Z", active: false },
  ];
  return (
    <div className="w-full max-w-[244px] space-y-1">
      <CatalogFrame className="flex items-center gap-1 px-1.5 py-1">
        <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-1">
          <SpecimenBar tone="ink" height="h-1.5" width="w-6" />
        </span>
        <span className="px-2 py-1">
          <SpecimenBar tone="muted" height="h-1.5" width="w-6" />
        </span>
        <span className="px-2 py-1">
          <SpecimenBar tone="muted" height="h-1.5" width="w-7" />
        </span>
        <span className="px-2 py-1">
          <SpecimenBar tone="faint" height="h-1.5" width="w-6" />
        </span>
      </CatalogFrame>
      <CatalogFrame className="w-36 p-1 shadow-[var(--tone-shadow-md)]">
        {menuRows.map((row, idx) => (
          <div key={idx}>
            {idx === 2 ? <div className="my-1 h-px bg-[var(--tone-border-subtle)]" /> : null}
            <div
              className={`flex items-center justify-between rounded-[var(--tone-radius-sm)] px-2 py-1 ${
                row.active ? "bg-[var(--tone-bg-selected)]" : ""
              }`}
            >
              <SpecimenBar tone={row.active ? "ink" : "secondary"} height="h-1.5" width={row.w} />
              <span
                className={`tone-tabular font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}
              >
                {row.kbd}
              </span>
            </div>
          </div>
        ))}
      </CatalogFrame>
    </div>
  );
}

export function BreadcrumbThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[248px] items-center justify-center gap-1.5 px-3 py-3">
      <Home
        className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
        strokeWidth={1.5}
        absoluteStrokeWidth
      />
      <ChevronRight
        className="size-3 shrink-0 text-[var(--tone-ink-faint)]"
        strokeWidth={1.5}
        absoluteStrokeWidth
      />
      <SpecimenBar tone="muted" height="h-1.5" width="w-9" />
      <ChevronRight
        className="size-3 shrink-0 text-[var(--tone-ink-faint)]"
        strokeWidth={1.5}
        absoluteStrokeWidth
      />
      <SpecimenBar tone="muted" height="h-1.5" width="w-8" />
      <ChevronRight
        className="size-3 shrink-0 text-[var(--tone-ink-faint)]"
        strokeWidth={1.5}
        absoluteStrokeWidth
      />
      <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-1">
        <SpecimenBar tone="ink" height="h-1.5" width="w-10" />
      </span>
    </CatalogFrame>
  );
}

export function PaginationThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[252px] items-center justify-center gap-1 px-2.5 py-3">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border)] text-[var(--tone-ink-muted)]">
        <ChevronLeft className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
      </span>
      <span
        className={`tone-tabular flex size-7 shrink-0 items-center justify-center rounded-full ${T12} text-[var(--tone-ink-secondary)]`}
      >
        1
      </span>
      <span
        className={`tone-tabular flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--tone-primary)] ${T12} font-semibold text-[var(--tone-ink-on-primary)]`}
      >
        2
      </span>
      <span
        className={`tone-tabular flex size-7 shrink-0 items-center justify-center rounded-full ${T12} text-[var(--tone-ink-secondary)]`}
      >
        3
      </span>
      <span className={`px-0.5 ${T12} text-[var(--tone-ink-muted)]`}>…</span>
      <span
        className={`tone-tabular flex size-7 shrink-0 items-center justify-center rounded-full ${T12} text-[var(--tone-ink-secondary)]`}
      >
        12
      </span>
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border)] text-[var(--tone-ink)]">
        <ChevronRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
      </span>
    </CatalogFrame>
  );
}

export function AccordionThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] divide-y divide-[var(--tone-border-subtle)]">
      <div>
        <div className="flex items-center justify-between px-3 py-2">
          <SpecimenBar tone="ink" height="h-1.5" width="w-20" />
          <ChevronDown
            className="size-3.5 shrink-0 text-[var(--tone-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </div>
        <div className="space-y-1.5 bg-[var(--tone-bg-subtle)] px-3 py-2">
          <SpecimenBar tone="muted" height="h-1.5" width="w-full" />
          <SpecimenBar tone="faint" height="h-1.5" width="w-3/4" />
        </div>
      </div>
      <div className="flex items-center justify-between px-3 py-2">
        <SpecimenBar tone="secondary" height="h-1.5" width="w-16" />
        <ChevronRight
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>
      <div className="flex items-center justify-between px-3 py-2">
        <SpecimenBar tone="muted" height="h-1.5" width="w-14" />
        <ChevronRight
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>
    </CatalogFrame>
  );
}

export function CollapsibleThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[240px] space-y-2 p-2.5">
      <div className="flex items-center justify-between gap-2">
        <SpecimenBar tone="ink" height="h-2" width="w-24" />
        <span className="flex size-6 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
          <ChevronsUpDown className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
        </span>
      </div>
      <div className="space-y-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-2.5">
        <div className="flex items-center gap-2">
          <SpecimenDot tone="success" size="xs" />
          <SpecimenBar tone="secondary" height="h-1.5" width="w-24" />
        </div>
        <SpecimenBar tone="faint" height="h-1.5" width="w-16" />
      </div>
    </CatalogFrame>
  );
}

export function StepperThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[248px] px-4 py-4">
      <div className="flex items-center">
        <div className="flex flex-col items-center gap-1.5">
          <span className="flex size-6 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
            <Check className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </span>
          <SpecimenBar tone="secondary" height="h-1.5" width="w-8" />
        </div>
        <span className="mb-3 h-0.5 flex-1 bg-[var(--tone-primary)]" />
        <div className="flex flex-col items-center gap-1.5">
          <span
            className={`tone-tabular flex size-6 items-center justify-center rounded-full border-2 border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] ${T12} leading-none font-semibold text-[var(--tone-ink)]`}
          >
            2
          </span>
          <SpecimenBar tone="ink" height="h-1.5" width="w-9" />
        </div>
        <span className="mb-3 h-0.5 flex-1 bg-[var(--tone-border)]" />
        <div className="flex flex-col items-center gap-1.5">
          <span
            className={`tone-tabular flex size-6 items-center justify-center rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] ${T12} leading-none text-[var(--tone-ink-muted)]`}
          >
            3
          </span>
          <SpecimenBar tone="faint" height="h-1.5" width="w-8" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function TreeViewThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[238px] space-y-1 p-2.5">
      <div className="flex items-center gap-1.5 px-1 py-0.5 text-[var(--tone-ink)]">
        <ChevronDown
          className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <FolderOpen className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        <SpecimenBar tone="ink" height="h-1.5" width="w-16" />
      </div>
      <div className="ms-3 space-y-1 border-s border-[var(--tone-border)] ps-2.5">
        <div className="flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5 py-1 text-[var(--tone-ink)]">
          <FileCode2 className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          <SpecimenBar tone="ink" height="h-1.5" width="w-20" />
        </div>
        <div className="flex items-center gap-1.5 px-1.5 py-0.5 text-[var(--tone-ink-muted)]">
          <FileText className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          <SpecimenBar tone="muted" height="h-1.5" width="w-16" />
        </div>
      </div>
      <div className="flex items-center gap-1.5 px-1 py-0.5 text-[var(--tone-ink-muted)]">
        <ChevronRight className="size-3 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        <Folder className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        <SpecimenBar tone="muted" height="h-1.5" width="w-14" />
      </div>
    </CatalogFrame>
  );
}

export function SidebarNavThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[224px] space-y-1 bg-[var(--tone-bg-sidebar)] p-2">
      <div className="px-2 pt-0.5 pb-1">
        <SpecimenBar tone="faint" height="h-1" width="w-10" />
      </div>
      <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-1.5 text-[var(--tone-ink)]">
        <div className="flex items-center gap-2">
          <Inbox className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          <SpecimenBar tone="ink" height="h-1.5" width="w-16" />
        </div>
        <span
          className={`tone-tabular ${T12} leading-none font-medium text-[var(--tone-ink-secondary)]`}
        >
          4
        </span>
      </div>
      <div className="flex items-center gap-2 px-2 py-1.5 text-[var(--tone-ink-muted)]">
        <LayoutGrid className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        <SpecimenBar tone="muted" height="h-1.5" width="w-14" />
      </div>
      <div className="flex items-center gap-2 px-2 py-1.5 text-[var(--tone-ink-muted)]">
        <Settings className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        <SpecimenBar tone="muted" height="h-1.5" width="w-12" />
      </div>
    </CatalogFrame>
  );
}

export function SplitPaneThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-[96px] max-w-[248px]">
      <div className="flex w-[38%] shrink-0 flex-col justify-between bg-[var(--tone-bg-subtle)] p-2.5">
        <div className="space-y-1.5">
          <SpecimenBar tone="secondary" height="h-1.5" width="w-12" />
          <SpecimenBar tone="faint" height="h-1.5" width="w-9" />
          <SpecimenBar tone="faint" height="h-1.5" width="w-11" />
        </div>
        <span className={`tone-tabular ${T12} leading-none text-[var(--tone-ink-muted)]`}>38%</span>
      </div>
      <div className="flex w-2.5 shrink-0 items-center justify-center border-x border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
        <span className="h-7 w-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent)]" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between bg-[var(--tone-bg-surface)] p-2.5">
        <div className="space-y-1.5">
          <SpecimenBar tone="ink" height="h-2" width="w-20" />
          <SpecimenBar tone="muted" height="h-1.5" width="w-full" />
          <SpecimenBar tone="faint" height="h-1.5" width="w-3/4" />
        </div>
        <span
          className={`tone-tabular self-end ${T12} leading-none text-[var(--tone-ink-secondary)]`}
        >
          62%
        </span>
      </div>
    </CatalogFrame>
  );
}

export function AppShellThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-[104px] max-w-[252px]">
      <div className="flex w-14 shrink-0 flex-col gap-2 border-e border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] p-2">
        <span className="size-4 rounded-[calc(var(--tone-radius-sm)*0.65)] bg-[var(--tone-primary)]" />
        <div className="space-y-1.5">
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5 py-1">
            <SpecimenBar tone="ink" height="h-1.5" width="w-full" />
          </div>
          <div className="px-1.5 py-0.5">
            <SpecimenBar tone="muted" height="h-1.5" width="w-4/5" />
          </div>
          <div className="px-1.5 py-0.5">
            <SpecimenBar tone="faint" height="h-1.5" width="w-3/4" />
          </div>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-7 shrink-0 items-center justify-between border-b border-[var(--tone-border)] px-2.5">
          <SpecimenBar tone="ink" height="h-1.5" width="w-16" />
          <SpecimenDot tone="success" size="xs" />
        </div>
        <div className="grid flex-1 grid-cols-2 gap-1.5 bg-[var(--tone-bg-subtle)] p-2">
          <div className="space-y-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
            <SpecimenBar tone="faint" height="h-1" width="w-8" />
            <SpecimenBar tone="ink" height="h-2" width="w-12" />
          </div>
          <div className="space-y-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
            <SpecimenBar tone="faint" height="h-1" width="w-10" />
            <SpecimenBar tone="secondary" height="h-2" width="w-10" />
          </div>
        </div>
      </div>
    </CatalogFrame>
  );
}

export function PageHeaderThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[252px] space-y-2.5 px-3.5 py-3">
      <div className="flex items-center gap-1.5">
        <SpecimenBar tone="faint" height="h-1" width="w-8" />
        <ChevronRight
          className="size-2.5 text-[var(--tone-ink-faint)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <SpecimenBar tone="muted" height="h-1" width="w-10" />
      </div>
      <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border)] pb-2.5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5">
            <SpecimenBar tone="ink" height="h-2" width="w-20" />
            <SpecimenDot tone="success" size="xs" />
          </div>
          <SpecimenBar tone="faint" height="h-1.5" width="w-14" />
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <SpecimenPill tone="neutral" className="px-1.5">
            <SpecimenBar tone="muted" height="h-1.5" width="w-4" />
          </SpecimenPill>
          <SpecimenPill tone="primary" className="px-2">
            <SpecimenBar tone="on-primary" height="h-1.5" width="w-6" />
          </SpecimenPill>
        </div>
      </div>
      <div className="flex gap-2">
        <SpecimenBar tone="faint" height="h-1.5" width="w-16" />
        <SpecimenBar tone="faint" height="h-1.5" width="w-12" />
      </div>
    </CatalogFrame>
  );
}

export function SettingsSectionThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[248px]">
      <div className="space-y-2.5 px-3 py-2.5">
        <SpecimenBar tone="ink" height="h-2" width="w-16" />
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-1">
            <SpecimenBar tone="secondary" height="h-1.5" width="w-24" />
            <SpecimenBar tone="faint" height="h-1" width="w-16" />
          </div>
          <span
            aria-hidden="true"
            className="flex h-4 w-7 shrink-0 items-center justify-end rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] p-0.5"
          >
            <span className="size-3 rounded-full bg-[var(--tone-ink-on-primary)]" />
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2">
        <div className="flex items-center gap-1.5">
          <SpecimenDot tone="success" size="xs" />
          <SpecimenBar tone="muted" height="h-1.5" width="w-10" />
        </div>
        <SpecimenPill tone="primary" className="h-4 px-2">
          <SpecimenBar tone="on-primary" height="h-1" width="w-6" />
        </SpecimenPill>
      </div>
    </CatalogFrame>
  );
}

export function TocThumb(): React.ReactElement {
  return (
    <CatalogFrame className="grid max-w-[248px] grid-cols-[1fr_84px] gap-2.5 p-2.5">
      <div className="space-y-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-2">
        <SpecimenBar tone="ink" height="h-2" width="w-16" />
        <div className="space-y-1.5">
          <SpecimenBar tone="muted" height="h-1.5" width="w-full" />
          <SpecimenBar tone="faint" height="h-1.5" width="w-5/6" />
          <SpecimenBar tone="faint" height="h-1.5" width="w-2/3" />
        </div>
      </div>
      <div className="relative space-y-2 border-s border-[var(--tone-border)] py-0.5 ps-2.5">
        <SpecimenBar tone="muted" height="h-1.5" width="w-12" />
        <div className="relative ps-2">
          <span
            aria-hidden="true"
            className="absolute -start-[11.5px] -top-0.5 -bottom-0.5 w-0.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
          />
          <SpecimenBar tone="ink" height="h-1.5" width="w-11" />
        </div>
        <div className="ps-2">
          <SpecimenBar tone="faint" height="h-1.5" width="w-9" />
        </div>
        <SpecimenBar tone="muted" height="h-1.5" width="w-10" />
      </div>
    </CatalogFrame>
  );
}

export function LocaleSwitcherThumb(): React.ReactElement {
  const items = [
    { glyph: "简", active: true, w: "w-10" },
    { glyph: "Aa", active: false, w: "w-10" },
    { glyph: "あ", active: false, w: "w-9" },
    { glyph: "한", active: false, w: "w-9" },
  ] as const;

  return (
    <CatalogFrame className="max-w-[244px] p-2">
      <div className="grid grid-cols-2 gap-1.5">
        {items.map((item) => (
          <div
            key={item.glyph}
            className={`flex items-center justify-between gap-1.5 rounded-[var(--tone-radius-sm)] border px-1.5 py-1.5 ${
              item.active
                ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)]"
                : "border-transparent bg-[var(--tone-bg-surface)]"
            }`}
          >
            <div className="flex min-w-0 items-center gap-1.5">
              <span
                className={`flex size-5 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] ${T12} leading-none font-semibold ${
                  item.active
                    ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : "border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
                }`}
              >
                {item.glyph}
              </span>
              <SpecimenBar tone={item.active ? "ink" : "muted"} height="h-1.5" width={item.w} />
            </div>
            {item.active ? (
              <Check
                className="size-3 shrink-0 text-[var(--tone-ink)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            ) : null}
          </div>
        ))}
      </div>
    </CatalogFrame>
  );
}

export function FloatingBarThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[248px] flex-col items-center gap-2.5">
      <CatalogFrame className="space-y-1.5 px-3 py-2">
        {[true, true].map((checked, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex size-3 shrink-0 items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.35)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
            >
              {checked ? <Check className="size-2" strokeWidth={1.5} absoluteStrokeWidth /> : null}
            </span>
            <SpecimenBar tone="faint" height="h-1.5" width={idx === 0 ? "w-28" : "w-20"} />
          </div>
        ))}
      </CatalogFrame>
      <div className="flex items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-elevated)] px-2.5 py-1.5 shadow-[var(--tone-shadow-md)]">
        <span
          className={`tone-tabular flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--tone-primary)] ${T12} leading-none font-semibold text-[var(--tone-ink-on-primary)]`}
        >
          3
        </span>
        <SpecimenBar tone="secondary" height="h-1.5" width="w-9" />
        <span className="h-3.5 w-px bg-[var(--tone-border)]" />
        <Archive
          className="size-3.5 shrink-0 text-[var(--tone-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <Share2
          className="size-3.5 shrink-0 text-[var(--tone-ink-secondary)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <Trash2
          className="size-3.5 shrink-0 text-[var(--tone-danger-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <span className="h-3.5 w-px bg-[var(--tone-border)]" />
        <X
          className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>
    </div>
  );
}
