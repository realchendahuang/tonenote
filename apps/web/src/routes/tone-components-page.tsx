import { Link } from "@tanstack/react-router";
import { appendCjkRulesToCss, scopeSystemCss } from "@tonenote/core";
import { ArrowUpRight, Moon, Search, Sparkles, Sun } from "lucide-react";
import * as React from "react";
import { injectBrandFonts } from "@/components/brand-preview-frame";
import { useGallery } from "@/state/gallery-store";
import rawToneTokensCss from "@registry/systems/brands/tone/tokens.css?raw";

const LazyToneShowcase = React.lazy(() => import("@registry/systems/brands/tone/showcase"));

const TONE_FONT_IMPORT_URLS = [
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600;700&display=swap",
] as const;

function openCommandPalette() {
  window.dispatchEvent(
    new KeyboardEvent("keydown", {
      key: "k",
      metaKey: true,
      bubbles: true,
    })
  );
}

export function ToneComponentsPage() {
  const { locale, openDeliveryFor } = useGallery();
  const isZh = locale === "zh";
  const [mode, setMode] = React.useState<"light" | "dark">("light");
  const [fontSize, setFontSize] = React.useState<"13" | "14" | "15" | "16">("14");
  const [density, setDensity] = React.useState<"comfortable" | "compact">("comfortable");

  const scopedCss = React.useMemo(
    () => scopeSystemCss(appendCjkRulesToCss(rawToneTokensCss, true), "tone"),
    []
  );

  React.useEffect(() => {
    injectBrandFonts(TONE_FONT_IMPORT_URLS);
    document.title = isZh ? "Tone UI 组件库 ｜ ToneNote" : "Tone UI Components — ToneNote";
  }, [isZh]);

  return (
    <div className="space-y-4">
      <style dangerouslySetInnerHTML={{ __html: scopedCss }} />

      {/* Compact Single-Row Workbench Controls (Never Competes with AppShell Header) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <h1 className="text-sm font-medium tracking-[-0.015em] text-[var(--gallery-ink)]">
            {isZh ? "Tone UI · 组件库" : "Tone UI · Components"}
          </h1>
          <span className="rounded-full bg-[var(--gallery-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--gallery-muted)]">
            75+
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label={isZh ? "界面字号" : "UI font size"}
            className="hidden items-center rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-bg)] p-0.5 sm:inline-flex"
          >
            {(["13", "14", "15", "16"] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
                className={[
                  "cursor-pointer rounded-full px-2 py-0.5 font-mono text-[11px] transition-colors",
                  fontSize === sz
                    ? "bg-[var(--gallery-ink)] font-medium text-[var(--gallery-surface)]"
                    : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]",
                ].join(" ")}
              >
                {sz}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setDensity((d) => (d === "comfortable" ? "compact" : "comfortable"))}
            className="hidden h-7 cursor-pointer items-center rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-2.5 text-[11px] font-medium text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)] sm:inline-flex"
          >
            {density === "compact"
              ? isZh
                ? "紧凑密度"
                : "Compact"
              : isZh
                ? "舒展密度"
                : "Comfortable"}
          </button>

          <button
            type="button"
            onClick={() => setMode((m) => (m === "dark" ? "light" : "dark"))}
            aria-label={mode === "dark" ? "Light mode" : "Dark mode"}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-bg)] text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
          >
            {mode === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={openCommandPalette}
            className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-2.5 text-[11px] font-medium text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
          >
            <Search className="h-3 w-3" />
            <span>{isZh ? "指令" : "Search"}</span>
            <kbd className="font-mono text-[10px] opacity-70">⌘K</kbd>
          </button>

          <Link
            to="/$lang/examples/$scene"
            params={{ lang: locale, scene: "workspace" }}
            className="inline-flex h-7 items-center gap-1 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-2.5 text-[11px] font-medium text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
          >
            <span>{isZh ? "场景" : "Examples"}</span>
            <ArrowUpRight className="h-3 w-3" />
          </Link>

          <button
            type="button"
            onClick={() => openDeliveryFor("tone", "primitives")}
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full bg-[var(--gallery-ink)] px-3 text-[11px] font-medium text-[var(--gallery-surface)] transition-opacity hover:opacity-85"
          >
            <Sparkles className="h-3 w-3" />
            <span>{isZh ? "交付 AI" : "Use with AI"}</span>
          </button>
        </div>
      </div>

      {/* Isolated Scoped Showcase Stage (showHeader={false} eliminates double sticky header & bottom HUD collisions) */}
      <div
        data-tn-brand="tone"
        data-tn-mode={mode}
        className={[
          mode === "dark" ? "dark" : "",
          "tn-prose-cjk overflow-hidden rounded-[20px] border border-[var(--gallery-border)] shadow-[0_12px_40px_-20px_rgba(9,9,11,0.12)]",
        ].join(" ")}
      >
        <div data-tone-font-size={fontSize} data-tone-density={density}>
          <React.Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center font-mono text-xs text-[var(--gallery-muted)]">
                Tone UI
              </div>
            }
          >
            <LazyToneShowcase locale={locale} showHeader={false} />
          </React.Suspense>
        </div>
      </div>
    </div>
  );
}
