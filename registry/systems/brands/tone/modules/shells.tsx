"use client";

import { GitCompareArrows, Keyboard } from "lucide-react";
import * as React from "react";
import { ToneScrollHeader, useToneIsMobile } from "../primitives";
import { ToneBottomTabBar, type ToneBottomTabItem, ToneMobileHeader } from "./mobile";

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
  /** Optional desktop sidebar slot (e.g. `<ToneSidebarNav />`). Hidden on `< 768px`. */
  sidebar?: React.ReactNode;
  /** Optional desktop sidebar header slot */
  sidebarHeader?: React.ReactNode;
  /** Optional desktop sidebar footer slot */
  sidebarFooter?: React.ReactNode;
  /** Desktop sidebar width in px (default 240; 64 when `sidebarCollapsed`) */
  sidebarWidth?: number;
  /** Render desktop sidebar in compact icon-rail width */
  sidebarCollapsed?: boolean;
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
  /** Mobile bottom tab bar style (default `"floating"`) */
  mobileTabVariant?: "floating" | "bar";
  /** Main content container max-width constraint (default `"xl"` via `--tone-container-xl`) */
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
  /** Apply default page padding tokens to the main content well (default `true`) */
  padded?: boolean;
  /** Force mobile or desktop viewport mode (useful for embedded previews) */
  forceMobile?: boolean;
  /** Use an internal scrollable flex container instead of full-page `min-h-dvh` */
  contained?: boolean;
  locale?: "zh" | "en";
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
  header,
  mobileTitle,
  mobileSubtitle,
  mobileHeaderLeft,
  mobileHeaderRight,
  onMobileBack,
  mobileTabs,
  activeMobileTabId,
  onMobileTabChange,
  mobileTabVariant = "floating",
  maxWidth = "xl",
  padded = true,
  forceMobile,
  contained = false,
  locale,
  className = "",
  mainClassName = "",
  children,
}: ToneAppShellProps) {
  const isMobileViewport = useToneIsMobile(768);
  const isMobile = forceMobile ?? isMobileViewport;
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const hasSidebar = Boolean(sidebar || sidebarHeader || sidebarFooter);
  const hasMobileTabs = Boolean(mobileTabs && mobileTabs.length > 0 && onMobileTabChange);
  const resolvedSidebarW = sidebarCollapsed ? 64 : sidebarWidth;
  const showDesktopSidebar = hasSidebar && forceMobile !== true;
  const showMobileBar = hasMobileTabs && forceMobile !== false;

  const desktopHeaderNode = header ? (
    <ToneScrollHeader scrollTargetRef={contained ? scrollRef : undefined}>
      {header}
    </ToneScrollHeader>
  ) : null;

  const mobileHeaderNode =
    mobileTitle !== undefined ? (
      <ToneMobileHeader
        title={mobileTitle}
        subtitle={mobileSubtitle}
        left={mobileHeaderLeft}
        right={mobileHeaderRight}
        onBack={onMobileBack}
        sticky
        safeTop={!contained}
        locale={locale}
      />
    ) : (
      desktopHeaderNode
    );

  return (
    <div
      data-tone-viewport={isMobile ? "mobile" : "desktop"}
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
      }}
      className={[
        "flex w-full min-w-0 overflow-x-clip",
        contained ? "relative h-full overflow-hidden" : "min-h-dvh",
        className,
      ].join(" ")}
    >
      {showDesktopSidebar && (
        <aside
          style={{
            width: resolvedSidebarW,
            backgroundColor: "var(--tone-bg-sidebar)",
          }}
          className={[
            forceMobile === false ? "flex" : "hidden md:flex",
            contained ? "h-full" : "sticky top-0 h-dvh",
            "z-[var(--tone-z-sticky)] shrink-0 flex-col border-r border-[var(--tone-border)] transition-[width] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
          ].join(" ")}
        >
          {sidebarHeader && (
            <div
              style={{ padding: "var(--tone-space-3)" }}
              className="shrink-0 border-b border-[var(--tone-border-subtle)]"
            >
              {sidebarHeader}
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
        className={[
          "tone-scrollbar relative flex min-w-0 flex-1 flex-col",
          contained ? "min-h-0 overflow-y-auto" : "min-h-dvh",
        ].join(" ")}
      >
        {forceMobile === true ? (
          mobileHeaderNode
        ) : forceMobile === false ? (
          desktopHeaderNode
        ) : (
          <>
            {mobileTitle !== undefined && <div className="md:hidden">{mobileHeaderNode}</div>}
            {desktopHeaderNode && (
              <div className={mobileTitle !== undefined ? "hidden md:block" : undefined}>
                {desktopHeaderNode}
              </div>
            )}
          </>
        )}

        <main
          style={{
            maxWidth: maxWidth === "full" ? undefined : SHELL_CONTAINER_VARS[maxWidth],
            paddingInline: padded ? "var(--tone-page-px)" : undefined,
            paddingTop: padded ? "var(--tone-space-6)" : undefined,
          }}
          className={[
            "mx-auto w-full min-w-0 flex-1",
            padded
              ? showMobileBar
                ? forceMobile === true
                  ? "pb-24"
                  : "pb-24 md:pb-[var(--tone-space-6)]"
                : "pb-[var(--tone-space-6)]"
              : "",
            mainClassName,
          ].join(" ")}
        >
          {children}
        </main>

        {showMobileBar && mobileTabs && onMobileTabChange && (
          <ToneBottomTabBar
            items={mobileTabs}
            activeId={activeMobileTabId ?? mobileTabs[0]?.id ?? ""}
            onChange={onMobileTabChange}
            variant={mobileTabVariant}
            position={contained ? "sticky" : "fixed"}
            locale={locale}
            className={forceMobile === true ? "" : "md:hidden"}
          />
        )}
      </div>
    </div>
  );
}

/* --- 6.2 TonePageHeader --- */

export interface TonePageHeaderProps {
  /** Optional breadcrumb navigation (e.g. `<ToneBreadcrumb items={...} />`) */
  breadcrumb?: React.ReactNode;
  /** Primary page heading styled with `.tone-display-heading` */
  title: React.ReactNode;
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
  status,
  meta,
  actions,
  bordered = true,
  className = "",
}: TonePageHeaderProps) {
  return (
    <div
      style={{
        gap: "var(--tone-space-2)",
        paddingBottom: bordered ? "var(--tone-space-5)" : undefined,
      }}
      className={[
        "flex flex-col",
        bordered ? "border-b border-[var(--tone-border)]" : "",
        className,
      ].join(" ")}
    >
      {breadcrumb && <div className="min-w-0">{breadcrumb}</div>}

      <div
        style={{ gap: "var(--tone-space-3)" }}
        className="flex flex-col sm:flex-row sm:items-start sm:justify-between"
      >
        <div style={{ gap: "var(--tone-space-1)" }} className="flex min-w-0 flex-1 flex-col">
          <div style={{ gap: "var(--tone-gap-inline)" }} className="flex flex-wrap items-center">
            <h1
              style={{ fontSize: "var(--tone-text-2xl)" }}
              className="tone-display-heading min-w-0 text-[var(--tone-ink)]"
            >
              {title}
            </h1>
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
      className={[
        "grid grid-cols-1 gap-[var(--tone-space-4)] md:grid-cols-12 md:gap-[var(--tone-gap-section)]",
        bordered ? "border-t border-[var(--tone-border)]" : "",
        className,
      ].join(" ")}
    >
      <div className="min-w-0 space-y-[var(--tone-space-1-5)] md:col-span-4">
        <div style={{ gap: "var(--tone-gap-inline)" }} className="flex flex-wrap items-center">
          <h2
            style={{ fontSize: "var(--tone-text-base)" }}
            className="font-semibold tracking-[-0.015em] text-[var(--tone-ink)]"
          >
            {title}
          </h2>
          {status && <span className="shrink-0">{status}</span>}
        </div>
        {hint && (
          <p
            style={{ fontSize: "var(--tone-text-xs)" }}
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
