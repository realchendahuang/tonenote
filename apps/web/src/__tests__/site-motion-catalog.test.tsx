import { readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  ALDER_AI_MODELS,
  ALDER_BRAND,
  ALDER_MEMBERS,
  ALDER_METRICS,
  ALDER_SITES,
  ALDER_TICKETS,
} from "@/components/docs/catalog/demo-universe";
import { InteractionGroupTopic } from "@/components/system/group-interaction";

const here = dirname(fileURLToPath(import.meta.url));
const catalogDir = resolve(here, "../components/docs/catalog");
const systemDir = resolve(here, "../components/system");

describe("/guidelines/motion lab & ToneNote catalog integrity", () => {
  it("renders upgraded /guidelines/motion lab cleanly in zh and en without drifted tokens or width reflows", () => {
    const zhHtml = renderToStaticMarkup(<InteractionGroupTopic slug="motion" locale="zh" />);
    const enHtml = renderToStaticMarkup(<InteractionGroupTopic slug="motion" locale="en" />);

    for (const html of [zhHtml, enHtml]) {
      expect(html).toContain("--tone-dur-instant");
      expect(html).toContain("--tone-dur-micro");
      expect(html).toContain("--tone-ease-exit");
      expect(html).toContain("--tone-ease-exit-spatial");
      expect(html).not.toContain("--tone-dur-exit");
      expect(html).not.toMatch(/transition:\s*width/i);

      // Analytical frame-1 percentages from packages/tokens/src/schema/motion.ts
      expect(html).toContain("39.8%");
      expect(html).toContain("41.7%");
      expect(html).toContain("5.9%");
      expect(html).toContain("3.4%");
    }

    expect(zhHtml).toContain("首帧反应力实验室");
    expect(zhHtml).toContain("6 条动效工程避坑清单");
    expect(enHtml).toContain("First-frame response lab");
    expect(enHtml).toContain("6 motion engineering guardrails");
  });

  it("exposes coherent ToneNote fixtures with varied names and non-round metrics", () => {
    expect(ALDER_BRAND.en).toBe("ToneNote");
    expect(ALDER_BRAND.domain).toBe("tonenote.app");
    expect(ALDER_MEMBERS.some((m) => m.en.length >= 18)).toBe(true);
    expect(ALDER_SITES.length).toBeGreaterThanOrEqual(5);
    expect(ALDER_TICKETS.every((t) => t.code.startsWith("TN-"))).toBe(true);
    expect(ALDER_AI_MODELS.every((m) => !/Tone 4\.5/i.test(m.label))).toBe(true);
    expect(ALDER_METRICS.activeDocs).toBe(1482);
  });

  it("keeps catalog demos free of stale library counts, Workers claims, Tone 4.5, and repeated +14.2% copy", () => {
    const forbidden = [
      /Cloudflare Workers/,
      /\bv2\.0\.4\b/,
      /\b(?:86|87|114) items\b/,
      /\bTone 4\.5\b/,
      /\+14\.2%/,
      /you@example\.com/,
      /\b2h ago\b/,
      /2 小时前/,
    ];

    const hits: string[] = [];
    for (const file of readdirSync(catalogDir)) {
      if (!file.endsWith(".tsx")) continue;
      const src = readFileSync(resolve(catalogDir, file), "utf-8");
      for (const re of forbidden) {
        if (re.test(src)) {
          hits.push(`${file} matched ${re}`);
        }
      }
    }
    expect(hits).toEqual([]);

    // Also ensure /guidelines/charting no longer repeats +14.2%
    const guidelinesCoreSrc = readFileSync(
      resolve(systemDir, "group-guidelines-core.tsx"),
      "utf-8"
    );
    expect(guidelinesCoreSrc).not.toContain("+14.2%");
  });
});
