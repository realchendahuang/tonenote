"use client";

import { WrapText } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { TONE_SPRING_SNAPPY } from "../motion-tokens";
import { useToneLocale } from "../portal";
import { ToneCopyButton } from "./copy-button";
import { ToneTransitionPanel } from "./transition-panel";

export type ToneCodeLanguage = "tsx" | "ts" | "jsx" | "js" | "css" | "bash" | "sh" | "json" | "text";

export interface ToneCodeTab {
  id: string;
  label: string;
  code: string;
  language?: ToneCodeLanguage;
  highlightLines?: ReadonlyArray<number>;
}

export interface ToneCodeBlockProps {
  /** Multi-tab mode: array of code tabs. */
  tabs?: ReadonlyArray<ToneCodeTab>;
  /** Single-snippet shorthand when `tabs` is omitted. */
  code?: string;
  /** Optional header label for single-snippet mode. */
  title?: string;
  /** Syntax language for single-snippet mode (inferred from tab label if omitted). */
  language?: ToneCodeLanguage;
  /** 1-based line numbers to highlight with a soft accent gutter bar. */
  highlightLines?: ReadonlyArray<number>;
  showLineNumbers?: boolean;
  /** Enable/disable soft line wrapping toggle (default `false`). */
  defaultWrap?: boolean;
  /** Show wrap toggle control in header (default `true`). */
  showWrapToggle?: boolean;
  /** Disable built-in zero-dependency syntax highlighting (default `true`). */
  highlight?: boolean;
  locale?: ToneLocale;
  className?: string;
}

type TokenKind =
  | "plain"
  | "comment"
  | "string"
  | "keyword"
  | "type"
  | "number"
  | "tag"
  | "attr"
  | "punct";

interface CodeToken {
  kind: TokenKind;
  text: string;
}

const TOKEN_COLOR_STYLE: Record<TokenKind, React.CSSProperties | undefined> = {
  plain: undefined,
  comment: { color: "var(--tone-ink-faint)", fontStyle: "italic" },
  string: { color: "var(--tone-success-ink)" },
  keyword: { color: "var(--tone-ai-ink)" },
  type: { color: "var(--tone-info-ink)" },
  number: { color: "var(--tone-warning-ink)" },
  tag: { color: "var(--tone-accent-ink)" },
  attr: { color: "var(--tone-danger-ink)" },
  punct: { color: "var(--tone-ink-muted)" },
};

const TS_KEYWORDS = new Set([
  "import",
  "export",
  "from",
  "default",
  "function",
  "return",
  "const",
  "let",
  "var",
  "type",
  "interface",
  "extends",
  "implements",
  "class",
  "new",
  "async",
  "await",
  "if",
  "else",
  "for",
  "while",
  "switch",
  "case",
  "break",
  "continue",
  "try",
  "catch",
  "finally",
  "throw",
  "typeof",
  "keyof",
  "readonly",
  "as",
  "in",
  "of",
  "true",
  "false",
  "null",
  "undefined",
  "void",
]);

const BASH_KEYWORDS = new Set([
  "npx",
  "pnpm",
  "npm",
  "yarn",
  "bun",
  "git",
  "cd",
  "ls",
  "cat",
  "echo",
  "export",
  "curl",
  "node",
  "tsx",
  "shadcn",
  "add",
  "install",
  "run",
  "build",
  "dev",
]);

function inferCodeLanguage(tab?: ToneCodeTab, fallback?: ToneCodeLanguage): ToneCodeLanguage {
  if (tab?.language) return tab.language;
  if (fallback) return fallback;
  const label = (tab?.label ?? "").toLowerCase();
  if (label.endsWith(".css") || label.includes("css")) return "css";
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
  if (label.endsWith(".ts") || label.endsWith(".tsx") || label.endsWith(".jsx") || label.endsWith(".js")) {
    return "tsx";
  }
  const sample = (tab?.code ?? "").trimStart();
  if (sample.startsWith("{") || sample.startsWith("[")) return "json";
  if (sample.startsWith("--") || sample.startsWith(":root") || sample.startsWith("@import")) return "css";
  if (/^(?:npx|pnpm|npm|yarn|bun|curl|git)\b/.test(sample)) return "bash";
  return "tsx";
}

function tokenizeCodeLine(line: string, lang: ToneCodeLanguage): CodeToken[] {
  if (!line || lang === "text") return [{ kind: "plain", text: line || " " }];

  const tokens: CodeToken[] = [];
  let i = 0;
  const len = line.length;

  const push = (kind: TokenKind, text: string) => {
    if (!text) return;
    const prev = tokens[tokens.length - 1];
    if (prev && prev.kind === kind) {
      prev.text += text;
    } else {
      tokens.push({ kind, text });
    }
  };

  while (i < len) {
    const ch = line[i]!;
    const rest = line.slice(i);

    // Line comments
    if (
      (lang === "bash" || lang === "sh" ? ch === "#" : rest.startsWith("//")) ||
      rest.startsWith("/*")
    ) {
      if (rest.startsWith("/*")) {
        const end = rest.indexOf("*/", 2);
        const slice = end >= 0 ? rest.slice(0, end + 2) : rest;
        push("comment", slice);
        i += slice.length;
        continue;
      }
      push("comment", rest);
      break;
    }

    // Strings & template literals
    if (ch === '"' || ch === "'" || ch === "`") {
      let j = i + 1;
      while (j < len) {
        if (line[j] === "\\" && j + 1 < len) {
          j += 2;
          continue;
        }
        if (line[j] === ch) {
          j += 1;
          break;
        }
        j += 1;
      }
      const strText = line.slice(i, j);
      if (lang === "json" && /^\s*:/.test(line.slice(j))) {
        push("attr", strText);
      } else {
        push("string", strText);
      }
      i = j;
      continue;
    }

    // CSS custom properties & at-rules
    if (lang === "css") {
      const cssVar = rest.match(/^--[a-zA-Z0-9_-]+/);
      if (cssVar) {
        push("attr", cssVar[0]);
        i += cssVar[0].length;
        continue;
      }
      const atRule = rest.match(/^@[a-zA-Z-]+/);
      if (atRule) {
        push("keyword", atRule[0]);
        i += atRule[0].length;
        continue;
      }
      const hex = rest.match(/^#[0-9a-fA-F]{3,8}\b/);
      if (hex) {
        push("number", hex[0]);
        i += hex[0].length;
        continue;
      }
    }

    // Bash flags & URLs
    if (lang === "bash" || lang === "sh") {
      const urlMatch = rest.match(/^https?:\/\/[^\s"'`]+/);
      if (urlMatch) {
        push("string", urlMatch[0]);
        i += urlMatch[0].length;
        continue;
      }
      const flagMatch = rest.match(/^--?[a-zA-Z0-9_-]+/);
      if (flagMatch && (i === 0 || /\s/.test(line[i - 1]!))) {
        push("attr", flagMatch[0]);
        i += flagMatch[0].length;
        continue;
      }
    }

    // JSX tags: <ToneButton or </ToneButton
    if ((lang === "tsx" || lang === "jsx" || lang === "ts" || lang === "js") && ch === "<") {
      const tagMatch = rest.match(/^<\/?([A-Za-z][A-Za-z0-9_.-]*)/);
      if (tagMatch) {
        const prefix = rest.startsWith("</") ? "</" : "<";
        push("punct", prefix);
        push("tag", tagMatch[1]!);
        i += tagMatch[0].length;
        continue;
      }
    }

    // Numbers & CSS numeric units
    const numMatch = rest.match(/^(?:\b\d+(?:\.\d+)?(?:px|rem|em|%|ms|s|deg|vw|vh)?\b)/);
    if (numMatch && (i === 0 || !/[A-Za-z0-9_$]/.test(line[i - 1]!))) {
      push("number", numMatch[0]);
      i += numMatch[0].length;
      continue;
    }

    // Identifiers, keywords, types, JSX attributes
    const wordMatch = rest.match(/^[A-Za-z_$][A-Za-z0-9_$-]*/);
    if (wordMatch) {
      const word = wordMatch[0];
      const nextChar = line[i + word.length];
      if (lang === "bash" || lang === "sh") {
        push(BASH_KEYWORDS.has(word) ? "keyword" : "plain", word);
      } else if (lang === "json") {
        push(word === "true" || word === "false" || word === "null" ? "keyword" : "plain", word);
      } else if (lang === "css") {
        push(nextChar === ":" ? "type" : "plain", word);
      } else if (TS_KEYWORDS.has(word)) {
        push("keyword", word);
      } else if (nextChar === "=" && line[i + word.length + 1] !== "=") {
        push("attr", word);
      } else if (/^[A-Z]/.test(word)) {
        push("type", word);
      } else {
        push("plain", word);
      }
      i += word.length;
      continue;
    }

    // Punctuation & operators
    if (/[{}()[\].,:;?+\-*/=<>!&|^~]/.test(ch)) {
      push("punct", ch);
      i += 1;
      continue;
    }

    push("plain", ch);
    i += 1;
  }

  return tokens;
}

/**
 * Multi-tab or single-file precision code viewer with zero-dependency semantic syntax highlighting,
 * line highlighting, tabular line numbers, wrap toggle, and animated copy.
 */
export function ToneCodeBlock({
  tabs: tabsProp,
  code,
  title,
  language,
  highlightLines: rootHighlightLines,
  showLineNumbers = true,
  defaultWrap = false,
  showWrapToggle = true,
  highlight = true,
  locale: localeProp,
  className = "",
}: ToneCodeBlockProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const resolvedTabs = React.useMemo<ReadonlyArray<ToneCodeTab>>(() => {
    if (tabsProp && tabsProp.length > 0) return tabsProp;
    if (code !== undefined) {
      return [
        {
          id: "snippet",
          label: title ?? (language ? language.toUpperCase() : "TSX"),
          code,
          language,
          highlightLines: rootHighlightLines,
        },
      ];
    }
    return [];
  }, [tabsProp, code, title, language, rootHighlightLines]);

  const [activeId, setActiveId] = React.useState(resolvedTabs[0]?.id ?? "");
  const [wrapped, setWrapped] = React.useState(defaultWrap);
  const tabId = React.useId();

  React.useEffect(() => {
    if (resolvedTabs.length > 0 && !resolvedTabs.some((t) => t.id === activeId)) {
      setActiveId(resolvedTabs[0]!.id);
    }
  }, [resolvedTabs, activeId]);

  const current = resolvedTabs.find((t) => t.id === activeId) ?? resolvedTabs[0];
  const currentLang = React.useMemo(
    () => inferCodeLanguage(current, language),
    [current, language]
  );
  const lines = React.useMemo(() => (current?.code ?? "").split("\n"), [current?.code]);
  const highlightedSet = React.useMemo(() => {
    const src = current?.highlightLines ?? rootHighlightLines ?? [];
    return new Set(src);
  }, [current?.highlightLines, rootHighlightLines]);

  return (
    <div className={toneCn("tone-code-surface overflow-hidden", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5">
        <LayoutGroup id={tabId}>
          <div className="tone-no-scrollbar flex items-center gap-1 overflow-x-auto">
            {resolvedTabs.map((tab) => {
              const active = tab.id === current?.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={toneCn(
                    "tone-pressable tone-focus relative cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-1 text-[length:var(--tone-text-xs)] font-medium whitespace-nowrap transition-colors",
                    active
                      ? "text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={`${tabId}-pill`}
                      transition={TONE_SPRING_SNAPPY}
                      className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-elevated)] shadow-[var(--tone-shadow-xs)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
        <div className="flex shrink-0 items-center gap-1">
          {showWrapToggle && (
            <button
              type="button"
              aria-pressed={wrapped}
              aria-label={isZh ? "切换自动换行" : "Toggle line wrap"}
              title={isZh ? "切换自动换行" : "Toggle line wrap"}
              onClick={() => setWrapped((v) => !v)}
              className={toneCn(
                "tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors",
                wrapped
                  ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              )}
            >
              <WrapText size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </button>
          )}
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
      </div>

      <ToneTransitionPanel activeKey={current?.id ?? "empty"} direction={1}>
        <pre
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className={toneCn(
            "tone-scrollbar py-3 text-[length:var(--tone-text-sm)] leading-[1.68] text-[var(--tone-ink)]",
            wrapped ? "overflow-x-hidden" : "overflow-x-auto"
          )}
        >
          <code>
            {lines.map((line, i) => {
              const lineNo = i + 1;
              const isHighlighted = highlightedSet.has(lineNo);
              const tokens = highlight ? tokenizeCodeLine(line, currentLang) : null;
              return (
                <div
                  key={i}
                  className={toneCn(
                    "flex px-3.5",
                    isHighlighted &&
                      "border-l-2 border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] pl-3"
                  )}
                >
                  {showLineNumbers && (
                    <span
                      className={toneCn(
                        "tone-tabular mr-4 inline-block w-5 shrink-0 select-none text-right text-[length:var(--tone-text-xs)]",
                        isHighlighted ? "text-[var(--tone-accent-ink)]" : "text-[var(--tone-ink-faint)]"
                      )}
                    >
                      {lineNo}
                    </span>
                  )}
                  <span
                    className={toneCn(
                      "min-w-0 flex-1",
                      wrapped ? "break-words whitespace-pre-wrap" : "whitespace-pre"
                    )}
                  >
                    {tokens
                      ? tokens.map((tok, tIdx) => (
                          <span key={tIdx} style={TOKEN_COLOR_STYLE[tok.kind]}>
                            {tok.text}
                          </span>
                        ))
                      : line || " "}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </ToneTransitionPanel>
    </div>
  );
}

export const CodeBlock = ToneCodeBlock;
export type CodeTab = ToneCodeTab;
export type CodeBlockProps = ToneCodeBlockProps;
export type CodeLanguage = ToneCodeLanguage;
