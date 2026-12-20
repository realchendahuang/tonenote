import {
  ToneVirtualDataGrid,
  type ToneVirtualGridColumn,
} from "@registry/systems/brands/tone/modules/data-grid";
import { formatToneNumber } from "@registry/systems/brands/tone/modules/format";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n";

interface GridRow extends Record<string, unknown> {
  id: string;
  service: string;
  region: string;
  latencyMs: number;
  requests: number;
  status: "healthy" | "degraded";
}

const REGIONS = ["cn-northwest-1", "jp-north-2", "eu-west-3", "cn-north-1", "eu-north-1"] as const;
const SERVICES = [
  "handbook-v3",
  "release-notes",
  "mobile-draft",
  "onboarding",
  "api-reference",
] as const;

const GRID_ROWS: GridRow[] = Array.from({ length: 200 }, (_, i) => ({
  id: `doc-${String(i + 1).padStart(3, "0")}`,
  service: SERVICES[i % SERVICES.length],
  region: REGIONS[i % REGIONS.length],
  latencyMs: 14 + ((i * 17) % 68),
  requests: 3840 + ((i * 937) % 42000),
  status: i % 11 === 0 ? "degraded" : "healthy",
}));

export function VirtualDataGridHeavyDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const columns = React.useMemo<ToneVirtualGridColumn<GridRow>[]>(
    () => [
      { id: "id", accessorKey: "id", header: "ID", size: 112, sortable: true, pinnable: true },
      {
        id: "service",
        accessorKey: "service",
        header: t("服务", "Service"),
        size: 150,
        sortable: true,
      },
      {
        id: "region",
        accessorKey: "region",
        header: t("区域", "Region"),
        size: 150,
        sortable: true,
      },
      {
        id: "latencyMs",
        accessorKey: "latencyMs",
        header: t("延迟", "Latency"),
        size: 110,
        align: "right",
        numeric: true,
        sortable: true,
        cell: (row) => `${row.latencyMs} ms`,
      },
      {
        id: "requests",
        accessorKey: "requests",
        header: t("请求数", "Requests"),
        size: 120,
        align: "right",
        numeric: true,
        sortable: true,
        cell: (row) => formatToneNumber(row.requests, { locale }),
      },
      {
        id: "status",
        accessorKey: "status",
        header: t("状态", "Status"),
        size: 120,
        cell: (row) => (
          <ToneBadge tone={row.status === "healthy" ? "success" : "warning"}>
            {row.status === "healthy" ? t("正常", "Healthy") : t("降级", "Degraded")}
          </ToneBadge>
        ),
      },
    ],
    [t, locale]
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
