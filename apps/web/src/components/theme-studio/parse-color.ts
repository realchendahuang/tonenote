type CuloriHelpers = {
  clampRgb: typeof import("culori").clampRgb;
  formatHex: typeof import("culori").formatHex;
  parse: typeof import("culori").parse;
  toRgb: ReturnType<typeof import("culori").converter<"rgb">>;
};

let culoriPromise: Promise<CuloriHelpers> | null = null;

function loadCulori(): Promise<CuloriHelpers> {
  if (!culoriPromise) {
    culoriPromise = import("culori").then((mod) => ({
      clampRgb: mod.clampRgb,
      formatHex: mod.formatHex,
      parse: mod.parse,
      toRgb: mod.converter("rgb"),
    }));
  }
  return culoriPromise;
}

/**
 * Synchronous fast-path for standard `#rrggbb` / `#rgb` hex inputs so dragging
 * the color picker never needs to parse via `culori`.
 */
export function parseHexFast(raw: string): string | null {
  const trimmed = raw.trim();
  if (/^#[0-9a-f]{6}$/i.test(trimmed)) {
    return trimmed.toLowerCase();
  }
  if (/^#[0-9a-f]{3}$/i.test(trimmed)) {
    const [, r, g, b] = trimmed.toLowerCase();
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return null;
}

/**
 * Lazily loads `culori` only when parsing non-hex CSS colors (`oklch(...)`,
 * `rgb(...)`, `hsl(...)`, named colors, etc.) to keep the Theme Studio chunk lean.
 */
export async function parseColorToHexLazy(raw: string): Promise<string | null> {
  const fast = parseHexFast(raw);
  if (fast) return fast;

  const trimmed = raw.trim();
  if (!trimmed) return null;

  try {
    const { clampRgb, formatHex, parse, toRgb } = await loadCulori();
    const parsed = parse(trimmed);
    const rgb = parsed ? clampRgb(toRgb(parsed)) : undefined;
    const normalized = rgb ? formatHex(rgb)?.toLowerCase() : undefined;
    return normalized && /^#[0-9a-f]{6}$/.test(normalized) ? normalized : null;
  } catch {
    return null;
  }
}
