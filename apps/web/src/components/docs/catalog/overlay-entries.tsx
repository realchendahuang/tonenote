import {
  ToneShortcutProvider,
  ToneShortcutSheet,
} from "@registry/systems/brands/tone/modules/patterns";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCommandDialog } from "@registry/systems/brands/tone/modules/ui/command-dialog";
import { ToneConfirmDialog } from "@registry/systems/brands/tone/modules/ui/confirm-dialog";
import { ToneContextMenu } from "@registry/systems/brands/tone/modules/ui/context-menu";
import { ToneDialog, ToneDialogAction } from "@registry/systems/brands/tone/modules/ui/dialog";
import { ToneDrawer } from "@registry/systems/brands/tone/modules/ui/drawer";
import { ToneDropdownMenu } from "@registry/systems/brands/tone/modules/ui/dropdown-menu";
import { ToneHoverCard } from "@registry/systems/brands/tone/modules/ui/hover-card";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import {
  ToneImageCompare,
  ToneLightbox,
  type ToneLightboxItem,
} from "@registry/systems/brands/tone/modules/ui/lightbox";
import { TonePopover } from "@registry/systems/brands/tone/modules/ui/popover";
import { ToneRollingNumber } from "@registry/systems/brands/tone/modules/ui/rolling-number";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSheet } from "@registry/systems/brands/tone/modules/ui/sheet";
import { ToneTooltip, ToneTooltipProvider } from "@registry/systems/brands/tone/modules/ui/tooltip";
import { ToneTour } from "@registry/systems/brands/tone/modules/ui/tour";
import type { Locale } from "@tonenote/core";
import {
  Check,
  Copy,
  Download,
  Keyboard,
  Maximize2,
  MoreHorizontal,
  Search,
  Settings,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import * as React from "react";
import { resolveLocaleCopy, useLocaleCopy } from "@/lib/i18n";
import { ALDER_BRAND } from "./demo-universe";
import type { ComponentDocEntry } from "./types";

function DialogDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const defaultBoardName = t("春季发布", "Spring launch");
  const prevDefaultRef = React.useRef(defaultBoardName);
  const [open, setOpen] = React.useState(false);
  const [boardName, setBoardName] = React.useState(defaultBoardName);
  const [draft, setDraft] = React.useState(defaultBoardName);

  React.useEffect(() => {
    const prevDefault = prevDefaultRef.current;
    if (prevDefault !== defaultBoardName) {
      setBoardName((prev) => (prev === prevDefault ? defaultBoardName : prev));
      setDraft((prev) => (prev === prevDefault ? defaultBoardName : prev));
      prevDefaultRef.current = defaultBoardName;
    }
  }, [defaultBoardName]);

  return (
    <div className="flex flex-col items-center py-6">
      <ToneButton
        variant="secondary"
        size="lg"
        className="px-6"
        onClick={() => {
          setDraft(boardName);
          setOpen(true);
        }}
      >
        <span>{boardName}</span>
      </ToneButton>

      <ToneDialog
        locale={locale}
        open={open}
        onClose={() => setOpen(false)}
        title={t("重命名画板", "Rename Board")}
        footer={
          <div className="grid w-full grid-cols-2 gap-2.5">
            <ToneDialogAction tone="secondary" className="w-full" onClick={() => setOpen(false)}>
              {t("取消", "Cancel")}
            </ToneDialogAction>
            <ToneDialogAction
              tone="primary"
              className="w-full"
              onClick={() => {
                if (draft.trim()) setBoardName(draft.trim());
                setOpen(false);
              }}
            >
              {t("保存", "Save")}
            </ToneDialogAction>
          </div>
        }
      >
        <ToneInput locale={locale} value={draft} onChange={(e) => setDraft(e.target.value)} />
      </ToneDialog>
    </div>
  );
}

function ConfirmDialogDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [open, setOpen] = React.useState(false);
  const [revoked, setRevoked] = React.useState(false);

  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            sk_live_•••8a2f
          </div>
          <div className="mt-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {revoked ? t("已吊销", "Revoked") : t("生产环境只读访问令牌", "Production read token")}
          </div>
        </div>
        <ToneButton
          variant={revoked ? "secondary" : "destructive"}
          size="sm"
          onClick={() => (revoked ? setRevoked(false) : setOpen(true))}
        >
          {revoked ? t("恢复", "Restore") : t("吊销", "Revoke")}
        </ToneButton>
      </div>
      <ToneConfirmDialog
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => {
          setRevoked(true);
          setOpen(false);
        }}
        destructive
        title={t("确认吊销访问令牌？", "Revoke access token?")}
        message={t(
          "吊销后，还在使用该令牌的请求会立即失效。",
          "Active clients using this key will immediately lose access."
        )}
        locale={locale}
      />
    </div>
  );
}

function SheetDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const tMeta = useLocaleCopy("components-meta", locale);
  const [open, setOpen] = React.useState(false);
  const [side, setSide] = React.useState<"right" | "bottom">("right");

  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="flex items-center justify-between gap-2 pb-3 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <span className="font-medium text-[var(--tone-ink)]">
          {t("边缘部署配置", "Edge Deployment")}
        </span>
        <ToneBadge tone="success">ap-northeast-1</ToneBadge>
      </div>
      <div className="flex flex-wrap gap-2">
        <ToneButton
          variant="secondary"
          size="sm"
          onClick={() => {
            setSide("right");
            setOpen(true);
          }}
        >
          {t("右侧抽屉", "Right sheet")}
        </ToneButton>
        <ToneButton
          variant="secondary"
          size="sm"
          onClick={() => {
            setSide("bottom");
            setOpen(true);
          }}
        >
          {t("底部抽屉", "Bottom sheet")}
        </ToneButton>
      </div>
      <ToneSheet
        open={open}
        onClose={() => setOpen(false)}
        side={side}
        title={t("部署配置", "Deployment settings")}
        locale={locale}
        footer={
          <div className="flex justify-end gap-2">
            <ToneButton variant="secondary" size="sm" onClick={() => setOpen(false)}>
              {t("关闭", "Close")}
            </ToneButton>
          </div>
        }
      >
        <div className="space-y-3 text-sm text-[var(--tone-ink-secondary)]">
          <div className="flex justify-between">
            <span>{t("场站区域", "Region")}</span>
            <span className="font-mono text-[var(--tone-ink)]">{ALDER_BRAND.region}</span>
          </div>
          <div className="flex justify-between">
            <span>{t("遥测网关", "Gateway")}</span>
            <span className="font-mono text-[var(--tone-ink)]">
              {tMeta(ALDER_BRAND.runtimeZh, ALDER_BRAND.runtimeEn)}
            </span>
          </div>
        </div>
      </ToneSheet>
    </div>
  );
}

function DrawerDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [open, setOpen] = React.useState(false);
  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="text-sm font-semibold text-[var(--tone-ink)]">
            {t("场站环境变量 (2)", "Station Env Vars (2)")}
          </div>
          <div className="mt-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            ALDER_SITE · TELEMETRY_URL
          </div>
        </div>
        <ToneButton variant="secondary" size="sm" onClick={() => setOpen(true)}>
          {t("查看面板", "Inspect")}
        </ToneButton>
      </div>
      <ToneDrawer
        open={open}
        onClose={() => setOpen(false)}
        title={t("环境变量", "Environment variables")}
        locale={locale}
        footer={
          <div className="flex justify-end">
            <ToneButton size="sm" onClick={() => setOpen(false)}>
              {t("完成", "Done")}
            </ToneButton>
          </div>
        }
      >
        <div className="space-y-2.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
          <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2">
            <span>NODE_ENV</span>
            <span className="text-[var(--tone-ink-muted)]">production</span>
          </div>
          <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2">
            <span>TONE_REGISTRY</span>
            <span className="text-[var(--tone-ink-muted)]">/r/tone</span>
          </div>
        </div>
      </ToneDrawer>
    </div>
  );
}

function DropdownMenuDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);

  return (
    <div className="flex flex-col items-center">
      <ToneDropdownMenu
        locale={locale}
        trigger={
          <ToneButton variant="secondary" className="h-10 px-5">
            <MoreHorizontal className="h-4 w-4" />
            <span>{t("操作菜单", "Actions")}</span>
          </ToneButton>
        }
        items={[
          {
            id: "copy",
            label: t("复制路径", "Copy path"),
            icon: <Copy className="h-3.5 w-3.5" />,
            shortcut: "⌘C",
          },
          {
            id: "settings",
            label: t("偏好设置", "Settings"),
            icon: <Settings className="h-3.5 w-3.5" />,
          },
          { type: "separator" },
          {
            id: "delete",
            label: t("删除模块", "Delete module"),
            icon: <Trash2 className="h-3.5 w-3.5" />,
            destructive: true,
          },
        ]}
      />
    </div>
  );
}

function ContextMenuDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [last, setLast] = React.useState("");

  return (
    <div className="space-y-2">
      <ToneContextMenu
        locale={locale}
        items={[
          {
            id: "copy",
            label: t("复制路径", "Copy path"),
            icon: <Copy className="h-3.5 w-3.5" />,
            shortcut: "⌘C",
            onSelect: () => setLast("copy → src/tokens.css"),
          },
          {
            id: "download",
            label: t("下载源码", "Download"),
            icon: <Download className="h-3.5 w-3.5" />,
            onSelect: () => setLast("download → tokens.css"),
          },
          { type: "separator" },
          {
            id: "remove",
            label: t("移至废纸篓", "Move to trash"),
            icon: <Trash2 className="h-3.5 w-3.5" />,
            destructive: true,
            onSelect: () => setLast("trash → tokens.css"),
          },
        ]}
      >
        <div className="flex h-28 w-72 flex-col items-center justify-center gap-1 rounded-[var(--tone-radius-xl)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] select-none">
          {last || "src/styles/tone-tokens.css"}
        </div>
      </ToneContextMenu>
    </div>
  );
}

function CommandDialogDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [open, setOpen] = React.useState(false);

  return (
    <div className="flex flex-col items-center py-6">
      <ToneButton variant="secondary" className="h-10 px-5" onClick={() => setOpen(true)}>
        <Search className="h-3.5 w-3.5" />
        <span>{t("打开命令面板", "Open Command Palette")}</span>
        <ToneKbd>⌘K</ToneKbd>
      </ToneButton>

      <ToneCommandDialog
        open={open}
        onClose={() => setOpen(false)}
        locale={locale}
        items={[
          {
            id: "new-doc",
            group: t("操作", "Actions"),
            label: t("新建文档", "New document"),
            hint: "docs/new",
            shortcut: "⌘N",
          },
          {
            id: "deploy",
            group: t("操作", "Actions"),
            label: t("部署预览环境", "Deploy preview"),
            hint: "workers",
            shortcut: "⌘⇧D",
          },
          {
            id: "tokens",
            group: t("导航", "Navigation"),
            label: "Design Tokens",
            hint: "/system",
          },
        ]}
      />
    </div>
  );
}

function ShortcutSheetDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [open, setOpen] = React.useState(false);
  return (
    <ToneShortcutProvider enableDefaultSheetShortcut={false}>
      <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
        <div className="mb-3 space-y-2 text-[length:calc(14px*var(--tone-font-scale,1))]">
          <div className="flex items-center justify-between">
            <span className="text-[var(--tone-ink-muted)]">{t("全局检索", "Quick search")}</span>
            <ToneKbd>⌘K</ToneKbd>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--tone-ink-muted)]">
              {t("折叠侧边栏", "Toggle sidebar")}
            </span>
            <ToneKbd>⌘B</ToneKbd>
          </div>
        </div>
        <ToneButton variant="secondary" size="sm" className="w-full" onClick={() => setOpen(true)}>
          <Keyboard className="h-3.5 w-3.5" />
          <span>{t("展开完整快捷键表", "Open full shortcut sheet")}</span>
        </ToneButton>
      </div>
      <ToneShortcutSheet
        open={open}
        onClose={() => setOpen(false)}
        locale={locale}
        extraShortcuts={[
          {
            id: "s1",
            keys: "mod+k",
            label: t("全局检索", "Quick search"),
            group: "Navigation",
          },
          {
            id: "s2",
            keys: "mod+b",
            label: t("折叠侧边栏", "Toggle sidebar"),
            group: "Layout",
          },
          {
            id: "s3",
            keys: "g c",
            label: t("去看组件", "Go to components"),
            group: "Navigation",
          },
        ]}
      />
    </ToneShortcutProvider>
  );
}

function buildPlateUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

function readToneToken(name: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const val = window.getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return val || fallback;
}

function buildNeutralLightboxPlates(): readonly [string, string, string] {
  const bg = readToneToken("--tone-bg", "#ffffff");
  const surface = readToneToken("--tone-bg-surface", "#ffffff");
  const subtle = readToneToken("--tone-bg-subtle", "#f1f0ec");
  const border = readToneToken("--tone-border", "#e2e1dc");
  const strong = readToneToken("--tone-border-strong", "#c8c7c0");
  const ink = readToneToken("--tone-ink", "#1b1b19");
  const muted = readToneToken("--tone-ink-muted", "#6a6963");
  const accent = readToneToken("--tone-accent", "#b8562b");

  const gridPlate = buildPlateUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" width="960" height="600">
  <rect width="960" height="600" fill="${bg}"/>
  <g stroke="${border}" stroke-width="1">
    <path d="M0 120H960M0 240H960M0 360H960M0 480H960M160 0V600M320 0V600M480 0V600M640 0V600M800 0V600"/>
  </g>
  <rect x="160" y="120" width="640" height="360" rx="20" fill="${surface}" stroke="${strong}" stroke-width="1.5"/>
  <circle cx="480" cy="300" r="118" fill="none" stroke="${ink}" stroke-width="1.5"/>
  <circle cx="480" cy="300" r="72" fill="${subtle}" stroke="${accent}" stroke-width="1.5" stroke-dasharray="6 6"/>
  <line x1="320" y1="300" x2="640" y2="300" stroke="${muted}" stroke-width="1"/>
  <line x1="480" y1="150" x2="480" y2="450" stroke="${muted}" stroke-width="1"/>
  <text x="196" y="164" font-family="ui-monospace, monospace" font-size="14" fill="${muted}">Plate 01 · Architectural Grid</text>
  <text x="196" y="452" font-family="ui-sans-serif, system-ui" font-size="20" font-weight="600" fill="${ink}">Tone Spatial Geometry</text>
  <text x="764" y="452" text-anchor="end" font-family="ui-monospace, monospace" font-size="13" fill="${muted}">960 × 600</text>
</svg>`);

  const elevationPlate = buildPlateUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" width="960" height="600">
  <rect width="960" height="600" fill="${subtle}"/>
  <rect x="140" y="100" width="680" height="400" rx="24" fill="${surface}" stroke="${border}" stroke-width="1.5"/>
  <rect x="190" y="166" width="250" height="214" rx="14" fill="${subtle}" stroke="${border}" stroke-width="1"/>
  <rect x="466" y="166" width="304" height="96" rx="14" fill="${bg}" stroke="${border}" stroke-width="1"/>
  <rect x="466" y="284" width="304" height="96" rx="14" fill="${bg}" stroke="${strong}" stroke-width="1"/>
  <text x="190" y="142" font-family="ui-monospace, monospace" font-size="14" fill="${muted}">Plate 02 · Surface Elevation</text>
  <text x="190" y="446" font-family="ui-sans-serif, system-ui" font-size="20" font-weight="600" fill="${ink}">Restrained Neutral Layers</text>
  <text x="770" y="446" text-anchor="end" font-family="ui-monospace, monospace" font-size="13" fill="${muted}">Radix Sand</text>
</svg>`);

  const tokensPlate = buildPlateUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" width="960" height="600">
  <rect width="960" height="600" fill="${subtle}"/>
  <rect x="110" y="96" width="740" height="408" rx="20" fill="${surface}" stroke="${border}" stroke-width="1.5"/>
  <text x="150" y="146" font-family="ui-monospace, monospace" font-size="14" fill="${muted}">Plate 03 · 90 / 9 / 1 Token Ramp</text>
  <g transform="translate(150, 184)">
    <rect x="0" y="0" width="120" height="170" rx="12" fill="${ink}"/>
    <rect x="136" y="0" width="120" height="170" rx="12" fill="${muted}"/>
    <rect x="272" y="0" width="120" height="170" rx="12" fill="${strong}"/>
    <rect x="408" y="0" width="120" height="170" rx="12" fill="${subtle}" stroke="${border}"/>
    <rect x="544" y="0" width="116" height="170" rx="12" fill="${accent}"/>
  </g>
  <text x="150" y="408" font-family="ui-sans-serif, system-ui" font-size="20" font-weight="600" fill="${ink}">Monochrome-First Token System</text>
  <text x="810" y="408" text-anchor="end" font-family="ui-monospace, monospace" font-size="13" fill="${muted}">TN-BRAND-111</text>
</svg>`);

  return [gridPlate, elevationPlate, tokensPlate] as const;
}

function LightboxSpecimenPreview({ kind }: { kind: "grid" | "surface" | "tokens" }) {
  if (kind === "grid") {
    return (
      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[var(--tone-bg)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--tone-border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--tone-border-subtle) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[var(--tone-ink)]/60">
          <span className="h-6 w-6 rounded-full border border-dashed border-[var(--tone-accent)] bg-[var(--tone-bg-surface)]" />
        </div>
      </div>
    );
  }

  if (kind === "surface") {
    return (
      <div className="grid aspect-[16/10] w-full grid-cols-5 gap-1.5 bg-[var(--tone-bg-subtle)] p-2.5">
        <div className="col-span-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]" />
        <div className="col-span-3 flex flex-col gap-1.5">
          <div className="flex-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]" />
          <div className="flex-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)]" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/10] w-full items-end gap-1.5 bg-[var(--tone-bg-subtle)] p-2.5">
      <span className="h-full flex-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-ink)]" />
      <span className="h-full flex-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-ink-muted)]" />
      <span className="h-full flex-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-border-strong)]" />
      <span className="h-full flex-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]" />
      <span className="h-full flex-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent)]" />
    </div>
  );
}

const COMPARE_LIGHT_SVG = buildPlateUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <rect width="800" height="500" fill="#f9f9f8"/>
  <rect x="24" y="24" width="752" height="452" rx="18" fill="#ffffff" stroke="#d9d8d2" stroke-width="1.5"/>
  <rect x="24" y="24" width="176" height="452" rx="18" fill="#f3f2ee"/>
  <line x1="200" y1="24" x2="200" y2="476" stroke="#e4e3dd" stroke-width="1.5"/>
  <line x1="200" y1="84" x2="776" y2="84" stroke="#e4e3dd" stroke-width="1.5"/>
  <circle cx="54" cy="54" r="6" fill="#1c1c1a"/>
  <rect x="72" y="48" width="82" height="12" rx="4" fill="#1c1c1a"/>
  <rect x="44" y="108" width="136" height="30" rx="8" fill="#1c1c1a"/>
  <rect x="44" y="150" width="136" height="24" rx="6" fill="#e4e3dd"/>
  <rect x="44" y="186" width="112" height="24" rx="6" fill="#e4e3dd"/>
  <rect x="44" y="222" width="124" height="24" rx="6" fill="#e4e3dd"/>
  <text x="226" y="60" font-family="ui-monospace, monospace" font-size="14" font-weight="600" fill="#1c1c1a">Radix Sand · Light Canvas</text>
  <rect x="652" y="42" width="100" height="26" rx="8" fill="#1c1c1a"/>
  <rect x="226" y="108" width="166" height="96" rx="12" fill="#f9f9f8" stroke="#e4e3dd" stroke-width="1.5"/>
  <rect x="408" y="108" width="166" height="96" rx="12" fill="#f9f9f8" stroke="#e4e3dd" stroke-width="1.5"/>
  <rect x="590" y="108" width="162" height="96" rx="12" fill="#f9f9f8" stroke="#e4e3dd" stroke-width="1.5"/>
  <text x="244" y="142" font-family="ui-monospace, monospace" font-size="13" fill="#6f6e68">P99 Latency</text>
  <text x="244" y="180" font-family="ui-monospace, monospace" font-size="24" font-weight="600" fill="#1c1c1a">24 ms</text>
  <text x="426" y="142" font-family="ui-monospace, monospace" font-size="13" fill="#6f6e68">Contrast</text>
  <text x="426" y="180" font-family="ui-monospace, monospace" font-size="24" font-weight="600" fill="#1c1c1a">15.8 : 1</text>
  <text x="608" y="142" font-family="ui-monospace, monospace" font-size="13" fill="#6f6e68">Bundle</text>
  <text x="608" y="180" font-family="ui-monospace, monospace" font-size="24" font-weight="600" fill="#b8562b">14 KB</text>
  <rect x="226" y="224" width="526" height="226" rx="14" fill="#f9f9f8" stroke="#e4e3dd" stroke-width="1.5"/>
  <path d="M254 396 L326 352 L398 370 L470 302 L542 320 L614 274 L724 288" fill="none" stroke="#1c1c1a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M254 416 L326 392 L398 398 L470 356 L542 368 L614 334 L724 344" fill="none" stroke="#a6a59e" stroke-width="2" stroke-dasharray="5 5"/>
</svg>
`);

const COMPARE_DARK_SVG = buildPlateUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <rect width="800" height="500" fill="#111110"/>
  <rect x="24" y="24" width="752" height="452" rx="18" fill="#171716" stroke="#2c2c29" stroke-width="1.5"/>
  <rect x="24" y="24" width="176" height="452" rx="18" fill="#1c1c1a"/>
  <line x1="200" y1="24" x2="200" y2="476" stroke="#2c2c29" stroke-width="1.5"/>
  <line x1="200" y1="84" x2="776" y2="84" stroke="#2c2c29" stroke-width="1.5"/>
  <circle cx="54" cy="54" r="6" fill="#eeeeec"/>
  <rect x="72" y="48" width="82" height="12" rx="4" fill="#eeeeec"/>
  <rect x="44" y="108" width="136" height="30" rx="8" fill="#eeeeec"/>
  <rect x="44" y="150" width="136" height="24" rx="6" fill="#2c2c29"/>
  <rect x="44" y="186" width="112" height="24" rx="6" fill="#2c2c29"/>
  <rect x="44" y="222" width="124" height="24" rx="6" fill="#2c2c29"/>
  <text x="226" y="60" font-family="ui-monospace, monospace" font-size="14" font-weight="600" fill="#eeeeec">Radix Sand · Dark Canvas</text>
  <rect x="652" y="42" width="100" height="26" rx="8" fill="#eeeeec"/>
  <rect x="226" y="108" width="166" height="96" rx="12" fill="#1c1c1a" stroke="#2c2c29" stroke-width="1.5"/>
  <rect x="408" y="108" width="166" height="96" rx="12" fill="#1c1c1a" stroke="#2c2c29" stroke-width="1.5"/>
  <rect x="590" y="108" width="162" height="96" rx="12" fill="#1c1c1a" stroke="#2c2c29" stroke-width="1.5"/>
  <text x="244" y="142" font-family="ui-monospace, monospace" font-size="13" fill="#9c9b93">P99 Latency</text>
  <text x="244" y="180" font-family="ui-monospace, monospace" font-size="24" font-weight="600" fill="#eeeeec">24 ms</text>
  <text x="426" y="142" font-family="ui-monospace, monospace" font-size="13" fill="#9c9b93">Contrast</text>
  <text x="426" y="180" font-family="ui-monospace, monospace" font-size="24" font-weight="600" fill="#eeeeec">15.8 : 1</text>
  <text x="608" y="142" font-family="ui-monospace, monospace" font-size="13" fill="#9c9b93">Bundle</text>
  <text x="608" y="180" font-family="ui-monospace, monospace" font-size="24" font-weight="600" fill="#d97b4c">14 KB</text>
  <rect x="226" y="224" width="526" height="226" rx="14" fill="#1c1c1a" stroke="#2c2c29" stroke-width="1.5"/>
  <path d="M254 396 L326 352 L398 370 L470 302 L542 320 L614 274 L724 288" fill="none" stroke="#eeeeec" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M254 416 L326 392 L398 398 L470 356 L542 368 L614 334 L724 344" fill="none" stroke="#6f6e68" stroke-width="2" stroke-dasharray="5 5"/>
</svg>
`);

function LightboxDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const plates = React.useMemo(() => buildNeutralLightboxPlates(), []);

  const items: Array<ToneLightboxItem & { kind: "grid" | "surface" | "tokens" }> = [
    {
      kind: "grid",
      src: plates[0],
      alt: t("建筑网格样图", "Architectural grid specimen"),
      title: t("建筑网格", "Spatial Grid"),
    },
    {
      kind: "surface",
      src: plates[1],
      alt: t("中性表面层次样图", "Neutral surface elevation specimen"),
      title: t("中性层次", "Neutral Layers"),
    },
    {
      kind: "tokens",
      src: plates[2],
      alt: t("90/9/1 色阶样图", "90/9/1 token ramp specimen"),
      title: t("色阶", "Token Ramp"),
    },
  ];

  return (
    <div className="w-full max-w-lg space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="flex items-center justify-between gap-2 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <span className="font-medium text-[var(--tone-ink)]">{t("图版画廊", "Gallery")}</span>
        <ToneButton
          size="sm"
          variant="secondary"
          onClick={() => {
            setIndex(0);
            setOpen(true);
          }}
        >
          <Maximize2 className="h-3.5 w-3.5" />
          <span>{t("打开", "Open")}</span>
        </ToneButton>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {items.map((item, idx) => (
          <button
            key={item.title}
            type="button"
            onClick={() => {
              setIndex(idx);
              setOpen(true);
            }}
            className="tone-focus tone-pressable group cursor-pointer overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-left transition-colors hover:border-[var(--tone-border-strong)]"
          >
            <div className="transition-transform duration-[var(--tone-dur-surface)] group-hover:scale-[1.02]">
              <LightboxSpecimenPreview kind={item.kind} />
            </div>
            <div className="truncate border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-2.5 py-2 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
              {item.title}
            </div>
          </button>
        ))}
      </div>

      <ToneLightbox
        open={open}
        onClose={() => setOpen(false)}
        items={items}
        index={index}
        onIndexChange={setIndex}
        loop
        showThumbnails
        allowDownload
        locale={locale}
      />
    </div>
  );
}

function ImageCompareDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [split, setSplit] = React.useState(50);
  const [orientation, setOrientation] = React.useState<"horizontal" | "vertical">("horizontal");

  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          value={orientation}
          onChange={setOrientation}
          ariaLabel={t("分割方向", "Split orientation")}
          options={[
            { value: "horizontal", label: t("水平", "Horizontal") },
            { value: "vertical", label: t("垂直", "Vertical") },
          ]}
        />
        <div className="inline-flex items-center gap-1.5">
          {([25, 50, 75] as const).map((pct) => {
            const active = Math.round(split) === pct;
            return (
              <ToneButton
                key={pct}
                variant="secondary"
                size="xs"
                aria-pressed={active}
                onClick={() => setSplit(pct)}
                className={[
                  "font-mono",
                  active
                    ? "border-[var(--tone-border-hover)] font-semibold text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-secondary)]",
                ].join(" ")}
              >
                {pct}%
              </ToneButton>
            );
          })}
          <span className="tone-tabular ml-1 inline-flex min-w-[3.2ch] justify-end font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            <ToneRollingNumber
              locale={locale}
              value={Math.round(split)}
              decimals={0}
              suffix="%"
              stagger={false}
            />
          </span>
        </div>
      </div>

      <ToneImageCompare
        beforeSrc={COMPARE_LIGHT_SVG}
        afterSrc={COMPARE_DARK_SVG}
        beforeAlt={t("亮色浮层玻璃示意图", "Light Overlay Glass architecture")}
        afterAlt={t("暗色黑曜石玻璃示意图", "Dark Obsidian Glass architecture")}
        beforeLabel={t("亮色浮层玻璃", "Light Glass")}
        afterLabel={t("暗色黑曜石玻璃", "Dark Glass")}
        value={split}
        onValueChange={setSplit}
        orientation={orientation}
        aspectRatio="16 / 10"
        locale={locale}
      />
    </div>
  );
}

function TourDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState(0);
  const stepOneRef = React.useRef<HTMLButtonElement | null>(null);
  const stepTwoRef = React.useRef<HTMLButtonElement | null>(null);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneButton
          ref={stepOneRef}
          variant="secondary"
          size="sm"
          onClick={() => {
            setStep(0);
            setOpen(true);
          }}
        >
          {t("开始导览", "Start Tour")}
        </ToneButton>
        <ToneButton ref={stepTwoRef} variant="ghost" size="sm">
          {t("令牌检查器", "Token Inspector")}
        </ToneButton>
      </div>

      <ToneTour
        open={open}
        onOpenChange={setOpen}
        step={step}
        onStepChange={setStep}
        locale={locale}
        steps={[
          {
            id: "launch",
            target: () => stepOneRef.current,
            title: t("启动交互导览", "Launch Guided Tour"),
            description: t(
              "SVG 镂空遮罩自动追踪目标边界，支持键盘左右箭头切换与 Esc 退出。",
              "SVG cutout scrim tracks the target element with arrow-key stepping and Esc dismiss."
            ),
          },
          {
            id: "inspector",
            target: () => stepTwoRef.current,
            title: t("实时检查语义令牌", "Inspect Live Semantic Tokens"),
            description: t(
              "浮层玻璃导览卡随步骤平滑定位，明暗模式自动保持高对比可读性。",
              "Floating glass step card repositions smoothly with automatic Light/Dark legibility."
            ),
          },
        ]}
      />
    </div>
  );
}

export const OVERLAY_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "dialog",
    name: "Dialog",
    nameZh: "对话框",
    exportName: "ToneDialog",
    category: "overlay",
    registryItem: "dialog",
    keywords: ["modal", "popup", "window", "对话框", "弹窗"],
    code: `import * as React from "react";
import { ToneDialog, ToneDialogAction } from "@/components/ui/dialog";
import { ToneButton } from "@/components/ui/button";
import { ToneInput } from "@/components/ui/input";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="secondary" size="lg" onClick={() => setOpen(true)}>
        Rename board
      </ToneButton>
      <ToneDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Rename Board"
        footer={
          <div className="grid w-full grid-cols-2 gap-2.5">
            <ToneDialogAction tone="secondary" onClick={() => setOpen(false)}>
              Cancel
            </ToneDialogAction>
            <ToneDialogAction tone="primary" onClick={() => setOpen(false)}>
              Save
            </ToneDialogAction>
          </div>
        }
      >
        <ToneInput defaultValue="Spring launch" />
      </ToneDialog>
    </>
  );
}`,
    props: [
      { name: "open", type: "boolean", descriptionZh: "控制显隐。", descriptionEn: "Open state." },
      {
        name: "onClose",
        type: "() => void",
        descriptionZh: "关闭回调。",
        descriptionEn: "Close callback.",
      },
      {
        name: "title",
        type: "string",
        descriptionZh: "对话框标题。",
        descriptionEn: "Dialog title.",
      },
      {
        name: "description",
        type: "string",
        descriptionZh: "对话框辅助说明文案。",
        descriptionEn: "Optional supporting description.",
      },
      {
        name: "ToneDialogAction.tone",
        type: '"primary" | "secondary" | "ghost" | "destructive" | "link" | "accent"',
        defaultValue: '"secondary"',
        descriptionZh: "操作按钮语义变体（委托 ToneButton 的 6 核心语义）。",
        descriptionEn:
          "Dialog action semantic variant (delegates to ToneButton's 6 core variants).",
      },
    ],
    renderDemo: (locale) => <DialogDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-left">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          Rename board
        </div>
        <div className="mt-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          qinghai-b3
        </div>
        <div className="mt-2.5 flex justify-end gap-1.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
          <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-2 py-0.5 text-[var(--tone-ink-muted)]">
            Cancel
          </span>
          <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2 py-0.5 text-[var(--tone-ink-on-primary)]">
            Save
          </span>
        </div>
      </div>
    ),
  },
  {
    slug: "confirm-dialog",
    name: "Confirm Dialog",
    nameZh: "确认对话框",
    exportName: "ToneConfirmDialog",
    category: "overlay",
    registryItem: "confirm-dialog",
    keywords: ["alertdialog", "delete", "destructive", "confirm", "确认弹窗", "删除确认"],
    code: `import * as React from "react";
import { ToneConfirmDialog } from "@/components/ui/confirm-dialog";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="destructive" onClick={() => setOpen(true)}>Revoke</ToneButton>
      <ToneConfirmDialog
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        destructive
        title="Revoke access token?"
      />
    </>
  );
}`,
    props: [
      {
        name: "destructive",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用危险红确认样式。",
        descriptionEn: "Destructive emphasis.",
      },
      {
        name: "onConfirm",
        type: "() => void",
        descriptionZh: "确认回调。",
        descriptionEn: "Confirm handler.",
      },
    ],
    renderDemo: (locale) => <ConfirmDialogDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 rounded-[var(--tone-radius-lg)] border border-[var(--tone-danger)]/35 bg-[var(--tone-bg-surface)] p-3 text-left shadow-[var(--tone-shadow-xs)]">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          Revoke token?
        </div>
        <div className="mt-3 flex justify-end gap-1.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
          <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-2 py-0.5 text-[var(--tone-ink-secondary)]">
            Cancel
          </span>
          <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger)] px-2 py-0.5 text-[var(--tone-ink-on-danger)]">
            Revoke
          </span>
        </div>
      </div>
    ),
  },
  {
    slug: "sheet",
    name: "Sheet",
    nameZh: "抽屉面板",
    exportName: "ToneSheet",
    category: "overlay",
    registryItem: "sheet",
    keywords: ["drawer", "bottom", "side", "snap", "panel", "抽屉", "侧边面板"],
    code: `import * as React from "react";
import { ToneSheet } from "@/components/ui/sheet";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="secondary" onClick={() => setOpen(true)}>Open sheet</ToneButton>
      <ToneSheet open={open} onClose={() => setOpen(false)} side="right" title="Settings">
        Panel content
      </ToneSheet>
    </>
  );
}`,
    props: [
      {
        name: "side",
        type: '"right" | "left" | "bottom"',
        defaultValue: '"right"',
        descriptionZh: "抽屉滑出方向。",
        descriptionEn: "Edge from which sheet enters.",
      },
      {
        name: "description",
        type: "string",
        descriptionZh: "面板副标题说明（对齐 Dialog/Drawer，兼容 subtitle 别名）。",
        descriptionEn: "Panel description copy (aligned with Dialog/Drawer; subtitle alias kept).",
      },
      {
        name: "subtitle",
        type: "string",
        descriptionZh: "兼容旧版副标题属性，推荐优先使用 description。",
        descriptionEn: "Legacy alias for description.",
      },
      {
        name: "snapPoints",
        type: "ReadonlyArray<number>",
        descriptionZh: "底部抽屉吸附高度节点。",
        descriptionEn: "Bottom sheet snap heights.",
      },
    ],
    renderDemo: (locale) => <SheetDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative h-24 w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
        <div className="space-y-1.5 p-2.5 opacity-40">
          <div className="h-2 w-14 rounded-sm bg-[var(--tone-ink)]/30" />
          <div className="h-2 w-10 rounded-sm bg-[var(--tone-ink)]/20" />
        </div>
        <div className="absolute inset-y-0 right-0 flex w-28 flex-col justify-between border-l border-[var(--tone-glass-floating-border)] bg-[var(--tone-glass-floating-bg)] p-2.5 text-left shadow-[var(--tone-shadow-sm)]">
          <div className="flex items-center justify-between text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            <span>Deploy</span>
            <span className="text-[var(--tone-ink-muted)]">×</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-16 rounded-sm bg-[var(--tone-border-strong)]" />
            <div className="flex items-center justify-between">
              <div className="h-2 w-10 rounded-sm bg-[var(--tone-border)]" />
              <Check className="h-3 w-3 text-[var(--tone-success-ink)]" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    slug: "drawer",
    name: "Drawer",
    nameZh: "侧滑抽屉",
    exportName: "ToneDrawer",
    category: "overlay",
    registryItem: "drawer",
    keywords: ["slideover", "panel", "aside", "侧滑", "面板"],
    code: `import * as React from "react";
import { ToneDrawer } from "@/components/ui/drawer";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="secondary" onClick={() => setOpen(true)}>Open drawer</ToneButton>
      <ToneDrawer open={open} onClose={() => setOpen(false)} title="Environment">
        NODE_ENV=production
      </ToneDrawer>
    </>
  );
}`,
    props: [
      {
        name: "title",
        type: "string",
        descriptionZh: "抽屉标题。",
        descriptionEn: "Drawer heading.",
      },
      {
        name: "description",
        type: "string",
        descriptionZh: "副标题。",
        descriptionEn: "Optional description.",
      },
    ],
    renderDemo: (locale) => <DrawerDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative h-24 w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
        <div className="absolute inset-x-0 bottom-0 h-16 rounded-t-[var(--tone-radius-md)] border-t border-[var(--tone-glass-floating-border)] bg-[var(--tone-glass-floating-bg)] px-3 py-2 text-left shadow-[var(--tone-shadow-sm)]">
          <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-[var(--tone-border-strong)]" />
          <div className="flex items-center justify-between text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            <span>Env Vars</span>
            <SlidersHorizontal
              className="h-3.5 w-3.5 text-[var(--tone-accent-ink)]"
              strokeWidth={1.5}
            />
          </div>
          <div className="mt-1.5 h-2 w-24 rounded-sm bg-[var(--tone-border)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "popover",
    name: "Popover",
    nameZh: "气泡卡片",
    exportName: "TonePopover",
    category: "overlay",
    registryItem: "popover",
    keywords: ["floating", "panel", "overlay", "气泡", "浮层"],
    code: `import { TonePopover } from "@/components/ui/popover";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <TonePopover trigger={<ToneButton variant="secondary">Build info</ToneButton>}>
      <div className="text-sm">Branch: main · Commit: dd78bf2</div>
    </TonePopover>
  );
}`,
    props: [
      {
        name: "trigger",
        type: "React.ReactNode",
        descriptionZh: "触发元素。",
        descriptionEn: "Trigger element.",
      },
      {
        name: "side",
        type: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"bottom"',
        descriptionZh: "弹出方向。",
        descriptionEn: "Preferred side.",
      },
    ],
    renderDemo: (locale) => (
      <TonePopover
        locale={locale}
        trigger={
          <ToneButton variant="secondary" className="h-10 px-5">
            {resolveLocaleCopy(locale, "components-overlay", "构建详情", "Build info")}
          </ToneButton>
        }
      >
        <div className="w-60 space-y-2 p-1 text-[length:calc(14px*var(--tone-font-scale,1))]">
          <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            {resolveLocaleCopy(
              locale,
              "components-overlay",
              "场站同步信息",
              "Station sync metadata"
            )}
          </div>
          <div className="flex justify-between text-[var(--tone-ink-muted)]">
            <span>{resolveLocaleCopy(locale, "components-overlay", "场站", "Site")}</span>
            <span className="font-mono text-[var(--tone-ink)]">{ALDER_BRAND.subdomain}</span>
          </div>
          <div className="flex justify-between text-[var(--tone-ink-muted)]">
            <span>{resolveLocaleCopy(locale, "components-overlay", "固件摘要", "Commit")}</span>
            <span className="font-mono text-[var(--tone-ink)]">{ALDER_BRAND.commitHash}</span>
          </div>
          <div className="flex justify-between text-[var(--tone-ink-muted)]">
            <span>{resolveLocaleCopy(locale, "components-overlay", "同步场站", "Stations")}</span>
            <span className="tone-tabular font-medium text-[var(--tone-success-ink)]">
              {resolveLocaleCopy(locale, "components-overlay", "46 座在线", "46 synced")}
            </span>
          </div>
        </div>
      </TonePopover>
    ),
    renderThumbnail: () => (
      <div className="flex flex-col items-center gap-2">
        <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          Inspect
        </span>
        <div className="w-48 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
          <div className="font-medium text-[var(--tone-ink)]">Build info</div>
          <div className="mt-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            main · 3345e84
          </div>
        </div>
      </div>
    ),
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    nameZh: "文字提示",
    exportName: "ToneTooltip",
    category: "overlay",
    registryItem: "tooltip",
    keywords: ["hint", "hover", "shortcut", "提示", "悬浮提示"],
    code: `import { ToneTooltip, ToneTooltipProvider } from "@/components/ui/tooltip";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <ToneTooltipProvider>
      <ToneTooltip content="Copy link" shortcut="⌘C">
        <ToneButton variant="secondary">Hover</ToneButton>
      </ToneTooltip>
    </ToneTooltipProvider>
  );
}`,
    props: [
      {
        name: "content",
        type: "React.ReactNode",
        descriptionZh: "提示内容。",
        descriptionEn: "Tooltip content.",
      },
      {
        name: "shortcut",
        type: "string",
        descriptionZh: "附带快捷键徽标。",
        descriptionEn: "Optional shortcut keycap.",
      },
    ],
    renderDemo: (locale) => (
      <ToneTooltipProvider>
        <div className="flex items-center gap-1.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
          <ToneTooltip
            content={resolveLocaleCopy(locale, "components-overlay", "复制链接", "Copy link")}
            shortcut="⌘C"
          >
            <ToneButton variant="secondary" size="sm">
              <Copy className="h-3.5 w-3.5" />
              <span>{resolveLocaleCopy(locale, "components-overlay", "复制", "Copy")}</span>
            </ToneButton>
          </ToneTooltip>
          <ToneTooltip
            content={resolveLocaleCopy(
              locale,
              "components-overlay",
              "下载资源包",
              "Download bundle"
            )}
            shortcut="⌘D"
          >
            <ToneButton variant="ghost" size="icon" aria-label="Download">
              <Download className="h-4 w-4" />
            </ToneButton>
          </ToneTooltip>
          <ToneTooltip
            content={resolveLocaleCopy(locale, "components-overlay", "偏好设置", "Preferences")}
            shortcut="⌘,"
          >
            <ToneButton variant="ghost" size="icon" aria-label="Settings">
              <Settings className="h-4 w-4" />
            </ToneButton>
          </ToneTooltip>
        </div>
      </ToneTooltipProvider>
    ),
    renderThumbnail: () => (
      <div className="flex flex-col items-center gap-2">
        <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2.5 py-1 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-on-primary)]">
          Copy ⌘C
        </span>
        <ToneButton variant="secondary" size="sm">
          Hover
        </ToneButton>
      </div>
    ),
  },
  {
    slug: "hover-card",
    name: "Hover Card",
    nameZh: "悬浮资料卡",
    exportName: "ToneHoverCard",
    category: "overlay",
    registryItem: "hover-card",
    keywords: ["preview", "profile", "popover", "悬浮卡", "预览卡"],
    code: `import { ToneHoverCard } from "@/components/ui/hover-card";

export function Example() {
  return (
    <ToneHoverCard trigger={<span className="underline">@aldergrid/ops</span>}>
      <div className="text-sm">Alder Grid · v3.4</div>
    </ToneHoverCard>
  );
}`,
    props: [
      {
        name: "trigger",
        type: "React.ReactNode",
        descriptionZh: "触发预览的锚点元素。",
        descriptionEn: "Anchor element.",
      },
      {
        name: "side",
        type: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"bottom"',
        descriptionZh: "弹出方位。",
        descriptionEn: "Preferred side.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
        <div className="flex items-center gap-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
          <span>{resolveLocaleCopy(locale, "components-overlay", "值班团队", "Operated by")}</span>
          <ToneHoverCard
            trigger={
              <button
                type="button"
                className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1 py-0.5 font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)] underline decoration-[var(--tone-border-strong)] underline-offset-4 hover:text-[var(--tone-accent-ink)]"
              >
                {ALDER_BRAND.handle}
              </button>
            }
          >
            <div className="w-60 space-y-1.5 p-1">
              <div className="flex items-center justify-between">
                <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {resolveLocaleCopy(locale, "components-meta", ALDER_BRAND.zh, ALDER_BRAND.en)}
                </span>
                <ToneBadge tone="accent">v3.4</ToneBadge>
              </div>
              <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {resolveLocaleCopy(
                  locale,
                  "components-overlay",
                  "148 座场站 · 98.9% 在线",
                  "148 stations · 98.9% uptime"
                )}
              </div>
            </div>
          </ToneHoverCard>
        </div>
      </div>
    ),
    renderThumbnail: () => (
      <div className="flex flex-col items-center gap-2">
        <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium underline">
          @aldergrid/ops
        </span>
        <div className="w-48 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-left">
          <div className="flex items-center justify-between text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold">
            <span>Alder Grid</span>
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-accent-ink)]">
              v3.4
            </span>
          </div>
          <div className="mt-1.5 h-2 w-24 rounded-sm bg-[var(--tone-border)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "dropdown-menu",
    name: "Dropdown Menu",
    nameZh: "下拉菜单",
    exportName: "ToneDropdownMenu",
    category: "overlay",
    registryItem: "dropdown-menu",
    keywords: ["menu", "actions", "popup", "下拉菜单", "菜单"],
    code: `import { ToneDropdownMenu } from "@/components/ui/dropdown-menu";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <ToneDropdownMenu
      trigger={<ToneButton variant="secondary">Actions</ToneButton>}
      items={[
        { id: "copy", label: "Copy", shortcut: "⌘C" },
        { type: "separator" },
        { id: "delete", label: "Delete", destructive: true },
      ]}
    />
  );
}`,
    props: [
      {
        name: "trigger",
        type: "React.ReactNode",
        descriptionZh: "菜单触发器。",
        descriptionEn: "Menu trigger.",
      },
      {
        name: "items",
        type: "ReadonlyArray<ToneDropdownMenuItem>",
        descriptionZh: "菜单项配置。",
        descriptionEn: "Menu items array.",
      },
    ],
    renderDemo: (locale) => <DropdownMenuDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-48 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-hover)] px-2.5 py-1 font-medium text-[var(--tone-ink)]">
          <span>Copy path</span>
          <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            ⌘C
          </span>
        </div>
        <div className="px-2.5 py-1 text-[var(--tone-danger)]">Delete</div>
      </div>
    ),
  },
  {
    slug: "context-menu",
    name: "Context Menu",
    nameZh: "右键菜单",
    exportName: "ToneContextMenu",
    category: "overlay",
    registryItem: "context-menu",
    keywords: ["right-click", "menu", "popup", "右键菜单"],
    code: `import { ToneContextMenu } from "@/components/ui/context-menu";

export function Example() {
  return (
    <ToneContextMenu
      items={[
        { id: "copy", label: "Copy", shortcut: "⌘C" },
        { id: "delete", label: "Delete", destructive: true },
      ]}
    >
      <div className="rounded-[var(--tone-radius-lg)] border border-dashed border-[var(--tone-border-strong)] p-8 text-sm">Right click here</div>
    </ToneContextMenu>
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneDropdownMenuItem>",
        descriptionZh: "右键菜单项数组。",
        descriptionEn: "Context menu items.",
      },
      {
        name: "children",
        type: "React.ReactNode",
        descriptionZh: "响应右键触发的包裹区域。",
        descriptionEn: "Right-click target region.",
      },
    ],
    renderDemo: (locale) => <ContextMenuDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative flex min-h-[96px] w-52 items-center justify-center rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] py-2">
        <div className="w-40 translate-x-2 translate-y-1 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-1.5 text-left text-[length:calc(14px*var(--tone-font-scale,1))] shadow-[var(--tone-shadow-md)]">
          <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-hover)] px-2 py-1 font-medium text-[var(--tone-ink)]">
            <span>Copy</span>
            <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              ⌘C
            </span>
          </div>
          <div className="px-2 py-1 text-[var(--tone-danger)]">Delete</div>
        </div>
      </div>
    ),
  },
  {
    slug: "command-dialog",
    name: "Command Dialog",
    nameZh: "命令面板",
    exportName: "ToneCommandDialog",
    category: "overlay",
    registryItem: "command-dialog",
    keywords: ["cmdk", "palette", "spotlight", "search", "命令面板", "快捷检索"],
    code: `import * as React from "react";
import { ToneCommandDialog } from "@/components/ui/command-dialog";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="secondary" onClick={() => setOpen(true)}>⌘K</ToneButton>
      <ToneCommandDialog
        open={open}
        onClose={() => setOpen(false)}
        items={[{ id: "new", group: "Actions", label: "New document", shortcut: "⌘N" }]}
      />
    </>
  );
}`,
    props: [
      {
        name: "items",
        type: "ToneCommandItem[]",
        descriptionZh: "可检索命令条目（支持 keywords 隐藏检索词）。",
        descriptionEn: "Searchable command items.",
      },
      { name: "open", type: "boolean", descriptionZh: "控制显隐。", descriptionEn: "Open state." },
    ],
    renderDemo: (locale) => <CommandDialogDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] pb-2 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <span>Search...</span>
          <ToneKbd>⌘K</ToneKbd>
        </div>
        <div className="mt-2 flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-hover)] px-2 py-1 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
          <span>New doc</span>
          <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            ⌘N
          </span>
        </div>
      </div>
    ),
  },
  {
    slug: "shortcut-sheet",
    name: "Shortcut Sheet",
    nameZh: "快捷键速查表",
    exportName: "ToneShortcutSheet",
    category: "overlay",
    registryItem: "patterns",
    keywords: ["hotkeys", "cheatsheet", "keyboard", "快捷键表"],
    code: `import { ToneShortcutProvider, ToneShortcutSheet } from "@/components/tone/patterns";

export function Example() {
  return (
    <ToneShortcutProvider>
      <ToneShortcutSheet
        open
        extraShortcuts={[{ id: "1", keys: "mod+k", label: "Search" }]}
      />
    </ToneShortcutProvider>
  );
}`,
    props: [
      {
        name: "extraShortcuts",
        type: "ReadonlyArray<{ id: string; keys: string; label: string }>",
        descriptionZh: "额外展示的快捷键条目。",
        descriptionEn: "Additional shortcuts to list.",
      },
      {
        name: "open",
        type: "boolean",
        descriptionZh: "受控开关状态。",
        descriptionEn: "Controlled open state.",
      },
    ],
    renderDemo: (locale) => <ShortcutSheetDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-48 space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="flex items-center justify-between">
          <span className="text-[var(--tone-ink-muted)]">Search</span>
          <ToneKbd>⌘K</ToneKbd>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[var(--tone-ink-muted)]">Sidebar</span>
          <ToneKbd>⌘B</ToneKbd>
        </div>
      </div>
    ),
  },
  {
    slug: "lightbox",
    name: "Lightbox",
    nameZh: "媒体灯箱",
    exportName: "ToneLightbox",
    category: "overlay",
    registryItem: "lightbox",
    keywords: ["gallery", "zoom", "preview", "viewer", "media", "图片预览", "灯箱"],
    code: `import * as React from "react";
import { ToneLightbox } from "@/components/ui/lightbox";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="secondary" onClick={() => setOpen(true)}>Inspect</ToneButton>
      <ToneLightbox
        open={open}
        onClose={() => setOpen(false)}
        items={[{ src: "/plates/grid.svg", title: "Optical Grid" }]}
      />
    </>
  );
}`,
    props: [
      {
        name: "open",
        type: "boolean",
        descriptionZh: "控制全屏灯箱显隐。",
        descriptionEn: "Controlled fullscreen open state.",
      },
      {
        name: "onClose",
        type: "() => void",
        descriptionZh: "关闭回调（支持 Esc 与点击遮罩关闭）。",
        descriptionEn: "Close handler invoked on Esc, close button, or backdrop click.",
      },
      {
        name: "items",
        type: "ReadonlyArray<ToneLightboxItem>",
        descriptionZh: "媒体条目数组（含 src、title、caption、thumbnail 等）。",
        descriptionEn: "Media items array with src, title, caption, and optional thumbnail.",
      },
      {
        name: "index",
        type: "number",
        descriptionZh: "受控当前帧索引。",
        descriptionEn: "Controlled active slide index.",
      },
      {
        name: "loop",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "是否支持首尾循环切换。",
        descriptionEn: "Wrap navigation between first and last item.",
      },
      {
        name: "showThumbnails",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "多图时在底部渲染缩略图轨道。",
        descriptionEn: "Render bottom thumbnail rail when multiple items exist.",
      },
      {
        name: "allowDownload",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "悬浮玻璃操控胶囊中显示下载按钮。",
        descriptionEn: "Show download action inside the floating glass capsule.",
      },
    ],
    renderDemo: (locale) => <LightboxDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex h-24 w-48 flex-col items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-primary)] p-2.5 text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)]">
        <div className="h-11 w-32 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)]" />
        <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] bg-current/15 px-3 py-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
          <span>−</span>
          <span>100%</span>
          <span>+</span>
        </div>
      </div>
    ),
  },
  {
    slug: "image-compare",
    name: "Image Compare",
    nameZh: "图像对比滑块",
    exportName: "ToneImageCompare",
    category: "overlay",
    registryItem: "lightbox",
    keywords: ["before-after", "diff", "slider", "split", "compare", "图像对比", "前后对比"],
    wideStage: true,
    code: `import { ToneImageCompare } from "@/components/ui/lightbox";

export function Example() {
  return (
    <ToneImageCompare
      beforeSrc="/plates/light.svg"
      afterSrc="/plates/dark.svg"
      beforeLabel="Light Glass"
      afterLabel="Dark Obsidian"
      defaultValue={50}
    />
  );
}`,
    props: [
      {
        name: "beforeSrc",
        type: "string",
        descriptionZh: "对比前（左侧 / 上侧）图像地址。",
        descriptionEn: "Before image URL (left or top side).",
      },
      {
        name: "afterSrc",
        type: "string",
        descriptionZh: "对比后（右侧 / 下侧）图像地址。",
        descriptionEn: "After image URL (right or bottom side).",
      },
      {
        name: "value",
        type: "number",
        descriptionZh: "受控分割百分比（0–100）。",
        descriptionEn: "Controlled split percentage (0–100).",
      },
      {
        name: "onValueChange",
        type: "(percentage: number) => void",
        descriptionZh: "拖动或键盘方向键调整时的百分比回调。",
        descriptionEn: "Callback fired when split percentage changes.",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        descriptionZh: "滑块分割方向。",
        descriptionEn: "Split divider orientation.",
      },
      {
        name: "aspectRatio",
        type: "string",
        defaultValue: '"16 / 10"',
        descriptionZh: "容器宽高比 CSS 值。",
        descriptionEn: "CSS aspect-ratio applied to the comparison frame.",
      },
    ],
    renderDemo: (locale) => <ImageCompareDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative flex h-20 w-48 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] shadow-[var(--tone-shadow-xs)]">
        <div className="flex w-1/2 items-center justify-center bg-[var(--tone-bg-surface)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
          Light
        </div>
        <div className="flex w-1/2 items-center justify-center bg-[var(--tone-primary)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-on-primary)]">
          Dark
        </div>
        <span className="absolute top-1/2 left-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
          ↔
        </span>
      </div>
    ),
  },
  {
    slug: "tour",
    name: "Tour",
    nameZh: "功能导览",
    exportName: "ToneTour",
    category: "overlay",
    registryItem: "tour",
    keywords: [
      "tour",
      "coachmark",
      "spotlight",
      "onboarding",
      "walkthrough",
      "guide",
      "导览",
      "新手引导",
    ],
    code: `import * as React from "react";
import { ToneTour } from "@/components/ui/tour";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton id="tour-target" onClick={() => setOpen(true)}>Start Tour</ToneButton>
      <ToneTour
        open={open}
        onOpenChange={setOpen}
        steps={[
          { id: "s1", target: "#tour-target", title: "Step 1", description: "Highlight key actions." },
        ]}
      />
    </>
  );
}`,
    props: [
      {
        name: "open",
        type: "boolean",
        descriptionZh: "控制导览浮层开关状态。",
        descriptionEn: "Controls spotlight tour visibility.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        descriptionZh: "开关状态变化回调。",
        descriptionEn: "Open state change handler.",
      },
      {
        name: "steps",
        type: "readonly ToneTourStep[]",
        descriptionZh: "按顺序排列的导览步骤（含 target、title、description）。",
        descriptionEn: "Ordered tour steps with optional target selector or resolver.",
      },
      {
        name: "step",
        type: "number",
        descriptionZh: "受控当前步骤索引（从 0 开始）。",
        descriptionEn: "Controlled 0-based active step index.",
      },
      {
        name: "spotlightPadding",
        type: "number",
        defaultValue: "8",
        descriptionZh: "镂空高亮区四周留白（像素）。",
        descriptionEn: "Padding around the spotlight cutout in pixels.",
      },
    ],
    renderDemo: (locale) => <TourDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="tone-glass-floating flex w-48 flex-col gap-1.5 rounded-[var(--tone-radius-lg)] p-3 text-left">
        <div className="flex items-center justify-between text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <span className="tone-tabular">1 / 3</span>
          <span className="flex gap-1">
            <span className="h-1 w-3 rounded-full bg-[var(--tone-ink)]" />
            <span className="h-1 w-1 rounded-full bg-[var(--tone-border-strong)]" />
            <span className="h-1 w-1 rounded-full bg-[var(--tone-border-strong)]" />
          </span>
        </div>
        <div className="text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {resolveLocaleCopy(locale, "components-overlay", "聚焦引导步骤", "Spotlight Step")}
        </div>
      </div>
    ),
  },
];
