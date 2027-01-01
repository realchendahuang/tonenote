import {
  ToneShortcutProvider,
  ToneShortcutSheet,
} from "@registry/systems/brands/tone/modules/patterns";
import { isImeComposing } from "@registry/systems/brands/tone/modules/runtime";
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
import { deriveToneOklchTheme, type Locale } from "@tonenote/core";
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
import { useHostDarkMode } from "@/components/docs/optical-demo-stage";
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
  const composingRef = React.useRef(false);

  const commitRename = () => {
    if (draft.trim()) setBoardName(draft.trim());
    setOpen(false);
  };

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
            <ToneDialogAction tone="primary" className="w-full" onClick={commitRename}>
              {t("保存", "Save")}
            </ToneDialogAction>
          </div>
        }
      >
        <ToneInput
          locale={locale}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onCompositionEnd={() => {
            composingRef.current = false;
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !composingRef.current && !isImeComposing(e)) {
              e.preventDefault();
              commitRename();
            }
          }}
        />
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
        <ToneBadge tone="neutral">ap-northeast-1</ToneBadge>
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
            <span>{t("所在区域", "Region")}</span>
            <span className="font-mono text-[var(--tone-ink)]">{ALDER_BRAND.region}</span>
          </div>
          <div className="flex justify-between">
            <span>{t("同步服务", "Service")}</span>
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
            {t("环境变量", "Environment variables")}
          </div>
          <div className="mt-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            NODE_ENV · TONE_REGISTRY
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
  const [selected, setSelected] = React.useState("");

  return (
    <div className="flex flex-col items-center gap-2.5">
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
            onSelect: () => setSelected("copy → docs/handbook-v3.md"),
          },
          {
            id: "settings",
            label: t("偏好设置", "Settings"),
            icon: <Settings className="h-3.5 w-3.5" />,
            onSelect: () => setSelected("open → workspace-settings"),
          },
          { type: "separator" },
          {
            id: "delete",
            label: t("删除模块", "Delete module"),
            icon: <Trash2 className="h-3.5 w-3.5" />,
            destructive: true,
            onSelect: () => setSelected("delete → handbook-v3.md"),
          },
        ]}
      />
      {selected ? (
        <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {selected}
        </span>
      ) : null}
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
        <div className="flex h-28 w-72 flex-col items-center justify-center gap-1 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] select-none">
          {last || "src/styles/tone-tokens.css"}
        </div>
      </ToneContextMenu>
    </div>
  );
}

function CommandDialogDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [open, setOpen] = React.useState(false);
  const [lastCmd, setLastCmd] = React.useState("");

  return (
    <div className="flex flex-col items-center gap-2.5 py-6">
      <ToneButton variant="secondary" className="h-10 px-5" onClick={() => setOpen(true)}>
        <Search className="h-3.5 w-3.5" />
        <span>{t("打开命令面板", "Open Command Palette")}</span>
        <ToneKbd variant="plain">⌘K</ToneKbd>
      </ToneButton>
      {lastCmd ? (
        <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {lastCmd}
        </span>
      ) : null}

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
            onSelect: () => setLastCmd("new-doc → docs/new"),
          },
          {
            id: "deploy",
            group: t("操作", "Actions"),
            label: t("部署预览环境", "Deploy preview"),
            hint: "workers",
            shortcut: "⌘⇧D",
            onSelect: () => setLastCmd("deploy → workers preview"),
          },
          {
            id: "tokens",
            group: t("导航", "Navigation"),
            label: "Design Tokens",
            hint: "/guidelines",
            onSelect: () => setLastCmd("navigate → /guidelines"),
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
            group: t("导航", "Navigation"),
          },
          {
            id: "s2",
            keys: "mod+b",
            label: t("折叠侧边栏", "Toggle sidebar"),
            group: t("布局", "Layout"),
          },
          {
            id: "s3",
            keys: "g c",
            label: t("前往组件", "Go to components"),
            group: t("导航", "Navigation"),
          },
        ]}
      />
    </ToneShortcutProvider>
  );
}

const BASE_SAND_THEME = deriveToneOklchTheme({ canvas: "sand" });

function buildPlateUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

function buildNeutralLightboxPlatesFromVars(
  vars: Record<string, string>
): readonly [string, string, string] {
  const bg = vars["--tone-bg"] ?? "currentColor";
  const surface = vars["--tone-bg-surface"] ?? bg;
  const subtle = vars["--tone-bg-subtle"] ?? bg;
  const border = vars["--tone-border"] ?? "currentColor";
  const strong = vars["--tone-border-strong"] ?? border;
  const ink = vars["--tone-ink"] ?? "currentColor";
  const muted = vars["--tone-ink-muted"] ?? ink;
  const accent = vars["--tone-accent"] ?? ink;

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
  <text x="196" y="164" font-family="ui-monospace, monospace" font-size="14" fill="${muted}">Architectural Grid</text>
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
  <text x="190" y="142" font-family="ui-monospace, monospace" font-size="14" fill="${muted}">Surface Elevation</text>
  <text x="190" y="446" font-family="ui-sans-serif, system-ui" font-size="20" font-weight="600" fill="${ink}">Restrained Neutral Layers</text>
  <text x="770" y="446" text-anchor="end" font-family="ui-monospace, monospace" font-size="13" fill="${muted}">Radix Sand</text>
</svg>`);

  const tokensPlate = buildPlateUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" width="960" height="600">
  <rect width="960" height="600" fill="${subtle}"/>
  <rect x="110" y="96" width="740" height="408" rx="20" fill="${surface}" stroke="${border}" stroke-width="1.5"/>
  <text x="150" y="146" font-family="ui-monospace, monospace" font-size="14" fill="${muted}">90 / 9 / 1 Token Ramp</text>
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

const PLATE_TOKEN_NAMES = [
  "--tone-bg",
  "--tone-bg-surface",
  "--tone-bg-subtle",
  "--tone-border",
  "--tone-border-strong",
  "--tone-ink",
  "--tone-ink-muted",
  "--tone-accent",
] as const;

function readLivePlateVars(el: HTMLElement | null, isDark: boolean): Record<string, string> {
  const fallbackVars = isDark ? BASE_SAND_THEME.darkVars : BASE_SAND_THEME.lightVars;
  if (typeof window === "undefined") return fallbackVars;
  const target = el ?? document.documentElement;
  const style = window.getComputedStyle(target);
  const next: Record<string, string> = {};
  for (const name of PLATE_TOKEN_NAMES) {
    next[name] = style.getPropertyValue(name).trim() || fallbackVars[name] || "currentColor";
  }
  return next;
}

function useNeutralLightboxPlates(
  hostRef: React.RefObject<HTMLElement | null>,
  open: boolean
): readonly [string, string, string] {
  const isDark = useHostDarkMode(hostRef);
  const [plates, setPlates] = React.useState<readonly [string, string, string]>(() =>
    buildNeutralLightboxPlatesFromVars(BASE_SAND_THEME.lightVars)
  );

  React.useEffect(() => {
    const sync = () => {
      setPlates(buildNeutralLightboxPlatesFromVars(readLivePlateVars(hostRef.current, isDark)));
    };
    sync();
    if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
    const styleEl = document.getElementById("tone-runtime-theme");
    const observer = new MutationObserver(sync);
    if (styleEl) {
      observer.observe(styleEl, { childList: true, characterData: true, subtree: true });
    }
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "data-tn-mode", "data-tone-mode", "style"],
    });
    return () => observer.disconnect();
  }, [hostRef, isDark, open]);

  return plates;
}

function buildComparePlateSvg(vars: Record<string, string>, label: string): string {
  const bg = vars["--tone-bg"];
  const surface = vars["--tone-bg-surface"];
  const subtle = vars["--tone-bg-subtle"];
  const border = vars["--tone-border"];
  const strong = vars["--tone-border-strong"];
  const ink = vars["--tone-ink"];
  const muted = vars["--tone-ink-muted"];
  const faint = vars["--tone-ink-faint"];
  const accent = vars["--tone-accent"];

  return buildPlateUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <rect width="800" height="500" fill="${bg}"/>
  <rect x="24" y="24" width="752" height="452" rx="18" fill="${surface}" stroke="${strong}" stroke-width="1.5"/>
  <rect x="24" y="24" width="176" height="452" rx="18" fill="${subtle}"/>
  <line x1="200" y1="24" x2="200" y2="476" stroke="${border}" stroke-width="1.5"/>
  <line x1="200" y1="84" x2="776" y2="84" stroke="${border}" stroke-width="1.5"/>
  <circle cx="54" cy="54" r="6" fill="${ink}"/>
  <rect x="72" y="48" width="82" height="12" rx="4" fill="${ink}"/>
  <rect x="44" y="108" width="136" height="30" rx="8" fill="${ink}"/>
  <rect x="44" y="150" width="136" height="24" rx="6" fill="${border}"/>
  <rect x="44" y="186" width="112" height="24" rx="6" fill="${border}"/>
  <rect x="44" y="222" width="124" height="24" rx="6" fill="${border}"/>
  <text x="226" y="60" font-family="ui-monospace, monospace" font-size="14" font-weight="600" fill="${ink}">Radix Sand · ${label}</text>
  <rect x="652" y="42" width="100" height="26" rx="8" fill="${ink}"/>
  <rect x="226" y="108" width="166" height="96" rx="12" fill="${bg}" stroke="${border}" stroke-width="1.5"/>
  <rect x="408" y="108" width="166" height="96" rx="12" fill="${bg}" stroke="${border}" stroke-width="1.5"/>
  <rect x="590" y="108" width="162" height="96" rx="12" fill="${bg}" stroke="${border}" stroke-width="1.5"/>
  <text x="244" y="142" font-family="ui-monospace, monospace" font-size="13" fill="${muted}">P99 Latency</text>
  <text x="244" y="180" font-family="ui-monospace, monospace" font-size="24" font-weight="600" fill="${ink}">24 ms</text>
  <text x="426" y="142" font-family="ui-monospace, monospace" font-size="13" fill="${muted}">Contrast</text>
  <text x="426" y="180" font-family="ui-monospace, monospace" font-size="24" font-weight="600" fill="${ink}">15.8 : 1</text>
  <text x="608" y="142" font-family="ui-monospace, monospace" font-size="13" fill="${muted}">Bundle</text>
  <text x="608" y="180" font-family="ui-monospace, monospace" font-size="24" font-weight="600" fill="${accent}">14 KB</text>
  <rect x="226" y="224" width="526" height="226" rx="14" fill="${bg}" stroke="${border}" stroke-width="1.5"/>
  <path d="M254 396 L326 352 L398 370 L470 302 L542 320 L614 274 L724 288" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M254 416 L326 392 L398 398 L470 356 L542 368 L614 334 L724 344" fill="none" stroke="${faint}" stroke-width="2" stroke-dasharray="5 5"/>
</svg>`);
}

const COMPARE_LIGHT_SVG = buildComparePlateSvg(BASE_SAND_THEME.lightVars, "Light Canvas");
const COMPARE_DARK_SVG = buildComparePlateSvg(BASE_SAND_THEME.darkVars, "Dark Canvas");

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
          <span className="h-6 w-6 rounded-full border border-[var(--tone-accent)] bg-[var(--tone-bg-surface)]" />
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

function LightboxDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const plates = useNeutralLightboxPlates(hostRef, open);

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
    <div
      ref={hostRef}
      className="w-full max-w-lg space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4"
    >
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
            className="tone-focus tone-pressable group cursor-pointer overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-start transition-colors hover:border-[var(--tone-border-strong)]"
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
          <span className="tone-tabular ms-1 inline-flex min-w-[3.2ch] justify-end font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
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
  const treeRef = React.useRef<HTMLButtonElement | null>(null);
  const searchRef = React.useRef<HTMLButtonElement | null>(null);
  const syncRef = React.useRef<HTMLButtonElement | null>(null);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneButton
          ref={treeRef}
          variant="secondary"
          size="sm"
          onClick={() => {
            setStep(0);
            setOpen(true);
          }}
        >
          {t("目录树", "Tree")}
        </ToneButton>
        <ToneButton
          ref={searchRef}
          variant="ghost"
          size="sm"
          onClick={() => {
            setStep(1);
            setOpen(true);
          }}
        >
          {t("检索框", "Search")}
        </ToneButton>
        <ToneButton
          ref={syncRef}
          variant="ghost"
          size="sm"
          onClick={() => {
            setStep(2);
            setOpen(true);
          }}
        >
          {t("同步状态", "Sync")}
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
            id: "tree",
            target: () => treeRef.current,
            title: t("目录树", "Handbook tree"),
            description: t(
              "按模块整理文档层级，支持方向键切换与 Esc 退出。",
              "Organize handbook hierarchy with arrow-key stepping and Esc dismiss."
            ),
          },
          {
            id: "search",
            target: () => searchRef.current,
            title: t("检索框", "Quick search"),
            description: t(
              "输入关键词直达任意标题或段落，快速定位目标文档。",
              "Jump directly to any heading or paragraph across the workspace."
            ),
          },
          {
            id: "sync",
            target: () => syncRef.current,
            title: t("同步状态", "Sync status"),
            description: t(
              "查看当前文档的离线缓存与冲突合并状态。",
              "Inspect offline cache and merge state for the active document."
            ),
          },
        ]}
      />
    </div>
  );
}

function DialogThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const defaultTitle = t("春季发布", "Spring launch");
  const prevDefaultRef = React.useRef(defaultTitle);
  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState(defaultTitle);
  const [draft, setDraft] = React.useState(defaultTitle);
  const composingRef = React.useRef(false);

  React.useEffect(() => {
    const prev = prevDefaultRef.current;
    if (prev !== defaultTitle) {
      setTitle((cur) => (cur === prev ? defaultTitle : cur));
      setDraft((cur) => (cur === prev ? defaultTitle : cur));
      prevDefaultRef.current = defaultTitle;
    }
  }, [defaultTitle]);

  const commit = () => {
    if (draft.trim()) setTitle(draft.trim());
    setOpen(false);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="w-52 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-start">
        <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          {title}
        </div>
        <div className="mt-2.5 flex justify-end">
          <ToneButton
            variant="secondary"
            size="xs"
            onClick={() => {
              setDraft(title);
              setOpen(true);
            }}
          >
            {t("重命名", "Rename")}
          </ToneButton>
        </div>
      </div>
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
            <ToneDialogAction tone="primary" className="w-full" onClick={commit}>
              {t("保存", "Save")}
            </ToneDialogAction>
          </div>
        }
      >
        <ToneInput
          locale={locale}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onCompositionEnd={() => {
            composingRef.current = false;
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !composingRef.current && !isImeComposing(e)) {
              e.preventDefault();
              commit();
            }
          }}
        />
      </ToneDialog>
    </div>
  );
}

function ConfirmDialogThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [open, setOpen] = React.useState(false);
  const [revoked, setRevoked] = React.useState(false);

  return (
    <div className="w-52 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-start">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
          sk_live_•••8a2f
        </span>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <ToneBadge tone={revoked ? "destructive" : "success"} size="sm">
          {revoked ? t("已吊销", "Revoked") : t("有效", "Active")}
        </ToneBadge>
        <ToneButton
          variant={revoked ? "secondary" : "destructive"}
          size="xs"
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

function SheetThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [open, setOpen] = React.useState(true);
  const [verified, setVerified] = React.useState(true);

  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
      <div className="flex h-full items-center p-2.5">
        <ToneButton variant="secondary" size="xs" onClick={() => setOpen(true)}>
          {t("展开", "Open")}
        </ToneButton>
      </div>
      <div
        className={[
          "absolute inset-y-0 end-0 flex w-32 flex-col justify-between border-s border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-start shadow-[var(--tone-shadow-sm)] transition-transform duration-[var(--tone-dur-surface)]",
          open ? "translate-x-0" : "translate-x-full rtl:-translate-x-full",
        ].join(" ")}
      >
        <div className="flex items-center justify-between gap-1">
          <span className="truncate text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            {t("部署上线", "Deploy")}
          </span>
          <button
            type="button"
            aria-label={t("关闭", "Close")}
            onClick={() => setOpen(false)}
            className="tone-focus flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            ×
          </button>
        </div>
        <button
          type="button"
          onClick={() => setVerified((v) => !v)}
          className="tone-focus flex w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
        >
          <span>{verified ? t("已就绪", "Ready") : t("待校验", "Pending")}</span>
          <Check
            className={
              verified
                ? "h-3 w-3 text-[var(--tone-success-ink)]"
                : "h-3 w-3 text-[var(--tone-ink-faint)]"
            }
            strokeWidth={1.5}
          />
        </button>
      </div>
    </div>
  );
}

function DrawerThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [expanded, setExpanded] = React.useState(true);
  const [masked, setMasked] = React.useState(true);

  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
      <div
        className={[
          "absolute inset-x-0 bottom-0 flex h-[76px] flex-col justify-between rounded-t-[var(--tone-radius-md)] border-t border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 pt-1.5 pb-2 text-start shadow-[var(--tone-shadow-sm)] transition-transform duration-[var(--tone-dur-surface)]",
          expanded ? "translate-y-0" : "translate-y-[44px]",
        ].join(" ")}
      >
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className="tone-focus flex w-full cursor-pointer flex-col items-center gap-1 rounded-[var(--tone-radius-sm)]"
        >
          <span className="h-1 w-8 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]" />
          <span className="flex w-full items-center justify-between text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            <span>{t("环境变量", "Env Vars")}</span>
            <SlidersHorizontal
              className="h-3.5 w-3.5 text-[var(--tone-accent-ink)]"
              strokeWidth={1.5}
            />
          </span>
        </button>
        <button
          type="button"
          onClick={() => setMasked((v) => !v)}
          className="tone-focus flex w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))]"
        >
          <span className="text-[var(--tone-ink-secondary)]">NODE_ENV</span>
          <span className="text-[var(--tone-ink-muted)]">{masked ? "••••" : "prod"}</span>
        </button>
      </div>
    </div>
  );
}

function PopoverThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  return (
    <TonePopover
      locale={locale}
      align="center"
      trigger={
        <ToneButton variant="secondary" size="sm">
          {t("构建详情", "Build info")}
        </ToneButton>
      }
    >
      <div className="w-48 space-y-1.5 text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="flex justify-between text-[var(--tone-ink-muted)]">
          <span>{t("分支", "Branch")}</span>
          <span className="font-mono text-[var(--tone-ink)]">main</span>
        </div>
        <div className="flex justify-between text-[var(--tone-ink-muted)]">
          <span>{t("提交", "Commit")}</span>
          <span className="font-mono text-[var(--tone-ink)]">{ALDER_BRAND.commitHash}</span>
        </div>
      </div>
    </TonePopover>
  );
}

function TooltipThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <ToneTooltipProvider>
      <div className="flex items-center gap-1.5">
        <ToneTooltip
          content={copied ? t("已复制", "Copied") : t("复制链接", "Copy link")}
          shortcut="⌘C"
        >
          <ToneButton
            variant="secondary"
            size="sm"
            onClick={() => {
              if (timerRef.current !== null) window.clearTimeout(timerRef.current);
              setCopied(true);
              timerRef.current = window.setTimeout(() => {
                timerRef.current = null;
                setCopied(false);
              }, 1100);
            }}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? t("已复制", "Copied") : t("复制", "Copy")}</span>
          </ToneButton>
        </ToneTooltip>
        <ToneTooltip content={t("偏好设置", "Preferences")} shortcut="⌘,">
          <ToneButton variant="ghost" size="icon-sm" aria-label={t("偏好设置", "Preferences")}>
            <Settings className="h-3.5 w-3.5" />
          </ToneButton>
        </ToneTooltip>
      </div>
    </ToneTooltipProvider>
  );
}

function HoverCardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [open, setOpen] = React.useState(false);

  return (
    <ToneHoverCard
      open={open}
      onOpenChange={setOpen}
      align="center"
      trigger={
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 py-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] underline decoration-[var(--tone-border-strong)] underline-offset-4 hover:text-[var(--tone-accent-ink)]"
        >
          {ALDER_BRAND.handle}
        </button>
      }
    >
      <div className="w-48 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            {t(ALDER_BRAND.zh, ALDER_BRAND.en)}
          </span>
          <ToneBadge tone="accent" size="sm">
            v{ALDER_BRAND.releaseVersion}
          </ToneBadge>
        </div>
        <div className="tone-tabular text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {t("文档同步 · 99.4% 在线", "Doc sync · 99.4% uptime")}
        </div>
      </div>
    </ToneHoverCard>
  );
}

function DropdownMenuThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [picked, setPicked] = React.useState("");

  return (
    <div className="flex flex-col items-center gap-1.5">
      <ToneDropdownMenu
        locale={locale}
        align="start"
        trigger={
          <ToneButton variant="secondary" size="sm">
            <MoreHorizontal className="h-3.5 w-3.5" />
            <span>{picked || t("操作菜单", "Actions")}</span>
          </ToneButton>
        }
        items={[
          {
            id: "copy",
            label: t("复制路径", "Copy path"),
            icon: <Copy className="h-3.5 w-3.5" />,
            shortcut: "⌘C",
            onSelect: () => setPicked(t("已复制", "Copied")),
          },
          {
            id: "settings",
            label: t("偏好设置", "Settings"),
            icon: <Settings className="h-3.5 w-3.5" />,
            onSelect: () => setPicked(t("已打开设置", "Settings")),
          },
          { type: "separator" },
          {
            id: "delete",
            label: t("删除", "Delete"),
            icon: <Trash2 className="h-3.5 w-3.5" />,
            destructive: true,
            onSelect: () => setPicked(t("已删除", "Deleted")),
          },
        ]}
      />
    </div>
  );
}

function ContextMenuThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [last, setLast] = React.useState("");

  const items = [
    {
      id: "copy",
      label: t("复制", "Copy"),
      icon: <Copy className="h-3.5 w-3.5" />,
      shortcut: "⌘C",
      onSelect: () => setLast(t("已复制", "Copied")),
    },
    {
      id: "download",
      label: t("下载", "Download"),
      icon: <Download className="h-3.5 w-3.5" />,
      onSelect: () => setLast(t("已下载", "Downloaded")),
    },
    { type: "separator" as const },
    {
      id: "delete",
      label: t("删除", "Delete"),
      icon: <Trash2 className="h-3.5 w-3.5" />,
      destructive: true,
      onSelect: () => setLast(t("已移至废纸篓", "Trashed")),
    },
  ];

  return (
    <ToneContextMenu locale={locale} items={items}>
      <div className="flex w-48 items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] py-1.5 ps-3 pe-1.5 text-start select-none">
        <span className="truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
          {last || "tokens.css"}
        </span>
        <ToneDropdownMenu
          locale={locale}
          align="end"
          trigger={
            <ToneButton variant="ghost" size="icon-sm" aria-label={t("更多操作", "More actions")}>
              <MoreHorizontal className="h-3.5 w-3.5" />
            </ToneButton>
          }
          items={items}
        />
      </div>
    </ToneContextMenu>
  );
}

function CommandDialogThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const [open, setOpen] = React.useState(false);
  const [picked, setPicked] = React.useState("");

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="tone-focus tone-pressable flex w-48 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-strong)] hover:text-[var(--tone-ink)]"
      >
        <span className="flex min-w-0 items-center gap-1.5 truncate">
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{picked || t("搜索…", "Search...")}</span>
        </span>
        <ToneKbd variant="plain">⌘K</ToneKbd>
      </button>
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
            onSelect: () => setPicked(t("新建文档", "New document")),
          },
          {
            id: "tokens",
            group: t("导航", "Navigation"),
            label: "Design Tokens",
            hint: "/guidelines",
            onSelect: () => setPicked("Design Tokens"),
          },
        ]}
      />
    </>
  );
}

function LightboxThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const plates = useNeutralLightboxPlates(hostRef, open);

  const items: Array<ToneLightboxItem & { kind: "grid" | "surface" | "tokens" }> = [
    { kind: "grid", src: plates[0], alt: t("建筑网格", "Spatial Grid"), title: t("网格", "Grid") },
    {
      kind: "surface",
      src: plates[1],
      alt: t("中性层次", "Neutral Layers"),
      title: t("层次", "Layers"),
    },
    { kind: "tokens", src: plates[2], alt: t("色阶", "Token Ramp"), title: t("色阶", "Ramp") },
  ];

  return (
    <div ref={hostRef} className="grid w-52 grid-cols-3 gap-1.5">
      {items.map((item, idx) => (
        <button
          key={item.kind}
          type="button"
          aria-label={item.alt}
          onClick={() => {
            setIndex(idx);
            setOpen(true);
          }}
          className="tone-focus tone-pressable cursor-pointer overflow-hidden rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] hover:border-[var(--tone-border-strong)]"
        >
          <LightboxSpecimenPreview kind={item.kind} />
        </button>
      ))}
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

function ImageCompareThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-overlay", locale);
  return (
    <div
      data-tone-interactive="true"
      className="w-48 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)]"
    >
      <ToneImageCompare
        beforeSrc={COMPARE_LIGHT_SVG}
        afterSrc={COMPARE_DARK_SVG}
        beforeAlt={t("浅色画布", "Light canvas")}
        afterAlt={t("深色画布", "Dark canvas")}
        defaultValue={50}
        aspectRatio="16 / 9"
        locale={locale}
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
    renderThumbnail: (locale) => <DialogThumb locale={locale} />,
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
    renderThumbnail: (locale) => <ConfirmDialogThumb locale={locale} />,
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
    renderThumbnail: (locale) => <SheetThumb locale={locale} />,
  },
  {
    slug: "drawer",
    name: "Drawer",
    nameZh: "底部抽屉",
    exportName: "ToneDrawer",
    category: "overlay",
    registryItem: "drawer",
    keywords: ["slideover", "bottom", "sheet", "panel", "底部抽屉", "抽屉", "面板"],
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
    renderThumbnail: (locale) => <DrawerThumb locale={locale} />,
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
              "文档同步信息",
              "Document sync metadata"
            )}
          </div>
          <div className="flex justify-between text-[var(--tone-ink-muted)]">
            <span>{resolveLocaleCopy(locale, "components-overlay", "空间", "Space")}</span>
            <span className="font-mono text-[var(--tone-ink)]">{ALDER_BRAND.subdomain}</span>
          </div>
          <div className="flex justify-between text-[var(--tone-ink-muted)]">
            <span>{resolveLocaleCopy(locale, "components-overlay", "版本摘要", "Commit")}</span>
            <span className="font-mono text-[var(--tone-ink)]">{ALDER_BRAND.commitHash}</span>
          </div>
          <div className="flex justify-between text-[var(--tone-ink-muted)]">
            <span>{resolveLocaleCopy(locale, "components-overlay", "状态", "Status")}</span>
            <span className="tone-tabular font-medium text-[var(--tone-success-ink)]">
              {resolveLocaleCopy(locale, "components-overlay", "已同步", "Synced")}
            </span>
          </div>
        </div>
      </TonePopover>
    ),
    renderThumbnail: (locale) => <PopoverThumb locale={locale} />,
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
    renderThumbnail: (locale) => <TooltipThumb locale={locale} />,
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
    <ToneHoverCard trigger={<span className="underline">@tonenote/docs</span>}>
      <div className="text-sm">ToneNote · v3.4</div>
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
          <span>
            {resolveLocaleCopy(locale, "components-overlay", "维护团队", "Maintained by")}
          </span>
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
                <ToneBadge tone="accent">v{ALDER_BRAND.releaseVersion}</ToneBadge>
              </div>
              <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {resolveLocaleCopy(
                  locale,
                  "components-overlay",
                  "文档同步 · 99.4% 在线",
                  "Doc sync · 99.4% uptime"
                )}
              </div>
            </div>
          </ToneHoverCard>
        </div>
      </div>
    ),
    renderThumbnail: (locale) => <HoverCardThumb locale={locale} />,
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
    renderThumbnail: (locale) => <DropdownMenuThumb locale={locale} />,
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
      <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] p-8 text-sm">Right click here</div>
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
    renderThumbnail: (locale) => <ContextMenuThumb locale={locale} />,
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
    renderThumbnail: (locale) => <CommandDialogThumb locale={locale} />,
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
    renderThumbnail: (locale) => (
      <div className="w-48 space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="flex items-center justify-between">
          <span className="text-[var(--tone-ink-muted)]">
            {resolveLocaleCopy(locale, "components-overlay", "搜索", "Search")}
          </span>
          <ToneKbd>⌘K</ToneKbd>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[var(--tone-ink-muted)]">
            {resolveLocaleCopy(locale, "components-overlay", "侧边栏", "Sidebar")}
          </span>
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
    renderThumbnail: (locale) => <LightboxThumb locale={locale} />,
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
    renderThumbnail: (locale) => <ImageCompareThumb locale={locale} />,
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
      <div className="tone-glass-floating flex w-48 flex-col gap-1.5 rounded-[var(--tone-radius-lg)] p-3 text-start">
        <div className="flex items-center justify-between text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <span className="tone-tabular">1 / 3</span>
          <span className="flex gap-1">
            <span className="h-1 w-3 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]" />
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
