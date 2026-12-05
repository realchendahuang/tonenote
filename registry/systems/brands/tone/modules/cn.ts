/* ==========================================================================
 * 0. Core Infrastructure Primitives (Class Merge, SSR Layout, Portal, Stack, Floating)
 * ========================================================================== */

const DISPLAY_TOKENS = new Set([
  "hidden",
  "block",
  "inline-block",
  "inline",
  "flex",
  "inline-flex",
  "grid",
  "inline-grid",
  "table",
  "table-row",
  "table-cell",
  "inline-table",
  "contents",
  "flow-root",
]);

const POSITION_TOKENS = new Set(["static", "fixed", "absolute", "relative", "sticky"]);

const TEXT_SIZE_TOKENS = new Set([
  "text-2xs",
  "text-xs",
  "text-sm",
  "text-base",
  "text-lg",
  "text-xl",
  "text-2xl",
  "text-3xl",
  "text-4xl",
  "text-5xl",
  "text-6xl",
  "text-7xl",
  "text-8xl",
  "text-9xl",
]);

const TEXT_ALIGN_TOKENS = new Set([
  "text-left",
  "text-center",
  "text-right",
  "text-justify",
  "text-start",
  "text-end",
]);

const TEXT_WRAP_TOKENS = new Set(["text-wrap", "text-nowrap", "text-balance", "text-pretty"]);

const TEXT_OVERFLOW_TOKENS = new Set(["text-ellipsis", "text-clip"]);

const BG_SIZE_TOKENS = new Set(["bg-auto", "bg-cover", "bg-contain"]);

const BG_POSITION_TOKENS = new Set([
  "bg-center",
  "bg-top",
  "bg-bottom",
  "bg-left",
  "bg-right",
  "bg-left-bottom",
  "bg-left-top",
  "bg-right-bottom",
  "bg-right-top",
]);

const BG_ATTACHMENT_TOKENS = new Set(["bg-fixed", "bg-local", "bg-scroll"]);

const FLEX_DIRECTION_TOKENS = new Set([
  "flex-row",
  "flex-row-reverse",
  "flex-col",
  "flex-col-reverse",
]);

const FLEX_WRAP_TOKENS = new Set(["flex-wrap", "flex-wrap-reverse", "flex-nowrap"]);

const FONT_WEIGHT_TOKENS = new Set([
  "font-thin",
  "font-extralight",
  "font-light",
  "font-normal",
  "font-medium",
  "font-semibold",
  "font-bold",
  "font-extrabold",
  "font-black",
]);

const FONT_FAMILY_TOKENS = new Set(["font-sans", "font-serif", "font-mono"]);

const BORDER_STYLE_TOKENS = new Set([
  "border-solid",
  "border-dashed",
  "border-dotted",
  "border-double",
  "border-hidden",
  "border-none",
]);

function splitClassModifiers(token: string): { prefix: string; base: string } {
  let depth = 0;
  let lastColon = -1;
  for (let i = 0; i < token.length; i += 1) {
    const ch = token[i];
    if (ch === "[") depth += 1;
    else if (ch === "]") depth = Math.max(0, depth - 1);
    else if (ch === ":" && depth === 0) lastColon = i;
  }
  if (lastColon === -1) return { prefix: "", base: token };
  return {
    prefix: token.slice(0, lastColon + 1),
    base: token.slice(lastColon + 1),
  };
}

function getConflictGroups(base: string): { group: string; clears?: string[] } | null {
  const clean = base.startsWith("!") ? base.slice(1) : base;
  if (DISPLAY_TOKENS.has(clean)) return { group: "display" };
  if (POSITION_TOKENS.has(clean)) return { group: "position" };
  if (TEXT_ALIGN_TOKENS.has(clean)) return { group: "text-align" };
  if (TEXT_WRAP_TOKENS.has(clean)) return { group: "text-wrap" };
  if (TEXT_OVERFLOW_TOKENS.has(clean)) return { group: "text-overflow" };
  if (FLEX_DIRECTION_TOKENS.has(clean)) return { group: "flex-direction" };
  if (FLEX_WRAP_TOKENS.has(clean)) return { group: "flex-wrap" };
  if (FONT_WEIGHT_TOKENS.has(clean)) return { group: "font-weight" };
  if (FONT_FAMILY_TOKENS.has(clean)) return { group: "font-family" };
  if (BORDER_STYLE_TOKENS.has(clean)) return { group: "border-style" };

  if (clean === "shrink" || /^shrink-/.test(clean)) return { group: "shrink" };
  if (clean === "grow" || /^grow-/.test(clean)) return { group: "grow" };
  if (/^opacity-/.test(clean)) return { group: "opacity" };
  if (/^leading-/.test(clean)) return { group: "leading" };
  if (/^tracking-/.test(clean)) return { group: "tracking" };

  if (clean === "border-collapse" || clean === "border-separate") {
    return { group: "border-collapse" };
  }
  if (/^border-spacing-/.test(clean)) return { group: "border-spacing" };
  if (clean === "border" || /^border-(0|2|4|8)$/.test(clean) || /^border-\[(length:|\d)/.test(clean)) {
    return {
      group: "border-width",
      clears: [
        "border-x-width",
        "border-y-width",
        "border-t-width",
        "border-r-width",
        "border-b-width",
        "border-l-width",
      ],
    };
  }
  if (/^border-x(-(0|2|4|8|\[(length:|\d).*\]))?$/.test(clean)) {
    return { group: "border-x-width", clears: ["border-l-width", "border-r-width"] };
  }
  if (/^border-y(-(0|2|4|8|\[(length:|\d).*\]))?$/.test(clean)) {
    return { group: "border-y-width", clears: ["border-t-width", "border-b-width"] };
  }
  if (/^border-t(-(0|2|4|8|\[(length:|\d).*\]))?$/.test(clean)) return { group: "border-t-width" };
  if (/^border-r(-(0|2|4|8|\[(length:|\d).*\]))?$/.test(clean)) return { group: "border-r-width" };
  if (/^border-b(-(0|2|4|8|\[(length:|\d).*\]))?$/.test(clean)) return { group: "border-b-width" };
  if (/^border-l(-(0|2|4|8|\[(length:|\d).*\]))?$/.test(clean)) return { group: "border-l-width" };
  if (/^border-/.test(clean) && !/^border-(t|r|b|l|x|y|s|e)-/.test(clean)) {
    return { group: "border-color" };
  }

  if (TEXT_SIZE_TOKENS.has(clean) || /^text-\[(length:|\d)/.test(clean)) {
    return { group: "text-size" };
  }
  if (/^text-shadow(-|$)/.test(clean)) return { group: "text-shadow" };
  if (/^text-/.test(clean)) return { group: "text-color" };

  if (/^p-/.test(clean)) return { group: "p", clears: ["px", "py", "pt", "pr", "pb", "pl"] };
  if (/^px-/.test(clean)) return { group: "px", clears: ["pl", "pr"] };
  if (/^py-/.test(clean)) return { group: "py", clears: ["pt", "pb"] };
  if (/^pt-/.test(clean)) return { group: "pt" };
  if (/^pr-/.test(clean)) return { group: "pr" };
  if (/^pb-/.test(clean)) return { group: "pb" };
  if (/^pl-/.test(clean)) return { group: "pl" };

  if (/^-?m-/.test(clean)) return { group: "m", clears: ["mx", "my", "mt", "mr", "mb", "ml"] };
  if (/^-?mx-/.test(clean)) return { group: "mx", clears: ["ml", "mr"] };
  if (/^-?my-/.test(clean)) return { group: "my", clears: ["mt", "mb"] };
  if (/^-?mt-/.test(clean)) return { group: "mt" };
  if (/^-?mr-/.test(clean)) return { group: "mr" };
  if (/^-?mb-/.test(clean)) return { group: "mb" };
  if (/^-?ml-/.test(clean)) return { group: "ml" };

  if (/^w-/.test(clean)) return { group: "w" };
  if (/^min-w-/.test(clean)) return { group: "min-w" };
  if (/^max-w-/.test(clean)) return { group: "max-w" };
  if (/^h-/.test(clean)) return { group: "h" };
  if (/^min-h-/.test(clean)) return { group: "min-h" };
  if (/^max-h-/.test(clean)) return { group: "max-h" };

  if (/^gap-x-/.test(clean)) return { group: "gap-x" };
  if (/^gap-y-/.test(clean)) return { group: "gap-y" };
  if (/^gap-/.test(clean)) return { group: "gap", clears: ["gap-x", "gap-y"] };

  if (/^overflow-x-/.test(clean)) return { group: "overflow-x" };
  if (/^overflow-y-/.test(clean)) return { group: "overflow-y" };
  if (/^overflow-/.test(clean)) return { group: "overflow", clears: ["overflow-x", "overflow-y"] };

  if (/^rounded(-|$)/.test(clean) && !/^rounded-(t|r|b|l|tl|tr|br|bl|s|e)-/.test(clean)) {
    return { group: "rounded" };
  }
  if (BG_SIZE_TOKENS.has(clean) || /^bg-\[length:/.test(clean)) return { group: "bg-size" };
  if (BG_POSITION_TOKENS.has(clean) || /^bg-\[position:/.test(clean)) {
    return { group: "bg-position" };
  }
  if (/^bg-(no-repeat|repeat(-x|-y|-round|-space)?)$/.test(clean)) return { group: "bg-repeat" };
  if (BG_ATTACHMENT_TOKENS.has(clean)) return { group: "bg-attachment" };
  if (/^bg-clip-/.test(clean)) return { group: "bg-clip" };
  if (/^bg-origin-/.test(clean)) return { group: "bg-origin" };
  if (/^bg-blend-/.test(clean)) return { group: "bg-blend" };
  if (
    clean === "bg-none" ||
    /^bg-(gradient|linear|radial|conic)-/.test(clean) ||
    /^bg-\[(url|image):/.test(clean) ||
    /^bg-\[url\(/.test(clean)
  ) {
    return { group: "bg-image" };
  }
  if (/^bg-/.test(clean)) return { group: "bg-color" };
  if (/^z-/.test(clean)) return { group: "z" };
  if (/^justify-/.test(clean)) return { group: "justify" };
  if (/^items-/.test(clean)) return { group: "items" };
  if (/^cursor-/.test(clean)) return { group: "cursor" };
  if (/^shadow(-|$)/.test(clean)) return { group: "shadow" };

  return null;
}

/**
 * Lightweight conflict-aware Tailwind class merger (zero external dependencies).
 * Correctly resolves `hidden` vs `flex/inline-flex/block/grid`, spacing, sizing, typography,
 * overflow, positioning and surface overrides per responsive/state modifier prefix.
 */
export function toneCn(...inputs: ReadonlyArray<string | false | null | undefined>): string {
  const tokens: string[] = [];
  for (const input of inputs) {
    if (!input) continue;
    const parts = input.trim().split(/\s+/);
    for (const part of parts) {
      if (part) tokens.push(part);
    }
  }
  if (tokens.length <= 1) return tokens[0] ?? "";

  const result: Array<string | null> = [];
  const groupIndex = new Map<string, number>();

  for (const token of tokens) {
    const { prefix, base } = splitClassModifiers(token);
    const conflict = getConflictGroups(base);
    if (conflict) {
      const key = `${prefix}${conflict.group}`;
      const prevIdx = groupIndex.get(key);
      if (prevIdx !== undefined) {
        result[prevIdx] = null;
      }
      if (conflict.clears) {
        for (const sub of conflict.clears) {
          const subKey = `${prefix}${sub}`;
          const subIdx = groupIndex.get(subKey);
          if (subIdx !== undefined) {
            result[subIdx] = null;
            groupIndex.delete(subKey);
          }
        }
      }
      groupIndex.set(key, result.length);
    }
    result.push(token);
  }

  return result.filter(Boolean).join(" ");
}

/** Standard shadcn/ui alias for `toneCn`. */
export const cn = toneCn;
