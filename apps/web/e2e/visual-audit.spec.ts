import path from "node:path";
import { expect, type Page, test } from "@playwright/test";
import * as esbuild from "esbuild";

const REPO_ROOT = process.cwd();

let cachedInspectorIife: string | null = null;

function getInspectorCoreIife(): string {
  if (cachedInspectorIife !== null) return cachedInspectorIife;
  const built = esbuild.buildSync({
    stdin: {
      contents: `
        import {
          inspectToneDocument,
          serializeInspectorReport,
        } from "./packages/vanilla/src/inspector.ts";
        globalThis.__toneAuditInspect = (opts) =>
          serializeInspectorReport(
            inspectToneDocument({ ...(opts ?? {}), includeElementRefs: false })
          );
      `,
      resolveDir: REPO_ROOT,
      loader: "ts",
    },
    bundle: true,
    minify: true,
    format: "iife",
    platform: "browser",
    target: ["es2020"],
    write: false,
  });
  cachedInspectorIife = built.outputFiles[0]?.text ?? "";
  if (!cachedInspectorIife) {
    throw new Error(
      `Failed to bundle packages/vanilla/src/inspector.ts from ${path.resolve(REPO_ROOT)}`
    );
  }
  return cachedInspectorIife;
}

interface SerializedInspectorIssue {
  id: string;
  ruleId: string;
  severity: "error" | "warning";
  message: string;
  suggestion: string;
  selector: string;
  measured?: string;
  expected?: string;
}

interface SerializedInspectorReport {
  version: string;
  score: number;
  grade: "aligned" | "polish" | "off-system";
  errorCount: number;
  warningCount: number;
  issues: SerializedInspectorIssue[];
}

async function runToneInspectorOnPage(page: Page): Promise<SerializedInspectorReport> {
  const alreadyLoaded = await page.evaluate(
    () =>
      typeof (globalThis as unknown as { __toneAuditInspect?: unknown }).__toneAuditInspect ===
      "function"
  );
  if (!alreadyLoaded) {
    await page.addScriptTag({ content: getInspectorCoreIife() });
  }
  return await page.evaluate(() => {
    const win = globalThis as unknown as {
      __toneAuditInspect: (opts?: Record<string, unknown>) => SerializedInspectorReport;
    };
    return win.__toneAuditInspect({ maxElements: 1500, includeElementRefs: false });
  });
}

const AUDIT_ROUTES = [
  "/en",
  "/en/components",
  "/en/patterns",
  "/zh/patterns",
  "/zh/components/app-shell",
  "/zh/patterns/auth-glass-block",
  "/zh/patterns/knowledge-docs-block",
  "/zh/patterns/agent-studio-block",
  "/zh/components/agent-graph",
  "/zh/components/context-tray",
  "/en/components/button",
  "/en/components/badge",
  "/en/components/card",
  "/en/components/switch",
  "/en/components/checkbox",
  "/en/components/radio-group",
  "/en/components/slider",
  "/en/components/date-picker",
  "/en/components/time-picker",
  "/en/components/callout",
  "/en/components/alert",
  "/en/components/tabs",
  "/en/components/glass",
  "/en/components/number-keyboard",
  "/en/components/number-field",
  "/en/components/input",
  "/en/components/select",
  "/en/components/accordion",
  "/en/guidelines/states",
  "/zh/guidelines",
  "/zh/guidelines/principles",
  "/zh/guidelines/typography",
  "/zh/guidelines/motion",
  "/zh/guidelines/charting",
  "/en/guidelines/component-architecture",
  "/zh/guidelines/component-architecture",
  "/en/ai",
  "/zh/ai",
  "/en/showcase",
  "/zh/showcase",
  "/en/comparisons",
  "/zh/comparisons",
  "/en/comparisons/genui",
  "/zh/comparisons/genui",
  "/ja",
  "/ja/about",
  "/zh-tw",
  "/ko",
  "/de",
  "/ar",
  "/ar/about",
] as const;

const MOBILE_SPOT_ROUTES = [
  "/en",
  "/zh",
  "/zh-tw",
  "/ja",
  "/ko",
  "/fr",
  "/de",
  "/es",
  "/pt",
  "/ar",
  "/en/components",
  "/en/components/button",
  "/en/components/date-picker",
  "/en/components/time-picker",
  "/en/components/radio-group",
  "/en/components/input",
  "/zh/patterns",
  "/zh/components/app-shell",
  "/zh/patterns/knowledge-docs-block",
  "/zh/patterns/agent-studio-block",
  "/zh/components/agent-graph",
  "/zh/components/context-tray",
  "/zh/guidelines",
  "/zh/guidelines/principles",
  "/zh/guidelines/motion",
  "/en/guidelines/component-architecture",
  "/zh/guidelines/component-architecture",
  "/en/ai",
  "/zh/ai",
  "/en/showcase",
  "/zh/showcase",
  "/en/comparisons",
  "/zh/comparisons",
  "/en/comparisons/genui",
  "/zh/comparisons/genui",
] as const;

async function applyThemeMode(page: Page, mode: "light" | "dark"): Promise<void> {
  await page.evaluate((m) => {
    const html = document.documentElement;
    if (m === "dark") {
      html.classList.add("dark");
      html.setAttribute("data-theme", "dark");
      html.setAttribute("data-tone-mode", "dark");
      html.setAttribute("data-tn-mode", "dark");
    } else {
      html.classList.remove("dark");
      html.setAttribute("data-theme", "light");
      html.setAttribute("data-tone-mode", "light");
      html.setAttribute("data-tn-mode", "light");
    }
    html.setAttribute("data-tone-motion", "instant");
    void html.offsetHeight;
  }, mode);
}

test.describe("Tone UI Zero-Drift Real-Browser Physical Rendering Gate", () => {
  for (const mode of ["dark", "light"] as const) {
    test(`[${mode}] enforces 7 physical layout, contrast, optics, and CSS compilation invariants across core routes`, async ({
      page,
    }) => {
      const runtimeErrors: string[] = [];
      const nativeDialogs: string[] = [];
      page.on("dialog", async (dialog) => {
        nativeDialogs.push(`[${mode}] ${dialog.type()}("${dialog.message().slice(0, 80)}")`);
        await dialog.dismiss().catch(() => {});
      });
      page.on("pageerror", (err) => runtimeErrors.push(`pageerror: ${err.message}`));
      page.on("console", (msg) => {
        if (msg.type() === "error") runtimeErrors.push(`console.error: ${msg.text()}`);
      });
      page.on("response", (res) => {
        if (res.status() >= 400 && !res.url().includes("favicon")) {
          runtimeErrors.push(`HTTP ${res.status()}: ${res.url()}`);
        }
      });

      const allFailures: string[] = [];

      for (const route of AUDIT_ROUTES) {
        await page.goto(route, { waitUntil: "networkidle" });
        await applyThemeMode(page, mode);
        await page.waitForTimeout(120);

        const routeFailures = await page.evaluate(
          ({ currentRoute, currentMode }) => {
            const failures: string[] = [];
            const isDark = currentMode === "dark";

            // Color parser with Map cache + 1x1 Canvas CSS Color 4 evaluator (supports oklch(), color-mix(), display-p3)
            const colorCache = new Map<
              string,
              { r: number; g: number; b: number; a: number } | null
            >();
            const colorCanvas = document.createElement("canvas");
            colorCanvas.width = 1;
            colorCanvas.height = 1;
            const colorCtx = colorCanvas.getContext("2d", { willReadFrequently: true });

            const parseColor = (raw: string | null | undefined) => {
              if (!raw) return null;
              const key = raw.trim();
              if (!key) return null;
              if (colorCache.has(key)) return colorCache.get(key) ?? null;

              let parsed: { r: number; g: number; b: number; a: number } | null = null;
              if (key === "transparent") {
                parsed = { r: 0, g: 0, b: 0, a: 0 };
              } else {
                const m = key.match(
                  /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/i
                );
                if (m) {
                  const alphaRaw = m[4];
                  const a =
                    alphaRaw === undefined
                      ? 1
                      : alphaRaw.endsWith("%")
                        ? Number.parseFloat(alphaRaw) / 100
                        : Number(alphaRaw);
                  parsed = { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a };
                } else if (colorCtx) {
                  // Dual-sentinel Canvas evaluation handles oklch(), oklab(), color-mix(), hex, hsl, named colors
                  colorCtx.clearRect(0, 0, 1, 1);
                  colorCtx.fillStyle = "#010203";
                  colorCtx.fillStyle = key;
                  let accepted = colorCtx.fillStyle !== "#010203";
                  if (!accepted) {
                    colorCtx.fillStyle = "#040506";
                    colorCtx.fillStyle = key;
                    accepted = colorCtx.fillStyle !== "#040506";
                  }
                  if (accepted) {
                    colorCtx.fillRect(0, 0, 1, 1);
                    const d = colorCtx.getImageData(0, 0, 1, 1).data;
                    parsed = { r: d[0]!, g: d[1]!, b: d[2]!, a: d[3]! / 255 };
                  }
                }
              }
              colorCache.set(key, parsed);
              return parsed;
            };

            const relLum = (c: { r: number; g: number; b: number }) => {
              const lin = (v: number) => {
                const s = v / 255;
                return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
              };
              return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
            };

            const contrastRatio = (
              a: { r: number; g: number; b: number },
              b: { r: number; g: number; b: number }
            ) => {
              const la = relLum(a);
              const lb = relLum(b);
              return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
            };

            const firstTextRect = (el: Element): DOMRect | null => {
              if (typeof document.createRange !== "function") return null;
              for (const node of Array.from(el.childNodes)) {
                if (node.nodeType !== Node.TEXT_NODE) continue;
                const text = node.textContent || "";
                const start = text.search(/\S/);
                if (start < 0) continue;
                const end = text.trimEnd().length;
                const range = document.createRange();
                range.setStart(node, start);
                range.setEnd(node, end);
                for (const rect of Array.from(range.getClientRects())) {
                  if (rect.width > 0 && rect.height > 0) return rect;
                }
              }
              return null;
            };

            const rootToneBgColor = parseColor(
              getComputedStyle(document.documentElement).getPropertyValue("--tone-bg")
            );
            const fallbackBaseBg =
              rootToneBgColor && rootToneBgColor.a >= 0.99
                ? { r: rootToneBgColor.r, g: rootToneBgColor.g, b: rootToneBgColor.b }
                : isDark
                  ? { r: 17, g: 17, b: 16 }
                  : { r: 253, g: 253, b: 252 };

            // Hit-stack effective background sampler using Range.getClientRects() + elementsFromPoint()
            // with offscreen ancestor spatial containment & clip fallback.
            const resolveEffectiveBg = (
              el: Element | null,
              preferTextRect = false
            ): { r: number; g: number; b: number } => {
              if (!el) return fallbackBaseBg;
              const sampleRect =
                (preferTextRect ? firstTextRect(el) : null) ?? el.getBoundingClientRect();
              const cx = sampleRect.left + sampleRect.width / 2;
              const cy = sampleRect.top + sampleRect.height / 2;

              let stack: Element[] = [];
              if (
                sampleRect.width > 0 &&
                sampleRect.height > 0 &&
                cx >= 0 &&
                cx < window.innerWidth &&
                cy >= 0 &&
                cy < window.innerHeight &&
                typeof document.elementsFromPoint === "function"
              ) {
                const hit = document.elementsFromPoint(cx, cy);
                const idx = hit.indexOf(el);
                if (idx >= 0) {
                  stack = hit.slice(idx);
                }
              }

              if (stack.length === 0) {
                let cur: Element | null = el;
                while (cur) {
                  const cr = cur.getBoundingClientRect();
                  const containsPt =
                    sampleRect.width <= 0 ||
                    sampleRect.height <= 0 ||
                    cur === el ||
                    (cx >= cr.left - 1 &&
                      cx <= cr.right + 1 &&
                      cy >= cr.top - 1 &&
                      cy <= cr.bottom + 1);
                  if (containsPt) stack.push(cur);
                  cur = cur.parentElement;
                }
              }

              const layers: Array<{ r: number; g: number; b: number; a: number }> = [];
              for (const node of stack) {
                const ncs = getComputedStyle(node);
                if (Number.parseFloat(ncs.opacity) <= 0.05) continue;
                const c = parseColor(ncs.backgroundColor);
                if (c && c.a > 0) {
                  layers.push(c);
                  if (c.a >= 0.999) break;
                }
              }

              let out = { ...fallbackBaseBg };
              for (let i = layers.length - 1; i >= 0; i--) {
                const l = layers[i]!;
                out = {
                  r: l.r * l.a + out.r * (1 - l.a),
                  g: l.g * l.a + out.g * (1 - l.a),
                  b: l.b * l.a + out.b * (1 - l.a),
                };
              }
              return out;
            };

            const describeOverflowCulprits = (): string => {
              const culprits: Array<{ label: string; over: number }> = [];
              for (const el of Array.from(document.body.querySelectorAll("*"))) {
                const r = el.getBoundingClientRect();
                if (r.width <= 0 || r.height <= 0 || r.right <= window.innerWidth + 1) continue;
                let alpha = 1;
                let hidden = false;
                for (let n: Element | null = el; n; n = n.parentElement) {
                  const cs = getComputedStyle(n);
                  if (cs.display === "none" || cs.visibility === "hidden") {
                    hidden = true;
                    break;
                  }
                  alpha *= Number.parseFloat(cs.opacity);
                }
                if (hidden || alpha <= 0.05) continue;
                const cls =
                  typeof el.className === "string"
                    ? el.className
                        .trim()
                        .split(/\s+/)
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((c) => `.${c}`)
                        .join("")
                    : "";
                const label = `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""}${cls}`;
                culprits.push({ label, over: r.right - window.innerWidth });
              }
              culprits.sort((a, b) => b.over - a.over);
              const top3 = culprits
                .slice(0, 3)
                .map((c) => `${c.label} (+${c.over.toFixed(1)}px)`)
                .join(", ");
              return top3 ? ` · top culprits: ${top3}` : "";
            };

            // CHECK 7: Horizontal overflow with Top-3 culprit diagnostics
            if (document.documentElement.scrollWidth > window.innerWidth + 1) {
              failures.push(
                `${currentRoute} [${currentMode}]: horizontal overflow scrollWidth=${document.documentElement.scrollWidth} > innerWidth=${window.innerWidth}${describeOverflowCulprits()}`
              );
            }

            // CHECK 8A: Broken images (naturalWidth === 0)
            for (const img of Array.from(document.images)) {
              const ir = img.getBoundingClientRect();
              if (ir.width === 0 && ir.height === 0) continue;
              if (img.complete && img.naturalWidth === 0) {
                failures.push(
                  `${currentRoute} [${currentMode}]: broken image src="${(img.getAttribute("src") || "(empty)").slice(0, 80)}"`
                );
              }
            }

            // CHECK 4A: Monotonic dark elevation ladder
            if (isDark) {
              const rootCs = getComputedStyle(document.documentElement);
              const bg = parseColor(rootCs.getPropertyValue("--tone-bg"));
              const recessed = parseColor(rootCs.getPropertyValue("--tone-bg-recessed"));
              const subtle = parseColor(rootCs.getPropertyValue("--tone-bg-subtle"));
              const surface = parseColor(rootCs.getPropertyValue("--tone-bg-surface"));
              const popover = parseColor(rootCs.getPropertyValue("--tone-bg-popover"));
              const elevated = parseColor(rootCs.getPropertyValue("--tone-bg-elevated"));
              if (bg && recessed && subtle && surface && popover && elevated) {
                const lBg = relLum(bg);
                const lRec = relLum(recessed);
                const lSub = relLum(subtle);
                const lSur = relLum(surface);
                const lPop = relLum(popover);
                const lElv = relLum(elevated);
                if (!(lBg < lRec && lRec <= lSub && lSub < lSur && lSur < lPop && lPop <= lElv)) {
                  failures.push(
                    `${currentRoute} [dark]: non-monotonic dark elevation ladder bg=${rootCs.getPropertyValue("--tone-bg").trim()} rec=${rootCs.getPropertyValue("--tone-bg-recessed").trim()} sub=${rootCs.getPropertyValue("--tone-bg-subtle").trim()} sur=${rootCs.getPropertyValue("--tone-bg-surface").trim()} pop=${rootCs.getPropertyValue("--tone-bg-popover").trim()} elv=${rootCs.getPropertyValue("--tone-bg-elevated").trim()}`
                  );
                }
              }

              // CHECK 4B: Sticky header backdrop zero glare gradient & zero brightness lift
              const hdrBackdrop = document.querySelector(".site-header-backdrop");
              if (hdrBackdrop) {
                const hcs = getComputedStyle(hdrBackdrop);
                if (hcs.backgroundImage !== "none") {
                  failures.push(
                    `${currentRoute} [dark]: .site-header-backdrop has non-none backgroundImage (${hcs.backgroundImage.slice(0, 80)})`
                  );
                }
                const bf =
                  hcs.backdropFilter || hcs.getPropertyValue("-webkit-backdrop-filter") || "";
                if (/brightness\(1\.[0-9]/.test(bf)) {
                  failures.push(
                    `${currentRoute} [dark]: .site-header-backdrop has brightness lift (${bf})`
                  );
                }
              }

              // CHECK 4C: Zero dark-mode backdrop brightness > 1 & zero harsh 0.35+ white inset neon bevel on dark elements
              for (const el of document.querySelectorAll("*")) {
                const rect = el.getBoundingClientRect();
                if (rect.width < 12 || rect.height < 12) continue;
                const cs = getComputedStyle(el);
                const bf =
                  cs.backdropFilter || cs.getPropertyValue("-webkit-backdrop-filter") || "";
                if (bf && bf !== "none" && /brightness\(1\.[0-9]/.test(bf)) {
                  // Ignore explicitly light-forced preview sub-stages
                  if (!el.closest('[data-tone-mode="light"], [data-theme="light"]')) {
                    failures.push(
                      `${currentRoute} [dark]: brightness(>1) backdrop-filter on <${el.tagName.toLowerCase()}> (${bf})`
                    );
                  }
                }
                if (cs.boxShadow && cs.boxShadow.includes("inset")) {
                  const m = cs.boxShadow.match(
                    /rgba\(255,\s*255,\s*255,\s*(0?\.\d+)\)\s+0px\s+1px\s+0px\s+0px\s+inset/
                  );
                  if (m && Number(m[1]) >= 0.35) {
                    const bgc = resolveEffectiveBg(el);
                    if (relLum(bgc) < 0.4) {
                      failures.push(
                        `${currentRoute} [dark]: harsh white inset top glow (${m[1]}) on dark <${el.tagName.toLowerCase()}> "${(el.textContent || "").trim().slice(0, 24)}"`
                      );
                    }
                  }
                }
              }
            }

            // CHECK 4D: Matte CTA button discipline (Light & Dark — zero glossy sheen gradient or shiny white top rim)
            for (const cta of document.querySelectorAll(".tone-bevel-cta")) {
              const r = cta.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) continue;
              const cs = getComputedStyle(cta);
              if (cs.backgroundImage !== "none") {
                failures.push(
                  `${currentRoute} [${currentMode}]: .tone-bevel-cta has glossy backgroundImage (${cs.backgroundImage.slice(0, 64)})`
                );
              }
              if (
                /rgba\(255,\s*255,\s*255,\s*0?\.[1-9]\d*\)\s+0px\s+1px\s+0px\s+0px\s+inset/.test(
                  cs.boxShadow
                )
              ) {
                failures.push(
                  `${currentRoute} [${currentMode}]: .tone-bevel-cta has shiny white top inset rim (${cs.boxShadow.slice(0, 64)})`
                );
              }
            }

            // CHECK 4E: Primary header nav uniform font-weight (zero horizontal jitter on switch) & zero gray box fill
            const navLinks = Array.from(
              document.querySelectorAll("header [data-nav-section]")
            ).filter((el) => {
              const r = el.getBoundingClientRect();
              return r.width > 0 && r.height > 0;
            });
            if (navLinks.length >= 2) {
              const weights = new Set(navLinks.map((el) => getComputedStyle(el).fontWeight));
              if (weights.size > 1) {
                failures.push(
                  `${currentRoute} [${currentMode}]: header [data-nav-section] uses mixed font-weights (${Array.from(weights).join(", ")}) which causes horizontal layout shift on tab switch`
                );
              }
              const navList = navLinks[0].closest("ul");
              if (navList) {
                const listBg = parseColor(getComputedStyle(navList).backgroundColor);
                if (listBg && listBg.a > 0.01) {
                  failures.push(
                    `${currentRoute} [${currentMode}]: header nav container has non-transparent background (${getComputedStyle(navList).backgroundColor})`
                  );
                }
              }
            }

            // CHECK 4F: Crisp global antialiased font smoothing (prevents macOS CoreGraphics stem bloat on hinted 500/600 CJK) & primary nav legibility (>= 8:1 WCAG)
            const htmlSmoothing = getComputedStyle(document.documentElement).getPropertyValue(
              "-webkit-font-smoothing"
            );
            if (htmlSmoothing && htmlSmoothing !== "antialiased") {
              failures.push(
                `${currentRoute} [${currentMode}]: -webkit-font-smoothing should be antialiased (got ${htmlSmoothing})`
              );
            }
            const primaryNavItems = document.querySelectorAll(
              "header [data-nav-section], aside nav a"
            );
            for (const link of primaryNavItems) {
              const r = link.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) continue;
              const fg = parseColor(getComputedStyle(link).color);
              if (!fg) continue;
              const bg = resolveEffectiveBg(link, true);
              const ratio = contrastRatio(fg, bg);
              if (ratio < 8.0) {
                failures.push(
                  `${currentRoute} [${currentMode}]: primary nav link "${(link.textContent || "").trim().slice(0, 24)}" contrast ${ratio.toFixed(2)}:1 < 8.0:1`
                );
              }
            }

            // CHECK 1: Single-line vertical alignment on interactive controls & callouts/alerts
            const alignCandidates = document.querySelectorAll(
              '[role="switch"], [role="checkbox"], [role="radio"], [data-tone-callout-variant], [role="alert"], [role="status"]'
            );
            for (const el of alignCandidates) {
              const r = el.getBoundingClientRect();
              if (r.width === 0 || r.height === 0 || r.height > 56) continue;
              const cs = getComputedStyle(el);
              if (cs.display !== "flex" && cs.display !== "inline-flex") continue;
              if (cs.flexDirection === "column") continue;
              const visibleChildren = Array.from(el.children).filter((c) => {
                const cr = c.getBoundingClientRect();
                const ccs = getComputedStyle(c);
                return (
                  cr.width > 0 &&
                  cr.height > 0 &&
                  ccs.position !== "absolute" &&
                  ccs.position !== "fixed" &&
                  cr.height <= 34
                );
              });
              if (visibleChildren.length < 2) continue;
              const mids = visibleChildren.map((c) => {
                const cr = c.getBoundingClientRect();
                return cr.top + cr.height / 2;
              });
              const spread = Math.max(...mids) - Math.min(...mids);
              if (spread > 2.2) {
                failures.push(
                  `${currentRoute} [${currentMode}]: vertical misalignment (${spread.toFixed(1)}px) on <${el.tagName.toLowerCase()} role="${el.getAttribute("role") ?? ""}"> "${(el.textContent || "").trim().slice(0, 32)}"`
                );
              }
            }

            // CHECK 2: Zero overlap & right-edge chevron anchoring on DatePicker / TimePicker
            if (currentRoute.includes("date-picker") || currentRoute.includes("time-picker")) {
              const triggers = document.querySelectorAll(
                "main button[aria-haspopup], main button[aria-expanded]"
              );
              for (const btn of triggers) {
                const br = btn.getBoundingClientRect();
                if (br.width < 140 || br.height === 0) continue;
                const svgs = Array.from(btn.querySelectorAll("svg"));
                const chevron = svgs[svgs.length - 1];
                if (chevron) {
                  const cr = chevron.getBoundingClientRect();
                  const distFromRight = br.right - cr.right;
                  if (distFromRight > 28) {
                    failures.push(
                      `${currentRoute} [${currentMode}]: picker chevron not right-anchored (distFromRight=${distFromRight.toFixed(1)}px, btnWidth=${br.width.toFixed(0)}px)`
                    );
                  }
                  // Check clear button next to trigger
                  const clearBtn = btn.parentElement?.querySelector(
                    'button[aria-label*="Clear"], button[aria-label*="清除"]'
                  );
                  if (clearBtn) {
                    const xr = clearBtn.getBoundingClientRect();
                    const overlapX = Math.min(xr.right, cr.right) - Math.max(xr.left, cr.left);
                    const overlapY = Math.min(xr.bottom, cr.bottom) - Math.max(xr.top, cr.top);
                    if (overlapX > 0 && overlapY > 0) {
                      failures.push(
                        `${currentRoute} [${currentMode}]: clear button overlaps picker chevron by ${overlapX.toFixed(1)}x${overlapY.toFixed(1)}px`
                      );
                    }
                  }
                }
              }
            }

            // CHECK 3: Real pixel contrast on checked radio dots, checked checkbox SVGs, switch/slider thumbs
            for (const radio of document.querySelectorAll(
              '[role="radio"][aria-checked="true"], [role="radio"][data-checked="true"], [role="radio"][data-checked=""]'
            )) {
              const dot = radio.querySelector('span[class*="h-1.5"]');
              if (dot) {
                const dr = dot.getBoundingClientRect();
                if (dr.width > 0 && dr.height > 0) {
                  const dotColor = parseColor(getComputedStyle(dot).backgroundColor);
                  const circleBg = resolveEffectiveBg(
                    dot.parentElement?.parentElement ?? dot.parentElement
                  );
                  if (dotColor && dotColor.a > 0.5) {
                    const ratio = contrastRatio(dotColor, circleBg);
                    if (ratio < 3.0) {
                      failures.push(
                        `${currentRoute} [${currentMode}]: checked radio dot contrast ${ratio.toFixed(2)}:1 < 3.0:1`
                      );
                    }
                  }
                }
              }
            }

            for (const thumb of document.querySelectorAll(
              ".tone-switch-thumb, .tone-slider-thumb"
            )) {
              const tr = thumb.getBoundingClientRect();
              if (tr.width === 0 || tr.height === 0) continue;
              const thumbCs = getComputedStyle(thumb);
              const thumbBg = resolveEffectiveBg(thumb);
              const trackBg = resolveEffectiveBg(thumb.parentElement);
              const ratio = contrastRatio(thumbBg, trackBg);
              const isCheckedSwitch = Boolean(
                thumb.closest(
                  '[role="switch"][aria-checked="true"], [role="switch"][data-checked="true"], [role="switch"][data-checked=""]'
                )
              );
              const hasVisibleBoundary =
                thumbCs.boxShadow !== "none" ||
                ((parseColor(thumbCs.borderColor)?.a ?? 0) >= 0.1 &&
                  Number.parseFloat(thumbCs.borderWidth) >= 0.5);
              if (isDark) {
                if (ratio < 2.2) {
                  const clsName = typeof thumb.className === "string" ? thumb.className : "";
                  failures.push(
                    `${currentRoute} [dark]: thumb contrast ${ratio.toFixed(2)}:1 < 2.2:1 on .${clsName.split(" ")[0] ?? ""}`
                  );
                }
              } else if (isCheckedSwitch && ratio < 3.0) {
                failures.push(
                  `${currentRoute} [light]: checked switch thumb contrast ${ratio.toFixed(2)}:1 < 3.0:1`
                );
              } else if (ratio < 1.35 && !hasVisibleBoundary) {
                failures.push(
                  `${currentRoute} [light]: thumb lacks contrast (${ratio.toFixed(2)}:1) and visible border/shadow`
                );
              }
            }

            // CHECK 4G: Zero Layout-Layer Glass on [data-slot="card"] (Overlay-Only Glass Charter)
            for (const card of document.querySelectorAll('[data-slot="card"]')) {
              const cr = card.getBoundingClientRect();
              if (cr.width === 0 || cr.height === 0) continue;
              const ccs = getComputedStyle(card);
              const bf =
                ccs.backdropFilter || ccs.getPropertyValue("-webkit-backdrop-filter") || "none";
              if (bf !== "none") {
                failures.push(
                  `${currentRoute} [${currentMode}]: layout [data-slot="card"] has forbidden backdrop-filter (${bf})`
                );
              }
            }

            // CHECK 4H: Zero Gray-Trough Tablists (Horizontal [role="tablist"] must keep transparent background)
            for (const tablist of document.querySelectorAll('[role="tablist"]')) {
              const tr = tablist.getBoundingClientRect();
              if (tr.width === 0 || tr.height === 0) continue;
              const rawBg = getComputedStyle(tablist).backgroundColor;
              const parsedBg = parseColor(rawBg);
              if (parsedBg && parsedBg.a > 0.01) {
                failures.push(
                  `${currentRoute} [${currentMode}]: [role="tablist"] has non-transparent trough background (${rawBg})`
                );
              }
            }

            // CHECK 5: Tailwind v4 dead arbitrary utility detector
            const loadedCssText: string[] = [];
            for (const sheet of Array.from(document.styleSheets)) {
              try {
                for (const rule of Array.from(sheet.cssRules)) {
                  loadedCssText.push(rule.cssText);
                }
              } catch {
                // Ignore cross-origin sheets if any
              }
            }
            const joinedCss = loadedCssText.join("\n");
            const checkedClasses = new Set<string>();
            for (const el of document.querySelectorAll("[class]")) {
              const rawCls = typeof el.className === "string" ? el.className : "";
              for (const tok of rawCls.split(/\s+/)) {
                if (!tok || !tok.includes("[") || !tok.includes("]")) continue;
                if (checkedClasses.has(tok)) continue;
                checkedClasses.add(tok);
                // Escape class token for CSS selector matching
                const escaped = CSS.escape(tok);
                if (!joinedCss.includes(`.${escaped}`)) {
                  failures.push(
                    `${currentRoute} [${currentMode}]: dead Tailwind arbitrary class "${tok}" not found in compiled stylesheets`
                  );
                }
              }
            }

            // CHECK 6: Collapsed .tone-collapse must hide focusable descendants
            for (const col of document.querySelectorAll('.tone-collapse[data-open="false"]')) {
              const ccs = getComputedStyle(col);
              if (ccs.visibility !== "hidden") {
                failures.push(
                  `${currentRoute} [${currentMode}]: collapsed .tone-collapse lacks visibility:hidden (got ${ccs.visibility})`
                );
              }
            }

            return failures;
          },
          { currentRoute: route, currentMode: mode }
        );

        allFailures.push(...routeFailures);

        // CHECK 8: Fused calibrated runtime guards via inspectToneDocument() (16 TONE-VIS-* rules)
        const inspectorReport = await runToneInspectorOnPage(page);
        for (const issue of inspectorReport.issues) {
          if (issue.severity === "error") {
            allFailures.push(
              `${route} [${mode}] [${issue.ruleId}] ${issue.selector}: ${issue.message}${issue.measured ? ` (measured=${issue.measured})` : ""}`
            );
          }
        }
      }

      expect(
        nativeDialogs,
        `[${mode}] zero native browser alert/confirm/prompt dialogs (P1-10)`
      ).toEqual([]);
      expect(runtimeErrors, `[${mode}] zero console/page/HTTP errors`).toEqual([]);
      expect(allFailures, `[${mode}] zero physical visual/DOM failures`).toEqual([]);
    });
  }

  test("mobile 390x844 viewport maintains zero horizontal overflow & passes runtime guards in dark & light modes", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const mobileFailures: string[] = [];

    for (const mode of ["dark", "light"] as const) {
      for (const route of MOBILE_SPOT_ROUTES) {
        await page.goto(route, { waitUntil: "networkidle" });
        await applyThemeMode(page, mode);
        await page.waitForTimeout(80);
        const overflow = await page.evaluate(() => {
          const sw = document.documentElement.scrollWidth;
          const iw = window.innerWidth;
          let culprits = "";
          if (sw > iw + 1) {
            const list: Array<{ label: string; over: number }> = [];
            for (const el of Array.from(document.body.querySelectorAll("*"))) {
              const r = el.getBoundingClientRect();
              if (r.width <= 0 || r.height <= 0 || r.right <= iw + 1) continue;
              const cs = getComputedStyle(el);
              if (
                cs.display === "none" ||
                cs.visibility === "hidden" ||
                Number.parseFloat(cs.opacity) <= 0.05
              ) {
                continue;
              }
              const cls =
                typeof el.className === "string"
                  ? el.className
                      .trim()
                      .split(/\s+/)
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((c) => `.${c}`)
                      .join("")
                  : "";
              list.push({
                label: `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""}${cls}`,
                over: r.right - iw,
              });
            }
            list.sort((a, b) => b.over - a.over);
            const top3 = list
              .slice(0, 3)
              .map((c) => `${c.label} (+${c.over.toFixed(1)}px)`)
              .join(", ");
            if (top3) culprits = ` · top culprits: ${top3}`;
          }
          return { sw, iw, culprits };
        });
        if (overflow.sw > overflow.iw + 1) {
          mobileFailures.push(
            `${route} [mobile/${mode}]: scrollWidth=${overflow.sw} > innerWidth=${overflow.iw}${overflow.culprits}`
          );
        }

        // CHECK 8B (Mobile): Header sibling interactive controls & slots must have 0px overlap and unobstructed hit targets
        const isStandalonePatternRoute = /^\/[a-z-]+\/patterns\/[a-z0-9-]+-block$/.test(route);
        const headerOverlapIssues = await page.evaluate(
          ({ currentRoute, currentMode, standalonePattern }) => {
            const issues: string[] = [];
            const siteHeader = document.querySelector(".site-header-backdrop")?.closest("header");
            if (standalonePattern) {
              if (siteHeader) {
                issues.push(
                  `${currentRoute} [mobile/${currentMode}]: standalone pattern route must not render site <header>`
                );
              }
              return issues;
            }
            const header = siteHeader ?? document.querySelector("header");
            if (!header) {
              issues.push(`${currentRoute} [mobile/${currentMode}]: missing <header>`);
              return issues;
            }

            type Rect = { left: number; right: number; top: number; bottom: number };
            const intersect = (a: Rect, b: Rect): Rect => ({
              left: Math.max(a.left, b.left),
              right: Math.min(a.right, b.right),
              top: Math.max(a.top, b.top),
              bottom: Math.min(a.bottom, b.bottom),
            });
            const overlapArea = (a: Rect, b: Rect) => {
              const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
              const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
              return { ox, oy };
            };
            const isVisible = (el: Element): boolean => {
              const r = el.getBoundingClientRect();
              if (r.width <= 0.5 || r.height <= 0.5) return false;
              for (
                let cur: Element | null = el;
                cur && cur !== document.documentElement;
                cur = cur.parentElement
              ) {
                const cs = getComputedStyle(cur);
                if (
                  cs.display === "none" ||
                  cs.visibility === "hidden" ||
                  Number.parseFloat(cs.opacity) <= 0.05
                ) {
                  return false;
                }
              }
              return true;
            };
            const clippedVisibleRect = (el: Element): Rect => {
              const raw = el.getBoundingClientRect();
              let rect: Rect = {
                left: raw.left,
                right: raw.right,
                top: raw.top,
                bottom: raw.bottom,
              };
              for (
                let cur = el.parentElement;
                cur && cur !== header.parentElement;
                cur = cur.parentElement
              ) {
                const cs = getComputedStyle(cur);
                const clipsX =
                  cs.overflowX === "hidden" ||
                  cs.overflowX === "clip" ||
                  cs.overflowX === "auto" ||
                  cs.overflowX === "scroll";
                const clipsY =
                  cs.overflowY === "hidden" ||
                  cs.overflowY === "clip" ||
                  cs.overflowY === "auto" ||
                  cs.overflowY === "scroll";
                if (clipsX || clipsY) {
                  const cr = cur.getBoundingClientRect();
                  rect = intersect(rect, {
                    left: clipsX ? cr.left : -Infinity,
                    right: clipsX ? cr.right : Infinity,
                    top: clipsY ? cr.top : -Infinity,
                    bottom: clipsY ? cr.bottom : Infinity,
                  });
                }
              }
              return rect;
            };
            const labelOf = (el: Element): string =>
              (el.getAttribute("aria-label") || el.textContent || el.tagName).trim().slice(0, 24);

            // 1. Verify primary header slots (brand link, nav container, menu button) never collide
            const nav = header.querySelector("nav");
            const brandLink = header.querySelector<HTMLElement>("a:not(nav a)");
            const menuBtn = header.querySelector<HTMLElement>(
              'button[aria-controls="mobile-nav-drawer"]'
            );
            const slots: Array<{ name: string; el: HTMLElement; rect: Rect }> = [];
            if (brandLink && isVisible(brandLink)) {
              const r = brandLink.getBoundingClientRect();
              slots.push({ name: `brand(${labelOf(brandLink)})`, el: brandLink, rect: r });
            }
            if (nav && isVisible(nav)) {
              const r = nav.getBoundingClientRect();
              slots.push({ name: "nav", el: nav, rect: r });
            }
            if (menuBtn && isVisible(menuBtn)) {
              const r = menuBtn.getBoundingClientRect();
              slots.push({ name: `menu(${labelOf(menuBtn)})`, el: menuBtn, rect: r });
            }
            for (let i = 0; i < slots.length; i++) {
              for (let j = i + 1; j < slots.length; j++) {
                const a = slots[i]!;
                const b = slots[j]!;
                const { ox, oy } = overlapArea(a.rect, b.rect);
                if (ox > 0.5 && oy > 0.5) {
                  issues.push(
                    `${currentRoute} [mobile/${currentMode}]: header slot overlap ${a.name} <> ${b.name} (${ox.toFixed(1)}x${oy.toFixed(1)}px)`
                  );
                }
              }
            }

            // 2. Verify all visible interactive header controls have 0px pairwise overlap after overflow clipping
            const controls = Array.from(header.querySelectorAll<HTMLElement>("a, button")).filter(
              isVisible
            );
            const boxes = controls
              .map((el) => ({ el, rect: clippedVisibleRect(el) }))
              .filter(({ rect }) => rect.right - rect.left > 1 && rect.bottom - rect.top > 1);
            for (let i = 0; i < boxes.length; i++) {
              for (let j = i + 1; j < boxes.length; j++) {
                const a = boxes[i]!;
                const b = boxes[j]!;
                if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
                const { ox, oy } = overlapArea(a.rect, b.rect);
                if (ox > 0.5 && oy > 0.5) {
                  issues.push(
                    `${currentRoute} [mobile/${currentMode}]: header interactive overlap "${labelOf(a.el)}" <> "${labelOf(b.el)}" (${ox.toFixed(1)}x${oy.toFixed(1)}px)`
                  );
                }
              }
            }

            // 3. Verify brand logo, menu trigger, and active/first nav link are unobstructed via hit-testing
            const hitCheck = (el: HTMLElement | null, role: string) => {
              if (!el || !isVisible(el)) return;
              const r = clippedVisibleRect(el);
              if (r.right - r.left <= 2 || r.bottom - r.top <= 2) return;
              const cx = (r.left + r.right) / 2;
              const cy = (r.top + r.bottom) / 2;
              const hit = document.elementFromPoint(cx, cy);
              if (!hit || (!el.contains(hit) && !hit.contains(el))) {
                issues.push(
                  `${currentRoute} [mobile/${currentMode}]: header ${role} obstructed at (${cx.toFixed(0)},${cy.toFixed(0)}) by <${hit?.tagName.toLowerCase() ?? "none"}>`
                );
              }
            };
            hitCheck(brandLink, "brand-logo");
            hitCheck(menuBtn, "menu-button");
            hitCheck(header.querySelector<HTMLElement>("nav a"), "first-nav-link");

            return issues;
          },
          {
            currentRoute: route,
            currentMode: mode,
            standalonePattern: isStandalonePatternRoute,
          }
        );
        mobileFailures.push(...headerOverlapIssues);

        // CHECK 8 (Mobile): Fused inspectToneDocument() covering TONE-VIS-MOBILE-ERGONOMICS + all error guards
        const mobileInspector = await runToneInspectorOnPage(page);
        for (const issue of mobileInspector.issues) {
          if (issue.severity === "error") {
            mobileFailures.push(
              `${route} [mobile/${mode}] [${issue.ruleId}] ${issue.selector}: ${issue.message}${issue.measured ? ` (measured=${issue.measured})` : ""}`
            );
          }
        }
      }
    }

    expect(mobileFailures).toEqual([]);
  });

  test("top nav underline glides smoothly without header unmount, text jitter, or ViewTransition freeze", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    // Start on bare `/` to also prove `/` -> `/en/components` -> `/en/guidelines` -> `/zh/guidelines` never unmounts <AppShell>
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(250);

    const setup = await page.evaluate(() => {
      const header = document.querySelector("header");
      const homeLink = document.querySelector<HTMLElement>('header [data-nav-section="home"]');
      const compLink = document.querySelector<HTMLElement>(
        'header [data-nav-section="components"]'
      );
      const sysLink = document.querySelector<HTMLElement>('header [data-nav-section="system"]');
      const aiLink = document.querySelector<HTMLElement>('header [data-nav-section="ai"]');
      const showcaseLink = document.querySelector<HTMLElement>(
        'header [data-nav-section="showcase"]'
      );
      const indicator = document.querySelector<HTMLElement>("header [data-nav-underline]");
      if (!header || !homeLink || !compLink || !sysLink || !aiLink || !showcaseLink || !indicator) {
        return { ok: false as const };
      }
      (window as unknown as { __toneHeaderRef?: Element }).__toneHeaderRef = header;
      return {
        ok: true as const,
        homeLeft: homeLink.getBoundingClientRect().left,
        compLeft: compLink.getBoundingClientRect().left,
        sysLeft: sysLink.getBoundingClientRect().left,
        aiLeft: aiLink.getBoundingClientRect().left,
        showcaseLeft: showcaseLink.getBoundingClientRect().left,
        startX: indicator.getBoundingClientRect().left,
      };
    });
    expect(setup.ok).toBe(true);
    if (!setup.ok) return;

    // Warm chunks by hovering Components, System & AI just like a real user, then click Components
    await page.locator('header [data-nav-section="components"]').hover();
    await page.locator('header [data-nav-section="system"]').hover();
    await page.locator('header [data-nav-section="ai"]').hover();
    await page.locator('header [data-nav-section="showcase"]').hover();
    await page.waitForTimeout(150);

    // Sample underline X positions across rAF frames while clicking Components -> System
    const sampleGlide = async (targetSelector: string) => {
      const samplingPromise = page.evaluate(
        () =>
          new Promise<{ samples: number[]; activeVtSeen: boolean }>((resolve) => {
            const samples: number[] = [];
            let activeVtSeen = false;
            const start = performance.now();
            const tick = () => {
              const doc = document as Document & { activeViewTransition?: unknown };
              if (doc.activeViewTransition) activeVtSeen = true;
              const el = document.querySelector<HTMLElement>("header [data-nav-underline]");
              if (el) samples.push(Math.round(el.getBoundingClientRect().left * 10) / 10);
              if (performance.now() - start < 320) {
                requestAnimationFrame(tick);
              } else {
                resolve({ samples, activeVtSeen });
              }
            };
            requestAnimationFrame(tick);
          })
      );
      await page.locator(targetSelector).click();
      return samplingPromise;
    };

    const toComponents = await sampleGlide('header [data-nav-section="components"]');
    expect(toComponents.activeVtSeen, "header must not be frozen by activeViewTransition").toBe(
      false
    );
    const uniqueCompX = new Set(toComponents.samples);
    expect(
      uniqueCompX.size,
      `underline should glide through intermediate frames to Components (got ${Array.from(uniqueCompX).join(", ")})`
    ).toBeGreaterThanOrEqual(3);

    const toSystem = await sampleGlide('header [data-nav-section="system"]');
    expect(toSystem.activeVtSeen).toBe(false);
    const uniqueSysX = new Set(toSystem.samples);
    expect(
      uniqueSysX.size,
      `underline should glide through intermediate frames to System (got ${Array.from(uniqueSysX).join(", ")})`
    ).toBeGreaterThanOrEqual(3);

    const toAi = await sampleGlide('header [data-nav-section="ai"]');
    expect(toAi.activeVtSeen).toBe(false);
    const uniqueAiX = new Set(toAi.samples);
    expect(
      uniqueAiX.size,
      `underline should glide through intermediate frames to AI (got ${Array.from(uniqueAiX).join(", ")})`
    ).toBeGreaterThanOrEqual(3);

    const toShowcase = await sampleGlide('header [data-nav-section="showcase"]');
    expect(toShowcase.activeVtSeen).toBe(false);
    const uniqueShowcaseX = new Set(toShowcase.samples);
    expect(
      uniqueShowcaseX.size,
      `underline should glide through intermediate frames to Showcase (got ${Array.from(uniqueShowcaseX).join(", ")})`
    ).toBeGreaterThanOrEqual(3);

    // Verify <header> stayed the exact same DOM node & nav links never shifted horizontally
    const after = await page.evaluate(() => {
      const header = document.querySelector("header");
      const sameHeader =
        header !== null &&
        header === (window as unknown as { __toneHeaderRef?: Element }).__toneHeaderRef;
      const homeLink = document.querySelector<HTMLElement>('header [data-nav-section="home"]');
      const compLink = document.querySelector<HTMLElement>(
        'header [data-nav-section="components"]'
      );
      const sysLink = document.querySelector<HTMLElement>('header [data-nav-section="system"]');
      const aiLink = document.querySelector<HTMLElement>('header [data-nav-section="ai"]');
      const showcaseLink = document.querySelector<HTMLElement>(
        'header [data-nav-section="showcase"]'
      );
      return {
        sameHeader,
        homeLeft: homeLink?.getBoundingClientRect().left ?? -1,
        compLeft: compLink?.getBoundingClientRect().left ?? -1,
        sysLeft: sysLink?.getBoundingClientRect().left ?? -1,
        aiLeft: aiLink?.getBoundingClientRect().left ?? -1,
        showcaseLeft: showcaseLink?.getBoundingClientRect().left ?? -1,
      };
    });
    expect(after.sameHeader, "<header> must remain mounted across `/` -> `/en/*` transitions").toBe(
      true
    );
    expect(Math.abs(after.homeLeft - setup.homeLeft)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(after.compLeft - setup.compLeft)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(after.sysLeft - setup.sysLeft)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(after.aiLeft - setup.aiLeft)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(after.showcaseLeft - setup.showcaseLeft)).toBeLessThanOrEqual(0.5);

    // Switch EN -> 简体中文 -> 日本語 via the redesigned language switcher and confirm <header> STILL stays mounted (zero AppShell remount)
    await page.locator('[data-lang-switcher-trigger="header"]').click();
    await page.locator('[data-lang-switcher-panel="header"] [data-lang-option="zh"]').click();
    await page.waitForTimeout(150);
    const sameAfterZh = await page.evaluate(
      () =>
        document.querySelector("header") ===
        (window as unknown as { __toneHeaderRef?: Element }).__toneHeaderRef
    );
    expect(sameAfterZh, "<header> must remain mounted across EN <-> 中文 switch").toBe(true);

    await page.locator('[data-lang-switcher-trigger="header"]').click();
    await page.locator('[data-lang-switcher-panel="header"] [data-lang-option="ja"]').click();
    await page.waitForTimeout(150);
    const jaState = await page.evaluate(() => ({
      sameHeader:
        document.querySelector("header") ===
        (window as unknown as { __toneHeaderRef?: Element }).__toneHeaderRef,
      lang: document.documentElement.lang,
      pathname: window.location.pathname,
    }));
    expect(jaState.sameHeader, "<header> must remain mounted across 中文 <-> 日本語 switch").toBe(
      true
    );
    expect(jaState.lang).toBe("ja");
    expect(jaState.pathname).toMatch(/^\/ja(\/|$)/);

    // Navigate to a deep localized page (/ja/ai) and confirm native copy renders with zero fallback notice
    await page.locator('header [data-nav-section="ai"]').click();
    await page.waitForTimeout(150);
    await expect(page.locator("[data-locale-fallback-notice]")).toHaveCount(0);

    // Verify minimal header menu (zero search input bloat) + switching to Arabic (RTL) without header remount
    await page.locator('[data-lang-switcher-trigger="header"]').click();
    await expect(page.locator('[data-lang-switcher-panel="header"] input')).toHaveCount(0);
    const arOption = page.locator('[data-lang-switcher-panel="header"] [data-lang-option="ar"]');
    await expect(arOption).toBeVisible();
    await arOption.click();
    await page.waitForTimeout(150);
    const arState = await page.evaluate(() => ({
      sameHeader:
        document.querySelector("header") ===
        (window as unknown as { __toneHeaderRef?: Element }).__toneHeaderRef,
      lang: document.documentElement.lang,
      dir: document.documentElement.dir,
      pathname: window.location.pathname,
    }));
    expect(arState.sameHeader, "<header> must remain mounted across LTR -> RTL switch").toBe(true);
    expect(arState.lang).toBe("ar");
    expect(arState.dir).toBe("rtl");
    expect(arState.pathname).toMatch(/^\/ar(\/|$)/);
    await expect(page.locator('[data-lang-switcher-panel="header"]')).toHaveCount(0);
  });

  test("Family Parity Matrix & Anti-Hodgepodge Invariants (Light + Dark)", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    const PARITY_CORE_ROUTES = [
      "/en/guidelines/states",
      "/en/components",
      "/en/components/card",
      "/en/components/tabs",
      "/en/components/badge",
      "/en/components/alert",
      "/en/components/select",
    ] as const;

    for (const mode of ["dark", "light"] as const) {
      // 1. Inspect the dedicated Family Parity Matrix on /en/guidelines/states
      await page.goto("/en/guidelines/states", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page.waitForTimeout(120);

      const matrixReport = await page.evaluate(() => {
        const fieldsHost = document.querySelector('[data-parity-matrix="fields"]');
        const fieldNodes = fieldsHost
          ? Array.from(fieldsHost.querySelectorAll<HTMLElement>(".tone-field-surface")).filter(
              (el) => {
                const r = el.getBoundingClientRect();
                return r.width > 0 && r.height > 0;
              }
            )
          : [];

        const fields = fieldNodes.map((el, idx) => {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          return {
            label:
              el.getAttribute("aria-label") ||
              el.getAttribute("placeholder") ||
              (el.textContent || "").trim().slice(0, 24) ||
              `${el.tagName.toLowerCase()}#${idx}`,
            height: Math.round(r.height * 10) / 10,
            borderTopLeftRadius: cs.borderTopLeftRadius,
            backgroundColor: cs.backgroundColor,
            borderTopColor: cs.borderTopColor,
            boxShadow: cs.boxShadow,
            backdropFilter:
              cs.backdropFilter || cs.getPropertyValue("-webkit-backdrop-filter") || "none",
          };
        });

        const buttonsHost = document.querySelector('[data-parity-matrix="buttons"]');
        const buttonSlots = buttonsHost
          ? Array.from(buttonsHost.querySelectorAll<HTMLElement>('[data-parity-btn="secondary"]'))
          : [];

        const buttons = buttonSlots
          .map((slot, idx) => {
            const surface = slot.matches('button, [role="group"][data-variant]')
              ? slot
              : (slot.querySelector<HTMLElement>('[role="group"][data-variant]') ??
                Array.from(slot.querySelectorAll<HTMLElement>("button")).find((btn) => {
                  const r = btn.getBoundingClientRect();
                  return r.width > 0 && r.height > 0;
                }));
            if (!surface) return null;
            const r = surface.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) return null;
            const cs = getComputedStyle(surface);
            return {
              label: (surface.textContent || "").trim().slice(0, 24) || `btn#${idx}`,
              backgroundColor: cs.backgroundColor,
              borderTopColor: cs.borderTopColor,
              borderTopLeftRadius: cs.borderTopLeftRadius,
              boxShadow: cs.boxShadow,
              backdropFilter:
                cs.backdropFilter || cs.getPropertyValue("-webkit-backdrop-filter") || "none",
            };
          })
          .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

        return {
          hasFieldsHost: Boolean(fieldsHost),
          hasButtonsHost: Boolean(buttonsHost),
          fields,
          buttons,
        };
      });

      expect(
        matrixReport.hasFieldsHost,
        `[${mode}] /en/guidelines/states missing [data-parity-matrix="fields"]`
      ).toBe(true);
      expect(
        matrixReport.fields.length,
        `[${mode}] expected >= 6 visible .tone-field-surface siblings in [data-parity-matrix="fields"]`
      ).toBeGreaterThanOrEqual(6);

      const fieldHeights = matrixReport.fields.map((f) => f.height);
      const heightSpread = Math.max(...fieldHeights) - Math.min(...fieldHeights);
      expect(
        heightSpread,
        `[${mode}] form field height spread ${heightSpread}px > 1px: ${JSON.stringify(matrixReport.fields)}`
      ).toBeLessThanOrEqual(1);

      for (const prop of [
        "borderTopLeftRadius",
        "backgroundColor",
        "borderTopColor",
        "boxShadow",
      ] as const) {
        const distinct = new Set(matrixReport.fields.map((f) => f[prop]));
        expect(
          distinct.size,
          `[${mode}] form field "${prop}" mismatch across siblings: ${JSON.stringify(
            matrixReport.fields.map((f) => ({ label: f.label, [prop]: f[prop] }))
          )}`
        ).toBe(1);
      }

      for (const field of matrixReport.fields) {
        expect(
          field.backdropFilter,
          `[${mode}] form field "${field.label}" must not apply backdrop-filter glass`
        ).toBe("none");
      }

      expect(
        matrixReport.hasButtonsHost,
        `[${mode}] /en/guidelines/states missing [data-parity-matrix="buttons"]`
      ).toBe(true);
      expect(
        matrixReport.buttons.length,
        `[${mode}] expected >= 3 visible secondary button siblings in [data-parity-matrix="buttons"]`
      ).toBeGreaterThanOrEqual(3);

      for (const prop of [
        "backgroundColor",
        "borderTopColor",
        "borderTopLeftRadius",
        "boxShadow",
      ] as const) {
        const distinct = new Set(matrixReport.buttons.map((b) => b[prop]));
        expect(
          distinct.size,
          `[${mode}] secondary button "${prop}" mismatch across ToneButton/ToneSplitButton/ToneStatefulButton: ${JSON.stringify(
            matrixReport.buttons.map((b) => ({ label: b.label, [prop]: b[prop] }))
          )}`
        ).toBe(1);
      }

      for (const btn of matrixReport.buttons) {
        expect(
          btn.backdropFilter,
          `[${mode}] secondary button "${btn.label}" must not apply backdrop-filter glass`
        ).toBe("none");
      }

      // 2. Enforce zero layout card glass, zero gray-trough tablists, opaque Select triggers, and zero-stripe Alerts across core routes
      const coreRouteFailures: string[] = [];
      for (const route of PARITY_CORE_ROUTES) {
        if (route !== "/en/guidelines/states") {
          await page.goto(route, { waitUntil: "networkidle" });
          await applyThemeMode(page, mode);
          await page.waitForTimeout(100);
        }

        const routeIssues = await page.evaluate(
          ({ currentRoute, currentMode }) => {
            const issues: string[] = [];

            const alphaCanvas = document.createElement("canvas");
            alphaCanvas.width = 1;
            alphaCanvas.height = 1;
            const alphaCtx = alphaCanvas.getContext("2d", { willReadFrequently: true });
            const parseAlpha = (raw: string): number => {
              if (!raw || raw === "transparent") return 0;
              const m = raw.match(
                /rgba?\(\s*[\d.]+[,\s]+[\d.]+[,\s]+[\d.]+(?:[\s,/]+([\d.]+%?))?\s*\)/i
              );
              if (m) {
                if (m[1] === undefined) return 1;
                return m[1].endsWith("%") ? Number.parseFloat(m[1]) / 100 : Number(m[1]);
              }
              if (alphaCtx) {
                alphaCtx.clearRect(0, 0, 1, 1);
                alphaCtx.fillStyle = "rgba(0,0,0,0)";
                alphaCtx.fillStyle = raw;
                alphaCtx.fillRect(0, 0, 1, 1);
                return alphaCtx.getImageData(0, 0, 1, 1).data[3]! / 255;
              }
              return 1;
            };

            for (const card of document.querySelectorAll('[data-slot="card"]')) {
              const r = card.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) continue;
              const cs = getComputedStyle(card);
              const bf =
                cs.backdropFilter || cs.getPropertyValue("-webkit-backdrop-filter") || "none";
              if (bf !== "none") {
                issues.push(
                  `${currentRoute} [${currentMode}]: [data-slot="card"] has forbidden backdrop-filter="${bf}"`
                );
              }
            }

            for (const tablist of document.querySelectorAll('[role="tablist"]')) {
              const r = tablist.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) continue;
              const bg = getComputedStyle(tablist).backgroundColor;
              if (parseAlpha(bg) > 0.01) {
                issues.push(
                  `${currentRoute} [${currentMode}]: [role="tablist"] has non-transparent background="${bg}"`
                );
              }
            }

            if (currentRoute === "/en/components/select") {
              for (const combo of document.querySelectorAll('[role="combobox"]')) {
                const r = combo.getBoundingClientRect();
                if (r.width === 0 || r.height === 0) continue;
                const cs = getComputedStyle(combo);
                const bf =
                  cs.backdropFilter || cs.getPropertyValue("-webkit-backdrop-filter") || "none";
                if (bf !== "none") {
                  issues.push(
                    `${currentRoute} [${currentMode}]: Select [role="combobox"] has forbidden backdrop-filter="${bf}"`
                  );
                }
              }
            }

            if (document.querySelector(".tone-badge-dot")) {
              issues.push(
                `${currentRoute} [${currentMode}]: legacy .tone-badge-dot element found in DOM`
              );
            }

            for (const badge of document.querySelectorAll(
              '[data-slot="badge"][data-iconic="true"]'
            )) {
              const r = badge.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) continue;
              const cs = getComputedStyle(badge);
              if (parseAlpha(cs.backgroundColor) > 0.01) {
                issues.push(
                  `${currentRoute} [${currentMode}]: iconic ToneBadge has non-transparent pastel fill "${cs.backgroundColor}"`
                );
              }
              if (cs.borderTopWidth !== "0px") {
                issues.push(
                  `${currentRoute} [${currentMode}]: iconic ToneBadge has unexpected border "${cs.borderTopWidth}"`
                );
              }
            }

            if (currentRoute === "/en/components/alert") {
              for (const alert of document.querySelectorAll('[data-slot="alert"]')) {
                const r = alert.getBoundingClientRect();
                if (r.width === 0 || r.height === 0) continue;
                const cs = getComputedStyle(alert);
                if (cs.borderLeftWidth !== cs.borderTopWidth) {
                  issues.push(
                    `${currentRoute} [${currentMode}]: [data-slot="alert"] has asymmetric left stripe (${cs.borderLeftWidth} vs ${cs.borderTopWidth})`
                  );
                }
              }
            }

            return issues;
          },
          { currentRoute: route, currentMode: mode }
        );

        coreRouteFailures.push(...routeIssues);
      }

      expect(
        coreRouteFailures,
        `[${mode}] anti-hodgepodge invariants violated on core routes`
      ).toEqual([]);
    }
  });

  test("interactive open-state overlays, form validation, and mobile drawer pass contrast, scrim, and layering invariants (Light + Dark)", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const runtimeErrors: string[] = [];
    const nativeDialogs: string[] = [];
    page.on("dialog", async (dialog) => {
      nativeDialogs.push(`${dialog.type()}("${dialog.message().slice(0, 80)}")`);
      await dialog.dismiss().catch(() => {});
    });
    page.on("pageerror", (err) => runtimeErrors.push(`pageerror: ${err.message}`));
    page.on("console", (msg) => {
      if (msg.type() === "error") runtimeErrors.push(`console.error: ${msg.text()}`);
    });
    page.on("response", (res) => {
      if (res.status() >= 400 && !res.url().includes("favicon")) {
        runtimeErrors.push(`HTTP ${res.status()}: ${res.url()}`);
      }
    });

    const inspectSurface = async (selector: string, label: string, mode: "dark" | "light") => {
      const surfaceIssues = await page.evaluate(
        ({ sel, tag, currentMode }) => {
          const isDark = currentMode === "dark";
          const issues: string[] = [];
          const root = document.querySelector<HTMLElement>(sel);
          if (!root) {
            issues.push(`${tag} [${currentMode}]: missing open surface ${sel}`);
            return issues;
          }
          const rect = root.getBoundingClientRect();
          if (rect.width < 20 || rect.height < 20) {
            issues.push(
              `${tag} [${currentMode}]: open surface collapsed (${Math.round(rect.width)}x${Math.round(rect.height)})`
            );
            return issues;
          }
          if (document.documentElement.scrollWidth > window.innerWidth + 1) {
            const culprits: Array<{ label: string; over: number }> = [];
            for (const el of Array.from(document.body.querySelectorAll("*"))) {
              const er = el.getBoundingClientRect();
              if (er.width <= 0 || er.height <= 0 || er.right <= window.innerWidth + 1) continue;
              const ecs = getComputedStyle(el);
              if (ecs.display === "none" || ecs.visibility === "hidden") continue;
              culprits.push({
                label: `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""}`,
                over: er.right - window.innerWidth,
              });
            }
            culprits.sort((a, b) => b.over - a.over);
            const top3 = culprits
              .slice(0, 3)
              .map((c) => `${c.label} (+${c.over.toFixed(1)}px)`)
              .join(", ");
            issues.push(
              `${tag} [${currentMode}]: horizontal overflow scrollWidth=${document.documentElement.scrollWidth} > innerWidth=${window.innerWidth}${top3 ? ` · top culprits: ${top3}` : ""}`
            );
          }

          const surfaceColorCache = new Map<
            string,
            { r: number; g: number; b: number; a: number } | null
          >();
          const surfaceCanvas = document.createElement("canvas");
          surfaceCanvas.width = 1;
          surfaceCanvas.height = 1;
          const surfaceCtx = surfaceCanvas.getContext("2d", { willReadFrequently: true });

          const parseColor = (raw: string | null | undefined) => {
            if (!raw) return null;
            const key = raw.trim();
            if (!key) return null;
            if (surfaceColorCache.has(key)) return surfaceColorCache.get(key) ?? null;

            let parsed: { r: number; g: number; b: number; a: number } | null = null;
            if (key === "transparent") {
              parsed = { r: 0, g: 0, b: 0, a: 0 };
            } else {
              const m = key.match(
                /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/i
              );
              if (m) {
                const alphaRaw = m[4];
                const a =
                  alphaRaw === undefined
                    ? 1
                    : alphaRaw.endsWith("%")
                      ? Number.parseFloat(alphaRaw) / 100
                      : Number(alphaRaw);
                parsed = { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a };
              } else if (surfaceCtx) {
                surfaceCtx.clearRect(0, 0, 1, 1);
                surfaceCtx.fillStyle = "#010203";
                surfaceCtx.fillStyle = key;
                let accepted = surfaceCtx.fillStyle !== "#010203";
                if (!accepted) {
                  surfaceCtx.fillStyle = "#040506";
                  surfaceCtx.fillStyle = key;
                  accepted = surfaceCtx.fillStyle !== "#040506";
                }
                if (accepted) {
                  surfaceCtx.fillRect(0, 0, 1, 1);
                  const d = surfaceCtx.getImageData(0, 0, 1, 1).data;
                  parsed = { r: d[0]!, g: d[1]!, b: d[2]!, a: d[3]! / 255 };
                }
              }
            }
            surfaceColorCache.set(key, parsed);
            return parsed;
          };

          const relLum = (c: { r: number; g: number; b: number }) => {
            const lin = (v: number) => {
              const s = v / 255;
              return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
            };
            return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
          };

          const contrastRatio = (
            a: { r: number; g: number; b: number },
            b: { r: number; g: number; b: number }
          ) => {
            const la = relLum(a);
            const lb = relLum(b);
            return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
          };

          const firstTextRect = (el: Element): DOMRect | null => {
            if (typeof document.createRange !== "function") return null;
            for (const node of Array.from(el.childNodes)) {
              if (node.nodeType !== Node.TEXT_NODE) continue;
              const text = node.textContent || "";
              const start = text.search(/\S/);
              if (start < 0) continue;
              const end = text.trimEnd().length;
              const range = document.createRange();
              range.setStart(node, start);
              range.setEnd(node, end);
              for (const r of Array.from(range.getClientRects())) {
                if (r.width > 0 && r.height > 0) return r;
              }
            }
            return null;
          };

          const surfaceFallbackBg = isDark ? { r: 17, g: 17, b: 16 } : { r: 253, g: 253, b: 252 };

          const resolveBg = (el: Element | null): { r: number; g: number; b: number } => {
            if (!el) return surfaceFallbackBg;
            const sr = firstTextRect(el) ?? el.getBoundingClientRect();
            const cx = sr.left + sr.width / 2;
            const cy = sr.top + sr.height / 2;
            let stack: Element[] = [];
            if (
              sr.width > 0 &&
              sr.height > 0 &&
              cx >= 0 &&
              cx < window.innerWidth &&
              cy >= 0 &&
              cy < window.innerHeight &&
              typeof document.elementsFromPoint === "function"
            ) {
              const hit = document.elementsFromPoint(cx, cy);
              const idx = hit.indexOf(el);
              if (idx >= 0) stack = hit.slice(idx);
            }
            if (stack.length === 0) {
              let cur: Element | null = el;
              while (cur) {
                stack.push(cur);
                cur = cur.parentElement;
              }
            }
            const layers: Array<{ r: number; g: number; b: number; a: number }> = [];
            for (const node of stack) {
              const c = parseColor(getComputedStyle(node).backgroundColor);
              if (c && c.a > 0) {
                layers.push(c);
                if (c.a >= 0.999) break;
              }
            }
            let out = { ...surfaceFallbackBg };
            for (let i = layers.length - 1; i >= 0; i--) {
              const l = layers[i]!;
              out = {
                r: l.r * l.a + out.r * (1 - l.a),
                g: l.g * l.a + out.g * (1 - l.a),
                b: l.b * l.a + out.b * (1 - l.a),
              };
            }
            return out;
          };

          // Verify modal scrims never blur
          for (const scrim of document.querySelectorAll(".tone-modal-scrim")) {
            const sr = scrim.getBoundingClientRect();
            if (sr.width === 0 || sr.height === 0) continue;
            const bf = getComputedStyle(scrim).backdropFilter || "none";
            if (bf !== "none") {
              issues.push(`${tag} [${currentMode}]: .tone-modal-scrim has forbidden blur (${bf})`);
            }
          }

          // Verify unified Liquid Glass overlays keep AA-safe translucency + active backdrop-filter blur (with solid/nested opt-outs respected)
          const glassTargets = root.matches(".tone-glass-floating, .tone-glass-media")
            ? [root]
            : Array.from(
                root.querySelectorAll<HTMLElement>(".tone-glass-floating, .tone-glass-media")
              );
          for (const g of glassTargets) {
            if (g.closest('[data-tone-surface="solid"]')) continue;
            if (
              g.parentElement?.closest(".tone-glass-floating, .tone-glass-bar, .tone-glass-media")
            )
              continue;
            const gcs = getComputedStyle(g);
            const gBg = parseColor(gcs.backgroundColor);
            if (gBg && (gBg.a < 0.48 || gBg.a > 0.95)) {
              issues.push(
                `${tag} [${currentMode}]: .tone-glass-floating background alpha ${gBg.a.toFixed(2)} outside pure Liquid Glass range [0.48, 0.95]`
              );
            }
            const gBf =
              gcs.backdropFilter || gcs.getPropertyValue("-webkit-backdrop-filter") || "none";
            const blurMatch = gBf.match(/blur\(([\d.]+)px\)/);
            if (!blurMatch || Number(blurMatch[1]) < 10) {
              issues.push(
                `${tag} [${currentMode}]: .tone-glass-floating missing active unified Liquid Glass backdrop-filter blur >= 10px ("${gBf}")`
              );
            }
          }

          // Verify dark-mode open surface has zero brightness(>1) glare
          if (isDark) {
            for (const el of [root, ...Array.from(root.querySelectorAll("*"))]) {
              const cs = getComputedStyle(el);
              const bf = cs.backdropFilter || cs.getPropertyValue("-webkit-backdrop-filter") || "";
              if (bf && bf !== "none" && /brightness\(1\.[0-9]/.test(bf)) {
                issues.push(
                  `${tag} [dark]: brightness(>1) backdrop-filter on <${el.tagName.toLowerCase()}> (${bf})`
                );
              }
            }
          }

          // Verify readable text contrast (>= 4.5:1) on primary interactive/text leaves inside open surface
          const textNodes = Array.from(
            root.querySelectorAll<HTMLElement>(
              'h2, h3, p, a, [role="option"], [role="menuitem"], [role="alert"]'
            )
          ).filter((el) => {
            const r = el.getBoundingClientRect();
            const txt = (el.textContent || "").trim();
            return (
              r.width > 0 &&
              r.height > 0 &&
              txt.length > 0 &&
              el.getAttribute("aria-disabled") !== "true" &&
              !(el as HTMLButtonElement).disabled
            );
          });

          for (const node of textNodes.slice(0, 12)) {
            const cs = getComputedStyle(node);
            if (Number.parseFloat(cs.opacity) < 0.7) continue;
            const fg = parseColor(cs.color);
            if (!fg) continue;
            const bg = resolveBg(node);
            const ratio = contrastRatio(fg, bg);
            if (ratio < 4.5) {
              issues.push(
                `${tag} [${currentMode}]: low contrast ${ratio.toFixed(2)}:1 on "${(node.textContent || "").trim().slice(0, 28)}"`
              );
            }
          }

          return issues;
        },
        { sel: selector, tag: label, currentMode: mode }
      );
      const overlayInspector = await runToneInspectorOnPage(page);
      for (const issue of overlayInspector.issues) {
        if (issue.ruleId === "TONE-VIS-DIALOG-ACTIONS" && issue.severity === "error") {
          surfaceIssues.push(
            `${label} [${mode}] [${issue.ruleId}] ${issue.selector}: ${issue.message}`
          );
        }
      }
      return surfaceIssues;
    };

    const failures: string[] = [];

    for (const mode of ["dark", "light"] as const) {
      await page.setViewportSize({ width: 1440, height: 900 });

      // 1. Open ToneDialog
      await page.goto("/en/components/dialog", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page.locator("#preview").getByRole("button", { name: "Open modal" }).click();
      await expect(page.getByRole("dialog").first()).toBeVisible();
      failures.push(...(await inspectSurface('[role="dialog"]', "open-dialog", mode)));
      await page.keyboard.press("Escape");

      // 2. Open ToneSheet
      await page.goto("/en/components/sheet", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page.locator("#preview").getByRole("button", { name: "Right sheet" }).click();
      await expect(page.getByRole("dialog").first()).toBeVisible();
      failures.push(...(await inspectSurface('[role="dialog"]', "open-sheet", mode)));
      await page.keyboard.press("Escape");

      // 3. Open ToneSelect listbox
      await page.goto("/en/components/select", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page.locator('#preview [role="combobox"]').first().click();
      await expect(page.getByRole("listbox").first()).toBeVisible();
      failures.push(...(await inspectSurface('[role="listbox"]', "open-select", mode)));
      await page.keyboard.press("Escape");

      // 4. Open ToneDropdownMenu
      await page.goto("/en/components/dropdown-menu", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page.locator("#preview").getByRole("button", { name: "Project actions" }).click();
      await expect(page.getByRole("menu").first()).toBeVisible();
      failures.push(...(await inspectSurface('[role="menu"]', "open-dropdown-menu", mode)));
      await page.keyboard.press("Escape");

      // 5. Open TonePopover
      await page.goto("/en/components/popover", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page
        .locator("#preview")
        .getByRole("button", { name: /Filters/i })
        .click();
      const popoverSurface = page.locator('[data-tone-portal-layer="true"] .tone-glass-floating');
      await expect(popoverSurface.first()).toBeVisible();
      await expect(popoverSurface.first()).toContainText("Filter deployments");
      failures.push(
        ...(await inspectSurface(
          '[data-tone-portal-layer="true"] .tone-glass-floating',
          "open-popover",
          mode
        ))
      );
      await page.keyboard.press("Escape");

      // 6. Trigger Form validation errors on /en/guidelines/entering-data
      await page.goto("/en/guidelines/entering-data", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page.getByRole("button", { name: "Fill Invalid" }).click();
      await page.getByRole("button", { name: "Create workspace" }).click();
      await expect(page.locator('[aria-invalid="true"]').first()).toBeVisible();
      await expect(page.locator('main [role="alert"]').first()).toBeVisible();
      failures.push(
        ...(await inspectSurface('main [role="alert"]', "form-validation-alert", mode))
      );

      // 7. Mobile 390x844 open #mobile-nav-drawer
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/en/components/button", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page.getByRole("button", { name: "Open menu" }).click();
      await expect(page.locator("#mobile-nav-drawer")).toBeVisible();
      failures.push(...(await inspectSurface("#mobile-nav-drawer", "mobile-nav-drawer", mode)));
      await page.keyboard.press("Escape");

      // 8. Mobile 390x640 open GlobalThemeStudio (Color Studio) over dense homepage text
      await page.setViewportSize({ width: 390, height: 640 });
      await page.goto("/zh", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page.getByRole("button", { name: "打开菜单" }).click();
      await page.locator("#mobile-nav-drawer [data-theme-studio-trigger]").click();
      await expect(page.locator('[role="dialog"].tone-glass-floating').first()).toBeVisible();
      failures.push(
        ...(await inspectSurface(
          '[role="dialog"].tone-glass-floating',
          "mobile-theme-studio-color",
          mode
        ))
      );
      await page.keyboard.press("Escape");
    }

    expect(
      nativeDialogs,
      "Zero native alert/confirm/prompt dialogs across overlay matrix (P1-10)"
    ).toEqual([]);
    expect(runtimeErrors, "Zero runtime errors across open-state overlay matrix").toEqual([]);
    expect(failures, "Zero contrast, scrim, or layout failures across open-state overlays").toEqual(
      []
    );
  });

  test("enforces P1-09 trigger vertical stability (<= 1px) on interactive Tabs & Collapsibles and P1-10 zero native browser dialogs", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 1440, height: 900 });

    const nativeDialogs: string[] = [];
    page.on("dialog", async (dialog) => {
      nativeDialogs.push(`${page.url()} -> ${dialog.type()}("${dialog.message().slice(0, 80)}")`);
      await dialog.dismiss().catch(() => {});
    });

    const STABILITY_ROUTES = [
      "/en/components/tabs",
      "/en/components/collapsible",
      "/en/components/accordion",
      "/zh/guidelines/principles",
      "/zh/ai",
    ] as const;

    const shiftFailures: string[] = [];
    let exercisedTabs = 0;
    let exercisedDisclosures = 0;

    for (const route of STABILITY_ROUTES) {
      await page.goto(route, { waitUntil: "networkidle" });
      await applyThemeMode(page, "light");
      await page.waitForTimeout(120);

      // 1. P1-09 Tabs vertical stability: clicking any enabled tab inside a visible [role="tablist"]
      //    must shift neither the tab trigger nor the tablist vertically by > 1px.
      const tablistCount = await page.locator('main [role="tablist"]').count();
      for (let li = 0; li < Math.min(tablistCount, 6); li++) {
        const list = page.locator('main [role="tablist"]').nth(li);
        if (!(await list.isVisible().catch(() => false))) continue;
        const tabs = list.locator('[role="tab"]:not([disabled]):not([aria-disabled="true"])');
        const tabCount = await tabs.count();
        if (tabCount < 2) continue;

        for (let ti = 0; ti < Math.min(tabCount, 4); ti++) {
          const tab = tabs.nth(ti);
          if (!(await tab.isVisible().catch(() => false))) continue;
          const isSelected = (await tab.getAttribute("aria-selected")) === "true";
          if (isSelected && ti === 0) continue;

          const before = await tab.evaluate((el) => {
            const tabRect = el.getBoundingClientRect();
            const listEl = el.closest('[role="tablist"]');
            const listRect = listEl?.getBoundingClientRect();
            return {
              label: (el.textContent || el.getAttribute("aria-label") || "tab").trim().slice(0, 28),
              tabDocTop: tabRect.top + window.scrollY,
              listDocTop: listRect ? listRect.top + window.scrollY : null,
            };
          });

          await tab.click();
          await page.waitForTimeout(120);
          exercisedTabs++;

          const after = await tab.evaluate((el) => {
            const tabRect = el.getBoundingClientRect();
            const listEl = el.closest('[role="tablist"]');
            const listRect = listEl?.getBoundingClientRect();
            return {
              tabDocTop: tabRect.top + window.scrollY,
              listDocTop: listRect ? listRect.top + window.scrollY : null,
            };
          });

          const tabDelta = Math.abs(after.tabDocTop - before.tabDocTop);
          const listDelta =
            before.listDocTop !== null && after.listDocTop !== null
              ? Math.abs(after.listDocTop - before.listDocTop)
              : 0;
          if (tabDelta > 1 || listDelta > 1) {
            shiftFailures.push(
              `${route}: tab "${before.label}" shifted vertically after click (tab Δtop=${tabDelta.toFixed(1)}px, tablist Δtop=${listDelta.toFixed(1)}px > 1px)`
            );
          }
        }
      }

      // 2. P1-09 Collapsible & first Accordion trigger vertical stability: expanding/collapsing
      //    must keep the clicked trigger's document top within <= 1px (catches my-auto / justify-center jumps).
      const disclosureSelectors = [
        'main [data-slot="collapsible-trigger"]',
        'main [data-slot="collapsible"] button[aria-expanded]',
        'main [data-slot="accordion"] button[aria-expanded]',
        "main .tone-accordion button[aria-expanded]",
        'main button[aria-expanded]:not([aria-haspopup]):not([role="combobox"]):not([data-theme-studio-trigger]):not([data-lang-switcher-trigger])',
      ] as const;

      const checkedTriggers = new Set<string>();
      for (const sel of disclosureSelectors) {
        const loc = page.locator(sel);
        const count = await loc.count();
        for (let idx = 0; idx < Math.min(count, 4); idx++) {
          const trigger = loc.nth(idx);
          if (!(await trigger.isVisible().catch(() => false))) continue;
          const handle = await trigger.elementHandle();
          if (!handle) continue;
          try {
            const meta = await handle.evaluate((el) => {
              const btn = el as HTMLButtonElement;
              if (btn.disabled || btn.getAttribute("aria-disabled") === "true") return null;
              if (btn.closest("header, aside, nav")) return null;
              const controls = (btn.getAttribute("aria-controls") || "").toLowerCase();
              if (controls.includes("drawer") || controls.includes("menu")) return null;
              // Inside a multi-item accordion, skip items below an already-expanded sibling.
              // Walk up past the trigger & single BaseAccordion.Item (which also carry data-orientation="vertical")
              // to locate the enclosing multi-trigger Accordion root container.
              let acc: Element | null = btn.closest('[data-slot="accordion"], .tone-accordion');
              if (!acc) {
                let cur: Element | null = btn.parentElement;
                while (cur && cur.tagName !== "MAIN" && cur !== document.body) {
                  if (
                    cur.getAttribute("data-orientation") === "vertical" &&
                    cur.querySelectorAll("button[aria-expanded]").length >= 2
                  ) {
                    acc = cur;
                    break;
                  }
                  cur = cur.parentElement;
                }
              }
              if (acc) {
                const all = Array.from(
                  acc.querySelectorAll('button[aria-expanded], [data-slot="accordion-trigger"]')
                );
                const myIndex = all.indexOf(btn);
                if (
                  myIndex > 0 &&
                  all.slice(0, myIndex).some((t) => t.getAttribute("aria-expanded") === "true")
                ) {
                  return null;
                }
              }
              const r = btn.getBoundingClientRect();
              const label = (btn.textContent || btn.getAttribute("aria-label") || "disclosure")
                .trim()
                .slice(0, 32);
              return {
                key: `${Math.round(r.left)}:${Math.round(r.top + window.scrollY)}:${label}`,
                label,
                docTop: r.top + window.scrollY,
              };
            });
            if (!meta || checkedTriggers.has(meta.key)) continue;
            checkedTriggers.add(meta.key);

            // Toggle open/close and then restore on the pinned element handle so Base UI
            // removing `aria-controls` on collapse never invalidates the locator.
            for (const phase of ["toggle", "restore"] as const) {
              const preTop = await handle.evaluate(
                (el) => el.getBoundingClientRect().top + window.scrollY
              );
              await handle.click();
              await page.waitForTimeout(140);
              if (phase === "toggle") exercisedDisclosures++;
              const postTop = await handle.evaluate(
                (el) => el.getBoundingClientRect().top + window.scrollY
              );
              const delta = Math.abs(postTop - preTop);
              if (delta > 1) {
                shiftFailures.push(
                  `${route}: disclosure "${meta.label}" shifted vertically on ${phase} (Δtop=${delta.toFixed(1)}px > 1px)`
                );
              }
            }
          } finally {
            await handle.dispose();
          }
        }
      }
    }

    expect(exercisedTabs, "P1-09 gate must exercise >= 4 live tabs").toBeGreaterThanOrEqual(4);
    expect(
      exercisedDisclosures,
      "P1-09 gate must exercise >= 2 live collapsible/accordion triggers"
    ).toBeGreaterThanOrEqual(2);
    expect(nativeDialogs, "P1-10 zero native window.alert/confirm/prompt dialogs").toEqual([]);
    expect(shiftFailures, "P1-09 zero >1px vertical trigger shifts on Tabs/Collapsibles").toEqual(
      []
    );
  });

  test("patterns index thumbnails, wideStage workbenches, and mobile category rail prevent clipping and overflow", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const failures: string[] = [];

    const checkOverflow = async (label: string) => {
      const res = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        iw: window.innerWidth,
      }));
      if (res.sw > res.iw + 1) {
        failures.push(`${label}: horizontal overflow scrollWidth=${res.sw} > innerWidth=${res.iw}`);
      }
    };

    // 1. /zh/patterns index: zero thumbnail footer clipping on desktop 1440px and mobile 390px
    for (const vp of [
      { label: "desktop-1440", width: 1440, height: 900 },
      { label: "mobile-390", width: 390, height: 844 },
    ] as const) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/zh/patterns", { waitUntil: "networkidle" });
      await applyThemeMode(page, "light");
      await page.waitForTimeout(150);

      // Step-scroll to mount lazy LiveTileStage thumbnails before measuring heights
      const scrollSteps = await page.evaluate(() => Math.ceil(document.body.scrollHeight / 500));
      for (let i = 1; i <= scrollSteps; i++) {
        await page.evaluate((y) => window.scrollTo(0, y), i * 500);
        await page.waitForTimeout(80);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(120);

      await checkOverflow(`/zh/patterns [${vp.label}]`);

      const clipIssues = await page.evaluate((tag) => {
        const out: string[] = [];
        if (document.querySelector("aside")) {
          out.push(`${tag}: /zh/patterns gallery must not render DocsShell <aside> sidebar`);
        }
        const cards = Array.from(document.querySelectorAll("article.tone-card"));
        if (cards.length !== 10) {
          out.push(`${tag}: expected 10 pattern cards, got ${cards.length}`);
        }
        for (const card of cards) {
          const link = card.querySelector<HTMLAnchorElement>("a");
          if (link && link.target !== "_blank") {
            out.push(
              `${tag}: pattern card "${(link.textContent || "").trim()}" missing target="_blank"`
            );
          }
          const stage = card.querySelector<HTMLElement>('[role="group"]');
          if (!stage) continue;
          const title = (link?.textContent || "card").trim();
          if (stage.scrollHeight > stage.clientHeight + 2) {
            out.push(
              `${tag}: thumbnail "${title}" clips vertically (scrollH=${stage.scrollHeight} > clientH=${stage.clientHeight})`
            );
          }
          if (stage.scrollWidth > stage.clientWidth + 2) {
            out.push(
              `${tag}: thumbnail "${title}" clips horizontally (scrollW=${stage.scrollWidth} > clientW=${stage.clientWidth})`
            );
          }
        }
        return out;
      }, `/zh/patterns [${vp.label}]`);
      failures.push(...clipIssues);
    }

    // 2. Key wideStage workbenches across 1440px, 1280px, and 390px mobile
    const WIDE_PATTERNS = [
      "/zh/components/app-shell",
      "/zh/patterns/knowledge-docs-block",
      "/zh/patterns/agent-studio-block",
      "/zh/components/agent-graph",
      "/zh/components/context-tray",
    ] as const;

    for (const route of WIDE_PATTERNS) {
      for (const vp of [
        { label: "desktop-1440", width: 1440, height: 900 },
        { label: "desktop-1280", width: 1280, height: 800 },
        { label: "mobile-390", width: 390, height: 844 },
      ] as const) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(route, { waitUntil: "networkidle" });
        await applyThemeMode(page, "light");
        await page.waitForTimeout(160);
        await checkOverflow(`${route} [${vp.label}]`);

        if (vp.label === "desktop-1440") {
          const isStandalonePattern = /^\/[a-z-]+\/patterns\/[a-z0-9-]+-block$/.test(route);
          if (isStandalonePattern) {
            const standaloneMetrics = await page.evaluate(() => {
              const rootChild = document.querySelector<HTMLElement>("#root > div");
              const rootW = rootChild ? Math.round(rootChild.getBoundingClientRect().width) : 0;
              const hasSiteHeader = Boolean(document.querySelector(".site-header-backdrop"));
              const hasMain = document.querySelectorAll("main").length === 1;
              const hasH1 = document.querySelectorAll("h1").length >= 1;
              return { rootW, hasSiteHeader, hasMain, hasH1 };
            });
            if (standaloneMetrics.hasSiteHeader) {
              failures.push(
                `${route} [desktop-1440]: standalone pattern must not render site header`
              );
            }
            if (standaloneMetrics.rootW < 1200) {
              failures.push(
                `${route} [desktop-1440]: standalone pattern stayed narrow (${standaloneMetrics.rootW}px < 1200px)`
              );
            }
            if (!standaloneMetrics.hasMain || !standaloneMetrics.hasH1) {
              failures.push(
                `${route} [desktop-1440]: standalone pattern missing semantic <main>/<h1> (main=${standaloneMetrics.hasMain}, h1=${standaloneMetrics.hasH1})`
              );
            }
          } else {
            const wideMetrics = await page.evaluate(() => {
              const article = document.querySelector("main article");
              const articleW = article ? Math.round(article.getBoundingClientRect().width) : 0;
              const toc = Array.from(document.querySelectorAll("main aside")).find(
                (el) => !el.closest("article")
              );
              const tocVisible = Boolean(toc && getComputedStyle(toc).display !== "none");
              return { articleW, tocVisible };
            });
            if (wideMetrics.articleW < 900) {
              failures.push(
                `${route} [desktop-1440]: wideStage article stayed narrow (${wideMetrics.articleW}px < 900px)`
              );
            }
            if (wideMetrics.tocVisible) {
              failures.push(
                `${route} [desktop-1440]: DocsToc should be hidden on wideStage routes to avoid crowding/collision`
              );
            }
          }
        }

        if (route === "/zh/components/agent-graph" && vp.width >= 1280) {
          const graphIssue = await page.evaluate(() => {
            const card = document.querySelector<HTMLElement>("[data-tone-agent-graph]");
            if (!card) return "missing [data-tone-agent-graph]";
            const cardRect = card.getBoundingClientRect();
            const clipped: string[] = [];
            for (const btn of Array.from(
              card.querySelectorAll<HTMLElement>(".react-flow__node button")
            )) {
              const r = btn.getBoundingClientRect();
              if (r.right > cardRect.right + 1 || r.left < cardRect.left - 1) {
                clipped.push(
                  `"${(btn.textContent || "node").trim().slice(0, 20)}" (${Math.round(r.left)}..${Math.round(r.right)} vs ${Math.round(cardRect.left)}..${Math.round(cardRect.right)})`
                );
              }
            }
            return clipped.length > 0 ? `clipped DAG nodes: ${clipped.join(", ")}` : null;
          });
          if (graphIssue) {
            failures.push(`${route} [${vp.label}]: ${graphIssue}`);
          }
        }
      }
    }

    expect(failures, "Patterns thumbnails, wideStage, and mobile rail invariants").toEqual([]);
  });

  test("TONE-VIS-G2: authentic Apple G² corner-shape, monotonic compensated button radii, capsules, and circles", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/zh/components/button", { waitUntil: "networkidle" });
    await applyThemeMode(page, "light");
    await page.waitForTimeout(120);

    const supportsCornerShape = await page.evaluate(() => CSS.supports("corner-shape", "squircle"));
    expect(
      supportsCornerShape,
      "Chromium runtime must support CSS corner-shape for TONE-VIS-G2 audit"
    ).toBe(true);

    const failures: string[] = [];

    // 1. ToneButton size ladder on /zh/components/button (Light & Dark)
    for (const mode of ["light", "dark"] as const) {
      await applyThemeMode(page, mode);
      await page.waitForTimeout(80);
      const btnReport = await page.evaluate((currentMode) => {
        const out: string[] = [];
        const root =
          document.querySelector("#preview") ?? document.querySelector("main") ?? document.body;
        const sizes = ["xs", "sm", "md", "lg"] as const;
        const measured: Record<string, { r: number; cs: string }> = {};

        for (const sz of sizes) {
          const el = Array.from(
            root.querySelectorAll<HTMLElement>(`button[data-size="${sz}"]`)
          ).find((b) => {
            const r = b.getBoundingClientRect();
            return r.width > 0 && r.height > 0;
          });
          if (!el) {
            out.push(`button [${currentMode}]: missing visible ToneButton[data-size="${sz}"]`);
            continue;
          }
          const style = getComputedStyle(el);
          const cornerShape = style.getPropertyValue("corner-shape").trim();
          const radius = Number.parseFloat(style.borderTopLeftRadius || "0");
          measured[sz] = { r: radius, cs: cornerShape };
          if (cornerShape !== "superellipse(1.75)") {
            out.push(
              `button [${currentMode}] size="${sz}": expected corner-shape superellipse(1.75), got "${cornerShape}"`
            );
          }
        }

        if (measured.xs && measured.sm && measured.md && measured.lg) {
          if (
            !(
              measured.xs.r < measured.sm.r &&
              measured.sm.r < measured.md.r &&
              measured.md.r < measured.lg.r
            )
          ) {
            out.push(
              `button [${currentMode}]: non-monotonic G² radii xs=${measured.xs.r.toFixed(1)}px sm=${measured.sm.r.toFixed(1)}px md=${measured.md.r.toFixed(1)}px lg=${measured.lg.r.toFixed(1)}px`
            );
          }
          if (measured.md.r < 13) {
            out.push(
              `button [${currentMode}]: uncompensated md button radius ${measured.md.r.toFixed(1)}px < 13px (expected ~15.5px under G² compensation)`
            );
          }
          if (measured.lg.r < 16) {
            out.push(
              `button [${currentMode}]: uncompensated lg button radius ${measured.lg.r.toFixed(1)}px < 16px (expected ~18.6px under G² compensation)`
            );
          }
        }
        return out;
      }, mode);
      failures.push(...btnReport);
    }

    // 2. Full-site G² audit across core routes + flagship components + dynamic Theme Studio switching
    const G2_ROUTES = [
      "/zh",
      "/zh/guidelines",
      "/zh/guidelines/materials",
      "/zh/components",
      "/zh/patterns",
      "/zh/showcase",
      "/zh/ai",
      "/zh/comparisons",
      "/zh/components/button",
      "/zh/components/card",
      "/zh/components/tabs",
      "/zh/components/segmented-control",
      "/zh/components/avatar",
      "/zh/components/toggle-group",
      "/zh/components/dialog",
    ] as const;

    for (const route of G2_ROUTES) {
      await page.goto(route, { waitUntil: "networkidle" });
      await applyThemeMode(page, "light");
      await page.waitForTimeout(120);

      const routeIssues = await page.evaluate((currentRoute) => {
        const out: string[] = [];
        const scope =
          currentRoute.startsWith("/zh/components/") && currentRoute !== "/zh/components"
            ? (document.querySelector("#preview") ??
              document.querySelector("main") ??
              document.body)
            : (document.querySelector("main") ?? document.body);
        // Chromium 139..159 serializes `round` as "round"; Chrome 160+ serializes it as "superellipse(1)"
        const isRoundShape = (cs: string) => cs === "round" || cs === "superellipse(1)";

        if (currentRoute === "/zh/components/card") {
          const cards = Array.from(
            scope.querySelectorAll<HTMLElement>('[data-slot="card"]')
          ).filter((el) => {
            const r = el.getBoundingClientRect();
            return r.width > 40 && r.height > 24;
          });
          if (cards.length === 0) {
            out.push(`${currentRoute}: missing visible [data-slot="card"]`);
          }
          for (const card of cards) {
            const st = getComputedStyle(card);
            const cs = st.getPropertyValue("corner-shape").trim();
            const rad = Number.parseFloat(st.borderTopLeftRadius || "0");
            if (cs !== "superellipse(1.75)") {
              out.push(`${currentRoute}: card expected superellipse(1.75), got "${cs}"`);
            }
            if (rad < 13) {
              out.push(`${currentRoute}: uncompensated card radius ${rad.toFixed(1)}px < 13px`);
            }
          }
        }

        if (currentRoute === "/zh/components/tabs") {
          const tabs = Array.from(
            scope.querySelectorAll<HTMLElement>('.tone-tabs-trigger, [role="tab"]')
          ).filter((el) => {
            const r = el.getBoundingClientRect();
            return r.width > 20 && r.height > 16;
          });
          if (tabs.length === 0) {
            out.push(`${currentRoute}: missing visible tab capsules`);
          }
          for (const tab of tabs) {
            const st = getComputedStyle(tab);
            const cs = st.getPropertyValue("corner-shape").trim();
            if (cs !== "superellipse(1.06)") {
              out.push(
                `${currentRoute}: tab capsule "${(tab.textContent || "").trim().slice(0, 20)}" expected superellipse(1.06), got "${cs}"`
              );
            }
          }
        }

        if (currentRoute === "/zh/components/segmented-control") {
          const pills = Array.from(
            scope.querySelectorAll<HTMLElement>(".tone-glass-pill-active, .tone-segmented-item")
          ).filter((el) => {
            const r = el.getBoundingClientRect();
            return r.width > 20 && r.height > 16;
          });
          if (pills.length === 0) {
            out.push(`${currentRoute}: missing visible ToneSegmentedControl capsules`);
          }
          for (const pill of pills) {
            const cs = getComputedStyle(pill).getPropertyValue("corner-shape").trim();
            if (cs !== "superellipse(1.06)") {
              out.push(
                `${currentRoute}: segmented capsule <${pill.tagName.toLowerCase()} class="${pill.className.slice(0, 48)}"> expected superellipse(1.06), got "${cs}"`
              );
            }
          }
        }

        if (currentRoute === "/zh/components/avatar") {
          const circles = Array.from(scope.querySelectorAll<HTMLElement>(".rounded-full")).filter(
            (el) => {
              const r = el.getBoundingClientRect();
              return r.width >= 20 && r.height >= 20 && Math.abs(r.width - r.height) <= 2;
            }
          );
          if (circles.length === 0) {
            out.push(`${currentRoute}: missing visible 1:1 circular ToneAvatar elements`);
          }
          for (const circ of circles) {
            const cs = getComputedStyle(circ).getPropertyValue("corner-shape").trim();
            if (!isRoundShape(cs)) {
              out.push(
                `${currentRoute}: 1:1 circular avatar expected round/superellipse(1), got "${cs}"`
              );
            }
          }
        }

        // Generic live scan across visible rounded DOM nodes for broken capsules, corrupted circles, or G¹ round leaks
        for (const el of Array.from(scope.querySelectorAll<HTMLElement>("*"))) {
          if (el.closest('[data-tone-corner-mode="round"], [data-tone-radius="none"]')) continue;
          const r = el.getBoundingClientRect();
          if (r.width < 12 || r.height < 12) continue;
          const st = getComputedStyle(el);
          if (st.display === "none" || st.visibility === "hidden" || st.opacity === "0") continue;
          const rad = Number.parseFloat(st.borderTopLeftRadius || "0");
          if (!Number.isFinite(rad) || rad <= 2) continue;
          const cs = st.getPropertyValue("corner-shape").trim();
          const aspect = Math.max(r.width / r.height, r.height / r.width);
          const is1to1Circle = Math.abs(r.width - r.height) <= 2 && rad >= 999;

          // 1:1 circle must NEVER degrade to boxy superellipse(1.75)
          if (is1to1Circle && cs === "superellipse(1.75)") {
            out.push(
              `${currentRoute}: 1:1 circle <${el.tagName.toLowerCase()}> (${Math.round(r.width)}x${Math.round(r.height)}) corrupted to superellipse(1.75)`
            );
          }

          // Rectangular pill (border-radius >= 999px) must NEVER degrade to round OR boxy superellipse(1.75)
          if (
            !is1to1Circle &&
            rad >= 999 &&
            aspect > 1.25 &&
            (isRoundShape(cs) || cs === "superellipse(1.75)")
          ) {
            out.push(
              `${currentRoute}: rectangular pill <${el.tagName.toLowerCase()}> (${Math.round(r.width)}x${Math.round(r.height)}) has corner-shape: ${cs} instead of superellipse(1.06)`
            );
          }

          // Rectangular rounded controls/cards must use superellipse, not plain circular round
          if (
            rad > 2 &&
            rad < 100 &&
            aspect > 1.25 &&
            isRoundShape(cs) &&
            el.matches('button, input, select, textarea, [data-slot="card"]')
          ) {
            out.push(
              `${currentRoute}: rectangular <${el.tagName.toLowerCase()}> (r=${rad.toFixed(1)}px) fell back to corner-shape: ${cs}`
            );
          }

          // Clamped non-pill superellipse(1.75) bars/controls (r >= minSide/2 - 0.5) deform into bulgy pseudo-capsules
          const minSide = Math.min(r.width, r.height);
          const hasVisibleBorder =
            (Number.parseFloat(st.borderTopWidth || "0") > 0 && st.borderTopStyle !== "none") ||
            (Number.parseFloat(st.borderBottomWidth || "0") > 0 && st.borderBottomStyle !== "none");
          const hasVisibleBg =
            st.backgroundColor !== "rgba(0, 0, 0, 0)" && st.backgroundColor !== "transparent";
          const hasVisibleShadow = st.boxShadow !== "none" && st.boxShadow.length > 0;
          if (
            cs === "superellipse(1.75)" &&
            rad > 2 &&
            rad < 100 &&
            minSide >= 24 &&
            aspect > 1.25 &&
            rad >= minSide / 2 - 0.5 &&
            (hasVisibleBorder || hasVisibleBg || hasVisibleShadow)
          ) {
            out.push(
              `${currentRoute}: clamped superellipse(1.75) <${el.tagName.toLowerCase()}> (${Math.round(r.width)}x${Math.round(r.height)}, r=${rad.toFixed(1)}px >= ${(minSide / 2 - 0.5).toFixed(1)}px) deforms into a bulgy pseudo-capsule`
            );
          }
        }
        return out;
      }, route);
      failures.push(...routeIssues);
    }

    // 3. Dynamic Theme Studio override survival check (custom accent + radius presets must preserve G² compensation)
    await page.goto("/zh/components/button?accent=cobalt&radius=md", { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    const dynamicMd = await page.evaluate(() => {
      const btn = document.querySelector<HTMLElement>('#preview button[data-size="md"]');
      const g2Scale = Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--tone-g2-scale").trim()
      );
      const r = btn ? Number.parseFloat(getComputedStyle(btn).borderTopLeftRadius || "0") : 0;
      return { g2Scale, r };
    });
    if (!(dynamicMd.g2Scale >= 1.5 && dynamicMd.r >= 13)) {
      failures.push(
        `dynamic Theme Studio (?accent=cobalt&radius=md) broke G² compensation: --tone-g2-scale=${dynamicMd.g2Scale}, md button r=${dynamicMd.r}px`
      );
    }

    await page.goto("/zh/components/button?accent=cobalt&radius=lg", { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    const dynamicLg = await page.evaluate(() => {
      const btn = document.querySelector<HTMLElement>('#preview button[data-size="md"]');
      const g2Scale = Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--tone-g2-scale").trim()
      );
      const r = btn ? Number.parseFloat(getComputedStyle(btn).borderTopLeftRadius || "0") : 0;
      return { g2Scale, r };
    });
    if (!(dynamicLg.g2Scale >= 1.6 && dynamicLg.r >= 20)) {
      failures.push(
        `dynamic Theme Studio (?accent=cobalt&radius=lg) broke G² compensation: --tone-g2-scale=${dynamicLg.g2Scale}, md button r=${dynamicLg.r}px`
      );
    }

    expect(failures, "TONE-VIS-G2 Apple G² geometry invariants").toEqual([]);
  });

  test("TONE-VIS-MULTI-AXIS: compact/spacious density and 18px font-size preserve G² radii and zero overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const failures: string[] = [];
    const routes = [
      "/zh/components/button",
      "/zh/components/input",
      "/zh/components/card",
      "/zh/components/table",
    ] as const;

    const matrix = [
      { label: "compact-light", density: "compact", fontSize: null, mode: "light" as const },
      { label: "compact-dark", density: "compact", fontSize: null, mode: "dark" as const },
      { label: "spacious-light", density: "spacious", fontSize: null, mode: "light" as const },
      { label: "font18-light", density: null, fontSize: "18", mode: "light" as const },
    ] as const;

    let compactBtnHeight = 0;
    let spaciousBtnHeight = 0;

    for (const route of routes) {
      await page.goto(route, { waitUntil: "networkidle" });
      for (const cfg of matrix) {
        await applyThemeMode(page, cfg.mode);
        await page.evaluate(
          ({ density, fontSize }) => {
            const html = document.documentElement;
            if (density) html.setAttribute("data-tone-density", density);
            else html.removeAttribute("data-tone-density");
            if (fontSize) html.setAttribute("data-tone-font-size", fontSize);
            else html.removeAttribute("data-tone-font-size");
            void html.offsetHeight;
          },
          { density: cfg.density, fontSize: cfg.fontSize }
        );
        await page.waitForTimeout(80);

        const metrics = await page.evaluate(
          ({ currentRoute, label, fontSize }) => {
            const out: string[] = [];
            const overflow = document.documentElement.scrollWidth - window.innerWidth;
            if (overflow > 2) {
              out.push(`${currentRoute} [${label}]: horizontal overflow +${overflow}px`);
            }
            const rootCs = getComputedStyle(document.documentElement);
            const g2Scale = Number.parseFloat(rootCs.getPropertyValue("--tone-g2-scale").trim());
            if (!Number.isFinite(g2Scale) || g2Scale < 1.35) {
              out.push(`${currentRoute} [${label}]: lost --tone-g2-scale (${g2Scale})`);
            }
            if (fontSize) {
              const uiFont = Number.parseFloat(
                rootCs.getPropertyValue("--tone-ui-font-size").trim()
              );
              if (!Number.isFinite(uiFont) || uiFont < 17.5) {
                out.push(
                  `${currentRoute} [${label}]: --tone-ui-font-size expected 18px, got ${uiFont}px`
                );
              }
            }

            let btnH = 0;
            if (currentRoute === "/zh/components/button") {
              const btn = document.querySelector<HTMLElement>('#preview button[data-size="md"]');
              if (btn) {
                const r = btn.getBoundingClientRect();
                btnH = r.height;
                const st = getComputedStyle(btn);
                const cs = st.getPropertyValue("corner-shape").trim();
                const rad = Number.parseFloat(st.borderTopLeftRadius || "0");
                if (cs !== "superellipse(1.75)") {
                  out.push(`${currentRoute} [${label}]: md button corner-shape="${cs}"`);
                }
                if (rad < 10) {
                  out.push(`${currentRoute} [${label}]: md button radius collapsed (${rad}px)`);
                }
              }
            }
            if (currentRoute === "/zh/components/card") {
              const card = document.querySelector<HTMLElement>('#preview [data-slot="card"]');
              if (card) {
                const st = getComputedStyle(card);
                const cs = st.getPropertyValue("corner-shape").trim();
                const rad = Number.parseFloat(st.borderTopLeftRadius || "0");
                if (cs !== "superellipse(1.75)" || rad < 13) {
                  out.push(
                    `${currentRoute} [${label}]: card G² drift (cs="${cs}", r=${rad.toFixed(1)}px)`
                  );
                }
              }
            }
            return { out, btnH };
          },
          { currentRoute: route, label: cfg.label, fontSize: cfg.fontSize }
        );

        failures.push(...metrics.out);
        if (route === "/zh/components/button" && cfg.label === "compact-light") {
          compactBtnHeight = metrics.btnH;
        }
        if (route === "/zh/components/button" && cfg.label === "spacious-light") {
          spaciousBtnHeight = metrics.btnH;
        }
      }
      // Reset multi-axis attributes between routes
      await page.evaluate(() => {
        document.documentElement.removeAttribute("data-tone-density");
        document.documentElement.removeAttribute("data-tone-font-size");
      });
    }

    if (compactBtnHeight > 0 && spaciousBtnHeight > 0 && !(compactBtnHeight < spaciousBtnHeight)) {
      failures.push(
        `density axis did not scale button height: compact=${compactBtnHeight}px vs spacious=${spaciousBtnHeight}px`
      );
    }

    expect(failures, "TONE-VIS-MULTI-AXIS density & optical font-size invariants").toEqual([]);
  });

  test("TONE-VIS-G2-FALLBACK: Safari/non-corner-shape fallback restores nominal 6/10/16/22px geometry", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const failures: string[] = [];

    for (const route of ["/zh/components/button", "/zh/components/card"] as const) {
      await page.goto(route, { waitUntil: "networkidle" });
      await applyThemeMode(page, "light");
      await page.evaluate(() => {
        document.documentElement.setAttribute("data-tone-corner-mode", "round");
        void document.documentElement.offsetHeight;
      });
      await page.waitForTimeout(80);

      const issues = await page.evaluate((currentRoute) => {
        const out: string[] = [];
        const isRoundShape = (cs: string) => cs === "round" || cs === "superellipse(1)";
        const rootCs = getComputedStyle(document.documentElement);
        const g2Scale = Number.parseFloat(rootCs.getPropertyValue("--tone-g2-scale").trim());
        const sm = Number.parseFloat(rootCs.getPropertyValue("--tone-radius-sm").trim());
        const md = Number.parseFloat(rootCs.getPropertyValue("--tone-radius-md").trim());
        const lg = Number.parseFloat(rootCs.getPropertyValue("--tone-radius-lg").trim());
        const xl = Number.parseFloat(rootCs.getPropertyValue("--tone-radius-xl").trim());

        if (Math.abs(g2Scale - 1) > 0.01) {
          out.push(`${currentRoute} [fallback]: expected --tone-g2-scale=1, got ${g2Scale}`);
        }
        if (
          Math.abs(sm - 6) > 0.5 ||
          Math.abs(md - 10) > 0.5 ||
          Math.abs(lg - 16) > 0.5 ||
          Math.abs(xl - 22) > 0.5
        ) {
          out.push(
            `${currentRoute} [fallback]: nominal tokens drifted (sm=${sm}, md=${md}, lg=${lg}, xl=${xl}, expected 6/10/16/22)`
          );
        }

        if (currentRoute === "/zh/components/button") {
          const btn = document.querySelector<HTMLElement>('#preview button[data-size="md"]');
          if (!btn) {
            out.push(`${currentRoute} [fallback]: missing md button`);
          } else {
            const st = getComputedStyle(btn);
            const r = Number.parseFloat(st.borderTopLeftRadius || "0");
            const cs = st.getPropertyValue("corner-shape").trim();
            if (Math.abs(r - 10) > 0.5) {
              out.push(
                `${currentRoute} [fallback]: md button expected ~10px, got ${r.toFixed(1)}px`
              );
            }
            if (!isRoundShape(cs)) {
              out.push(`${currentRoute} [fallback]: md button expected round, got "${cs}"`);
            }
          }
        }

        if (currentRoute === "/zh/components/card") {
          const card = document.querySelector<HTMLElement>('#preview [data-slot="card"]');
          if (!card) {
            out.push(`${currentRoute} [fallback]: missing [data-slot="card"]`);
          } else {
            const st = getComputedStyle(card);
            const r = Number.parseFloat(st.borderTopLeftRadius || "0");
            const cs = st.getPropertyValue("corner-shape").trim();
            if (Math.abs(r - 16) > 0.5 && Math.abs(r - 10) > 0.5) {
              out.push(
                `${currentRoute} [fallback]: card expected nominal 16px (or 10px), got ${r.toFixed(1)}px`
              );
            }
            if (!isRoundShape(cs)) {
              out.push(`${currentRoute} [fallback]: card expected round, got "${cs}"`);
            }
          }
        }

        return out;
      }, route);

      failures.push(...issues);
      await page.evaluate(() => {
        document.documentElement.removeAttribute("data-tone-corner-mode");
      });
    }

    expect(failures, "TONE-VIS-G2-FALLBACK nominal geometry invariants").toEqual([]);
  });

  test("TONE-VIS-FOCUS-RING: :focus-visible controls inside ButtonGroup, Card, and Table remain unclipped", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const failures: string[] = [];
    const routes = [
      "/zh/components/button-group",
      "/zh/components/card",
      "/zh/components/table",
    ] as const;

    for (const route of routes) {
      await page.goto(route, { waitUntil: "networkidle" });
      await applyThemeMode(page, "light");
      await page.waitForTimeout(120);

      // Focus the first interactive control inside #preview using real keyboard Tab so :focus-visible activates
      const targetReady = await page.evaluate(() => {
        const preview = document.querySelector<HTMLElement>("#preview");
        if (!preview) return false;
        const candidate = Array.from(
          preview.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), [tabindex="0"]'
          )
        ).find((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 12 && r.height > 12;
        });
        if (!candidate) return false;
        // Place a temporary focus sentinel right before preview or focus preview itself, then Tab into candidate
        preview.setAttribute("tabindex", "-1");
        preview.focus();
        return true;
      });

      if (!targetReady) continue;
      await page.keyboard.press("Tab");
      await page.waitForTimeout(60);

      const focusIssues = await page.evaluate((currentRoute) => {
        const out: string[] = [];
        const preview = document.querySelector<HTMLElement>("#preview");
        const active = document.activeElement as HTMLElement | null;
        if (!preview || !active || !preview.contains(active)) {
          return out;
        }
        const st = getComputedStyle(active);
        const hasRing =
          (st.boxShadow !== "none" && st.boxShadow.length > 0) ||
          (st.outlineStyle !== "none" && Number.parseFloat(st.outlineWidth || "0") > 0);
        if (!hasRing) {
          out.push(
            `${currentRoute}: focused <${active.tagName.toLowerCase()}> "${(active.textContent || "").trim().slice(0, 24)}" has no visible focus ring (boxShadow="${st.boxShadow}", outline="${st.outline}")`
          );
        }

        const er = active.getBoundingClientRect();
        let anc = active.parentElement;
        while (anc && anc !== preview && anc !== document.body) {
          const ast = getComputedStyle(anc);
          const clipsX = ast.overflowX === "hidden" || ast.overflowX === "clip";
          const clipsY = ast.overflowY === "hidden" || ast.overflowY === "clip";
          if (clipsX || clipsY) {
            const ar = anc.getBoundingClientRect();
            const clippedLeft = clipsX && er.left - ar.left < 1.5;
            const clippedRight = clipsX && ar.right - er.right < 1.5;
            const clippedTop = clipsY && er.top - ar.top < 1.5;
            const clippedBottom = clipsY && ar.bottom - er.bottom < 1.5;
            if (clippedLeft || clippedRight || clippedTop || clippedBottom) {
              out.push(
                `${currentRoute}: focus ring on <${active.tagName.toLowerCase()}> "${(active.textContent || "").trim().slice(0, 20)}" clipped by overflow-${clipsX && clipsY ? "xy" : clipsX ? "x" : "y"} ancestor <${anc.tagName.toLowerCase()} class="${anc.className.slice(0, 40)}">`
              );
              break;
            }
          }
          anc = anc.parentElement;
        }
        return out;
      }, route);

      failures.push(...focusIssues);
    }

    expect(failures, "TONE-VIS-FOCUS-RING unclipped focus halo invariants").toEqual([]);
  });

  test("TONE-VIS-IME-GUARD: CJK IME composition blocks premature Enter submit and Escape clear", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    // 1. Live DocsShell sidebar search input on /zh/components/button: Escape during IME composition must NOT clear query
    await page.goto("/zh/components/button", { waitUntil: "networkidle" });
    await applyThemeMode(page, "light");
    const searchInput = page.locator('aside input[type="search"]').first();
    await expect(searchInput).toBeVisible();
    await searchInput.fill("按钮");
    const searchPreserved = await searchInput.evaluate((el) => {
      const input = el as HTMLInputElement;
      input.focus();
      input.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true, data: "an" }));
      input.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "Escape",
          bubbles: true,
          cancelable: true,
          isComposing: true,
        })
      );
      const duringComp = input.value;
      input.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true, data: "按" }));
      return duringComp;
    });
    expect(searchPreserved, "Escape during IME composition must not clear search input").toBe(
      "按钮"
    );

    // Non-composing Escape must clear the sidebar search query cleanly
    await searchInput.press("Escape");
    await expect(searchInput).toHaveValue("");

    // 2. Live Dialog input on /zh/components/dialog: Enter during IME composition must NOT save/close dialog
    await page.goto("/zh/components/dialog", { waitUntil: "networkidle" });
    await applyThemeMode(page, "light");
    await page.locator("#preview button", { hasText: "打开模态框" }).click();
    const dialog = page.locator('[role="dialog"]').first();
    await expect(dialog).toBeVisible();

    const dialogInput = dialog.locator("input").first();
    await dialogInput.fill("测试工作区");
    await dialogInput.evaluate((el) => {
      const input = el as HTMLInputElement;
      input.focus();
      input.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true, data: "ce" }));
      input.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "Enter",
          bubbles: true,
          cancelable: true,
          isComposing: true,
        })
      );
    });
    await page.waitForTimeout(80);
    await expect(
      dialog,
      "Enter during IME composition must NOT prematurely close ToneDialog"
    ).toBeVisible();

    await dialogInput.evaluate((el) => {
      el.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true, data: "测" }));
    });
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("TONE-VIS-NESTED-ESC: Escape closes only the innermost overlay in stacked dialogs", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/zh/components/button", { waitUntil: "networkidle" });
    await applyThemeMode(page, "light");

    // Open outer GlobalThemeStudio modal dialog via header trigger
    const studioTrigger = page.locator("button[data-theme-studio-trigger]").first();
    await expect(studioTrigger).toBeVisible();
    await studioTrigger.click();
    const studioDialog = page.locator('[role="dialog"]').first();
    await expect(studioDialog).toBeVisible();

    // Open nested ToneDropdownMenu (presets menu) inside the open modal dialog
    const presetsTrigger = studioDialog.locator("button[data-theme-presets-trigger]").first();
    await expect(presetsTrigger).toBeVisible();
    await presetsTrigger.click();
    const innerPopup = page.locator('[data-tone-floating-popup="true"]').first();
    await expect(
      innerPopup,
      "Nested floating menu must open above the Theme Studio modal dialog"
    ).toBeVisible();

    // First Escape must close ONLY the innermost floating menu; outer modal dialog stays open
    await page.keyboard.press("Escape");
    await expect(innerPopup, "First Escape must dismiss the nested floating menu").toBeHidden();
    await expect(studioDialog, "First Escape must preserve the outer modal dialog").toBeVisible();

    // Second Escape closes the outer modal dialog cleanly
    await page.keyboard.press("Escape");
    await expect(studioDialog, "Second Escape must dismiss the outer modal dialog").toBeHidden();
  });

  test("TONE-VIS-RTL: Arabic RTL routes enforce dir=rtl, zero overflow, and G² curvature", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const failures: string[] = [];
    const rtlRoutes = ["/ar", "/ar/components", "/ar/components/button", "/ar/guidelines"] as const;

    for (const route of rtlRoutes) {
      await page.goto(route, { waitUntil: "networkidle" });
      await applyThemeMode(page, "light");
      await page.waitForTimeout(100);

      const issues = await page.evaluate((currentRoute) => {
        const out: string[] = [];
        const html = document.documentElement;
        if (html.dir !== "rtl") {
          out.push(`${currentRoute}: expected documentElement.dir="rtl", got "${html.dir}"`);
        }
        const overflow = html.scrollWidth - window.innerWidth;
        if (overflow > 2) {
          out.push(`${currentRoute}: horizontal overflow +${overflow}px in RTL`);
        }
        const g2Scale = Number.parseFloat(
          getComputedStyle(html).getPropertyValue("--tone-g2-scale").trim()
        );
        if (!Number.isFinite(g2Scale) || g2Scale < 1.35) {
          out.push(`${currentRoute}: lost --tone-g2-scale (${g2Scale}) in RTL`);
        }
        if (currentRoute === "/ar/components/button") {
          const btn = document.querySelector<HTMLElement>('#preview button[data-size="md"]');
          if (!btn) {
            out.push(`${currentRoute}: missing md ToneButton`);
          } else {
            const st = getComputedStyle(btn);
            const cs = st.getPropertyValue("corner-shape").trim();
            const rad = Number.parseFloat(st.borderTopLeftRadius || "0");
            if (cs !== "superellipse(1.75)" || rad < 13) {
              out.push(`${currentRoute}: md button G² drift in RTL (cs="${cs}", r=${rad}px)`);
            }
          }
        }
        return out;
      }, route);

      failures.push(...issues);
    }

    expect(failures, "TONE-VIS-RTL Arabic layout & G² invariants").toEqual([]);
  });

  test("TONE-VIS-EXTREME-AXIS-MOBILE: compact + 20px font-size + Dark & Mobile 390x844 detail ergonomics", async ({
    page,
  }) => {
    const failures: string[] = [];

    // 1. Extreme Multi-Axis stress (compact + font-size="20" + Dark) on Desktop
    await page.setViewportSize({ width: 1440, height: 900 });
    for (const route of ["/zh/components/button", "/zh/components/card"] as const) {
      await page.goto(route, { waitUntil: "networkidle" });
      await applyThemeMode(page, "dark");
      await page.evaluate(() => {
        const html = document.documentElement;
        html.setAttribute("data-tone-density", "compact");
        html.setAttribute("data-tone-font-size", "20");
        void html.offsetHeight;
      });
      await page.waitForTimeout(100);

      const issues = await page.evaluate((currentRoute) => {
        const out: string[] = [];
        const html = document.documentElement;
        const overflow = html.scrollWidth - window.innerWidth;
        if (overflow > 2) {
          out.push(`${currentRoute} [compact+20px+dark]: overflow +${overflow}px`);
        }
        const g2Scale = Number.parseFloat(
          getComputedStyle(html).getPropertyValue("--tone-g2-scale").trim()
        );
        if (!Number.isFinite(g2Scale) || g2Scale < 1.35) {
          out.push(`${currentRoute} [compact+20px+dark]: lost --tone-g2-scale (${g2Scale})`);
        }
        if (currentRoute === "/zh/components/button") {
          const btn = document.querySelector<HTMLElement>('#preview button[data-size="md"]');
          if (btn) {
            const h = btn.getBoundingClientRect().height;
            if (h < 34) {
              out.push(
                `${currentRoute} [compact+20px+dark]: md button height ${h.toFixed(1)}px too short for 20px font-size safety floor`
              );
            }
          }
        }
        return out;
      }, route);
      failures.push(...issues);

      await page.evaluate(() => {
        document.documentElement.removeAttribute("data-tone-density");
        document.documentElement.removeAttribute("data-tone-font-size");
      });
    }

    // 2. Mobile 390x844 detail-page ergonomics across Component, Pattern, Guideline, and Arabic RTL
    await page.setViewportSize({ width: 390, height: 844 });
    const mobileDetailRoutes = [
      "/zh/components/button",
      "/zh/patterns/metric-strip",
      "/zh/guidelines/shape",
      "/ar/components/button",
    ] as const;

    for (const route of mobileDetailRoutes) {
      await page.goto(route, { waitUntil: "networkidle" });
      await applyThemeMode(page, "light");
      await page.waitForTimeout(100);

      const issues = await page.evaluate((currentRoute) => {
        const out: string[] = [];
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
        if (overflow > 2) {
          out.push(`${currentRoute} [mobile-390]: horizontal overflow +${overflow}px`);
        }
        const h1 = document.querySelector<HTMLElement>("main h1");
        if (!h1) {
          out.push(`${currentRoute} [mobile-390]: missing main h1`);
        } else {
          const hr = h1.getBoundingClientRect();
          if (hr.left < -1 || hr.right > window.innerWidth + 1) {
            out.push(
              `${currentRoute} [mobile-390]: h1 overflows viewport (${Math.round(hr.left)}..${Math.round(hr.right)} vs 0..${window.innerWidth})`
            );
          }
          const header = h1.closest("header");
          const actionBtn = header?.querySelector<HTMLElement>("button");
          if (actionBtn) {
            const br = actionBtn.getBoundingClientRect();
            if (br.left < -1 || br.right > window.innerWidth + 1) {
              out.push(
                `${currentRoute} [mobile-390]: header action button overflows viewport (${Math.round(br.left)}..${Math.round(br.right)})`
              );
            }
            const overlapX = Math.min(hr.right, br.right) - Math.max(hr.left, br.left);
            const overlapY = Math.min(hr.bottom, br.bottom) - Math.max(hr.top, br.top);
            if (overlapX > 1 && overlapY > 1) {
              out.push(`${currentRoute} [mobile-390]: h1 overlaps header Copy-for-AI button`);
            }
          }
        }
        return out;
      }, route);

      failures.push(...issues);
    }

    expect(failures, "TONE-VIS-EXTREME-AXIS-MOBILE ergonomics invariants").toEqual([]);
  });

  test("TONE-VIS-THEME-TOGGLE: Light <-> Dark toggle flips polarity cleanly with zero errors and intact G²", async ({
    page,
  }) => {
    const runtimeErrors: string[] = [];
    page.on("pageerror", (err) => runtimeErrors.push(`pageerror: ${err.message}`));
    page.on("console", (msg) => {
      if (msg.type() === "error") runtimeErrors.push(`console.error: ${msg.text()}`);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/zh/components/button", { waitUntil: "networkidle" });
    await applyThemeMode(page, "light");
    await page.waitForTimeout(80);

    const readPolarity = () =>
      page.evaluate(() => {
        const html = document.documentElement;
        const cs = getComputedStyle(html);
        const bg = cs.getPropertyValue("--tone-bg").trim();
        const g2Scale = Number.parseFloat(cs.getPropertyValue("--tone-g2-scale").trim());
        const isDark = html.classList.contains("dark");
        return { isDark, bg, g2Scale };
      });

    const before = await readPolarity();
    expect(before.isDark).toBe(false);
    expect(before.g2Scale).toBeGreaterThanOrEqual(1.5);

    const toggleBtn = page
      .locator(
        'header button[aria-label*="深色"], header button[aria-label*="浅色"], header button[aria-label*="dark" i], header button[aria-label*="light" i]'
      )
      .first();
    await expect(toggleBtn).toBeVisible();
    await toggleBtn.click();
    await page.waitForTimeout(80);

    const darkState = await readPolarity();
    expect(darkState.isDark, "Clicking header toggle must activate dark mode").toBe(true);
    expect(darkState.bg).not.toBe(before.bg);
    expect(darkState.g2Scale).toBeGreaterThanOrEqual(1.5);

    await toggleBtn.click();
    await page.waitForTimeout(80);

    const lightAgain = await readPolarity();
    expect(lightAgain.isDark, "Second toggle click must restore light mode").toBe(false);
    expect(lightAgain.bg).toBe(before.bg);
    expect(lightAgain.g2Scale).toBeGreaterThanOrEqual(1.5);
    expect(runtimeErrors, "Zero runtime/console errors during theme toggle").toEqual([]);
  });

  test("TONE-VIS-LIQUID-GLASS: Pure single Liquid Glass renders golden optics, Fresnel rims, zero clarity switchers, and solid fallback in Light & Dark", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    const inspectGlassElement = async (selector: string) =>
      page.evaluate((sel) => {
        const el = document.querySelector<HTMLElement>(sel);
        if (!el) return null;
        const parseAlpha = (colorStr: string): number => {
          const s = colorStr.trim().toLowerCase();
          if (s === "transparent") return 0;
          const rgba = s.match(/^rgba\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*([\d.]+)\s*\)$/);
          if (rgba) return Number.parseFloat(rgba[1]!);
          if (s.startsWith("rgb(")) return 1;
          const slash = s.match(/\/\s*([\d.]+)(%?)\s*\)$/);
          if (slash) {
            const v = Number.parseFloat(slash[1]!);
            return slash[2] === "%" ? v / 100 : v;
          }
          return 1;
        };
        const parseBlurPx = (filterStr: string): number => {
          if (!filterStr || filterStr === "none") return 0;
          const m = filterStr.match(/blur\(([0-9.]+)px\)/);
          return m ? Number.parseFloat(m[1]!) : 0;
        };
        const cs = getComputedStyle(el);
        const before = getComputedStyle(el, "::before");
        const backdrop =
          cs.backdropFilter || cs.getPropertyValue("-webkit-backdrop-filter").trim() || "none";
        const cornerShape =
          (cs as unknown as Record<string, string>).cornerShape ??
          cs.getPropertyValue("corner-shape").trim();
        const beforeCornerShape =
          (before as unknown as Record<string, string>).cornerShape ??
          before.getPropertyValue("corner-shape").trim();
        const supportsCornerShape =
          typeof CSS !== "undefined" &&
          typeof CSS.supports === "function" &&
          CSS.supports("corner-shape", "superellipse(1.5)");

        return {
          backdrop,
          blurPx: parseBlurPx(backdrop),
          bg: cs.backgroundColor,
          alpha: parseAlpha(cs.backgroundColor),
          beforeContent: before.content,
          beforeBgImage: before.backgroundImage,
          cornerShape,
          beforeCornerShape,
          supportsCornerShape,
        };
      }, selector);

    const assertZeroClarityUi = async (route: string, mode: "light" | "dark") => {
      const violations = await page.evaluate(() => {
        const out: string[] = [];
        const clarityAttrs = document.querySelectorAll("[data-tone-glass-clarity]").length;
        if (clarityAttrs > 0) {
          out.push(`found ${clarityAttrs} forbidden [data-tone-glass-clarity] DOM attribute(s)`);
        }
        const forbiddenLabels = new Set(["清透", "磨砂", "柔雾", "Clear", "Frosted", "Tinted"]);
        for (const el of Array.from(
          document.querySelectorAll<HTMLElement>(
            'main [role="radio"], main [role="radiogroup"] button, main button'
          )
        )) {
          const text = (el.textContent ?? "").trim();
          const aria = (el.getAttribute("aria-label") ?? "").trim();
          if (forbiddenLabels.has(text) || aria === "玻璃通透度" || aria === "Glass clarity") {
            out.push(`forbidden clarity control "${text || aria}" found in DOM`);
          }
        }
        return out;
      });
      expect(violations, `[${mode}] ${route} must have ZERO clarity/frosted/tinted UI`).toEqual([]);
    };

    for (const mode of ["light", "dark"] as const) {
      // 1. /zh/components/glass-pill — pure golden Liquid Glass pills, Fresnel rim, zero clarity controls
      await page.goto("/zh/components/glass-pill", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page.waitForTimeout(80);
      await assertZeroClarityUi("/zh/components/glass-pill", mode);

      const pillSel = "#preview .tone-glass-floating";
      await expect(page.locator(pillSel).first()).toBeVisible();
      const pillSample = await inspectGlassElement(pillSel);
      expect(pillSample, `[${mode}] /zh/components/glass-pill missing ${pillSel}`).not.toBeNull();
      expect(pillSample!.backdrop).toContain("blur(");
      expect(pillSample!.blurPx).toBeCloseTo(16, 1);
      expect(pillSample!.alpha).toBeGreaterThanOrEqual(0.45);
      expect(pillSample!.alpha).toBeLessThanOrEqual(0.65);
      expect(pillSample!.beforeContent).not.toBe("none");
      expect(pillSample!.beforeBgImage).toContain("linear-gradient");
      if (pillSample!.supportsCornerShape) {
        expect(pillSample!.beforeCornerShape).toContain("superellipse(");
      }

      // 2. /zh/components/glass — pure golden ToneGlass floating over Kyoto photography, zero clarity controls
      await page.goto("/zh/components/glass", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page.waitForTimeout(80);
      await assertZeroClarityUi("/zh/components/glass", mode);

      const glassSample = await inspectGlassElement("#preview .tone-glass-floating");
      expect(glassSample, `[${mode}] /zh/components/glass missing floating glass`).not.toBeNull();
      expect(glassSample!.backdrop).toContain("blur(");
      expect(glassSample!.blurPx).toBeCloseTo(16, 1);
      expect(glassSample!.alpha).toBeGreaterThanOrEqual(0.45);
      expect(glassSample!.alpha).toBeLessThanOrEqual(0.65);
      expect(glassSample!.beforeContent).not.toBe("none");
      expect(glassSample!.beforeBgImage).toContain("linear-gradient");

      // 3. /zh/guidelines/materials — all 3 pure Liquid Glass roles + solid fallback, zero clarity controls
      await page.goto("/zh/guidelines/materials", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page.waitForTimeout(80);
      await assertZeroClarityUi("/zh/guidelines/materials", mode);

      const barGlass = await inspectGlassElement("#glass-tiers .tone-glass-bar");
      const floatingGlass = await inspectGlassElement("#glass-tiers .tone-glass-floating");
      const pillActiveGlass = await inspectGlassElement("#glass-tiers .tone-glass-pill-active");

      expect(barGlass, `[${mode}] /zh/guidelines/materials missing .tone-glass-bar`).not.toBeNull();
      expect(barGlass!.backdrop).toContain("blur(");
      expect(barGlass!.blurPx).toBeCloseTo(18, 1);
      expect(barGlass!.alpha).toBeLessThan(1);

      expect(
        floatingGlass,
        `[${mode}] /zh/guidelines/materials missing .tone-glass-floating`
      ).not.toBeNull();
      expect(floatingGlass!.backdrop).toContain("blur(");
      expect(floatingGlass!.blurPx).toBeCloseTo(16, 1);
      expect(floatingGlass!.alpha).toBeGreaterThanOrEqual(0.45);
      expect(floatingGlass!.alpha).toBeLessThanOrEqual(0.65);
      expect(floatingGlass!.beforeContent).not.toBe("none");
      expect(floatingGlass!.beforeBgImage).toContain("linear-gradient");

      expect(
        pillActiveGlass,
        `[${mode}] /zh/guidelines/materials missing .tone-glass-pill-active`
      ).not.toBeNull();
      expect(pillActiveGlass!.backdrop).toContain("blur(");
      expect(pillActiveGlass!.blurPx).toBeCloseTo(10, 1);
      expect(pillActiveGlass!.alpha).toBeLessThan(1);
      expect(pillActiveGlass!.beforeContent).not.toBe("none");
      expect(pillActiveGlass!.beforeBgImage).toContain("linear-gradient");

      // Toggle solid fallback (data-tone-surface="solid") and verify instant opaque degradation
      const solidToggle = page.getByRole("switch", { name: "不使用玻璃效果" }).first();
      await expect(solidToggle).toBeVisible();
      await solidToggle.click();
      await expect(page.locator('#glass-tiers [data-tone-surface="solid"]')).toBeVisible();
      await page.waitForTimeout(60);

      for (const sel of [
        "#glass-tiers .tone-glass-bar",
        "#glass-tiers .tone-glass-floating",
        "#glass-tiers .tone-glass-pill-active",
      ] as const) {
        const solidSample = await inspectGlassElement(sel);
        expect(solidSample, `[${mode}] solid fallback missing ${sel}`).not.toBeNull();
        expect(
          solidSample!.backdrop,
          `[${mode}] ${sel} under data-tone-surface="solid" must disable backdrop-filter`
        ).toBe("none");
        expect(
          solidSample!.alpha,
          `[${mode}] ${sel} under data-tone-surface="solid" must degrade to opaque (alpha === 1)`
        ).toBeCloseTo(1, 2);
      }

      // 4. GlobalThemeStudio Shape tab — live Global Liquid Glass slider (0 -> 50 -> 100)
      await page.goto("/zh/components/glass-pill", { waitUntil: "networkidle" });
      await applyThemeMode(page, mode);
      await page.waitForTimeout(80);

      const studioTrigger = page.locator("button[data-theme-studio-trigger]").first();
      await expect(studioTrigger).toBeVisible();
      await studioTrigger.click();
      const studioDialog = page.locator('[role="dialog"]').first();
      await expect(studioDialog).toBeVisible();

      const shapeTab = studioDialog.locator("#tone-studio-tab-shape");
      await expect(shapeTab).toBeVisible();
      await shapeTab.click();

      const livePreview = studioDialog.locator("[data-glass-live-preview]");
      await expect(livePreview).toBeVisible();
      const glassSliderWrap = studioDialog.locator("[data-glass-slider]");
      await expect(glassSliderWrap).toBeVisible();

      // Verify zero frosted/tinted copy inside Theme Studio Shape tab
      const shapeTabText = (await studioDialog.textContent()) ?? "";
      expect(shapeTabText).not.toMatch(/磨砂|柔雾|Frosted|Tinted/i);

      const previewPillSel = '[data-glass-preview-pill="search"]';
      const pagePillSel = "#preview .tone-glass-floating";

      // Level 0 (crystal): click min button
      await studioDialog.locator("button[data-glass-min]").click();
      await page.waitForTimeout(60);
      const preview0 = await inspectGlassElement(previewPillSel);
      const page0 = await inspectGlassElement(pagePillSel);
      expect(preview0, `[${mode}] missing preview pill at glass=0`).not.toBeNull();
      expect(page0, `[${mode}] missing page pill at glass=0`).not.toBeNull();
      expect(preview0!.backdrop).toContain("blur(");
      expect(preview0!.blurPx).toBeCloseTo(8, 1);

      // Level 50 (golden default): click reset readout
      await studioDialog.locator("button[data-glass-reset]").click();
      await page.waitForTimeout(60);
      const preview50 = await inspectGlassElement(previewPillSel);
      const page50 = await inspectGlassElement(pagePillSel);
      expect(preview50!.blurPx).toBeCloseTo(16, 1);

      // Level 100 (dense rich): click max button
      await studioDialog.locator("button[data-glass-max]").click();
      await page.waitForTimeout(60);
      const preview100 = await inspectGlassElement(previewPillSel);
      const page100 = await inspectGlassElement(pagePillSel);
      expect(preview100!.blurPx).toBeCloseTo(28, 1);

      // Strictly monotonic global linkage across both preview capsule AND live page pill!
      expect(preview50!.alpha).toBeGreaterThan(preview0!.alpha);
      expect(preview100!.alpha).toBeGreaterThan(preview50!.alpha);
      expect(preview50!.blurPx).toBeGreaterThan(preview0!.blurPx);
      expect(preview100!.blurPx).toBeGreaterThan(preview50!.blurPx);
      expect(page50!.alpha).toBeGreaterThan(page0!.alpha);
      expect(page100!.alpha).toBeGreaterThan(page50!.alpha);
      expect(page50!.blurPx).toBeGreaterThan(page0!.blurPx);
      expect(page100!.blurPx).toBeGreaterThan(page50!.blurPx);

      // Reset back to default 50% and close Theme Studio cleanly
      await studioDialog.locator("button[data-glass-reset]").click();
      await page.keyboard.press("Escape");
      await expect(studioDialog).toBeHidden();
    }
  });
});
