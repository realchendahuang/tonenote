import {
  ArrowUp,
  ArrowUpRight,
  AtSign,
  Bell,
  BookOpen,
  Bookmark,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  FileCode2,
  FileText,
  Gauge,
  Globe,
  Heading2,
  Image,
  KeyRound,
  Keyboard,
  ListChecks,
  Lock,
  Paperclip,
  Search,
  Shield,
  ShieldAlert,
  SlidersHorizontal,
  Table2,
  Terminal,
  Wrench,
  X,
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
  T13,
  T14,
} from "./shared";

/**
 * Pure-static, zero-prose, language-neutral Tone UI v1.3 visual specimens for:
 * - AI Orchestration (19): `ai-entries.tsx`
 * - Editorial & Content Blocks (13): `editorial-blocks-entries.tsx`
 * - Workspace Patterns (9): `patterns-entries.tsx`
 *
 * Total: 41 component catalog thumbnails rendered inside the `h-[172px]` inert stage.
 */

/* ── AI Orchestration (19) ── */

export function PromptComposerThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2.5 p-2.5">
      <div className="flex items-center gap-1.5">
        <span className="flex h-5 items-center gap-1 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 text-[var(--tone-ink-muted)]">
          <FileText className="size-3 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          <SpecimenBar tone="muted" width="w-9" height="h-1" />
        </span>
        <span className="flex h-5 items-center gap-1 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 text-[var(--tone-ink-muted)]">
          <Code2 className="size-3 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          <SpecimenBar tone="muted" width="w-7" height="h-1" />
        </span>
      </div>

      <div className="space-y-1.5 px-0.5">
        <div className="flex items-center gap-1">
          <SpecimenBar tone="ink" width="w-[70%]" height="h-1.5" />
          <span aria-hidden="true" className="h-3 w-0.5 shrink-0 bg-[var(--tone-ink)]" />
        </div>
        <SpecimenBar tone="faint" width="w-[44%]" height="h-1.5" />
      </div>

      <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-2">
        <div className="flex items-center gap-2 text-[var(--tone-ink-muted)]">
          <Paperclip className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          <AtSign className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        </div>
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
          <ArrowUp className="size-3.5 shrink-0" strokeWidth={1.75} absoluteStrokeWidth />
        </span>
      </div>
    </CatalogFrame>
  );
}

export function ChatMessageThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[244px] space-y-2.5">
      <div className="ms-auto w-[66%] space-y-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 py-2">
        <SpecimenBar tone="on-primary" width="w-full" height="h-1.5" />
        <SpecimenBar tone="on-primary" width="w-[62%]" height="h-1.5" className="opacity-70" />
      </div>

      <div className="flex items-start gap-2">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ai-ink)]">
          <Cpu className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        </span>
        <CatalogFrame className="flex-1 space-y-1.5 p-2.5">
          <SpecimenBar tone="ink" width="w-[86%]" height="h-1.5" />
          <SpecimenBar tone="muted" width="w-[64%]" height="h-1.5" />
        </CatalogFrame>
      </div>
    </div>
  );
}

export function StreamMarkdownThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2 p-3">
      <SpecimenBar tone="ink" width="w-[54%]" height="h-2" />
      <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-2">
        <Code2
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <div className="min-w-0 flex-1 space-y-1.5">
          <SpecimenBar tone="secondary" width="w-[78%]" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[48%]" height="h-1.5" />
        </div>
      </div>
      <div className="flex items-center gap-1.5 pt-0.5">
        <span
          aria-hidden="true"
          className="block h-1.5 w-[64%] rounded-[var(--tone-radius-pill)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--tone-ink), var(--tone-border-strong))",
          }}
        />
        <span aria-hidden="true" className="h-3 w-0.5 shrink-0 bg-[var(--tone-ai-solid)]" />
      </div>
    </CatalogFrame>
  );
}

export function ReasoningPanelThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px]">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-2">
        <div className="flex items-center gap-2">
          <Cpu
            className="size-3.5 shrink-0 text-[var(--tone-ai-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="ink" width="w-20" height="h-1.5" />
        </div>
        <ChevronDown
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>
      <div className="p-2.5">
        <div className="space-y-2 border-s-2 border-[var(--tone-ai-border)] ps-2.5">
          <div className="flex items-center gap-2">
            <SpecimenDot tone="ai" size="xs" />
            <SpecimenBar tone="secondary" width="w-[82%]" height="h-1.5" />
          </div>
          <div className="flex items-center gap-2">
            <SpecimenDot tone="ai" size="xs" />
            <SpecimenBar tone="muted" width="w-[66%]" height="h-1.5" />
          </div>
          <div className="flex items-center gap-2">
            <SpecimenDot tone="muted" size="xs" />
            <SpecimenBar tone="faint" width="w-[48%]" height="h-1.5" />
          </div>
        </div>
      </div>
    </CatalogFrame>
  );
}

export function ToolTraceThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] divide-y divide-[var(--tone-border-subtle)]">
      <div className="flex items-center justify-between gap-2 px-2.5 py-2">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Check
            className="size-3.5 shrink-0 text-[var(--tone-success-ink)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
          <Terminal
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="ink" width="w-20" height="h-1.5" />
        </div>
        <span className={`tone-tabular shrink-0 font-mono ${T12} text-[var(--tone-ink-muted)]`}>
          12ms
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 px-2.5 py-2">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Check
            className="size-3.5 shrink-0 text-[var(--tone-success-ink)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
          <Search
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="secondary" width="w-16" height="h-1.5" />
        </div>
        <span className={`tone-tabular shrink-0 font-mono ${T12} text-[var(--tone-ink-muted)]`}>
          38ms
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 bg-[var(--tone-bg-subtle)] px-2.5 py-2">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <SpecimenDot tone="info" size="sm" />
          <Code2
            className="size-3.5 shrink-0 text-[var(--tone-info-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="info" width="w-14" height="h-1.5" />
        </div>
        <span className={`tone-tabular shrink-0 font-mono ${T12} text-[var(--tone-info-ink)]`}>
          •••
        </span>
      </div>
    </CatalogFrame>
  );
}

export function InlineReviewThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2 p-3">
      <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-2 py-1">
        <span
          className={`shrink-0 font-mono ${T12} leading-none font-semibold text-[var(--tone-danger-ink)]`}
        >
          -
        </span>
        <SpecimenBar tone="danger" width="w-[62%]" height="h-1.5" className="opacity-65" />
      </div>

      <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-2 py-1">
        <span
          className={`shrink-0 font-mono ${T12} leading-none font-semibold text-[var(--tone-success-ink)]`}
        >
          +
        </span>
        <SpecimenBar tone="success" width="w-[78%]" height="h-1.5" />
      </div>

      <div className="flex items-center justify-end gap-1.5 pt-0.5">
        <span className="flex size-6 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
          <X className="size-3.5 shrink-0" strokeWidth={1.75} absoluteStrokeWidth />
        </span>
        <span className="flex size-6 items-center justify-center rounded-full bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]">
          <Check className="size-3.5 shrink-0" strokeWidth={1.75} absoluteStrokeWidth />
        </span>
      </div>
    </CatalogFrame>
  );
}

export function ApprovalCardThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2.5 p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldAlert
            className="size-4 shrink-0 text-[var(--tone-warning-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="ink" width="w-24" height="h-1.5" />
        </div>
        <SpecimenDot tone="warning" size="sm" />
      </div>

      <div className="space-y-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-2">
        <SpecimenBar tone="secondary" width="w-[86%]" height="h-1.5" />
        <SpecimenBar tone="faint" width="w-[54%]" height="h-1.5" />
      </div>

      <div className="flex items-center justify-end gap-1.5">
        <SpecimenPill tone="subtle" className="h-6 px-2.5">
          <X className="size-3 shrink-0" strokeWidth={1.75} absoluteStrokeWidth />
        </SpecimenPill>
        <SpecimenPill tone="primary" className="h-6 px-2.5">
          <Check className="size-3 shrink-0" strokeWidth={1.75} absoluteStrokeWidth />
          <SpecimenBar tone="on-primary" width="w-7" height="h-1" />
        </SpecimenPill>
      </div>
    </CatalogFrame>
  );
}

export function DiffViewerThumb(): React.ReactElement {
  return (
    <CatalogFrame className="grid max-w-[244px] grid-cols-2 divide-x divide-[var(--tone-border)]">
      <div className="space-y-1.5 p-2">
        <div className="px-1 py-0.5">
          <SpecimenBar tone="faint" width="w-[74%]" height="h-1.5" />
        </div>
        <div className="flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-1.5 py-1">
          <SpecimenDot tone="danger" size="xs" />
          <SpecimenBar tone="danger" width="w-[72%]" height="h-1.5" />
        </div>
        <div className="flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-1.5 py-1">
          <SpecimenDot tone="danger" size="xs" />
          <SpecimenBar tone="danger" width="w-[52%]" height="h-1.5" className="opacity-70" />
        </div>
        <div className="px-1 py-0.5">
          <SpecimenBar tone="faint" width="w-[62%]" height="h-1.5" />
        </div>
      </div>

      <div className="space-y-1.5 p-2">
        <div className="px-1 py-0.5">
          <SpecimenBar tone="faint" width="w-[74%]" height="h-1.5" />
        </div>
        <div className="flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-1.5 py-1">
          <SpecimenDot tone="success" size="xs" />
          <SpecimenBar tone="success" width="w-[80%]" height="h-1.5" />
        </div>
        <div className="flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-1.5 py-1">
          <SpecimenDot tone="success" size="xs" />
          <SpecimenBar tone="success" width="w-[64%]" height="h-1.5" />
        </div>
        <div className="px-1 py-0.5">
          <SpecimenBar tone="faint" width="w-[62%]" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function AgentTreeThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2 p-3">
      <div className="flex items-center gap-2">
        <SpecimenDot tone="primary" size="sm" />
        <Cpu
          className="size-3.5 shrink-0 text-[var(--tone-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <SpecimenBar tone="ink" width="w-24" height="h-1.5" />
      </div>

      <div className="ms-1.5 space-y-2 border-s border-[var(--tone-border-strong)] ps-3">
        <div className="flex items-center gap-2">
          <SpecimenDot tone="success" size="xs" />
          <SpecimenBar tone="secondary" width="w-[78%]" height="h-1.5" />
        </div>
        <div className="flex items-center gap-2">
          <SpecimenDot tone="info" size="xs" />
          <SpecimenBar tone="info" width="w-[64%]" height="h-1.5" />
        </div>
        <div className="ms-1.5 flex items-center gap-2 border-s border-[var(--tone-border)] ps-2.5">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="faint" width="w-[54%]" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function TokenMeterThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2.5 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Gauge
            className="size-4 shrink-0 text-[var(--tone-ink-secondary)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="muted" width="w-16" height="h-1.5" />
        </div>
        <span className={`tone-tabular ${T14} leading-none font-semibold text-[var(--tone-ink)]`}>
          68%
        </span>
      </div>

      <div className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)] p-0.5">
        <span className="h-full w-[42%] rounded-s-[var(--tone-radius-pill)] bg-[var(--tone-primary)]" />
        <span className="h-full w-[26%] bg-[var(--tone-info-solid)]" />
        <span className="h-full w-[12%] rounded-e-[var(--tone-radius-pill)] bg-[var(--tone-warning-solid)]" />
      </div>

      <div className="flex items-center justify-between pt-0.5">
        <div className="flex items-center gap-1.5">
          <SpecimenDot tone="primary" size="xs" />
          <SpecimenBar tone="muted" width="w-7" height="h-1" />
        </div>
        <div className="flex items-center gap-1.5">
          <SpecimenDot tone="info" size="xs" />
          <SpecimenBar tone="muted" width="w-7" height="h-1" />
        </div>
        <div className="flex items-center gap-1.5">
          <SpecimenDot tone="warning" size="xs" />
          <SpecimenBar tone="faint" width="w-7" height="h-1" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function SourcesBarThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-3 p-3">
      <div className="space-y-1.5">
        <SpecimenBar tone="ink" width="w-[88%]" height="h-1.5" />
        <SpecimenBar tone="muted" width="w-[62%]" height="h-1.5" />
      </div>

      <div className="flex items-center gap-1.5">
        {(
          [
            { id: "1", active: true },
            { id: "2", active: false },
            { id: "3", active: false },
          ] as const
        ).map((src) => (
          <span
            key={src.id}
            className={`flex h-6 flex-1 items-center justify-center gap-1 rounded-[var(--tone-radius-pill)] border px-2 ${
              src.active
                ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]"
            }`}
          >
            <span className={`tone-tabular font-mono ${T12} leading-none font-medium`}>
              {src.id}
            </span>
            <SpecimenBar tone={src.active ? "ink" : "muted"} width="w-5" height="h-1" />
          </span>
        ))}
      </div>
    </CatalogFrame>
  );
}

export function AgentPlanCardThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2 p-3">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] pb-2">
        <div className="flex items-center gap-1.5">
          <ListChecks
            className="size-3.5 shrink-0 text-[var(--tone-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="ink" width="w-20" height="h-1.5" />
        </div>
        <span className={`tone-tabular font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}>
          2/3
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]">
            <Check className="size-2.5 shrink-0" strokeWidth={2} absoluteStrokeWidth />
          </span>
          <SpecimenBar tone="muted" width="w-[74%]" height="h-1.5" />
        </div>

        <div className="flex items-center gap-2">
          <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-[var(--tone-info-solid)] bg-[var(--tone-bg-selected)]">
            <SpecimenDot tone="info" size="xs" />
          </span>
          <SpecimenBar tone="ink" width="w-[84%]" height="h-1.5" />
        </div>

        <div className="flex items-center gap-2">
          <span className="size-4 shrink-0 rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]" />
          <SpecimenBar tone="faint" width="w-[56%]" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function ModelSwitcherThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-1.5 p-2.5">
      <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
        <div className="flex items-center gap-2">
          <Cpu
            className="size-3.5 shrink-0 text-[var(--tone-ai-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="ink" width="w-20" height="h-1.5" />
        </div>
        <ChevronDown
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-1.5">
          <div className="flex items-center gap-2">
            <SpecimenDot tone="ai" size="xs" />
            <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
          </div>
          <Check
            className="size-3 shrink-0 text-[var(--tone-ink)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
        </div>
        <div className="flex items-center gap-2 px-2 py-1">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="muted" width="w-20" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function ArtifactCanvasThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px]">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
        <div className="flex items-center gap-1.5">
          <FileCode2
            className="size-3.5 shrink-0 text-[var(--tone-ink-secondary)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="ink" width="w-14" height="h-1.5" />
        </div>
        <div className="flex items-center gap-1">
          <span className="block h-3.5 w-6 rounded-[calc(var(--tone-radius-sm)*0.65)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]" />
          <span className="block h-3.5 w-6 rounded-[calc(var(--tone-radius-sm)*0.65)] bg-[var(--tone-border)]" />
        </div>
      </div>

      <div className="grid h-[76px] grid-cols-[1fr_1.15fr] divide-x divide-[var(--tone-border-subtle)]">
        <div className="space-y-2 p-2.5">
          <SpecimenBar tone="muted" width="w-[82%]" height="h-1.5" />
          <SpecimenBar tone="info" width="w-[62%]" height="h-1.5" className="ms-2" />
          <SpecimenBar tone="muted" width="w-[74%]" height="h-1.5" className="ms-2" />
          <SpecimenBar tone="faint" width="w-[46%]" height="h-1.5" />
        </div>

        <div
          className="flex items-center justify-center bg-[var(--tone-bg-subtle)] p-2"
          style={HAIRLINE_GRID_STYLE}
        >
          <div className="w-full space-y-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
            <SpecimenBar tone="ink" width="w-[70%]" height="h-1.5" />
            <div className="flex items-center justify-between">
              <SpecimenBar tone="faint" width="w-8" height="h-1" />
              <SpecimenDot tone="ai" size="xs" />
            </div>
          </div>
        </div>
      </div>
    </CatalogFrame>
  );
}

export function ChatThreadThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2 p-2.5">
      <div className="space-y-1.5">
        <div className="ms-auto flex h-5 w-[54%] items-center rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] px-2.5">
          <SpecimenBar tone="on-primary" width="w-full" height="h-1" />
        </div>

        <div className="flex items-center gap-1.5">
          <SpecimenDot tone="ai" size="sm" />
          <div className="w-[74%] space-y-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1.5">
            <SpecimenBar tone="ink" width="w-[88%]" height="h-1" />
            <SpecimenBar tone="muted" width="w-[58%]" height="h-1" />
          </div>
        </div>

        <div className="ms-auto flex h-5 w-[44%] items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] px-2.5">
          <SpecimenBar tone="ink" width="w-full" height="h-1" />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-1.5">
        <SpecimenBar tone="faint" width="w-24" height="h-1.5" />
        <ArrowUp
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>
    </CatalogFrame>
  );
}

export function ToolCallCardThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px]">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-2">
        <div className="flex items-center gap-2">
          <Wrench
            className="size-3.5 shrink-0 text-[var(--tone-ink-secondary)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="ink" width="w-20" height="h-1.5" />
        </div>
        <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]">
          <Check className="size-2.5 shrink-0" strokeWidth={2} absoluteStrokeWidth />
        </span>
      </div>

      <div className="space-y-1.5 p-2.5">
        <div className="flex items-center gap-2">
          <span className={`font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}>
            {"{ }"}
          </span>
          <SpecimenBar tone="info" width="w-10" height="h-1.5" />
          <SpecimenBar tone="muted" width="w-20" height="h-1.5" />
        </div>
        <div className="flex items-center gap-2 ps-6">
          <SpecimenBar tone="secondary" width="w-8" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-16" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function ContextTrayThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2.5 p-3">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: "doc", Icon: FileText, barW: "w-10" },
            { id: "code", Icon: Code2, barW: "w-12" },
            { id: "web", Icon: Globe, barW: "w-9" },
            { id: "img", Icon: Image, barW: "w-11" },
          ] as const
        ).map(({ id, Icon, barW }) => (
          <span
            key={id}
            className="flex h-6 items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 text-[var(--tone-ink-secondary)]"
          >
            <Icon className="size-3 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
            <SpecimenBar tone="ink" width={barW} height="h-1" />
            <X
              className="size-2.5 shrink-0 text-[var(--tone-ink-muted)]"
              strokeWidth={1.75}
              absoluteStrokeWidth
            />
          </span>
        ))}
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
        <span className="block h-full w-[52%] rounded-[var(--tone-radius-pill)] bg-[var(--tone-info-solid)]" />
      </div>
    </CatalogFrame>
  );
}

export function AgentGraphThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] p-2.5" style={HAIRLINE_GRID_STYLE}>
      <svg aria-hidden="true" viewBox="0 0 220 88" className="block h-[88px] w-full" fill="none">
        <path
          d="M52 44 H74 C82 44 82 22 92 22 H100 M52 44 H74 C82 44 82 66 92 66 H100 M144 22 H152 C162 22 162 44 170 44 H174 M144 66 H152 C162 66 162 44 170 44 H174"
          stroke="var(--tone-border-strong)"
          strokeWidth="1.5"
        />

        <rect x="8" y="30" width="44" height="28" rx="6" fill="var(--tone-primary)" />
        <rect x="18" y="42" width="24" height="4" rx="2" fill="var(--tone-ink-on-primary)" />

        <rect
          x="100"
          y="8"
          width="44"
          height="28"
          rx="6"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-info-solid)"
          strokeWidth="1.5"
        />
        <circle cx="111" cy="22" r="3" fill="var(--tone-info-solid)" />
        <rect x="118" y="20" width="18" height="4" rx="2" fill="var(--tone-ink)" />

        <rect
          x="100"
          y="52"
          width="44"
          height="28"
          rx="6"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-ai-solid)"
          strokeWidth="1.5"
        />
        <circle cx="111" cy="66" r="3" fill="var(--tone-ai-solid)" />
        <rect x="118" y="64" width="18" height="4" rx="2" fill="var(--tone-ink)" />

        <rect
          x="174"
          y="30"
          width="38"
          height="28"
          rx="6"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-success-solid)"
          strokeWidth="1.5"
        />
        <circle cx="185" cy="44" r="3" fill="var(--tone-success-solid)" />
        <rect x="192" y="42" width="12" height="4" rx="2" fill="var(--tone-ink)" />
      </svg>
    </CatalogFrame>
  );
}

export function ThinkingShimmerThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2.5 p-3.5">
      <div className="flex items-center gap-2">
        <Cpu
          className="size-3.5 shrink-0 text-[var(--tone-ai-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <div className="flex items-center gap-1">
          <SpecimenDot tone="ai" size="xs" />
          <SpecimenDot tone="ai" size="xs" className="opacity-55" />
          <SpecimenDot tone="ai" size="xs" className="opacity-25" />
        </div>
      </div>

      <div className="space-y-2">
        <span
          aria-hidden="true"
          className="block h-2 w-full rounded-[var(--tone-radius-pill)]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, var(--tone-border) 0%, var(--tone-ai-border) 48%, var(--tone-border-subtle) 100%)",
          }}
        />
        <span
          aria-hidden="true"
          className="block h-2 w-[82%] rounded-[var(--tone-radius-pill)]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, var(--tone-border) 0%, var(--tone-border-strong) 45%, var(--tone-border-subtle) 100%)",
          }}
        />
        <span
          aria-hidden="true"
          className="block h-2 w-[56%] rounded-[var(--tone-radius-pill)]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, var(--tone-border-subtle) 0%, var(--tone-border) 60%, var(--tone-border-subtle) 100%)",
          }}
        />
      </div>
    </CatalogFrame>
  );
}

/* ── Editorial & Content Blocks (13) ── */

export function EditorialHeroThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[244px] flex-col items-center space-y-2 p-3.5 text-center">
      <SpecimenPill tone="subtle" className="h-4 px-2" />
      <div className="flex w-full flex-col items-center space-y-1.5 pt-0.5">
        <SpecimenBar tone="ink" width="w-[78%]" height="h-2.5" />
        <SpecimenBar tone="ink" width="w-[54%]" height="h-2.5" />
      </div>
      <SpecimenBar tone="muted" width="w-[66%]" height="h-1.5" />
      <div className="flex items-center gap-1.5 pt-1">
        <SpecimenPill tone="primary" />
        <SpecimenPill tone="neutral" />
      </div>
    </CatalogFrame>
  );
}

export function IndexedListThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] divide-y divide-[var(--tone-border-subtle)]">
      {(
        [
          { num: "01", barTone: "ink" as const, barW: "w-[68%]" },
          { num: "02", barTone: "secondary" as const, barW: "w-[56%]" },
          { num: "03", barTone: "muted" as const, barW: "w-[74%]" },
        ] as const
      ).map((row) => (
        <div key={row.num} className="flex items-center justify-between gap-2.5 px-3 py-2">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <span
              className={`tone-tabular font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}
            >
              {row.num}
            </span>
            <SpecimenBar tone={row.barTone} width={row.barW} height="h-1.5" />
          </div>
          <ArrowUpRight
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </div>
      ))}
    </CatalogFrame>
  );
}

export function FeatureStageThumb(): React.ReactElement {
  return (
    <CatalogFrame className="grid h-[106px] max-w-[244px] grid-cols-[1fr_1.15fr]">
      <div className="flex flex-col justify-center gap-2 p-2.5">
        <SpecimenBar tone="faint" width="w-10" height="h-1" />
        <SpecimenBar tone="ink" width="w-[88%]" height="h-2" />
        <SpecimenBar tone="muted" width="w-[70%]" height="h-1.5" />
        <SpecimenPill tone="primary" className="mt-0.5 w-fit" />
      </div>

      <div
        className="flex items-center justify-center border-s border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-2.5"
        style={HAIRLINE_GRID_STYLE}
      >
        <div className="flex h-14 w-full flex-col justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-sm)]">
          <div className="flex items-center justify-between">
            <SpecimenBar tone="ink" width="w-10" height="h-1.5" />
            <SpecimenDot tone="info" size="xs" />
          </div>
          <SpecimenBar tone="faint" width="w-[76%]" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function DirectoryBarThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2.5 p-2.5">
      <div className="flex items-center gap-1.5">
        <div className="flex h-7 min-w-0 flex-1 items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2">
          <Search
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="faint" width="w-16" height="h-1.5" />
        </div>
        <span className="flex size-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
          <SlidersHorizontal className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        </span>
      </div>

      <div className="flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5">
          <SpecimenPill tone="primary" />
          <SpecimenPill tone="subtle" />
          <SpecimenPill tone="subtle" />
        </div>
        <span className={`tone-tabular font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}>
          48
        </span>
      </div>
    </CatalogFrame>
  );
}

export function ShowcaseCardThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px]">
      <div
        className="flex h-[68px] w-full items-center justify-center border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-2.5"
        style={HAIRLINE_GRID_STYLE}
      >
        <div className="flex h-10 w-28 items-center justify-center gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 shadow-[var(--tone-shadow-xs)]">
          <SpecimenDot tone="primary" size="sm" />
          <SpecimenBar tone="ink" width="w-14" height="h-1.5" />
        </div>
      </div>

      <div className="flex items-center justify-between px-3 py-2.5">
        <SpecimenBar tone="ink" width="w-24" height="h-1.5" />
        <ArrowUpRight
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>
    </CatalogFrame>
  );
}

export function ActionTileThumb(): React.ReactElement {
  return (
    <div className="grid w-full max-w-[244px] grid-cols-2 gap-2">
      <div className="space-y-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between">
          <BookOpen
            className="size-4 shrink-0 text-[var(--tone-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <ArrowUpRight
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </div>
        <div className="space-y-1.5">
          <SpecimenBar tone="ink" width="w-14" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-10" height="h-1.5" />
        </div>
      </div>

      <div className="space-y-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between">
          <Terminal
            className="size-4 shrink-0 text-[var(--tone-ink-secondary)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <ArrowUpRight
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </div>
        <div className="space-y-1.5">
          <SpecimenBar tone="secondary" width="w-12" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-9" height="h-1.5" />
        </div>
      </div>
    </div>
  );
}

export function MarqueeThumb(): React.ReactElement {
  return (
    <CatalogFrame className="relative max-w-[244px] space-y-2 py-3.5">
      <div className="flex -translate-x-3 items-center gap-2">
        {([0, 1, 2, 3, 4] as const).map((i) => (
          <span
            key={i}
            className="flex h-7 w-14 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2"
          >
            <SpecimenBar tone={i === 2 ? "ink" : "muted"} width="w-8" height="h-1.5" />
          </span>
        ))}
      </div>

      <div className="flex translate-x-2 items-center gap-2">
        {([0, 1, 2, 3, 4] as const).map((i) => (
          <span
            key={i}
            className="flex h-7 w-14 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2"
          >
            <SpecimenBar tone={i === 1 ? "secondary" : "faint"} width="w-7" height="h-1.5" />
          </span>
        ))}
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-0 w-7"
        style={{
          backgroundImage: "linear-gradient(to right, var(--tone-bg-surface), transparent)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 end-0 w-7"
        style={{
          backgroundImage: "linear-gradient(to left, var(--tone-bg-surface), transparent)",
        }}
      />
    </CatalogFrame>
  );
}

export function SlashMenuThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-1 p-2">
      <div className="flex items-center gap-1 border-b border-[var(--tone-border-subtle)] px-2 pb-1.5">
        <span className={`font-mono ${T12} leading-none font-semibold text-[var(--tone-ink)]`}>
          /
        </span>
        <SpecimenBar tone="ink" width="w-10" height="h-1.5" />
        <span aria-hidden="true" className="h-3 w-0.5 bg-[var(--tone-ink)]" />
      </div>

      <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-1.5 text-[var(--tone-ink)]">
        <Heading2 className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        <SpecimenBar tone="ink" width="w-20" height="h-1.5" />
      </div>

      <div className="flex items-center gap-2 px-2 py-1 text-[var(--tone-ink-muted)]">
        <ListChecks className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        <SpecimenBar tone="muted" width="w-16" height="h-1.5" />
      </div>

      <div className="flex items-center gap-2 px-2 py-1 text-[var(--tone-ink-muted)]">
        <Table2 className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        <SpecimenBar tone="faint" width="w-14" height="h-1.5" />
      </div>
    </CatalogFrame>
  );
}

export function AnnotationThreadThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2 p-2.5">
      <div className="rounded-e-[var(--tone-radius-sm)] border-s-2 border-[var(--tone-warning-solid)] bg-[var(--tone-warning-soft)] px-2 py-1.5">
        <SpecimenBar tone="ink" width="w-[78%]" height="h-1.5" />
      </div>

      <div className="flex items-start gap-2">
        <SpecimenAvatar initials="A" size="xs" tone="primary" />
        <div className="min-w-0 flex-1 space-y-1 pt-0.5">
          <SpecimenBar tone="ink" width="w-[74%]" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[48%]" height="h-1" />
        </div>
      </div>

      <div className="flex items-center gap-2 ps-4">
        <SpecimenAvatar initials="B" size="xs" tone="neutral" />
        <SpecimenBar tone="secondary" width="w-[62%]" height="h-1.5" />
      </div>
    </CatalogFrame>
  );
}

export function DocumentHeaderThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2.5 p-3">
      <div className="flex items-center gap-1">
        <SpecimenBar tone="faint" width="w-8" height="h-1" />
        <ChevronRight
          className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <SpecimenBar tone="muted" width="w-12" height="h-1" />
      </div>

      <div className="flex items-center gap-2">
        <FileText
          className="size-4 shrink-0 text-[var(--tone-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <SpecimenBar tone="ink" width="w-[68%]" height="h-2.5" />
      </div>

      <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-2">
        <div className="flex items-center -space-x-1.5">
          <SpecimenAvatar initials="A" size="xs" tone="primary" />
          <SpecimenAvatar initials="B" size="xs" tone="neutral" />
        </div>
        <span className={`tone-tabular font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}>
          v1.3
        </span>
      </div>
    </CatalogFrame>
  );
}

export function BookmarkCardThumb(): React.ReactElement {
  return (
    <CatalogFrame className="grid h-[88px] max-w-[244px] grid-cols-[1fr_72px]">
      <div className="flex flex-col justify-between p-2.5">
        <div className="space-y-1.5">
          <SpecimenBar tone="ink" width="w-[86%]" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[64%]" height="h-1.5" />
        </div>
        <div className="flex items-center gap-1.5">
          <Globe
            className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="muted" width="w-16" height="h-1" />
        </div>
      </div>

      <div
        className="flex items-center justify-center border-s border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]"
        style={HAIRLINE_GRID_STYLE}
      >
        <Bookmark className="size-4 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
      </div>
    </CatalogFrame>
  );
}

export function EditorialSectionThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2.5 p-3">
      <div className="flex items-center gap-2 border-b border-[var(--tone-border-subtle)] pb-2">
        <span
          className={`tone-tabular font-mono ${T12} leading-none font-semibold text-[var(--tone-ink)]`}
        >
          01
        </span>
        <SpecimenBar tone="ink" width="w-24" height="h-2" />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="space-y-1.5 pt-0.5">
          <SpecimenBar tone="secondary" width="w-full" height="h-1.5" />
          <SpecimenBar tone="muted" width="w-[84%]" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[62%]" height="h-1.5" />
        </div>
        <div
          className="h-11 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]"
          style={HAIRLINE_GRID_STYLE}
        />
      </div>
    </CatalogFrame>
  );
}

export function DirectoryHeaderThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2.5 p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1 space-y-1.5">
          <SpecimenBar tone="ink" width="w-24" height="h-2.5" />
          <SpecimenBar tone="muted" width="w-32" height="h-1.5" />
        </div>
        <SpecimenPill tone="selected">
          <span className="tone-tabular font-mono">194</span>
        </SpecimenPill>
      </div>

      <div className="flex items-center gap-3 border-t border-[var(--tone-border-subtle)] pt-2">
        <div className="border-b-2 border-[var(--tone-ink)] pb-1">
          <SpecimenBar tone="ink" width="w-10" height="h-1" />
        </div>
        <div className="pb-1">
          <SpecimenBar tone="muted" width="w-9" height="h-1" />
        </div>
        <div className="pb-1">
          <SpecimenBar tone="faint" width="w-9" height="h-1" />
        </div>
      </div>
    </CatalogFrame>
  );
}

/* ── Workspace Patterns (9) ── */

export function ShortcutRecorderThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2.5 p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Keyboard
            className="size-3.5 shrink-0 text-[var(--tone-ink-secondary)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="muted" width="w-16" height="h-1.5" />
        </div>
        <SpecimenDot tone="success" size="xs" />
      </div>

      <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-accent)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 shadow-[var(--tone-shadow-focus)]">
        <div className="flex items-center gap-1">
          {(["⌘", "K"] as const).map((key) => (
            <kbd
              key={key}
              className={`flex h-6 min-w-6 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-1.5 font-mono ${T12} leading-none font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]`}
            >
              {key}
            </kbd>
          ))}
        </div>
        <X
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>
    </CatalogFrame>
  );
}

export function PropertyInspectorThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] divide-y divide-[var(--tone-border-subtle)]">
      <div className="flex items-center justify-between gap-3 px-3 py-2">
        <SpecimenBar tone="muted" width="w-14" height="h-1.5" />
        <span
          className={`tone-tabular font-mono ${T12} leading-none font-medium text-[var(--tone-ink)]`}
        >
          1200
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 px-3 py-2">
        <SpecimenBar tone="muted" width="w-12" height="h-1.5" />
        <span className="flex h-4 w-7 items-center justify-end rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] p-0.5">
          <span className="size-3 rounded-full bg-[var(--tone-ink-on-primary)]" />
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 px-3 py-2">
        <SpecimenBar tone="muted" width="w-10" height="h-1.5" />
        <div className="flex items-center gap-1">
          <SpecimenPill tone="subtle" className="h-4 px-1.5" />
          <SpecimenPill tone="subtle" className="h-4 px-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function MasterDetailThumb(): React.ReactElement {
  return (
    <CatalogFrame className="grid h-[108px] max-w-[244px] grid-cols-[88px_1fr] divide-x divide-[var(--tone-border)]">
      <div className="space-y-1 bg-[var(--tone-bg-subtle)] p-1.5">
        <div className="rounded-[var(--tone-radius-sm)] px-1.5 py-2">
          <SpecimenBar tone="muted" width="w-[82%]" height="h-1.5" />
        </div>
        <div className="space-y-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-1.5 py-2 shadow-[var(--tone-shadow-xs)]">
          <SpecimenBar tone="ink" width="w-[88%]" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[54%]" height="h-1" />
        </div>
        <div className="rounded-[var(--tone-radius-sm)] px-1.5 py-2">
          <SpecimenBar tone="faint" width="w-[70%]" height="h-1.5" />
        </div>
      </div>

      <div className="space-y-2 p-2.5">
        <SpecimenBar tone="ink" width="w-[72%]" height="h-2" />
        <div className="flex items-center gap-1.5 border-b border-[var(--tone-border-subtle)] pb-2">
          <SpecimenDot tone="info" size="xs" />
          <SpecimenBar tone="muted" width="w-12" height="h-1" />
        </div>
        <div className="space-y-1.5">
          <SpecimenBar tone="secondary" width="w-full" height="h-1.5" />
          <SpecimenBar tone="muted" width="w-[84%]" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[58%]" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function NotificationCenterThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px]">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
        <div className="flex items-center gap-1.5">
          <Bell
            className="size-3.5 shrink-0 text-[var(--tone-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenPill tone="primary" className="h-4 px-1.5">
            <span className="tone-tabular font-mono">3</span>
          </SpecimenPill>
        </div>
        <CheckCheck
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>

      <div className="divide-y divide-[var(--tone-border-subtle)]">
        <div className="flex items-start gap-2 px-2.5 py-2">
          <SpecimenDot tone="info" size="xs" className="mt-1" />
          <div className="min-w-0 flex-1 space-y-1">
            <SpecimenBar tone="ink" width="w-[82%]" height="h-1.5" />
            <SpecimenBar tone="faint" width="w-[50%]" height="h-1" />
          </div>
        </div>
        <div className="flex items-start gap-2 px-2.5 py-2">
          <SpecimenDot tone="muted" size="xs" className="mt-1" />
          <div className="min-w-0 flex-1 space-y-1">
            <SpecimenBar tone="muted" width="w-[74%]" height="h-1.5" />
            <SpecimenBar tone="faint" width="w-[44%]" height="h-1" />
          </div>
        </div>
      </div>
    </CatalogFrame>
  );
}

export function ActivityFeedThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] p-3">
      <div className="relative space-y-2.5 ps-4">
        <span
          aria-hidden="true"
          className="absolute start-[5px] top-1.5 bottom-1.5 w-px bg-[var(--tone-border-strong)]"
        />

        <div className="relative flex items-center justify-between gap-2">
          <SpecimenDot tone="success" size="xs" className="absolute -start-[14px]" />
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <SpecimenAvatar initials="A" size="xs" tone="primary" />
            <SpecimenBar tone="ink" width="w-20" height="h-1.5" />
          </div>
          <span
            className={`tone-tabular font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}
          >
            09:14
          </span>
        </div>

        <div className="relative flex items-center justify-between gap-2">
          <SpecimenDot tone="info" size="xs" className="absolute -start-[14px]" />
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <SpecimenAvatar initials="B" size="xs" tone="neutral" />
            <SpecimenBar tone="secondary" width="w-24" height="h-1.5" />
          </div>
        </div>

        <div className="relative flex items-center justify-between gap-2">
          <SpecimenDot tone="muted" size="xs" className="absolute -start-[14px]" />
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <SpecimenAvatar initials="C" size="xs" tone="subtle" />
            <SpecimenBar tone="faint" width="w-16" height="h-1.5" />
          </div>
        </div>
      </div>
    </CatalogFrame>
  );
}

export function KanbanBoardThumb(): React.ReactElement {
  return (
    <CatalogFrame className="grid h-[112px] max-w-[244px] grid-cols-3 gap-1.5 bg-[var(--tone-bg-subtle)] p-2">
      <div className="space-y-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5">
        <div className="flex items-center gap-1">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="muted" width="w-8" height="h-1" />
        </div>
        <div className="space-y-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-1.5">
          <SpecimenBar tone="secondary" width="w-full" height="h-1" />
          <SpecimenBar tone="faint" width="w-[65%]" height="h-1" />
        </div>
        <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-1.5">
          <SpecimenBar tone="faint" width="w-[80%]" height="h-1" />
        </div>
      </div>

      <div className="space-y-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5">
        <div className="flex items-center gap-1">
          <SpecimenDot tone="info" size="xs" />
          <SpecimenBar tone="ink" width="w-8" height="h-1" />
        </div>
        <div className="space-y-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-1.5 shadow-[var(--tone-shadow-xs)]">
          <div className="flex items-center justify-between">
            <SpecimenBar tone="ink" width="w-7" height="h-1" />
            <SpecimenDot tone="warning" size="xs" />
          </div>
          <SpecimenBar tone="muted" width="w-[75%]" height="h-1" />
        </div>
        <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-1.5">
          <SpecimenBar tone="muted" width="w-[70%]" height="h-1" />
        </div>
      </div>

      <div className="space-y-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5">
        <div className="flex items-center gap-1">
          <SpecimenDot tone="success" size="xs" />
          <SpecimenBar tone="muted" width="w-8" height="h-1" />
        </div>
        <div className="space-y-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-1.5">
          <SpecimenBar tone="muted" width="w-[85%]" height="h-1" />
          <SpecimenBar tone="faint" width="w-[50%]" height="h-1" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function PermissionMatrixThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2 p-2.5">
      <div className="grid grid-cols-[1fr_20px_20px_20px] items-center gap-2 border-b border-[var(--tone-border-subtle)] pb-1.5">
        <Shield
          className="size-3.5 shrink-0 text-[var(--tone-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <span className="flex justify-center">
          <SpecimenDot tone="primary" size="xs" />
        </span>
        <span className="flex justify-center">
          <SpecimenDot tone="info" size="xs" />
        </span>
        <span className="flex justify-center">
          <SpecimenDot tone="muted" size="xs" />
        </span>
      </div>

      {(
        [
          { id: "r1", w: "w-16", cells: ["lock", "on", "off"] },
          { id: "r2", w: "w-14", cells: ["on", "on", "off"] },
          { id: "r3", w: "w-12", cells: ["on", "off", "off"] },
        ] as const
      ).map((row) => (
        <div key={row.id} className="grid grid-cols-[1fr_20px_20px_20px] items-center gap-2">
          <SpecimenBar tone={row.id === "r1" ? "ink" : "muted"} width={row.w} height="h-1.5" />
          {row.cells.map((cell, idx) => (
            <span key={idx} className="flex justify-center">
              {cell === "lock" ? (
                <span className="flex size-4 items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.65)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
                  <Lock className="size-2.5 shrink-0" strokeWidth={1.75} absoluteStrokeWidth />
                </span>
              ) : cell === "on" ? (
                <span className="flex size-4 items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.65)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
                  <Check className="size-2.5 shrink-0" strokeWidth={2} absoluteStrokeWidth />
                </span>
              ) : (
                <span className="size-4 rounded-[calc(var(--tone-radius-sm)*0.65)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]" />
              )}
            </span>
          ))}
        </div>
      ))}
    </CatalogFrame>
  );
}

export function ApiKeyListThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] divide-y divide-[var(--tone-border-subtle)]">
      <div className="space-y-1.5 px-2.5 py-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <KeyRound
              className="size-3.5 shrink-0 text-[var(--tone-ink)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
            <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
          </div>
          <div className="flex items-center gap-1.5">
            <SpecimenDot tone="success" size="xs" />
            <Copy
              className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
          </div>
        </div>
        <div className={`tone-tabular font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}>
          •••• 9f2a
        </div>
      </div>

      <div className="space-y-1.5 px-2.5 py-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <KeyRound
              className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
            <SpecimenBar tone="muted" width="w-20" height="h-1.5" />
          </div>
          <SpecimenDot tone="warning" size="xs" />
        </div>
        <div className={`tone-tabular font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}>
          •••• 3c8e
        </div>
      </div>
    </CatalogFrame>
  );
}

export function PricingTableThumb(): React.ReactElement {
  return (
    <div className="grid w-full max-w-[244px] grid-cols-3 items-stretch gap-1.5">
      {(
        [
          { id: "starter", price: "$0", featured: false },
          { id: "pro", price: "$29", featured: true },
          { id: "scale", price: "$99", featured: false },
        ] as const
      ).map((tier) => (
        <div
          key={tier.id}
          className={`flex flex-col justify-between gap-2.5 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-surface)] p-2 ${
            tier.featured
              ? "border-[var(--tone-primary)] shadow-[var(--tone-shadow-sm)]"
              : "border-[var(--tone-border)] shadow-[var(--tone-shadow-xs)]"
          }`}
        >
          <div className="space-y-2">
            <span
              className={`tone-tabular block ${T13} leading-none font-semibold ${
                tier.featured ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-secondary)]"
              }`}
            >
              {tier.price}
            </span>
            <div className="space-y-1.5">
              <SpecimenBar
                tone={tier.featured ? "secondary" : "muted"}
                width="w-full"
                height="h-1"
              />
              <SpecimenBar tone="faint" width="w-[72%]" height="h-1" />
            </div>
          </div>

          <span
            aria-hidden="true"
            className={`block h-4 w-full rounded-[calc(var(--tone-radius-sm)*0.65)] ${
              tier.featured
                ? "bg-[var(--tone-primary)]"
                : "border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]"
            }`}
          />
        </div>
      ))}
    </div>
  );
}
