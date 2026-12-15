/* ==========================================================================
 * Tone UI Motion Audit Core — Slow-Motion Contact Sheet Generator
 *
 * Composes sampled JPEG frames into an annotated horizontal grid contact
 * sheet (zero external image-processing dependencies):
 *   - Renders via headless Chrome CDP into a crisp PNG (Radix Sand #f2f2ef
 *     canvas, #ffffff frame cards, normal-speed millisecond or scroll-% labels)
 *   - Falls back cleanly to a standalone HTML sheet if no sheet renderer is
 *     available (e.g., restricted environments)
 * ========================================================================== */

import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { safeFileStem } from "../skill-cli/workspace.ts";

export interface RecordedFrame {
  data: string;
  t: number;
  label?: string;
}

export type SheetHtmlToPngRenderer = (html: string, width: number) => Promise<Buffer>;

export interface WriteContactSheetOptions {
  outDir: string;
  index: number;
  label: string;
  frames: readonly RecordedFrame[];
  t0: number;
  slow: number;
  maxFrames?: number;
  keepAll?: boolean;
  caption?: (frame: RecordedFrame) => string;
  renderHtmlToPng?: SheetHtmlToPngRenderer;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildContactSheetHtml(options: {
  label: string;
  frames: readonly RecordedFrame[];
  t0: number;
  slow: number;
  maxFrames?: number;
  keepAll?: boolean;
  caption?: (frame: RecordedFrame) => string;
}): { html: string; pickedCount: number } {
  const maxFrames = options.maxFrames ?? 12;
  const unique = options.keepAll
    ? [...options.frames]
    : options.frames.filter((f, i) => i === 0 || f.data !== options.frames[i - 1]?.data);

  const count = Math.min(maxFrames, unique.length);
  const picked: RecordedFrame[] = [];
  for (let i = 0; i < count; i++) {
    const idx = Math.round((i * (unique.length - 1)) / Math.max(1, count - 1));
    const frame = unique[idx];
    if (frame) picked.push(frame);
  }

  const cells = picked
    .map((f) => {
      const cap = options.caption
        ? options.caption(f)
        : f.label
          ? f.label
          : `${Math.max(0, Math.round(((f.t - options.t0) * 1000) / Math.max(1, options.slow)))}ms`;
      return `<figure><img src="data:image/jpeg;base64,${f.data}" alt="${escapeHtml(cap)}"><figcaption>${escapeHtml(cap)}</figcaption></figure>`;
    })
    .join("");

  const note = options.caption ? "" : ` (normal-speed ms · recorded at ${options.slow}x slow-mo)`;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 16px; background: #f2f2ef; color: #1a1a17; font: 500 13px/1.4 -apple-system, BlinkMacSystemFont, "Inter", "PingFang SC", sans-serif; }
  h1 { font-size: 14px; font-weight: 600; margin: 0 0 12px; color: #1a1a17; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
  figure { margin: 0; background: #ffffff; border: 1px solid rgba(26, 26, 23, 0.12); border-radius: 8px; overflow: hidden; }
  img { display: block; width: 100%; height: auto; }
  figcaption { padding: 5px 8px; font-size: 12px; color: #5c5b57; font-variant-numeric: tabular-nums; border-top: 1px solid rgba(26, 26, 23, 0.08); }
</style>
</head>
<body>
<h1>${escapeHtml(options.label)} · ${picked.length} frame(s)${escapeHtml(note)}</h1>
<div class="grid">${cells}</div>
</body>
</html>`;

  return { html, pickedCount: picked.length };
}

export async function writeContactSheet(options: WriteContactSheetOptions): Promise<string | null> {
  if (options.frames.length === 0) return null;
  mkdirSync(options.outDir, { recursive: true });
  const { html, pickedCount } = buildContactSheetHtml(options);
  if (pickedCount === 0) return null;

  const prefix = String(options.index).padStart(2, "0");
  const stem = safeFileStem(options.label, "motion").slice(0, 48);

  if (options.renderHtmlToPng) {
    try {
      const pngBuffer = await options.renderHtmlToPng(html, 1200);
      const pngPath = path.join(options.outDir, `motion-${prefix}-${stem}.png`);
      writeFileSync(pngPath, pngBuffer);
      return path.relative(process.cwd(), pngPath) || pngPath;
    } catch {
      // Fall back to standalone HTML sheet if PNG capture fails
    }
  }

  const htmlPath = path.join(options.outDir, `motion-${prefix}-${stem}.html`);
  writeFileSync(htmlPath, html, "utf8");
  return path.relative(process.cwd(), htmlPath) || htmlPath;
}
