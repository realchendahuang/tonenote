import {
  ToneInlineReview,
  ToneStreamMarkdown,
} from "@registry/systems/brands/tone/modules/ai-stream";
import {
  ToneAiWorkspaceBlock,
  ToneAnalyticsDashboardBlock,
  ToneAuthGlassBlock,
  ToneEditorialPortalBlock,
  ToneSettingsWorkspaceBlock,
} from "@registry/systems/brands/tone/modules/blocks";
import {
  ToneVirtualDataGrid,
  type ToneVirtualGridColumn,
} from "@registry/systems/brands/tone/modules/data-grid";
import { ToneBadge } from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import * as React from "react";

interface GridRow extends Record<string, unknown> {
  id: string;
  service: string;
  region: string;
  latencyMs: number;
  requests: number;
  status: "healthy" | "degraded";
}

const REGIONS = ["ap-northeast-1", "ap-southeast-1", "eu-central-1", "us-east-1"] as const;
const SERVICES = [
  "edge-router",
  "auth-gateway",
  "registry-cdn",
  "stream-worker",
  "search-index",
] as const;

const GRID_ROWS: GridRow[] = Array.from({ length: 200 }, (_, i) => ({
  id: `node-${String(i + 1).padStart(3, "0")}`,
  service: SERVICES[i % SERVICES.length],
  region: REGIONS[i % REGIONS.length],
  latencyMs: 12 + ((i * 17) % 68),
  requests: 4200 + ((i * 937) % 48000),
  status: i % 11 === 0 ? "degraded" : "healthy",
}));

function renderGridStatusCell(row: GridRow) {
  return (
    <ToneBadge tone={row.status === "healthy" ? "success" : "warning"} dot>
      {row.status}
    </ToneBadge>
  );
}

export function VirtualDataGridHeavyDemo({ locale }: { locale: Locale }) {
  const columns = React.useMemo<ToneVirtualGridColumn<GridRow>[]>(
    () => [
      { id: "id", accessorKey: "id", header: "ID", size: 112, sortable: true, pinnable: true },
      {
        id: "service",
        accessorKey: "service",
        header: locale === "zh" ? "服务" : "Service",
        size: 150,
        sortable: true,
      },
      {
        id: "region",
        accessorKey: "region",
        header: locale === "zh" ? "区域" : "Region",
        size: 150,
        sortable: true,
      },
      {
        id: "latencyMs",
        accessorKey: "latencyMs",
        header: locale === "zh" ? "延迟" : "Latency",
        size: 110,
        align: "right",
        numeric: true,
        sortable: true,
        cell: (row) => `${row.latencyMs} ms`,
      },
      {
        id: "requests",
        accessorKey: "requests",
        header: locale === "zh" ? "请求数" : "Requests",
        size: 120,
        align: "right",
        numeric: true,
        sortable: true,
        cell: (row) => row.requests.toLocaleString(),
      },
      {
        id: "status",
        accessorKey: "status",
        header: locale === "zh" ? "状态" : "Status",
        size: 120,
        cell: renderGridStatusCell,
      },
    ],
    [locale]
  );

  return (
    <div className="w-full min-w-0">
      <ToneVirtualDataGrid
        data={GRID_ROWS}
        columns={columns}
        getRowId={(r) => r.id}
        height={340}
        enableFiltering
        locale={locale}
      />
    </div>
  );
}

export function AuthGlassBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="flex w-full justify-center py-2">
      <ToneAuthGlassBlock brand="Tone Studio" defaultEmail="dev@tonenote.dev" locale={locale} />
    </div>
  );
}

export function SettingsWorkspaceBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneSettingsWorkspaceBlock contained locale={locale} />
    </div>
  );
}

export function AiWorkspaceBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneAiWorkspaceBlock locale={locale} />
    </div>
  );
}

export function AnalyticsDashboardBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneAnalyticsDashboardBlock rowCount={240} locale={locale} />
    </div>
  );
}

export function EditorialPortalBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneEditorialPortalBlock brandName="Tone UI" locale={locale} />
    </div>
  );
}

export function StreamMarkdownHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full max-w-lg rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <ToneStreamMarkdown
        content={
          locale === "zh"
            ? `### 构建摘要\n\n- 已生成 \`registry.json\`（86 项）\n- 已校验 \`manifest.json\`（333 个导出符号）\n\n\`\`\`bash\npnpm validate:registry\n\`\`\``
            : `### Build Summary\n\n- Built \`registry.json\` (86 items)\n- Verified \`manifest.json\` (333 exported symbols)\n\n\`\`\`bash\npnpm validate:registry\n\`\`\``
        }
      />
    </div>
  );
}

export function InlineReviewHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full max-w-lg">
      <ToneInlineReview
        original="border-radius: 4px;"
        proposed="border-radius: var(--tone-radius-md);"
        confidence={0.96}
        source={{ label: "tone-tokens.css" }}
        locale={locale}
      />
    </div>
  );
}
