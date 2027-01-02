"use client";
import { GitCompareArrows, Keyboard, Menu, PanelRight, X } from "lucide-react";
import * as React from "react";
import { toneCn } from "./cn";
import type { ToneLocale } from "./format";
import { ToneScrollHeader } from "./glass";
import { TONE_ICON_STROKE } from "./icons";
import { ToneBottomTabBar, type ToneBottomTabItem, ToneMobileHeader } from "./mobile";
import { TONE_BREAKPOINTS, useToneIsMobile, useToneLocale } from "./runtime";
import { ToneSheet } from "./ui/sheet";

/* Re-export lightweight helper icons used across AI/composite widgets */
export { GitCompareArrows as ToneIconDiff, Keyboard as ToneIconShortcuts };

/* ==========================================================================
 * 6. Standard Page Layout Shells (v11.0)
 *    ToneAppShell, TonePageHeader, ToneSettingsSection
 * ========================================================================== */

/* --- 6.1 ToneAppShell --- */

const SHELL_CONTAINER_VARS: Record<"sm" | "md" | "lg" | "xl", string> = {
  sm: "var(--tone-container-sm)",
  md: "var(--tone-container-md)",
  lg: "var(--tone-container-lg)",
  xl: "var(--tone-container-xl)",
};

export interface ToneAppShellProps {
  /** Optional desktop sidebar slot (e.g. `<ToneSidebarNav />`). On `< 768px`, automatically degrades to a left `ToneSheet` drawer unless `mobileSidebarDrawer={false}`. */
  sidebar?: React.ReactNode;
  /** Optional desktop sidebar header slot */
  sidebarHeader?: React.ReactNode;
  /** Optional desktop sidebar footer slot */
  sidebarFooter?: React.ReactNode;
  /** Desktop sidebar width in px (default 240; 64 when `sidebarCollapsed`) */
  sidebarWidth?: number;
  /** Render desktop sidebar in compact icon-rail width */
  sidebarCollapsed?: boolean;
  /** Automatically expose a mobile left drawer (`ToneSheet`) for the sidebar on `< 768px` (default `true`). */
  mobileSidebarDrawer?: boolean;
  /** Optional controlled open state for the mobile sidebar drawer */
  mobileSidebarOpen?: boolean;
  /** Optional change handler for the mobile sidebar drawer */
  onMobileSidebarOpenChange?: (open: boolean) => void;
  /** Optional title for the mobile sidebar drawer sheet */
  mobileSidebarTitle?: string;
  /** Optional right-hand inspector / detail panel slot (desktop `lg:flex`, mobile right `ToneSheet`) */
  inspector?: React.ReactNode;
  /** Optional heading rendered inside the inspector header */
  inspectorTitle?: string;
  /** Desktop inspector width in px (default `300`) */
  inspectorWidth?: number;
  /** Optional controlled open state for the inspector panel (defaults to `true` on desktop, toggleable on mobile) */
  inspectorOpen?: boolean;
  /** Optional close handler for the inspector panel */
  onInspectorClose?: () => void;
  /** Desktop header content wrapped inside sticky `ToneScrollHeader` */
  header?: React.ReactNode;
  /** Mobile `< 768px` title rendered via `ToneMobileHeader` (falls back to `header` if omitted) */
  mobileTitle?: React.ReactNode;
  /** Mobile `< 768px` subtitle rendered via `ToneMobileHeader` */
  mobileSubtitle?: React.ReactNode;
  /** Mobile `< 768px` header left slot */
  mobileHeaderLeft?: React.ReactNode;
  /** Mobile `< 768px` header right slot */
  mobileHeaderRight?: React.ReactNode;
  /** Mobile `< 768px` header back button handler */
  onMobileBack?: () => void;
  /** Optional mobile `< 768px` bottom tab bar items */
  mobileTabs?: ReadonlyArray<ToneBottomTabItem>;
  /** Active mobile tab id */
  activeMobileTabId?: string;
  /** Mobile tab selection handler */
  onMobileTabChange?: (id: string) => void;
  /** Optional explicit id for `<main>` landmark (used by built-in Skip-to-Content link) */
  mainId?: string;
  /** Semantic element rendered for the main content well (default `"main"`; pass `"div"` in embedded previews) */
  mainAs?: "main" | "div";
  /** Main content container max-width constraint (default `"xl"` via `--tone-container-xl`) */
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
  /** Apply default page padding tokens to the main content well (default `true`) */
  padded?: boolean;
  /** Force mobile or desktop viewport mode (useful for embedded previews) */
  forceMobile?: boolean;
  /** Use an internal scrollable flex container instead of full-page `min-h-dvh` */
  contained?: boolean;
  /** Attach Spatial Navigation View Transition anchor classes (`.tone-vt-persist-header`, `.tone-vt-persist-sidebar`, `.tone-vt-main`); defaults to `!contained` */
  viewTransition?: boolean;
  locale?: ToneLocale;
  className?: string;
  mainClassName?: string;
  children: React.ReactNode;
}

export function ToneAppShell({
  sidebar,
  sidebarHeader,
  sidebarFooter,
  sidebarWidth = 240,
  sidebarCollapsed = false,
  mobileSidebarDrawer = true,
  mobileSidebarOpen: controlledMobileSidebarOpen,
  onMobileSidebarOpenChange,
  mobileSidebarTitle,
  inspector,
  inspectorTitle,
  inspectorWidth = 300,
  inspectorOpen: controlledInspectorOpen,
  onInspectorClose,
  header,
  mobileTitle,
  mobileSubtitle,
  mobileHeaderLeft,
  mobileHeaderRight,
  onMobileBack,
  mobileTabs,
  activeMobileTabId,
  onMobileTabChange,
  mainId: mainIdProp,
  mainAs = "main",
  maxWidth = "xl",
  padded = true,
  forceMobile,
  contained = false,
  viewTransition,
  locale: localeProp,
  className = "",
  mainClassName = "",
  children,
}: ToneAppShellProps) {
  const autoMainId = React.useId();
  const resolvedMainId = mainIdProp ?? `tone-main-${autoMainId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const isMobileViewport = useToneIsMobile(TONE_BREAKPOINTS.md);
  const isCompactInspectorViewport = useToneIsMobile(TONE_BREAKPOINTS.lg);
  const isMobile = forceMobile ?? isMobileViewport;
  const useSheetInspector =
    forceMobile === true || (forceMobile !== false && isCompactInspectorViewport);
  const enableViewTransition = viewTransition ?? !contained;
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const [internalSidebarOpen, setInternalSidebarOpen] = React.useState(false);
  const [internalMobileInspectorOpen, setInternalMobileInspectorOpen] = React.useState(false);

  const isSidebarDrawerControlled = controlledMobileSidebarOpen !== undefined;
  const sidebarDrawerOpen = isSidebarDrawerControlled
    ? controlledMobileSidebarOpen
    : internalSidebarOpen;
  const setSidebarDrawerOpen = React.useCallback(
    (next: boolean) => {
      if (!isSidebarDrawerControlled) setInternalSidebarOpen(next);
      onMobileSidebarOpenChange?.(next);
    },
    [isSidebarDrawerControlled, onMobileSidebarOpenChange]
  );

  const hasSidebar = Boolean(sidebar || sidebarHeader || sidebarFooter);
  const hasInspector = Boolean(inspector);
  const enableMobileSidebarDrawer = hasSidebar && mobileSidebarDrawer && forceMobile !== false;
  const hasMobileTabs = Boolean(mobileTabs && mobileTabs.length > 0 && onMobileTabChange);
  const resolvedSidebarW = sidebarCollapsed ? 64 : sidebarWidth;
  const showDesktopSidebar = hasSidebar && forceMobile !== true;
  const showMobileBar = hasMobileTabs && forceMobile !== false;
  const showDesktopInspectorSlot = hasInspector && !useSheetInspector;
  const desktopInspectorExpanded = showDesktopInspectorSlot && (controlledInspectorOpen ?? true);

  const mobileInspectorOpen =
    controlledInspectorOpen !== undefined
      ? controlledInspectorOpen && useSheetInspector
      : internalMobileInspectorOpen;
  const closeMobileInspector = React.useCallback(() => {
    if (controlledInspectorOpen === undefined) {
      setInternalMobileInspectorOpen(false);
    }
    onInspectorClose?.();
  }, [controlledInspectorOpen, onInspectorClose]);

  const mobileMenuTrigger = enableMobileSidebarDrawer ? (
    <button
      type="button"
      aria-label={isZh ? "打开导航菜单" : "Open navigation menu"}
      aria-expanded={sidebarDrawerOpen}
      onClick={() => setSidebarDrawerOpen(true)}
      className="tone-focus tone-tap-highlight-none tone-pressable tone-press-icon inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
    >
      <Menu size={18} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    </button>
  ) : null;

  const sheetInspectorTrigger =
    hasInspector && useSheetInspector ? (
      <button
        type="button"
        aria-label={inspectorTitle ?? (isZh ? "打开检查器面板" : "Open inspector panel")}
        aria-expanded={mobileInspectorOpen}
        onClick={() => {
          if (controlledInspectorOpen === undefined) {
            setInternalMobileInspectorOpen(true);
          } else if (onInspectorClose && mobileInspectorOpen) {
            onInspectorClose();
          }
        }}
        className={toneCn(
          "tone-focus tone-tap-highlight-none tone-pressable tone-press-icon inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
          controlledInspectorOpen !== undefined && !onInspectorClose && "hidden"
        )}
      >
        <PanelRight size={17} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      </button>
    ) : null;

  const vtHeaderClass = enableViewTransition ? "tone-vt-persist-header" : "";

  const desktopHeaderNode =
    header || sheetInspectorTrigger ? (
      <ToneScrollHeader
        scrollTargetRef={contained ? scrollRef : undefined}
        progressiveBlur
        borderedAtRest
        className={vtHeaderClass}
      >
        <div
          className={[
            "flex min-h-12 w-full min-w-0 items-center justify-between gap-2 py-1.5",
            sheetInspectorTrigger ? "ps-4 pe-2 sm:ps-5" : "px-4 sm:px-5",
          ].join(" ")}
        >
          <div className="min-w-0 flex-1">{header}</div>
          {sheetInspectorTrigger}
        </div>
      </ToneScrollHeader>
    ) : null;

  const resolvedMobileHeaderLeft =
    mobileHeaderLeft !== undefined
      ? mobileHeaderLeft
      : onMobileBack
        ? undefined
        : mobileMenuTrigger;
  const resolvedMobileHeaderRight =
    mobileHeaderRight !== undefined ? mobileHeaderRight : sheetInspectorTrigger;

  const mobileHeaderNode =
    mobileTitle !== undefined ? (
      <ToneMobileHeader
        title={mobileTitle}
        subtitle={mobileSubtitle}
        left={resolvedMobileHeaderLeft}
        right={resolvedMobileHeaderRight}
        onBack={onMobileBack}
        sticky
        safeTop={!contained}
        persistViewTransition={enableViewTransition}
        locale={locale}
      />
    ) : enableMobileSidebarDrawer || sheetInspectorTrigger ? (
      <ToneScrollHeader
        scrollTargetRef={contained ? scrollRef : undefined}
        progressiveBlur
        borderedAtRest
        className={vtHeaderClass}
      >
        <div
          className={[
            "flex min-h-12 w-full min-w-0 items-center justify-between gap-2 py-1",
            mobileMenuTrigger ? "ps-2" : "ps-4",
            sheetInspectorTrigger ? "pe-2" : "pe-4",
          ].join(" ")}
        >
          {mobileMenuTrigger}
          <div className="min-w-0 flex-1">{header}</div>
          {sheetInspectorTrigger}
        </div>
      </ToneScrollHeader>
    ) : (
      desktopHeaderNode
    );

  const activeHeaderNode = isMobile ? mobileHeaderNode : desktopHeaderNode;
  const MainTag = mainAs;

  return (
    <div
      data-tone-viewport={isMobile ? "mobile" : "desktop"}
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
      }}
      className={toneCn(
        "flex w-full min-w-0 overflow-x-clip",
        contained ? "relative h-full overflow-hidden" : "min-h-dvh",
        className
      )}
    >
      {/* Accessible Skip-to-Content Landmark Link */}
      <a
        href={`#${resolvedMainId}`}
        className="tone-focus sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[var(--tone-z-toast)] focus:rounded-[var(--tone-radius-md)] focus:bg-[var(--tone-primary)] focus:px-3 focus:py-1.5 focus:text-[length:var(--tone-text-sm)] focus:font-medium focus:text-[var(--tone-ink-on-primary)] focus:shadow-[var(--tone-shadow-md)]"
      >
        {isZh ? "跳至主内容" : "Skip to main content"}
      </a>

      {showDesktopSidebar && (
        <aside
          style={{
            width: resolvedSidebarW,
            backgroundColor: "var(--tone-bg-surface)",
          }}
          className={toneCn(
            forceMobile === false ? "flex" : "hidden md:flex",
            contained ? "h-full" : "sticky top-0 h-dvh",
            enableViewTransition ? "tone-vt-persist-sidebar" : "",
            "z-[var(--tone-z-sticky)] shrink-0 flex-col overflow-x-clip border-e border-[var(--tone-rail)] transition-[width] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] motion-reduce:transition-none [[data-tone-motion=instant]_&]:transition-none"
          )}
        >
          {sidebarHeader && (
            <div className="flex min-h-12 shrink-0 items-center border-b border-[var(--tone-border-subtle)] px-4 py-1.5">
              <div className="min-w-0 flex-1">{sidebarHeader}</div>
            </div>
          )}
          <div
            style={{ padding: "var(--tone-space-3)" }}
            className="tone-scrollbar min-h-0 flex-1 overflow-y-auto"
          >
            {sidebar}
          </div>
          {sidebarFooter && (
            <div
              style={{ padding: "var(--tone-space-3)" }}
              className="shrink-0 border-t border-[var(--tone-border-subtle)]"
            >
              {sidebarFooter}
            </div>
          )}
        </aside>
      )}

      <div
        ref={scrollRef}
        className={toneCn(
          "tone-scrollbar relative flex min-w-0 flex-1 flex-col",
          contained ? "min-h-0 overflow-y-auto" : "min-h-dvh"
        )}
      >
        {activeHeaderNode}

        <MainTag
          id={resolvedMainId}
          tabIndex={-1}
          style={{
            maxWidth: maxWidth === "full" ? undefined : SHELL_CONTAINER_VARS[maxWidth],
            paddingLeft: padded
              ? contained
                ? "var(--tone-page-px)"
                : "max(var(--tone-page-px), var(--tone-safe-left))"
              : undefined,
            paddingRight: padded
              ? contained
                ? "var(--tone-page-px)"
                : "max(var(--tone-page-px), var(--tone-safe-right))"
              : undefined,
            paddingTop: padded ? "var(--tone-space-6)" : undefined,
          }}
          className={toneCn(
            "tone-container @container mx-auto w-full min-w-0 flex-1 outline-none focus-visible:shadow-[var(--tone-shadow-focus)]",
            enableViewTransition ? "tone-vt-main" : "",
            padded
              ? showMobileBar
                ? forceMobile === true
                  ? "pb-[calc(var(--tone-mobile-tabbar-h)+var(--tone-safe-bottom)+1.5rem)]"
                  : "pb-[calc(var(--tone-mobile-tabbar-h)+var(--tone-safe-bottom)+1.5rem)] md:pb-[var(--tone-space-6)]"
                : "pb-[var(--tone-space-6)]"
              : showMobileBar
                ? forceMobile === true
                  ? "pb-[calc(var(--tone-mobile-tabbar-h)+var(--tone-safe-bottom)+0.75rem)]"
                  : "pb-[calc(var(--tone-mobile-tabbar-h)+var(--tone-safe-bottom)+0.75rem)] md:pb-0"
                : "",
            mainClassName
          )}
        >
          {children}
        </MainTag>

        {showMobileBar && mobileTabs && onMobileTabChange && (
          <ToneBottomTabBar
            items={mobileTabs}
            activeId={activeMobileTabId ?? mobileTabs[0]?.id ?? ""}
            onChange={onMobileTabChange}
            position={contained ? "sticky" : "fixed"}
            persistViewTransition={enableViewTransition}
            locale={locale}
            className={forceMobile === true ? "" : "md:hidden"}
          />
        )}
      </div>

      {/* Optional Right Inspector Panel (Desktop) with smooth width/opacity transition */}
      {showDesktopInspectorSlot && (
        <aside
          aria-label={inspectorTitle ?? (isZh ? "检查器" : "Inspector")}
          aria-hidden={!desktopInspectorExpanded || undefined}
          inert={!desktopInspectorExpanded || undefined}
          data-open={desktopInspectorExpanded ? "true" : "false"}
          style={{
            width: desktopInspectorExpanded ? inspectorWidth : 0,
            backgroundColor: "var(--tone-bg-surface)",
          }}
          className={toneCn(
            forceMobile === false ? "flex" : "hidden lg:flex",
            contained ? "h-full" : "sticky top-0 h-dvh",
            "z-[var(--tone-z-sticky)] shrink-0 flex-col overflow-hidden transition-[width,opacity] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] motion-reduce:transition-none [[data-tone-motion=instant]_&]:transition-none",
            desktopInspectorExpanded
              ? "border-s border-[var(--tone-rail)] opacity-100"
              : "pointer-events-none border-s-0 opacity-0"
          )}
        >
          <div style={{ width: inspectorWidth }} className="flex h-full min-h-0 flex-col">
            {(inspectorTitle || onInspectorClose) && (
              <div className="flex min-h-12 shrink-0 items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-1.5">
                <span className="truncate text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
                  {inspectorTitle}
                </span>
                {onInspectorClose && (
                  <button
                    type="button"
                    aria-label={isZh ? "关闭检查器" : "Close inspector"}
                    onClick={onInspectorClose}
                    className="tone-focus tone-touch-target tone-pressable tone-press-icon inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                )}
              </div>
            )}
            <div
              style={{ padding: "var(--tone-space-4)" }}
              className="tone-scrollbar min-h-0 flex-1 overflow-y-auto"
            >
              {inspector}
            </div>
          </div>
        </aside>
      )}

      {/* Mobile Sidebar Left Sheet Fallback */}
      {enableMobileSidebarDrawer && (
        <ToneSheet
          open={sidebarDrawerOpen}
          onClose={() => setSidebarDrawerOpen(false)}
          side="left"
          title={mobileSidebarTitle}
          contained={contained}
          locale={locale}
        >
          <div className="flex h-full flex-col gap-3">
            {sidebarHeader && (
              <div className="shrink-0 border-b border-[var(--tone-border-subtle)] pb-3">
                {sidebarHeader}
              </div>
            )}
            <div className="min-h-0 flex-1">{sidebar}</div>
            {sidebarFooter && (
              <div className="shrink-0 border-t border-[var(--tone-border-subtle)] pt-3">
                {sidebarFooter}
              </div>
            )}
          </div>
        </ToneSheet>
      )}

      {/* Compact (< 1024px) Inspector Right Sheet Fallback */}
      {hasInspector && useSheetInspector && (
        <ToneSheet
          open={mobileInspectorOpen}
          onClose={closeMobileInspector}
          side="right"
          title={inspectorTitle}
          contained={contained}
          locale={locale}
        >
          {inspector}
        </ToneSheet>
      )}
    </div>
  );
}

/* --- 6.2 TonePageHeader --- */

export interface TonePageHeaderProps {
  /** Optional breadcrumb navigation (e.g. `<ToneBreadcrumb items={...} />`) */
  breadcrumb?: React.ReactNode;
  /** Primary page heading styled with `.tone-display-heading` */
  title: React.ReactNode;
  /** Semantic heading level for the title (default `"h1"`; pass `"h2"` or `"h3"` in embedded previews) */
  headingAs?: "h1" | "h2" | "h3";
  /** Optional concise status indicator or badge rendered next to the title */
  status?: React.ReactNode;
  /** Optional concise business metadata (counts, environment, timestamps) */
  meta?: React.ReactNode;
  /** Responsive action bar aligned right on desktop and wrapped cleanly on mobile */
  actions?: React.ReactNode;
  /** Render a hairline bottom border below the header (default `true`) */
  bordered?: boolean;
  className?: string;
}

export function TonePageHeader({
  breadcrumb,
  title,
  headingAs = "h1",
  status,
  meta,
  actions,
  bordered = true,
  className = "",
}: TonePageHeaderProps) {
  const HeadingTag = headingAs;
  return (
    <div
      style={{
        gap: "var(--tone-space-2)",
        paddingBottom: bordered ? "var(--tone-space-5)" : undefined,
      }}
      className={toneCn(
        "flex flex-col",
        bordered && "border-b border-[var(--tone-border)]",
        className
      )}
    >
      {breadcrumb && <div className="min-w-0">{breadcrumb}</div>}

      <div
        style={{ gap: "var(--tone-space-3)" }}
        className="flex flex-col sm:flex-row sm:items-start sm:justify-between"
      >
        <div style={{ gap: "var(--tone-space-1)" }} className="flex min-w-0 flex-1 flex-col">
          <div style={{ gap: "var(--tone-gap-inline)" }} className="flex flex-wrap items-center">
            <HeadingTag
              style={{ fontSize: "var(--tone-text-2xl)" }}
              className="tone-display-heading min-w-0 text-[var(--tone-ink)]"
            >
              {title}
            </HeadingTag>
            {status && <span className="shrink-0">{status}</span>}
          </div>
          {meta && (
            <div
              style={{ fontSize: "var(--tone-text-sm)", gap: "var(--tone-space-3)" }}
              className="tone-tabular flex flex-wrap items-center text-[var(--tone-ink-muted)]"
            >
              {meta}
            </div>
          )}
        </div>

        {actions && (
          <div
            style={{ gap: "var(--tone-space-2)" }}
            className="flex shrink-0 flex-wrap items-center"
          >
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}

/* --- 6.3 ToneSettingsSection --- */

export interface ToneSettingsSectionProps {
  /** Group heading rendered on the left column (desktop) or top (mobile) */
  title: React.ReactNode;
  /** Optional concise operational hint or policy summary */
  hint?: React.ReactNode;
  /** Optional status pill or metadata next to the section title */
  status?: React.ReactNode;
  /** Optional footer bar inside the card surface (e.g. save action + updated time) */
  footer?: React.ReactNode;
  /** Wrap children in the default `.tone-card` surface (default `true`) */
  surface?: boolean;
  /** Render a top hairline divider above the section (default `false`) */
  bordered?: boolean;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

export function ToneSettingsSection({
  title,
  hint,
  status,
  footer,
  surface = true,
  bordered = false,
  className = "",
  contentClassName = "",
  children,
}: ToneSettingsSectionProps) {
  return (
    <section
      style={{
        paddingTop: bordered ? "var(--tone-gap-section)" : undefined,
      }}
      className={toneCn(
        "grid grid-cols-1 gap-[var(--tone-space-4)] md:grid-cols-12 md:gap-[var(--tone-gap-section)]",
        bordered && "border-t border-[var(--tone-border)]",
        className
      )}
    >
      <div className="min-w-0 space-y-[var(--tone-space-1-5)] md:col-span-4">
        <div style={{ gap: "var(--tone-gap-inline)" }} className="flex flex-wrap items-center">
          <h2
            style={{ fontSize: "var(--tone-text-base)" }}
            className="font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
          >
            {title}
          </h2>
          {status && <span className="shrink-0">{status}</span>}
        </div>
        {hint && (
          <p
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="tone-wrap-phrase leading-relaxed text-[var(--tone-ink-muted)]"
          >
            {hint}
          </p>
        )}
      </div>

      <div className="min-w-0 md:col-span-8">
        {surface ? (
          <div className="tone-card overflow-hidden">
            <div style={{ padding: "var(--tone-card-p)" }} className={contentClassName}>
              {children}
            </div>
            {footer && (
              <div
                style={{
                  paddingInline: "var(--tone-card-p)",
                  paddingBlock: "var(--tone-space-3)",
                  gap: "var(--tone-space-3)",
                }}
                className="flex flex-wrap items-center justify-between border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]"
              >
                {footer}
              </div>
            )}
          </div>
        ) : (
          <div className={contentClassName}>{children}</div>
        )}
      </div>
    </section>
  );
}
