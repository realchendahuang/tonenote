"use client";

import langTsx from "@shikijs/langs/tsx";
import langTypescript from "@shikijs/langs/typescript";
import { ChevronDown, WrapText } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import {
  createCssVariablesTheme,
  createHighlighterCoreSync,
  type HighlighterCore,
  type LanguageRegistration,
  type ThemedToken,
} from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import { toneCn } from "../cn";
import { isToneZhLocale, resolveToneLocaleDirection, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { resolveToneTransition, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { isImeComposing, useToneLocale, useToneMotionMode } from "../runtime";
import { ToneButton } from "./button";
import { ToneCopyButton } from "./copy-button";
import { ToneTransitionPanel } from "./transition-panel";

export type ToneCodeLanguage =
  | "tsx"
  | "ts"
  | "jsx"
  | "js"
  | "css"
  | "html"
  | "yaml"
  | "markdown"
  | "md"
  | "bash"
  | "sh"
  | "json"
  | "python"
  | "py"
  | "sql"
  | "go"
  | "rust"
  | "rs"
  | "swift"
  | "kotlin"
  | "kt"
  | "diff"
  | "text";

export interface ToneCodeTab {
  id: string;
  label: string;
  code: string;
  language?: ToneCodeLanguage;
  highlightLines?: ReadonlyArray<number>;
  /** 1-based line numbers highlighted as inline diff additions (`+`). */
  addedLines?: ReadonlyArray<number>;
  /** 1-based line numbers highlighted as inline diff removals (`−`). */
  removedLines?: ReadonlyArray<number>;
}

export interface ToneCodeBlockProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Multi-tab mode: array of code tabs. */
  tabs?: ReadonlyArray<ToneCodeTab>;
  /** Single-snippet shorthand when `tabs` is omitted. */
  code?: string;
  /** Optional header label for single-snippet mode. */
  title?: string;
  /** Syntax language for single-snippet mode (inferred from tab label if omitted; falls back to `"text"`). */
  language?: ToneCodeLanguage;
  /** 1-based line numbers to highlight with a soft accent gutter bar. */
  highlightLines?: ReadonlyArray<number>;
  /** 1-based line numbers highlighted as inline diff additions (`+`). */
  addedLines?: ReadonlyArray<number>;
  /** 1-based line numbers highlighted as inline diff removals (`−`). */
  removedLines?: ReadonlyArray<number>;
  showLineNumbers?: boolean;
  startingLineNumber?: number;
  /** Enable/disable soft line wrapping toggle (default `false`). */
  defaultWrap?: boolean;
  /** Show wrap toggle control in header (default `true`). */
  showWrapToggle?: boolean;
  /** Show copy button in header (default `true`). */
  copyable?: boolean;
  /** Collapse long blocks behind an expand/collapse bar (defaults to `16` visible lines when `true`). */
  collapsible?: boolean;
  /** Maximum lines visible before collapsing (automatically enables collapse bar when exceeded). */
  maxVisibleLines?: number;
  /** Optional max height for scrolling long snippets. */
  maxHeight?: number | string;
  /** Enable Shiki TextMate syntax highlighting (default `true`). */
  highlight?: boolean;
  locale?: ToneLocale;
  className?: string;
}

const TONE_SHIKI_THEME_NAME = "tone-css-vars";

const TONE_SHIKI_CSS_VARS: React.CSSProperties = {
  "--tone-shiki-foreground": "var(--tone-ink)",
  "--tone-shiki-background": "transparent",
  "--tone-shiki-token-constant": "var(--tone-warning-ink)",
  "--tone-shiki-token-string": "var(--tone-success-ink)",
  "--tone-shiki-token-comment": "var(--tone-ink-faint)",
  "--tone-shiki-token-keyword": "var(--tone-ai-ink)",
  "--tone-shiki-token-parameter": "var(--tone-danger-ink)",
  "--tone-shiki-token-function": "var(--tone-info-ink)",
  "--tone-shiki-token-string-expression": "var(--tone-success-ink)",
  "--tone-shiki-token-punctuation": "var(--tone-ink-muted)",
  "--tone-shiki-token-link": "var(--tone-accent-ink)",
} as React.CSSProperties;

type LazyLangModule = { default: LanguageRegistration | LanguageRegistration[] };

const LAZY_SHIKI_LANG_LOADERS: Record<string, () => Promise<LazyLangModule>> = {
  bash: () => import("@shikijs/langs/bash"),
  css: () => import("@shikijs/langs/css"),
  diff: () => import("@shikijs/langs/diff"),
  go: () => import("@shikijs/langs/go"),
  html: () => import("@shikijs/langs/html"),
  javascript: () => import("@shikijs/langs/javascript"),
  json: () => import("@shikijs/langs/json"),
  jsx: () => import("@shikijs/langs/jsx"),
  kotlin: () => import("@shikijs/langs/kotlin"),
  markdown: () => import("@shikijs/langs/markdown"),
  python: () => import("@shikijs/langs/python"),
  rust: () => import("@shikijs/langs/rust"),
  sql: () => import("@shikijs/langs/sql"),
  swift: () => import("@shikijs/langs/swift"),
  yaml: () => import("@shikijs/langs/yaml"),
};

let toneShikiHighlighter: HighlighterCore | null = null;
const pendingLangLoads = new Map<string, Promise<boolean>>();

function getToneShikiHighlighter(): HighlighterCore | null {
  if (toneShikiHighlighter) return toneShikiHighlighter;
  try {
    const theme = createCssVariablesTheme({
      name: TONE_SHIKI_THEME_NAME,
      variablePrefix: "--tone-shiki-",
      variableDefaults: {},
      fontStyle: true,
    });
    toneShikiHighlighter = createHighlighterCoreSync({
      themes: [theme],
      langs: [langTsx, langTypescript],
      engine: createJavaScriptRegexEngine({ forgiving: true }),
    });
    return toneShikiHighlighter;
  } catch {
    return null;
  }
}

function isShikiLangLoaded(hl: HighlighterCore, resolvedLang: string): boolean {
  return hl.getLoadedLanguages().includes(resolvedLang);
}

function ensureToneShikiLanguage(resolvedLang: string): Promise<boolean> {
  const hl = getToneShikiHighlighter();
  if (!hl) return Promise.resolve(false);
  if (isShikiLangLoaded(hl, resolvedLang)) return Promise.resolve(true);

  const loader = LAZY_SHIKI_LANG_LOADERS[resolvedLang];
  if (!loader) return Promise.resolve(false);

  const inflight = pendingLangLoads.get(resolvedLang);
  if (inflight) return inflight;

  const task = loader()
    .then((mod) => {
      if (!isShikiLangLoaded(hl, resolvedLang)) {
        const reg = mod.default;
        if (Array.isArray(reg)) {
          hl.loadLanguageSync(...reg);
        } else {
          hl.loadLanguageSync(reg);
        }
      }
      return true;
    })
    .catch(() => false)
    .finally(() => {
      pendingLangLoads.delete(resolvedLang);
    });

  pendingLangLoads.set(resolvedLang, task);
  return task;
}

function resolveShikiLang(lang: ToneCodeLanguage): string {
  switch (lang) {
    case "ts":
      return "typescript";
    case "js":
      return "javascript";
    case "sh":
      return "bash";
    case "py":
      return "python";
    case "rs":
      return "rust";
    case "kt":
      return "kotlin";
    case "md":
      return "markdown";
    default:
      return lang;
  }
}

function inferCodeLanguage(tab?: ToneCodeTab, fallback?: ToneCodeLanguage): ToneCodeLanguage {
  if (tab?.language) return tab.language;
  if (fallback) return fallback;
  const label = (tab?.label ?? "").toLowerCase();
  if (label.endsWith(".diff") || label.endsWith(".patch") || label.includes("diff")) return "diff";
  if (label.endsWith(".py") || label.includes("python")) return "python";
  if (label.endsWith(".sql") || label.includes("sql")) return "sql";
  if (label.endsWith(".go") || label.includes("golang")) return "go";
  if (label.endsWith(".rs") || label.includes("rust")) return "rust";
  if (label.endsWith(".swift") || label.includes("swift")) return "swift";
  if (label.endsWith(".kt") || label.endsWith(".kts") || label.includes("kotlin")) return "kotlin";
  if (label.endsWith(".css") || label.includes("css")) return "css";
  if (label.endsWith(".html") || label.endsWith(".htm")) return "html";
  if (label.endsWith(".yml") || label.endsWith(".yaml")) return "yaml";
  if (label.endsWith(".md") || label.endsWith(".mdx") || label.includes("markdown")) {
    return "markdown";
  }
  if (label.endsWith(".json") || label.includes("json")) return "json";
  if (
    label.endsWith(".sh") ||
    label.includes("bash") ||
    label.includes("cli") ||
    label.includes("pnpm") ||
    label.includes("npm") ||
    label.includes("yarn") ||
    label.includes("bun")
  ) {
    return "bash";
  }
  if (label.endsWith(".tsx")) return "tsx";
  if (label.endsWith(".ts")) return "ts";
  if (label.endsWith(".jsx")) return "jsx";
  if (label.endsWith(".js") || label.endsWith(".mjs") || label.endsWith(".cjs")) return "js";

  const sample = (tab?.code ?? "").trimStart();
  if (sample.startsWith("diff --git") || /^@@\s+-\d+/.test(sample)) return "diff";
  if (sample.startsWith("{") || sample.startsWith("[")) return "json";
  if (sample.startsWith("--") || sample.startsWith(":root") || sample.startsWith("@import")) {
    return "css";
  }
  if (/^(?:SELECT|INSERT|UPDATE|DELETE|CREATE|WITH)\b/i.test(sample)) return "sql";
  if (/^(?:def|class|from\s+\S+\s+import)\b/.test(sample)) return "python";
  if (/^package\s+\w+/.test(sample) && /\bfunc\b/.test(sample)) return "go";
  if (/^(?:pub\s+)?fn\s+\w+/.test(sample)) return "rust";
  if (/^import\s+SwiftUI\b/.test(sample)) return "swift";
  if (/^(?:@Composable|fun\s+\w+)/.test(sample)) return "kotlin";
  if (/^(?:npx|pnpm|npm|yarn|bun|curl|git)\b/.test(sample)) return "bash";
  if (/^(?:import\s|export\s|const\s|let\s|function\s|interface\s|type\s|<[A-Z])/.test(sample)) {
    return "tsx";
  }
  return "text";
}

function highlightWithShiki(code: string, lang: ToneCodeLanguage): ThemedToken[][] | null {
  if (lang === "text") return null;
  const hl = getToneShikiHighlighter();
  if (!hl) return null;
  const resolvedLang = resolveShikiLang(lang);
  if (!isShikiLangLoaded(hl, resolvedLang)) return null;
  try {
    return hl.codeToTokens(code, {
      lang: resolvedLang,
      theme: TONE_SHIKI_THEME_NAME,
    }).tokens;
  } catch {
    return null;
  }
}

function getTokenStyle(token: ThemedToken): React.CSSProperties | undefined {
  const style: React.CSSProperties = {};
  if (token.color) style.color = token.color;
  if (token.fontStyle) {
    if (token.fontStyle & 1) style.fontStyle = "italic";
    if (token.fontStyle & 2) style.fontWeight = 600;
    if (token.fontStyle & 4) style.textDecoration = "underline";
  }
  return Object.keys(style).length > 0 ? style : undefined;
}

/**
 * Multi-tab or single-file precision code viewer powered by synchronous zero-WASM Shiki
 * (`shiki/core` + JS regex engine + `--tone-*` CSS variables theme), with a single semantic
 * `<pre><code>` element (preserving selection/copy across collapse), dynamic `ch` line-number
 * gutter, matching `--tone-bg-subtle` collapse scrim, inline diff lines, and `"text"` fallback.
 */
export const ToneCodeBlock = React.forwardRef<HTMLDivElement, ToneCodeBlockProps>(
  function ToneCodeBlock(
    {
      tabs: tabsProp,
      code,
      title,
      language,
      highlightLines: rootHighlightLines,
      addedLines: rootAddedLines,
      removedLines: rootRemovedLines,
      showLineNumbers = true,
      startingLineNumber = 1,
      defaultWrap = false,
      showWrapToggle = true,
      copyable = true,
      collapsible = false,
      maxVisibleLines,
      maxHeight,
      highlight = true,
      locale: localeProp,
      className = "",
      ...rest
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const motionMode = useToneMotionMode();
    const reduced = motionMode !== "normal";
    const isZh = isToneZhLocale(locale);
    const resolvedTabs = React.useMemo<ReadonlyArray<ToneCodeTab>>(() => {
      if (tabsProp && tabsProp.length > 0) return tabsProp;
      if (code !== undefined) {
        return [
          {
            id: "snippet",
            label: title ?? (language ? language.toUpperCase() : "CODE"),
            code,
            language,
            highlightLines: rootHighlightLines,
            addedLines: rootAddedLines,
            removedLines: rootRemovedLines,
          },
        ];
      }
      return [];
    }, [tabsProp, code, title, language, rootHighlightLines, rootAddedLines, rootRemovedLines]);

    const [activeId, setActiveId] = React.useState(resolvedTabs[0]?.id ?? "");
    const [tabDirection, setTabDirection] = React.useState<1 | -1>(1);
    const [wrapped, setWrapped] = React.useState(defaultWrap);
    const [expanded, setExpanded] = React.useState(false);
    const [shikiLangTick, setShikiLangTick] = React.useState(0);
    const tabId = React.useId();
    const tabButtonRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
    const hasMultipleTabs = resolvedTabs.length > 1;

    const currentIdx = Math.max(
      0,
      resolvedTabs.findIndex((t) => t.id === activeId)
    );
    const current = resolvedTabs[currentIdx] ?? resolvedTabs[0];

    const selectTabByIndex = (nextIdx: number) => {
      const target = resolvedTabs[nextIdx];
      if (!target) return;
      setTabDirection(nextIdx < currentIdx ? -1 : 1);
      setActiveId(target.id);
      setExpanded(false);
    };
    const currentCode = current?.code ?? "";
    const currentLang = React.useMemo(
      () => inferCodeLanguage(current, language),
      [current, language]
    );
    const resolvedShikiLang = resolveShikiLang(currentLang);

    React.useEffect(() => {
      if (!highlight || currentLang === "text") return;
      const hl = getToneShikiHighlighter();
      if (!hl || isShikiLangLoaded(hl, resolvedShikiLang)) return;
      let cancelled = false;
      void ensureToneShikiLanguage(resolvedShikiLang).then((loaded) => {
        if (!cancelled && loaded) {
          setShikiLangTick((v) => v + 1);
        }
      });
      return () => {
        cancelled = true;
      };
    }, [highlight, currentLang, resolvedShikiLang]);

    const lines = React.useMemo(() => currentCode.split("\n"), [currentCode]);
    const safeStartLine = Number.isFinite(startingLineNumber)
      ? Math.max(0, Math.round(startingLineNumber))
      : 1;
    const lineNoWidthCh = Math.max(2, String(safeStartLine + lines.length - 1).length);

    const shikiLines = React.useMemo(() => {
      void shikiLangTick;
      return highlight ? highlightWithShiki(currentCode, currentLang) : null;
    }, [highlight, currentCode, currentLang, shikiLangTick]);

    const highlightedSet = React.useMemo(() => {
      const src = current?.highlightLines ?? rootHighlightLines ?? [];
      return new Set(src);
    }, [current?.highlightLines, rootHighlightLines]);
    const addedSet = React.useMemo(() => {
      const src = current?.addedLines ?? rootAddedLines ?? [];
      return new Set(src);
    }, [current?.addedLines, rootAddedLines]);
    const removedSet = React.useMemo(() => {
      const src = current?.removedLines ?? rootRemovedLines ?? [];
      return new Set(src);
    }, [current?.removedLines, rootRemovedLines]);

    const collapseLimit =
      maxVisibleLines !== undefined ? Math.max(1, maxVisibleLines) : collapsible ? 16 : null;
    const canCollapse = collapseLimit !== null && lines.length > collapseLimit;
    const headLines = canCollapse ? lines.slice(0, collapseLimit) : lines;
    const overflowLines = canCollapse ? lines.slice(collapseLimit) : [];
    const hasDiffGutter = addedSet.size > 0 || removedSet.size > 0 || currentLang === "diff";

    const renderCodeLine = (line: string, lineIdx: number) => {
      const lineNo = safeStartLine + lineIdx;
      const isAdded =
        addedSet.has(lineIdx + 1) ||
        (currentLang === "diff" && line.startsWith("+") && !line.startsWith("+++"));
      const isRemoved =
        removedSet.has(lineIdx + 1) ||
        (currentLang === "diff" && line.startsWith("-") && !line.startsWith("---"));
      const isHighlighted = !isAdded && !isRemoved && highlightedSet.has(lineIdx + 1);
      const lineTokens = shikiLines?.[lineIdx];
      return (
        <span
          key={lineIdx}
          className={toneCn(
            "flex px-3.5",
            isAdded && "border-l-2 border-[var(--tone-success)] bg-[var(--tone-success-soft)] pl-3",
            isRemoved && "border-l-2 border-[var(--tone-danger)] bg-[var(--tone-danger-soft)] pl-3",
            isHighlighted &&
              "border-l-2 border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] pl-3"
          )}
        >
          {showLineNumbers && (
            <span
              style={{ minWidth: `${lineNoWidthCh}ch` }}
              className={toneCn(
                "tone-tabular mr-3 inline-block shrink-0 select-none text-right text-[length:var(--tone-text-xs)]",
                isAdded
                  ? "text-[var(--tone-success-ink)]"
                  : isRemoved
                    ? "text-[var(--tone-danger-ink)]"
                    : isHighlighted
                      ? "text-[var(--tone-accent-ink)]"
                      : "text-[var(--tone-ink-faint)]"
              )}
            >
              {lineNo}
            </span>
          )}
          {hasDiffGutter && (
            <span
              aria-hidden="true"
              className={toneCn(
                "mr-2 inline-block w-3 shrink-0 select-none text-center font-semibold",
                isAdded
                  ? "text-[var(--tone-success-ink)]"
                  : isRemoved
                    ? "text-[var(--tone-danger-ink)]"
                    : "text-transparent"
              )}
            >
              {isAdded ? "+" : isRemoved ? "−" : " "}
            </span>
          )}
          <span
            className={toneCn(
              "min-w-0 flex-1",
              wrapped ? "break-words whitespace-pre-wrap" : "whitespace-pre"
            )}
          >
            {lineTokens && lineTokens.length > 0
              ? lineTokens.map((tok, tIdx) => (
                  <span key={tIdx} style={getTokenStyle(tok)}>
                    {tok.content}
                  </span>
                ))
              : line || " "}
          </span>
        </span>
      );
    };

    const panelId = `${tabId}-panel`;
    const activeTabDomId = current ? `${tabId}-tab-${current.id}` : undefined;
    const resolvedMaxHeight =
      maxHeight !== undefined
        ? typeof maxHeight === "number"
          ? `${maxHeight}px`
          : maxHeight
        : undefined;

    return (
      <div
        ref={ref}
        data-slot="code-block"
        data-language={currentLang}
        className={toneCn("tone-code-surface overflow-hidden", className)}
        {...rest}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border)] px-3 py-1.5">
          {hasMultipleTabs ? (
            <LayoutGroup id={tabId}>
              <div
                role="tablist"
                aria-label={isZh ? "代码标签页" : "Code tabs"}
                data-tone-glass-host=""
                className="tone-no-scrollbar relative isolate flex items-center gap-1 overflow-x-auto bg-transparent py-0.5"
              >
                {resolvedTabs.map((tab, idx) => {
                  const active = tab.id === current?.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabButtonRefs.current[idx] = el;
                      }}
                      id={`${tabId}-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls={panelId}
                      tabIndex={active ? 0 : -1}
                      onKeyDown={(e) => {
                        if (isImeComposing(e)) return;
                        const total = resolvedTabs.length;
                        const isRtl = resolveToneLocaleDirection(locale) === "rtl";
                        const nextKey = isRtl ? "ArrowLeft" : "ArrowRight";
                        const prevKey = isRtl ? "ArrowRight" : "ArrowLeft";
                        let nextIdx: number | null = null;
                        if (e.key === nextKey) nextIdx = (idx + 1) % total;
                        else if (e.key === prevKey) nextIdx = (idx - 1 + total) % total;
                        else if (e.key === "Home") nextIdx = 0;
                        else if (e.key === "End") nextIdx = total - 1;
                        if (nextIdx !== null) {
                          e.preventDefault();
                          selectTabByIndex(nextIdx);
                          tabButtonRefs.current[nextIdx]?.focus();
                        }
                      }}
                      onClick={() => selectTabByIndex(idx)}
                      className={toneCn(
                        "tone-pressable tone-focus-inset tone-touch-target relative cursor-pointer rounded-[var(--tone-radius-pill)] px-3 py-1 text-[length:var(--tone-text-sm)] whitespace-nowrap",
                        active
                          ? "font-semibold text-[var(--tone-ink)]"
                          : "font-medium text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId={`${tabId}-pill`}
                          transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                          className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          ) : (
            <span
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="truncate px-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]"
            >
              {current?.label}
            </span>
          )}
          <div className="flex shrink-0 items-center gap-1.5">
            {showWrapToggle && (
              <ToneButton
                variant="ghost"
                size="icon-sm"
                aria-pressed={wrapped}
                aria-label={isZh ? "切换自动换行" : "Toggle line wrap"}
                title={isZh ? "切换自动换行" : "Toggle line wrap"}
                onClick={() => setWrapped((v) => !v)}
                className={toneCn(
                  "tone-touch-target",
                  wrapped
                    ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-secondary)]"
                )}
              >
                <WrapText size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </ToneButton>
            )}
            {copyable && current && (
              <ToneCopyButton
                value={current.code}
                label={isZh ? "复制" : "Copy"}
                copiedLabel={isZh ? "已复制" : "Copied"}
                variant="ghost"
                size="sm"
              />
            )}
          </div>
        </div>

        <ToneTransitionPanel activeKey={current?.id ?? "empty"} direction={tabDirection}>
          <div
            id={hasMultipleTabs ? panelId : undefined}
            role={hasMultipleTabs ? "tabpanel" : undefined}
            aria-labelledby={hasMultipleTabs ? activeTabDomId : undefined}
            className="relative"
          >
            <div
              style={{
                fontFamily: "var(--tone-font-mono)",
                ...TONE_SHIKI_CSS_VARS,
                ...(resolvedMaxHeight ? { maxHeight: resolvedMaxHeight } : {}),
              }}
              className={toneCn(
                "tone-scrollbar py-3 text-[length:var(--tone-text-sm)] leading-[1.68] text-[var(--tone-ink)]",
                wrapped ? "overflow-x-hidden" : "overflow-x-auto",
                resolvedMaxHeight && "overflow-y-auto"
              )}
            >
              {/* Single semantic <pre><code> container preserves continuous selection & copy across collapse */}
              <pre dir="ltr" className="m-0">
                <code className="block">
                  {headLines.map((line, i) => renderCodeLine(line, i))}
                  {canCollapse && overflowLines.length > 0 && (
                    <span
                      aria-hidden={!expanded || undefined}
                      className={toneCn(
                        "grid",
                        !reduced &&
                          "transition-[grid-template-rows,opacity] duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]",
                        expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <span className="block min-h-0 overflow-hidden">
                        {overflowLines.map((line, i) => renderCodeLine(line, collapseLimit + i))}
                      </span>
                    </span>
                  )}
                </code>
              </pre>
            </div>
            {canCollapse && (
              <div
                aria-hidden="true"
                className={toneCn(
                  "pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[var(--tone-bg-subtle)] to-transparent transition-opacity duration-[var(--tone-dur-control)]",
                  expanded ? "opacity-0" : "opacity-100"
                )}
              />
            )}
          </div>
          {canCollapse && (
            <button
              type="button"
              data-slot="code-collapse-trigger"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
              className="tone-focus-inset flex min-h-[36px] w-full cursor-pointer items-center justify-center gap-1.5 border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] max-md:min-h-[44px]"
            >
              <ChevronDown
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                data-state={expanded ? "open" : "closed"}
                className="tone-chevron"
              />
              <span>
                {expanded
                  ? isZh
                    ? "收起"
                    : "Collapse"
                  : isZh
                    ? `展开 ${lines.length} 行`
                    : `Show ${lines.length} lines`}
              </span>
            </button>
          )}
        </ToneTransitionPanel>
      </div>
    );
  }
);

ToneCodeBlock.displayName = "ToneCodeBlock";

export const CodeBlock = ToneCodeBlock;
export type CodeTab = ToneCodeTab;
export type CodeBlockProps = ToneCodeBlockProps;
export type CodeLanguage = ToneCodeLanguage;
