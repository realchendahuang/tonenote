"use client";

import { ChevronDown, ChevronUp, WrapText } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { TONE_REDUCED_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { useReducedMotion, useToneLocale } from "../portal";
import { ToneCopyButton } from "./copy-button";
import { ToneTransitionPanel } from "./transition-panel";

export type ToneCodeLanguage =
  | "tsx"
  | "ts"
  | "jsx"
  | "js"
  | "css"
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
  /** 1-based line numbers highlighted as inline diff additions (`+`). */
  addedLines?: ReadonlyArray<number>;
  /** 1-based line numbers highlighted as inline diff removals (`−`). */
  removedLines?: ReadonlyArray<number>;
  showLineNumbers?: boolean;
  /** Enable/disable soft line wrapping toggle (default `false`). */
  defaultWrap?: boolean;
  /** Show wrap toggle control in header (default `true`). */
  showWrapToggle?: boolean;
  /** Collapse long blocks behind an expand/collapse bar (defaults to `16` visible lines when `true`). */
  collapsible?: boolean;
  /** Maximum lines visible before collapsing (automatically enables collapse bar when exceeded). */
  maxVisibleLines?: number;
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

const CODE_PY_KEYWORDS = new Set([
  "def",
  "class",
  "return",
  "import",
  "from",
  "as",
  "if",
  "elif",
  "else",
  "for",
  "while",
  "in",
  "not",
  "and",
  "or",
  "is",
  "with",
  "try",
  "except",
  "finally",
  "raise",
  "yield",
  "async",
  "await",
  "lambda",
  "pass",
  "break",
  "continue",
  "True",
  "False",
  "None",
  "self",
]);

const CODE_SQL_KEYWORDS = new Set([
  "SELECT",
  "FROM",
  "WHERE",
  "INSERT",
  "INTO",
  "VALUES",
  "UPDATE",
  "SET",
  "DELETE",
  "CREATE",
  "TABLE",
  "INDEX",
  "ALTER",
  "DROP",
  "JOIN",
  "LEFT",
  "RIGHT",
  "INNER",
  "OUTER",
  "ON",
  "GROUP",
  "BY",
  "ORDER",
  "HAVING",
  "LIMIT",
  "OFFSET",
  "AS",
  "AND",
  "OR",
  "NOT",
  "NULL",
  "IS",
  "IN",
  "EXISTS",
  "CASE",
  "WHEN",
  "THEN",
  "ELSE",
  "END",
  "DISTINCT",
  "COUNT",
  "SUM",
  "AVG",
  "MIN",
  "MAX",
  "ASC",
  "DESC",
  "WITH",
  "UNION",
  "RETURNING",
]);

const CODE_GO_KEYWORDS = new Set([
  "package",
  "import",
  "func",
  "return",
  "var",
  "const",
  "type",
  "struct",
  "interface",
  "map",
  "chan",
  "go",
  "defer",
  "select",
  "case",
  "default",
  "if",
  "else",
  "for",
  "range",
  "switch",
  "break",
  "continue",
  "true",
  "false",
  "nil",
  "err",
  "error",
]);

const CODE_RUST_KEYWORDS = new Set([
  "fn",
  "let",
  "mut",
  "pub",
  "struct",
  "enum",
  "impl",
  "trait",
  "for",
  "in",
  "while",
  "loop",
  "if",
  "else",
  "match",
  "return",
  "use",
  "mod",
  "crate",
  "super",
  "self",
  "Self",
  "async",
  "await",
  "move",
  "where",
  "type",
  "const",
  "static",
  "ref",
  "true",
  "false",
  "Some",
  "None",
  "Ok",
  "Err",
]);

const CODE_SWIFT_KEYWORDS = new Set([
  "import",
  "struct",
  "class",
  "enum",
  "protocol",
  "extension",
  "func",
  "var",
  "let",
  "return",
  "if",
  "else",
  "guard",
  "switch",
  "case",
  "default",
  "for",
  "in",
  "while",
  "async",
  "await",
  "throws",
  "try",
  "catch",
  "some",
  "any",
  "public",
  "private",
  "internal",
  "static",
  "self",
  "true",
  "false",
  "nil",
]);

const CODE_KOTLIN_KEYWORDS = new Set([
  "package",
  "import",
  "fun",
  "val",
  "var",
  "class",
  "data",
  "sealed",
  "object",
  "interface",
  "override",
  "private",
  "public",
  "internal",
  "suspend",
  "return",
  "if",
  "else",
  "when",
  "for",
  "in",
  "while",
  "try",
  "catch",
  "finally",
  "null",
  "true",
  "false",
  "this",
  "super",
  "companion",
]);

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
  if (
    label.endsWith(".ts") ||
    label.endsWith(".tsx") ||
    label.endsWith(".jsx") ||
    label.endsWith(".js")
  ) {
    return "tsx";
  }
  const sample = (tab?.code ?? "").trimStart();
  if (sample.startsWith("diff --git") || /^@@\s+-\d+/.test(sample)) return "diff";
  if (sample.startsWith("{") || sample.startsWith("[")) return "json";
  if (sample.startsWith("--") || sample.startsWith(":root") || sample.startsWith("@import"))
    return "css";
  if (/^(?:SELECT|INSERT|UPDATE|DELETE|CREATE|WITH)\b/i.test(sample)) return "sql";
  if (/^(?:def|class|from\s+\S+\s+import)\b/.test(sample)) return "python";
  if (/^package\s+\w+/.test(sample) && /\bfunc\b/.test(sample)) return "go";
  if (/^(?:pub\s+)?fn\s+\w+/.test(sample)) return "rust";
  if (/^import\s+SwiftUI\b/.test(sample)) return "swift";
  if (/^(?:@Composable|fun\s+\w+)/.test(sample)) return "kotlin";
  if (/^(?:npx|pnpm|npm|yarn|bun|curl|git)\b/.test(sample)) return "bash";
  return "tsx";
}

function tokenizeCodeLine(line: string, lang: ToneCodeLanguage): CodeToken[] {
  if (!line || lang === "text") return [{ kind: "plain", text: line || " " }];
  if (lang === "diff") {
    if (line.startsWith("@@")) return [{ kind: "type", text: line }];
    if (line.startsWith("+++") || line.startsWith("---") || line.startsWith("diff ")) {
      return [{ kind: "comment", text: line }];
    }
    return [{ kind: "plain", text: line }];
  }

  const isPy = lang === "python" || lang === "py";
  const isSql = lang === "sql";
  const isGo = lang === "go";
  const isRust = lang === "rust" || lang === "rs";
  const isSwift = lang === "swift";
  const isKotlin = lang === "kotlin" || lang === "kt";
  const isBash = lang === "bash" || lang === "sh";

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

    // Line & block comments
    const isLineComment =
      isBash || isPy ? ch === "#" : isSql ? rest.startsWith("--") : rest.startsWith("//");
    if (isLineComment || rest.startsWith("/*")) {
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

    // Decorators / annotations / Rust attributes
    if ((isPy || isSwift || isKotlin) && ch === "@") {
      const decMatch = rest.match(/^@[A-Za-z_][A-Za-z0-9_.]*/);
      if (decMatch) {
        push("attr", decMatch[0]);
        i += decMatch[0].length;
        continue;
      }
    }
    if (isRust && rest.startsWith("#[")) {
      const end = rest.indexOf("]");
      const slice = end >= 0 ? rest.slice(0, end + 1) : rest;
      push("attr", slice);
      i += slice.length;
      continue;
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
    if (isBash) {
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
      if (isBash) {
        push(BASH_KEYWORDS.has(word) ? "keyword" : "plain", word);
      } else if (lang === "json") {
        push(word === "true" || word === "false" || word === "null" ? "keyword" : "plain", word);
      } else if (lang === "css") {
        push(nextChar === ":" ? "type" : "plain", word);
      } else if (isSql) {
        push(CODE_SQL_KEYWORDS.has(word.toUpperCase()) ? "keyword" : "plain", word);
      } else if (isPy) {
        push(CODE_PY_KEYWORDS.has(word) ? "keyword" : /^[A-Z]/.test(word) ? "type" : "plain", word);
      } else if (isGo) {
        push(CODE_GO_KEYWORDS.has(word) ? "keyword" : /^[A-Z]/.test(word) ? "type" : "plain", word);
      } else if (isRust) {
        push(
          CODE_RUST_KEYWORDS.has(word)
            ? "keyword"
            : nextChar === "!"
              ? "tag"
              : /^[A-Z]/.test(word)
                ? "type"
                : "plain",
          word
        );
      } else if (isSwift) {
        push(
          CODE_SWIFT_KEYWORDS.has(word) ? "keyword" : /^[A-Z]/.test(word) ? "type" : "plain",
          word
        );
      } else if (isKotlin) {
        push(
          CODE_KOTLIN_KEYWORDS.has(word) ? "keyword" : /^[A-Z]/.test(word) ? "type" : "plain",
          word
        );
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
 * inline diff lines, long-code collapsing, line highlighting, tabular line numbers, wrap toggle, and animated copy.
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
      defaultWrap = false,
      showWrapToggle = true,
      collapsible = false,
      maxVisibleLines,
      highlight = true,
      locale: localeProp,
      className = "",
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const reduced = useReducedMotion();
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
            addedLines: rootAddedLines,
            removedLines: rootRemovedLines,
          },
        ];
      }
      return [];
    }, [tabsProp, code, title, language, rootHighlightLines, rootAddedLines, rootRemovedLines]);

    const [activeId, setActiveId] = React.useState(resolvedTabs[0]?.id ?? "");
    const [wrapped, setWrapped] = React.useState(defaultWrap);
    const [expanded, setExpanded] = React.useState(false);
    const tabId = React.useId();
    const tabButtonRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
    const hasMultipleTabs = resolvedTabs.length > 1;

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
    const visibleLines = canCollapse && !expanded ? lines.slice(0, collapseLimit) : lines;
    const hasDiffGutter = addedSet.size > 0 || removedSet.size > 0 || currentLang === "diff";

    const panelId = `${tabId}-panel`;
    const activeTabDomId = current ? `${tabId}-tab-${current.id}` : undefined;

    return (
      <div
        ref={ref}
        className={toneCn(
          "tone-code-surface overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
          className
        )}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
          <LayoutGroup id={tabId}>
            <div
              role={hasMultipleTabs ? "tablist" : undefined}
              aria-label={hasMultipleTabs ? (isZh ? "代码标签页" : "Code tabs") : undefined}
              className="tone-no-scrollbar flex items-center gap-1 overflow-x-auto py-0.5"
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
                    role={hasMultipleTabs ? "tab" : undefined}
                    aria-selected={hasMultipleTabs ? active : undefined}
                    aria-controls={hasMultipleTabs ? panelId : undefined}
                    tabIndex={hasMultipleTabs ? (active ? 0 : -1) : 0}
                    onKeyDown={
                      hasMultipleTabs
                        ? (e) => {
                            const total = resolvedTabs.length;
                            let nextIdx: number | null = null;
                            if (e.key === "ArrowRight") nextIdx = (idx + 1) % total;
                            else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + total) % total;
                            else if (e.key === "Home") nextIdx = 0;
                            else if (e.key === "End") nextIdx = total - 1;
                            if (nextIdx !== null) {
                              e.preventDefault();
                              const target = resolvedTabs[nextIdx];
                              if (target) {
                                setActiveId(target.id);
                                setExpanded(false);
                                tabButtonRefs.current[nextIdx]?.focus();
                              }
                            }
                          }
                        : undefined
                    }
                    onClick={() => {
                      setActiveId(tab.id);
                      setExpanded(false);
                    }}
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
                        transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                        className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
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
          <div
            id={hasMultipleTabs ? panelId : undefined}
            role={hasMultipleTabs ? "tabpanel" : undefined}
            aria-labelledby={hasMultipleTabs ? activeTabDomId : undefined}
            className="relative"
          >
            <pre
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className={toneCn(
                "tone-scrollbar py-3 text-[length:var(--tone-text-sm)] leading-[1.68] text-[var(--tone-ink)]",
                wrapped ? "overflow-x-hidden" : "overflow-x-auto"
              )}
            >
              <code>
                {visibleLines.map((line, i) => {
                  const lineNo = i + 1;
                  const isAdded =
                    addedSet.has(lineNo) ||
                    (currentLang === "diff" && line.startsWith("+") && !line.startsWith("+++"));
                  const isRemoved =
                    removedSet.has(lineNo) ||
                    (currentLang === "diff" && line.startsWith("-") && !line.startsWith("---"));
                  const isHighlighted = !isAdded && !isRemoved && highlightedSet.has(lineNo);
                  const tokens = highlight ? tokenizeCodeLine(line, currentLang) : null;
                  return (
                    <div
                      key={i}
                      className={toneCn(
                        "flex px-3.5",
                        isAdded &&
                          "border-l-2 border-[var(--tone-success)] bg-[var(--tone-success-soft)] pl-3",
                        isRemoved &&
                          "border-l-2 border-[var(--tone-danger)] bg-[var(--tone-danger-soft)] pl-3",
                        isHighlighted &&
                          "border-l-2 border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] pl-3"
                      )}
                    >
                      {showLineNumbers && (
                        <span
                          className={toneCn(
                            "tone-tabular mr-3 inline-block w-5 shrink-0 select-none text-right text-[length:var(--tone-text-xs)]",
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
            {canCollapse && !expanded && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[var(--tone-bg-surface)] to-transparent"
              />
            )}
          </div>
          {canCollapse && (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
              className="tone-focus flex w-full cursor-pointer items-center justify-center gap-1.5 border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-1.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              {expanded ? (
                <>
                  <ChevronUp size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "收起代码" : "Collapse code"}</span>
                </>
              ) : (
                <>
                  <ChevronDown size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>
                    {isZh ? `展开全部 ${lines.length} 行` : `Show all ${lines.length} lines`}
                  </span>
                </>
              )}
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
