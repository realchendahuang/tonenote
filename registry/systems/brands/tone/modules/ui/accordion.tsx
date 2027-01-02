"use client";

import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { ChevronDown, Minus, Plus } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { TONE_ICON_STROKE } from "../icons";

export interface ToneAccordionItem {
  id: string;
  title: React.ReactNode;
  icon?: React.ReactNode;
  meta?: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface ToneAccordionProps {
  items: ReadonlyArray<ToneAccordionItem>;
  type?: "single" | "multiple";
  indicator?: "chevron" | "plus";
  /** Controlled open item IDs. */
  value?: ReadonlyArray<string>;
  /** Initial uncontrolled open item IDs. */
  defaultValue?: ReadonlyArray<string>;
  onValueChange?: (value: string[]) => void;
  className?: string;
}

/**
 * Accessible quiet hairline accordion backed by `@base-ui/react/accordion`.
 */
export const ToneAccordion = React.forwardRef<HTMLDivElement, ToneAccordionProps>(
  function ToneAccordion(
    {
      items,
      type = "single",
      indicator = "chevron",
      value: controlledValue,
      defaultValue = [],
      onValueChange,
      className = "",
    },
    ref
  ) {
    const [uncontrolledIds, setUncontrolledIds] = React.useState<string[]>(() => [...defaultValue]);
    const isControlled = controlledValue !== undefined;
    const openIds = isControlled ? [...controlledValue] : uncontrolledIds;

    return (
      <BaseAccordion.Root
        ref={ref}
        multiple={type === "multiple"}
        value={openIds}
        onValueChange={(next) => {
          const arr = (next as string[]).map(String);
          if (!isControlled) setUncontrolledIds(arr);
          onValueChange?.(arr);
        }}
        className={toneCn("divide-y divide-[var(--tone-border)]", className)}
      >
        {items.map((item) => {
          const isOpen = openIds.includes(item.id);
          return (
            <BaseAccordion.Item key={item.id} value={item.id} disabled={item.disabled}>
              <BaseAccordion.Header className="m-0">
                <BaseAccordion.Trigger
                  disabled={item.disabled}
                  className={toneCn(
                    "tone-focus tone-pressable tone-chevron-host group flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-md)] py-[var(--tone-row-py)] text-start text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                    "px-2",
                    item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                  )}
                >
                  <span className="flex min-w-0 flex-1 items-center gap-2">
                    {item.icon && (
                      <span className="inline-flex shrink-0 text-[var(--tone-ink-muted)]">
                        {item.icon}
                      </span>
                    )}
                    <span className="break-words">{item.title}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    {item.meta && (
                      <span className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                        {item.meta}
                      </span>
                    )}
                    {indicator === "plus" ? (
                      <span
                        key={isOpen ? "minus" : "plus"}
                        className="tone-swap-in inline-flex text-[var(--tone-ink-muted)]"
                      >
                        {isOpen ? (
                          <Minus size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        ) : (
                          <Plus size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        )}
                      </span>
                    ) : (
                      <span className="tone-chevron inline-flex text-[var(--tone-ink-muted)]">
                        <ChevronDown size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      </span>
                    )}
                  </span>
                </BaseAccordion.Trigger>
              </BaseAccordion.Header>
              <BaseAccordion.Panel className="group/panel grid grid-rows-[1fr] overflow-hidden opacity-100 transition-[grid-template-rows,opacity] duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)] data-[ending-style]:grid-rows-[0fr] data-[ending-style]:opacity-0 data-[ending-style]:duration-[var(--tone-dur-page-exit)] data-[ending-style]:ease-[var(--tone-ease-exit)] data-[starting-style]:grid-rows-[0fr] data-[starting-style]:opacity-0">
                <div className="min-h-0 overflow-hidden">
                  <div
                    className={toneCn(
                      "px-2 pb-3.5 text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)] transition-[translate] duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)] group-data-[starting-style]/panel:translate-y-1 motion-reduce:transition-none motion-reduce:group-data-[starting-style]/panel:translate-y-0"
                    )}
                  >
                    {item.content}
                  </div>
                </div>
              </BaseAccordion.Panel>
            </BaseAccordion.Item>
          );
        })}
      </BaseAccordion.Root>
    );
  }
);

ToneAccordion.displayName = "ToneAccordion";

export const Accordion = ToneAccordion;
export type AccordionItem = ToneAccordionItem;
export type AccordionProps = ToneAccordionProps;
