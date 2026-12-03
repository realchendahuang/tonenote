import { Link } from "@tanstack/react-router";
import type { ColorMode, SystemSceneId } from "@tonenote/core";
import { ArrowLeft, Monitor, Moon, Smartphone, Sparkles, Sun, Tablet } from "lucide-react";
import * as React from "react";
import { BrandPreviewFrame } from "@/components/brand-preview-frame";
import { useGallery } from "@/state/gallery-store";

type ToneExampleSceneId = "workspace" | "content-or-chat" | "auth-and-settings" | "landing";
type ViewportPreset = "desktop" | "tablet" | "mobile";

const EXAMPLE_SCENES: ReadonlyArray<{
  id: ToneExampleSceneId;
  labelZh: string;
  labelEn: string;
}> = [
  { id: "workspace", labelZh: "后台与表格", labelEn: "Workspace" },
  { id: "content-or-chat", labelZh: "AI 工作台", labelEn: "AI Workbench" },
  { id: "auth-and-settings", labelZh: "登录与设置", labelEn: "Settings" },
  { id: "landing", labelZh: "官网概览", labelEn: "Landing" },
];

const TONE_FONT_IMPORT_URLS = [
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600;700&display=swap",
] as const;

function resolveScene(raw?: string): ToneExampleSceneId {
  if (
    raw === "workspace" ||
    raw === "content-or-chat" ||
    raw === "auth-and-settings" ||
    raw === "landing"
  ) {
    return raw;
  }
  return "workspace";
}

export function ToneExamplesPage({ scene, initialMode }: { scene?: string; initialMode?: string }) {
  const { locale, cjkEnabled, openDeliveryFor } = useGallery();
  const isZh = locale === "zh";
  const activeScene = resolveScene(scene);
  const [mode, setMode] = React.useState<ColorMode>(initialMode === "dark" ? "dark" : "light");
  const [viewport, setViewport] = React.useState<ViewportPreset>("desktop");

  React.useEffect(() => {
    if (initialMode === "dark" || initialMode === "light") {
      setMode(initialMode);
    }
  }, [initialMode]);

  React.useEffect(() => {
    const activeMeta = EXAMPLE_SCENES.find((s) => s.id === activeScene);
    const label = activeMeta ? (isZh ? activeMeta.labelZh : activeMeta.labelEn) : activeScene;
    document.title = isZh ? `Tone UI · ${label} ｜ ToneNote` : `Tone UI · ${label} — ToneNote`;
  }, [activeScene, isZh]);

  const isDark = mode === "dark";
  const iframeSrc = `/${locale}/brands/tone/preview/${activeScene}?mode=${mode}&embed=1&cjk=${cjkEnabled ? "1" : "0"}`;

  return (
    <div
      className={[
        "flex min-h-dvh w-full flex-col transition-colors",
        isDark ? "bg-[#09090b] text-white" : "bg-[#fafafa] text-[#09090b]",
      ].join(" ")}
    >
      {/* Relative Top Studio Bar — Scrolls Naturally Without Blocking Floating Bottom Docks or Tab Bars */}
      <header
        className={[
          "relative z-40 flex h-11 shrink-0 items-center justify-between gap-3 border-b px-3 text-xs sm:px-5",
          isDark
            ? "border-white/10 bg-[#09090b] text-white"
            : "border-black/8 bg-white text-[#09090b]",
        ].join(" ")}
      >
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Link
            to="/$lang/components"
            params={{ lang: locale }}
            className={[
              "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2.5 font-medium transition-colors",
              isDark
                ? "text-white/80 hover:bg-white/10 hover:text-white"
                : "text-black/75 hover:bg-black/5 hover:text-black",
            ].join(" ")}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{isZh ? "组件库" : "Components"}</span>
          </Link>

          <span className={`h-3.5 w-px shrink-0 ${isDark ? "bg-white/15" : "bg-black/10"}`} />

          <nav
            aria-label={isZh ? "场景切换" : "Scene switcher"}
            className="no-scrollbar flex items-center gap-1 overflow-x-auto"
          >
            {EXAMPLE_SCENES.map((item) => {
              const active = item.id === activeScene;
              return (
                <Link
                  key={item.id}
                  to="/$lang/examples/$scene"
                  params={{ lang: locale, scene: item.id }}
                  search={{ mode }}
                  className={[
                    "shrink-0 rounded-full px-2.5 py-1 text-[11.5px] whitespace-nowrap transition-colors",
                    active
                      ? isDark
                        ? "bg-white font-medium text-[#09090b]"
                        : "bg-[#09090b] font-medium text-white"
                      : isDark
                        ? "text-white/65 hover:bg-white/10 hover:text-white"
                        : "text-black/65 hover:bg-black/5 hover:text-black",
                  ].join(" ")}
                >
                  {isZh ? item.labelZh : item.labelEn}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <div className="hidden items-center gap-0.5 sm:flex" role="group" aria-label="Viewport">
            {(
              [
                { id: "desktop", icon: Monitor, label: "Desktop" },
                { id: "tablet", icon: Tablet, label: "768px" },
                { id: "mobile", icon: Smartphone, label: "390px" },
              ] as const
            ).map((vp) => {
              const Icon = vp.icon;
              const active = viewport === vp.id;
              return (
                <button
                  key={vp.id}
                  type="button"
                  onClick={() => setViewport(vp.id)}
                  aria-label={vp.label}
                  title={vp.label}
                  className={[
                    "inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors",
                    active
                      ? isDark
                        ? "bg-white text-[#09090b]"
                        : "bg-[#09090b] text-white"
                      : isDark
                        ? "text-white/60 hover:bg-white/10 hover:text-white"
                        : "text-black/60 hover:bg-black/5 hover:text-black",
                  ].join(" ")}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMode((m) => (m === "dark" ? "light" : "dark"))}
            aria-label={isDark ? "Light mode" : "Dark mode"}
            className={[
              "inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors",
              isDark ? "hover:bg-white/10" : "hover:bg-black/5",
            ].join(" ")}
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => openDeliveryFor("tone", activeScene as SystemSceneId)}
            className={[
              "inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-3 text-[11px] font-medium transition-opacity hover:opacity-85",
              isDark ? "bg-white text-[#09090b]" : "bg-[#09090b] text-white",
            ].join(" ")}
          >
            <Sparkles className="h-3 w-3" />
            <span className="hidden sm:inline">{isZh ? "交付 AI" : "AI"}</span>
          </button>
        </div>
      </header>

      {/* Main Stage */}
      {viewport === "desktop" ? (
        <BrandPreviewFrame
          slug="tone"
          fontImportUrls={TONE_FONT_IMPORT_URLS}
          sceneId={activeScene}
          mode={mode}
          locale={locale}
          cjkEnabled={cjkEnabled}
          contained={false}
          className="min-h-[calc(100dvh-44px)] flex-1"
        />
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
          <div
            className={[
              "max-w-full overflow-hidden border transition-all",
              viewport === "mobile" ? "w-[390px] rounded-[30px]" : "w-[768px] rounded-[22px]",
              isDark
                ? "border-white/14 bg-[#161618] shadow-[0_28px_72px_-24px_rgba(0,0,0,0.65)]"
                : "border-black/12 bg-white shadow-[0_24px_60px_-22px_rgba(0,0,0,0.18)]",
            ].join(" ")}
          >
            <div
              className={[
                "flex items-center justify-between border-b px-4 py-2 font-mono text-[10px]",
                isDark
                  ? "border-white/10 bg-[#121214] text-white/45"
                  : "border-black/8 bg-[#fafafa] text-black/45",
              ].join(" ")}
            >
              <span>Tone UI</span>
              <span>{viewport === "mobile" ? "390px" : "768px"}</span>
            </div>
            <iframe
              key={`${viewport}-${iframeSrc}`}
              src={iframeSrc}
              title={`Tone UI ${activeScene} (${viewport})`}
              className="block h-[760px] max-h-[calc(100dvh-130px)] w-full border-0"
            />
          </div>
        </div>
      )}
    </div>
  );
}
