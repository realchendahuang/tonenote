import type { Locale } from "@tonenote/core";
import { Check, Code2, Copy, Eye, Moon, Sun } from "lucide-react";
import * as React from "react";
import {
  OpticalGridBackdrop,
  SlidingColorPillsBackdrop,
} from "@/components/docs/optical-stage-backdrops";
import { useGallery } from "@/state/gallery-store";

export type HighlightLanguage = "tsx" | "css" | "bash";

type TokenKind =
  | "plain"
  | "comment"
  | "string"
  | "keyword"
  | "tag"
  | "attr"
  | "number"
  | "type"
  | "punctuation";

interface CodeToken {
  kind: TokenKind;
  value: string;
}

const TSX_KEYWORDS = new Set([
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
  "as",
  "if",
  "else",
  "true",
  "false",
  "null",
  "undefined",
  "new",
  "async",
  "await",
]);

const BASH_KEYWORDS = new Set(["npx", "pnpm", "yarn", "bunx", "dlx", "add", "run", "install"]);

function tokenizeLine(line: string, lang: HighlightLanguage): CodeToken[] {
  const tokens: CodeToken[] = [];
  let i = 0;
  const len = line.length;

  const push = (kind: TokenKind, value: string) => {
    if (!value) return;
    const prev = tokens[tokens.length - 1];
    if (prev && prev.kind === kind) {
      prev.value += value;
    } else {
      tokens.push({ kind, value });
    }
  };

  while (i < len) {
    const ch = line[i];
    const rest = line.slice(i);

    if ((lang !== "bash" && rest.startsWith("//")) || (lang === "bash" && ch === "#")) {
      push("comment", rest);
      break;
    }

    if (rest.startsWith("/*")) {
      const end = rest.indexOf("*/", 2);
      const slice = end === -1 ? rest : rest.slice(0, end + 2);
      push("comment", slice);
      i += slice.length;
      continue;
    }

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
      push("string", line.slice(i, j));
      i = j;
      continue;
    }

    if (lang === "css" && rest.startsWith("--")) {
      const m = rest.match(/^--[a-zA-Z0-9_-]+/);
      if (m) {
        push("attr", m[0]);
        i += m[0].length;
        continue;
      }
    }

    if (lang === "tsx" && ch === "<") {
      const m = rest.match(/^(<\/?)([A-Za-z][A-Za-z0-9._-]*)/);
      if (m) {
        push("punctuation", m[1]);
        const tagName = m[2];
        push(/^[A-Z]/.test(tagName) ? "type" : "tag", tagName);
        i += m[0].length;
        continue;
      }
    }

    const numMatch = rest.match(/^-?\d+(?:\.\d+)?(?:px|rem|em|%|ms|s|vh|vw)?\b/);
    if (numMatch && (i === 0 || !/[A-Za-z0-9_$]/.test(line[i - 1]))) {
      push("number", numMatch[0]);
      i += numMatch[0].length;
      continue;
    }

    const idMatch = rest.match(/^[A-Za-z_$][A-Za-z0-9_$-]*/);
    if (idMatch) {
      const word = idMatch[0];
      const nextChar = line[i + word.length];
      if (lang === "bash") {
        push(BASH_KEYWORDS.has(word) ? "keyword" : "plain", word);
      } else if (lang === "css") {
        push(nextChar === ":" ? "attr" : "plain", word);
      } else if (TSX_KEYWORDS.has(word)) {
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

    if (/[{}()[\]<>/:;=.,+\-*&|!?]/.test(ch)) {
      push("punctuation", ch);
      i += 1;
      continue;
    }

    push("plain", ch);
    i += 1;
  }

  return tokens;
}

/**
 * Flexoki-harmonized semantic syntax tokens bound to the active light/dark theme.
 */
const TOKEN_COLOR: Record<TokenKind, string> = {
  plain: "var(--tone-ink)",
  comment: "var(--tok-comment, var(--tone-ink-faint))",
  string: "var(--tok-string, var(--tone-success-ink))",
  keyword: "var(--tok-keyword, var(--tone-ai-ink))",
  tag: "var(--tok-tag, var(--tone-info-ink))",
  attr: "var(--tok-attr, var(--tone-accent-ink))",
  number: "var(--tone-warning-ink)",
  type: "var(--tok-tag, var(--tone-info-ink))",
  punctuation: "var(--tone-ink-muted)",
};

export function HighlightedCode({
  code,
  lang = "tsx",
  dark = false,
  showLineNumbers = true,
}: {
  code: string;
  lang?: HighlightLanguage;
  dark?: boolean;
  showLineNumbers?: boolean;
}) {
  const lines = React.useMemo(() => code.replace(/\n$/, "").split("\n"), [code]);

  return (
    <pre
      data-tone-mode={dark ? "dark" : undefined}
      style={{ fontFamily: "var(--tone-font-mono)" }}
      className="m-0 min-w-0 text-[13px] leading-[1.65]"
    >
      <code className="block min-w-max">
        {lines.map((line, lineIdx) => {
          const tokens = tokenizeLine(line, lang);
          return (
            <div key={lineIdx} className="flex">
              {showLineNumbers ? (
                <span
                  aria-hidden="true"
                  className="tone-tabular mr-4 inline-block w-6 shrink-0 text-right text-[11px] text-[var(--tone-ink-faint)] opacity-60 select-none"
                >
                  {lineIdx + 1}
                </span>
              ) : null}
              <span className="flex-1 whitespace-pre">
                {tokens.length === 0
                  ? "\u00a0"
                  : tokens.map((tok, tokIdx) => (
                      <span
                        key={tokIdx}
                        style={{
                          color: TOKEN_COLOR[tok.kind],
                          fontStyle: tok.kind === "comment" ? "italic" : undefined,
                        }}
                      >
                        {tok.value}
                      </span>
                    ))}
              </span>
            </div>
          );
        })}
      </code>
    </pre>
  );
}

export interface CodePreviewCardProps {
  locale: Locale;
  code: string;
  children: React.ReactNode;
  lang?: HighlightLanguage;
  align?: "center" | "start";
  minHeightClass?: string;
  /** Optional subtle architectural backdrop behind live component previews. */
  backdrop?: "none" | "grid" | "pills" | "pills-live";
  /** Vertical placement of children inside the stage (use "top" for dropdown/select popups). */
  verticalAlign?: "center" | "top";
  /** Optional subtle file label shown at the top-right of the preview bar. */
  fileLabel?: string;
}

export function CodePreviewCard({
  locale,
  code,
  children,
  lang = "tsx",
  align = "center",
  verticalAlign = "center",
  minHeightClass = "min-h-[280px]",
  backdrop = "none",
  fileLabel,
}: CodePreviewCardProps) {
  const { mode: siteMode } = useGallery();
  const [tab, setTab] = React.useState<"preview" | "code">("preview");
  const [localModeOverride, setLocalModeOverride] = React.useState<"light" | "dark" | null>(null);
  const [copied, setCopied] = React.useState(false);

  const effectiveMode = localModeOverride ?? siteMode;

  const handleToggleLocalMode = React.useCallback(() => {
    setLocalModeOverride((prev) => {
      const current = prev ?? siteMode;
      return current === "dark" ? "light" : "dark";
    });
  }, [siteMode]);

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors.
    }
  }, [code]);

  return (
    <div className="max-w-full min-w-0 overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
      {/* Crisp Architectural Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-3 py-2">
        <div
          role="tablist"
          aria-label={locale === "zh" ? "预览与代码" : "Preview and code"}
          className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "preview"}
            onClick={() => setTab("preview")}
            className={[
              "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2.5 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
              tab === "preview"
                ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>{locale === "zh" ? "预览" : "Preview"}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "code"}
            onClick={() => setTab("code")}
            className={[
              "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2.5 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
              tab === "code"
                ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            <Code2 className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>{locale === "zh" ? "代码" : "Code"}</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {fileLabel ? (
            <span
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="hidden pr-1 text-[11px] text-[var(--tone-ink-faint)] sm:inline"
            >
              {fileLabel}
            </span>
          ) : null}

          {tab === "preview" ? (
            <button
              type="button"
              onClick={handleToggleLocalMode}
              aria-label={locale === "zh" ? "切换预览明暗" : "Toggle preview theme"}
              className="tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-transparent px-2 text-xs font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
            >
              {effectiveMode === "dark" ? (
                <>
                  <Moon className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>{locale === "zh" ? "深色" : "Dark"}</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>{locale === "zh" ? "浅色" : "Light"}</span>
                </>
              )}
            </button>
          ) : null}

          <button
            type="button"
            onClick={handleCopy}
            className="tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-transparent px-2 text-xs font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--tone-success)]" strokeWidth={1.75} />
                <span>{locale === "zh" ? "已复制" : "Copied"}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{locale === "zh" ? "复制" : "Copy"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Clean Radix Sand Neutral Stage or Highlighted Code */}
      {tab === "preview" ? (
        <div className="p-2">
          <div
            data-tone-mode={effectiveMode === "dark" ? "dark" : undefined}
            data-theme={effectiveMode}
            data-tone-liquid-stage=""
            style={{ color: "var(--tone-ink)" }}
            className={[
              effectiveMode === "dark" ? "dark" : "",
              "tone-stage relative flex w-full min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-stage)] p-6 sm:p-10",
              verticalAlign === "top" ? "justify-start pt-10 sm:pt-12" : "justify-center",
              align === "center" ? "items-center" : "items-stretch",
              minHeightClass,
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {backdrop === "grid" ? <OpticalGridBackdrop /> : null}
            {backdrop === "pills" || backdrop === "pills-live" ? (
              <SlidingColorPillsBackdrop animated={false} />
            ) : null}
            <div
              className={[
                "relative z-10 flex w-full min-w-0 flex-col justify-center",
                align === "center" ? "items-center" : "items-stretch",
              ].join(" ")}
            >
              {children}
            </div>
          </div>
        </div>
      ) : (
        <div className="tone-scrollbar max-h-[440px] max-w-full min-w-0 overflow-auto bg-[var(--tone-bg-subtle)] px-4 py-4 sm:px-5">
          <HighlightedCode code={code} lang={lang} dark={siteMode === "dark"} />
        </div>
      )}
    </div>
  );
}
