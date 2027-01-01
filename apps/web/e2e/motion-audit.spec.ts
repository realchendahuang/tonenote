/* ==========================================================================
 * Tone UI Real-Browser Motion Engineering Safety Gate (`pnpm run verify:motion`)
 *
 * Audits live ToneNote component, layout overlay & system pages in REAL motion states
 * (normal + prefers-reduced-motion: reduce + data-tone-motion="instant")
 * across Light + Dark × Desktop + Mobile using `scripts/motion-audit-core/`.
 *
 * Strictly enforces 0 hard motion accidents (TONE-MOT-001..007):
 *   - Zero scale-from-zero / non-uniform scale distortion (>= 1.35x)
 *   - Zero scroll-flash-replay
 *   - Zero spatial transform/scale/rotate leaks under prefers-reduced-motion
 *   - Zero overlay missing enter/exit or rapid 60ms open/close stuck states
 *   - Zero >0ms transition/animation leaks under data-tone-motion="instant"
 * ========================================================================== */

import { expect, test } from "@playwright/test";
import {
  type MotionFinding,
  type PlaywrightPageLike,
  runMotionAuditOnPlaywrightPage,
} from "../../../scripts/motion-audit-core/index.ts";

interface MotionRouteTarget {
  name: string;
  route: string;
  viewport?: { width: number; height: number };
  colorMode?: "light" | "dark";
  scopeSelector?: string;
  audit: boolean;
  scrollCheck: boolean;
  actions?: string[];
}

const DESKTOP_VIEWPORT = { width: 1440, height: 900 } as const;
const MOBILE_VIEWPORT = { width: 390, height: 844 } as const;

const MOTION_AUDIT_TARGETS: readonly MotionRouteTarget[] = [
  {
    name: "Dialog overlay choreography (Light · Desktop)",
    route: "/en/components/dialog",
    viewport: DESKTOP_VIEWPORT,
    colorMode: "light",
    scopeSelector: "#preview",
    audit: true,
    scrollCheck: false,
  },
  {
    name: "Dialog overlay choreography (Dark · Desktop)",
    route: "/en/components/dialog",
    viewport: DESKTOP_VIEWPORT,
    colorMode: "dark",
    scopeSelector: "#preview",
    audit: true,
    scrollCheck: false,
  },
  {
    name: "Drawer overlay choreography (Light · Mobile)",
    route: "/en/components/drawer",
    viewport: MOBILE_VIEWPORT,
    colorMode: "light",
    scopeSelector: "#preview",
    audit: true,
    scrollCheck: false,
  },
  {
    name: "Popover overlay choreography (Light · Desktop)",
    route: "/en/components/popover",
    viewport: DESKTOP_VIEWPORT,
    colorMode: "light",
    scopeSelector: "#preview",
    audit: true,
    scrollCheck: false,
  },
  {
    name: "Tabs indicator choreography (Light · Desktop)",
    route: "/en/components/tabs",
    viewport: DESKTOP_VIEWPORT,
    colorMode: "light",
    scopeSelector: "#preview",
    audit: true,
    scrollCheck: false,
  },
  {
    name: "Accordion disclosure choreography (Light · Desktop)",
    route: "/en/components/accordion",
    viewport: DESKTOP_VIEWPORT,
    colorMode: "light",
    scopeSelector: "#preview",
    audit: true,
    scrollCheck: false,
  },
  {
    name: "GlobalThemeStudio popover choreography (Light · Desktop)",
    route: "/en",
    viewport: DESKTOP_VIEWPORT,
    colorMode: "light",
    audit: false,
    scrollCheck: false,
    actions: ["click:[data-theme-studio-trigger]", "wait:260", "key:Escape", "wait:220"],
  },
  {
    name: "Mobile navigation drawer choreography (Dark · Mobile)",
    route: "/en/components",
    viewport: MOBILE_VIEWPORT,
    colorMode: "dark",
    audit: false,
    scrollCheck: false,
    actions: [
      'click:button[aria-controls="mobile-nav-drawer"]',
      "wait:260",
      "key:Escape",
      "wait:220",
    ],
  },
  {
    name: "SystemShell mobile drawer choreography (Light · Mobile)",
    route: "/zh/guidelines/tokens",
    viewport: MOBILE_VIEWPORT,
    colorMode: "light",
    audit: false,
    scrollCheck: false,
    actions: [
      'click:button[aria-controls="system-mobile-drawer"]',
      "wait:260",
      "key:Escape",
      "wait:220",
    ],
  },
  {
    name: "HeaderLanguageSwitcher popover choreography (Light · Desktop)",
    route: "/en",
    viewport: DESKTOP_VIEWPORT,
    colorMode: "light",
    audit: false,
    scrollCheck: false,
    actions: ['click:[data-lang-switcher-trigger="header"]', "wait:260", "key:Escape", "wait:220"],
  },
  {
    name: "Motion system spec page (Dark · Desktop · normal + scroll + reduced + instant)",
    route: "/zh/guidelines/motion",
    viewport: DESKTOP_VIEWPORT,
    colorMode: "dark",
    audit: false,
    scrollCheck: true,
  },
];

function formatHardErrors(findings: readonly MotionFinding[]): string[] {
  return findings
    .filter((f) => f.severity === "error")
    .map(
      (f) =>
        `[${f.ruleId}] (${f.code}/${f.mode}) ${f.message}${f.items.length > 0 ? ` :: ${f.items.join(" | ")}` : ""}`
    );
}

test.describe("Tone UI Real-Browser Motion Safety Gate (Light + Dark × Desktop + Mobile)", () => {
  for (const target of MOTION_AUDIT_TARGETS) {
    test(`${target.name} (${target.route}) passes TONE-MOT-001..007 with zero hard errors`, async ({
      page,
      baseURL,
    }) => {
      test.setTimeout(90_000);
      const nativeDialogs: string[] = [];
      page.on("dialog", async (dialog) => {
        nativeDialogs.push(`${target.route}: ${dialog.type()}("${dialog.message().slice(0, 80)}")`);
        await dialog.dismiss().catch(() => {});
      });
      const origin = baseURL ?? "http://127.0.0.1:4197";
      const fullUrl = new URL(target.route, origin).href;
      const cdp = await page.context().newCDPSession(page);

      try {
        const pageLike: PlaywrightPageLike = {
          goto: (url, options) => page.goto(url, options),
          setViewportSize: (size) => page.setViewportSize(size),
          emulateMedia: (media) => page.emulateMedia(media),
          evaluate: ((...args: Parameters<PlaywrightPageLike["evaluate"]>) =>
            page.evaluate(
              ...(args as Parameters<typeof page.evaluate>)
            )) as PlaywrightPageLike["evaluate"],
          addInitScript: async (script) => {
            await page.addInitScript(script);
          },
        };
        const report = await runMotionAuditOnPlaywrightPage({
          page: pageLike,
          cdp,
          url: fullUrl,
          viewport: target.viewport ?? DESKTOP_VIEWPORT,
          colorMode: target.colorMode ?? "light",
          slow: 4,
          audit: target.audit,
          actions: target.actions ?? [],
          scrollCheck: target.scrollCheck,
          reducedCheck: true,
          instantCheck: true,
          scopeSelector: target.scopeSelector,
        });

        const hardErrors = formatHardErrors(report.findings);
        expect(
          nativeDialogs,
          `${target.route} zero native window.alert/confirm/prompt dialogs (P1-10)`
        ).toEqual([]);
        expect(
          hardErrors,
          `${target.route} motion hard errors (warnings=${report.warningCount})`
        ).toEqual([]);
        expect(report.passed, `${target.route} overall motion safety verdict`).toBe(true);
      } finally {
        await cdp.detach().catch(() => {});
      }
    });
  }
});
