"use client";

import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_SPRING_SNAPPY } from "../motion-tokens";
import { useToneLocale } from "../portal";
import { ToneCopyButton } from "./copy-button";
import { ToneTransitionPanel } from "./transition-panel";

/**
 * 7. ToneCodeBlock — Multi-tab crisp code viewer with tabular line numbers & animated copy.
 */
export interface ToneCodeTab {
  id: string;
  label: string;
  code: string;
}

export function ToneCodeBlock({
  tabs,
  showLineNumbers = true,
  locale: localeProp,
  className = "",
}: {
  tabs: ReadonlyArray<ToneCodeTab>;
  showLineNumbers?: boolean;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(tabs[0]?.id ?? "");
  const tabId = React.useId();
  const current = tabs.find((t) => t.id === activeId) ?? tabs[0];
  const lines = (current?.code ?? "").split("\n");

  return (
    <div className={toneCn("tone-code-surface overflow-hidden", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5">
        <LayoutGroup id={tabId}>
          <div className="tone-no-scrollbar flex items-center gap-1 overflow-x-auto">
            {tabs.map((tab) => {
              const active = tab.id === current?.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={toneCn(
                    "tone-focus relative cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-1 text-[11.5px] font-medium whitespace-nowrap transition-colors",
                    active
                      ? "text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={`${tabId}-pill`}
                      transition={TONE_SPRING_SNAPPY}
                      className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
        {current && (
          <ToneCopyButton
            value={current.code}
            label={isZh ? "复制" : "Copy"}
            copiedLabel={isZh ? "已复制" : "Copied"}
            variant="ghost"
            size="sm"
          />
        )}
      </div>

      <ToneTransitionPanel activeKey={current?.id ?? "empty"} direction={1}>
        <pre className="tone-scrollbar overflow-x-auto px-3.5 py-3 text-[12px] leading-[1.65] text-[var(--tone-ink)]">
          <code>
            {lines.map((line, i) => (
              <div key={i} className="flex">
                {showLineNumbers && (
                  <span className="tone-tabular mr-4 inline-block w-5 shrink-0 select-none text-right text-[11px] text-[var(--tone-ink-faint)]">
                    {i + 1}
                  </span>
                )}
                <span className="flex-1 whitespace-pre">{line || " "}</span>
              </div>
            ))}
          </code>
        </pre>
      </ToneTransitionPanel>
    </div>
  );
}

export const CodeBlock = ToneCodeBlock;
export type CodeTab = ToneCodeTab;
