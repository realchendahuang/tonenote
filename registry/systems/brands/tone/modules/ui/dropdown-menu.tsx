"use client";

import { Menu } from "@base-ui/react/menu";
import { Check, ChevronRight } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneGlassSurfaceContext } from "../glass";
import { resolveBaseUiButtonTrigger, useToneBasePortal } from "../portal";
import { ToneKbd } from "./kbd";

export interface ToneDropdownMenuRadioOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  disabled?: boolean;
}

export interface ToneDropdownMenuItem {
  type?: "item" | "separator" | "label" | "submenu" | "checkbox" | "radio-group";
  id?: string;
  label?: string;
  icon?: React.ReactNode;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  /** For `type: "checkbox"` items. */
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** For `type: "radio-group"` items. */
  value?: string;
  onValueChange?: (value: string) => void;
  options?: ReadonlyArray<ToneDropdownMenuRadioOption>;
  onSelect?: () => void;
  children?: ReadonlyArray<ToneDropdownMenuItem>;
}

export function renderToneBaseMenuItems(
  items: ReadonlyArray<ToneDropdownMenuItem>,
  portal: ReturnType<typeof useToneBasePortal>,
  insideGlass: boolean
): React.ReactNode {
  return items.map((item, idx) => {
    if (item.type === "separator") {
      return (
        <Menu.Separator
          key={item.id ?? `sep-${idx}`}
          className="my-1 h-px bg-[var(--tone-border)]"
        />
      );
    }
    if (item.type === "label") {
      return (
        <div
          key={item.id ?? `lbl-${idx}`}
          className="px-2.5 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]"
        >
          {item.label}
        </div>
      );
    }
    if (item.type === "checkbox") {
      return (
        <Menu.CheckboxItem
          key={item.id ?? `chk-${idx}`}
          checked={Boolean(item.checked)}
          disabled={item.disabled}
          onCheckedChange={(next) => {
            if (item.disabled) return;
            item.onCheckedChange?.(next);
            item.onSelect?.();
          }}
          className={toneCn(
            "tone-focus flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] outline-none transition-colors data-[highlighted]:bg-[var(--tone-bg-hover)]",
            item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
          )}
        >
          <span className="flex min-w-0 items-center gap-2">
            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]">
              <Menu.CheckboxItemIndicator className="inline-flex items-center justify-center">
                <Check size={11} strokeWidth={2.2} absoluteStrokeWidth />
              </Menu.CheckboxItemIndicator>
            </span>
            {item.icon && <span className="shrink-0 opacity-75">{item.icon}</span>}
            <span className="truncate">{item.label}</span>
          </span>
          {item.shortcut && <ToneKbd>{item.shortcut}</ToneKbd>}
        </Menu.CheckboxItem>
      );
    }
    if (item.type === "radio-group" && item.options && item.options.length > 0) {
      return (
        <Menu.Group key={item.id ?? `rg-${idx}`}>
          {item.label && (
            <Menu.GroupLabel className="px-2.5 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]">
              {item.label}
            </Menu.GroupLabel>
          )}
          <Menu.RadioGroup
            value={item.value}
            onValueChange={(next) => {
              if (typeof next === "string") item.onValueChange?.(next);
            }}
          >
            {item.options.map((opt) => (
              <Menu.RadioItem
                key={opt.value}
                value={opt.value}
                disabled={Boolean(item.disabled || opt.disabled)}
                className={toneCn(
                  "tone-focus flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] outline-none transition-colors data-[highlighted]:bg-[var(--tone-bg-hover)]",
                  item.disabled || opt.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border-strong)]">
                    <Menu.RadioItemIndicator className="h-1.5 w-1.5 rounded-full bg-[var(--tone-ink)]" />
                  </span>
                  {opt.icon && <span className="shrink-0 opacity-75">{opt.icon}</span>}
                  <span className="truncate">{opt.label}</span>
                </span>
                {opt.shortcut && <ToneKbd>{opt.shortcut}</ToneKbd>}
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </Menu.Group>
      );
    }
    if (item.children && item.children.length > 0) {
      return (
        <Menu.SubmenuRoot key={item.id ?? `sub-${idx}`}>
          <Menu.SubmenuTrigger
            disabled={item.disabled}
            className={toneCn(
              "tone-focus flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] outline-none transition-colors data-[highlighted]:bg-[var(--tone-bg-hover)] data-[popup-open]:bg-[var(--tone-bg-hover)]",
              item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
            )}
          >
            <span className="flex min-w-0 items-center gap-2">
              {item.icon && <span className="shrink-0 opacity-75">{item.icon}</span>}
              <span className="truncate">{item.label}</span>
            </span>
            <ChevronRight
              size={13}
              strokeWidth={1.5}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-faint)]"
            />
          </Menu.SubmenuTrigger>
          <Menu.Portal container={portal.container}>
            <div
              data-tone-portal-layer="true"
              {...portal.attrs}
              className={portal.className || undefined}
              style={{
                display: "contents",
                ...(portal.inlineVars as React.CSSProperties),
              }}
            >
              <Menu.Positioner
                sideOffset={4}
                alignOffset={-4}
                collisionPadding={8}
                style={{ zIndex: "var(--tone-z-popover, 60)" }}
              >
                <Menu.Popup
                  data-tone-surface={insideGlass ? "solid" : undefined}
                  data-tone-glass-surface={!insideGlass ? "true" : undefined}
                  style={{ fontFamily: "var(--tone-font-sans)" }}
                  className="tone-chrome-glass tone-popup-motion min-w-[176px] rounded-[var(--tone-radius-lg)] border p-1 outline-none"
                >
                  <ToneGlassSurfaceContext.Provider value={true}>
                    {renderToneBaseMenuItems(item.children, portal, insideGlass)}
                  </ToneGlassSurfaceContext.Provider>
                </Menu.Popup>
              </Menu.Positioner>
            </div>
          </Menu.Portal>
        </Menu.SubmenuRoot>
      );
    }
    return (
      <Menu.Item
        key={item.id ?? `item-${idx}`}
        disabled={item.disabled}
        onClick={() => {
          if (item.disabled) return;
          item.onSelect?.();
        }}
        className={toneCn(
          "tone-focus flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] outline-none transition-colors",
          item.destructive
            ? "text-[var(--tone-danger-ink)] data-[highlighted]:bg-[var(--tone-danger-soft)]"
            : "text-[var(--tone-ink)] data-[highlighted]:bg-[var(--tone-bg-hover)]",
          item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          {item.icon && <span className="shrink-0 opacity-75">{item.icon}</span>}
          <span className="truncate">{item.label}</span>
        </span>
        {item.shortcut && <ToneKbd>{item.shortcut}</ToneKbd>}
      </Menu.Item>
    );
  });
}

export function ToneDropdownMenu({
  trigger,
  items,
  align = "end",
  side = "bottom",
  className = "",
}: {
  trigger: React.ReactNode;
  items: ReadonlyArray<ToneDropdownMenuItem>;
  align?: "start" | "end";
  side?: "bottom" | "top";
  className?: string;
}) {
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const portal = useToneBasePortal();
  const triggerSpec = resolveBaseUiButtonTrigger(trigger);

  return (
    <span className={toneCn("inline-flex", className)}>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <Menu.Root modal={false}>
        <Menu.Trigger render={triggerSpec.render} nativeButton={triggerSpec.nativeButton}>
          {triggerSpec.children}
        </Menu.Trigger>
        <Menu.Portal container={portal.container}>
          <div
            data-tone-portal-layer="true"
            {...portal.attrs}
            className={portal.className || undefined}
            style={{
              display: "contents",
              ...(portal.inlineVars as React.CSSProperties),
            }}
          >
            <Menu.Positioner
              side={side}
              align={align}
              sideOffset={6}
              collisionPadding={8}
              style={{ zIndex: "var(--tone-z-popover, 60)" }}
            >
              <Menu.Popup
                data-tone-surface={insideGlass ? "solid" : undefined}
                data-tone-glass-surface={!insideGlass ? "true" : undefined}
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className="tone-chrome-glass tone-popup-motion min-w-[184px] rounded-[var(--tone-radius-lg)] border p-1 outline-none"
              >
                <ToneGlassSurfaceContext.Provider value={true}>
                  {renderToneBaseMenuItems(items, portal, insideGlass)}
                </ToneGlassSurfaceContext.Provider>
              </Menu.Popup>
            </Menu.Positioner>
          </div>
        </Menu.Portal>
      </Menu.Root>
    </span>
  );
}

export const DropdownMenu = ToneDropdownMenu;
export type DropdownMenuItem = ToneDropdownMenuItem;
