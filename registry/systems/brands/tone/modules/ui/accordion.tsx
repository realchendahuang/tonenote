"use client";

import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { TONE_ICON_STROKE } from "../icons";
import { TONE_SPRING_SNAPPY } from "../motion-tokens";

export interface ToneAccordionItem {
  id: string;
  title: React.ReactNode;
  meta?: React.ReactNode;
  content: React.ReactNode;
}

export function ToneAccordion({
  items,
  type = "single",
  defaultValue = [],
  className = "",
}: {
  items: ReadonlyArray<ToneAccordionItem>;
  type?: "single" | "multiple";
  defaultValue?: ReadonlyArray<string>;
  className?: string;
}) {
  const [openIds, setOpenIds] = React.useState<string[]>([...defaultValue]);

  return (
    <BaseAccordion.Root
      multiple={type === "multiple"}
      value={openIds}
      onValueChange={(next) => setOpenIds(next as string[])}
      className={toneCn("divide-y divide-[var(--tone-border)]", className)}
    >
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <BaseAccordion.Item key={item.id} value={item.id}>
            <BaseAccordion.Header className="m-0">
              <BaseAccordion.Trigger className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 py-[var(--tone-row-py)] text-left text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] transition-colors hover:text-[var(--tone-ink)]">
                <span className="min-w-0 flex-1">{item.title}</span>
                <span className="flex shrink-0 items-center gap-2">
                  {item.meta && (
                    <span className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                      {item.meta}
                    </span>
                  )}
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={TONE_SPRING_SNAPPY}
                    className="inline-flex text-[var(--tone-ink-muted)]"
                  >
                    <ChevronDown size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </motion.span>
                </span>
              </BaseAccordion.Trigger>
            </BaseAccordion.Header>
            <BaseAccordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden opacity-100 transition-[height,opacity] duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-drawer)] data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[starting-style]:h-0 data-[starting-style]:opacity-0">
              <div className="pb-3.5 text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)]">
                {item.content}
              </div>
            </BaseAccordion.Panel>
          </BaseAccordion.Item>
        );
      })}
    </BaseAccordion.Root>
  );
}

export const Accordion = ToneAccordion;
export type AccordionItem = ToneAccordionItem;
