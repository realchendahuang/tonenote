/* ==========================================================================
 * Tone UI Real-Browser Motion Engineering Safety Gate (`pnpm run verify:motion`)
 *
 * Audits live ToneNote component & system pages in REAL motion states
 * (normal + prefers-reduced-motion: reduce + data-tone-motion="instant")
 * using the shared `scripts/motion-audit-core/` CDP engine.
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
  runMotionAuditOnPlaywrightPage,
} from "../../../scripts/motion-audit-core/index.ts";

interface MotionRouteTarget {
  name: string;
  route: string;
  scopeSelector?: string;
  audit: boolean;
  scrollCheck: boolean;
  actions?: string[];
}

const MOTION_AUDIT_TARGETS: readonly MotionRouteTarget[] = [
  {
    name: "Dialog overlay choreography",
    route: "/en/components/dialog",
    scopeSelector: "#preview",
    audit: true,
    scrollCheck: false,
  },
  {
    name: "Drawer overlay choreography",
    route: "/en/components/drawer",
    scopeSelector: "#preview",
    audit: true,
    scrollCheck: false,
  },
  {
    name: "Popover overlay choreography",
    route: "/en/components/popover",
    scopeSelector: "#preview",
    audit: true,
    scrollCheck: false,
  },
  {
    name: "Tabs indicator choreography",
    route: "/en/components/tabs",
    scopeSelector: "#preview",
    audit: true,
    scrollCheck: false,
  },
  {
    name: "Accordion disclosure choreography",
    route: "/en/components/accordion",
    scopeSelector: "#preview",
    audit: true,
    scrollCheck: false,
  },
  {
    name: "Motion system spec page (normal + scroll + reduced + instant)",
    route: "/zh/system/motion",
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

test.describe("Tone UI Real-Browser Motion Safety Gate (normal + reduced + instant)", () => {
  for (const target of MOTION_AUDIT_TARGETS) {
    test(`${target.name} (${target.route}) passes TONE-MOT-001..007 with zero hard errors`, async ({
      page,
      baseURL,
    }) => {
      test.setTimeout(90_000);
      const origin = baseURL ?? "http://127.0.0.1:4197";
      const fullUrl = new URL(target.route, origin).href;
      const cdp = await page.context().newCDPSession(page);

      try {
        const report = await runMotionAuditOnPlaywrightPage({
          page,
          cdp,
          url: fullUrl,
          viewport: { width: 1440, height: 900 },
          colorMode: "light",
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
