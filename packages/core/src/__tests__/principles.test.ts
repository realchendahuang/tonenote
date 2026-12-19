import { describe, expect, it } from "vitest";
import { buildToneUiAgentGuide } from "../../../cli/src/cli.mjs";
import {
  auditBrandComplianceRules,
  TONE_AUDIT_RULES_CATALOG,
  TONE_MOTION_AUDIT_RULES_CATALOG,
  TONE_P0_PRINCIPLES,
  TONE_P1_PRINCIPLES,
  TONE_PRINCIPLES,
  TONE_PRINCIPLES_CHARTER,
  TONE_VISUAL_AUDIT_RULES_CATALOG,
  type TonePrinciple,
  type TonePrincipleId,
  type TonePrincipleTier,
} from "../index.ts";

const EXPECTED_IDS: readonly TonePrincipleId[] = [
  "occams-razor",
  "separation-of-concerns",
  "progressive-disclosure",
  "space-and-material",
  "single-focus-restraint",
  "intuition-first",
  "recognition-and-clarity",
  "consistency-and-conventions",
  "responsive-feedback",
  "forgiving-recovery",
  "accessible-by-default",
];

const EXPECTED_CODES = [
  "P0-01",
  "P0-02",
  "P0-03",
  "P0-04",
  "P0-05",
  "P0-06",
  "P0-07",
  "P1-08",
  "P1-09",
  "P1-10",
  "P1-11",
] as const;

describe("@tonenote/core design principles SSOT", () => {
  it("exports 7 P0 supreme axioms + 4 P1 interaction & inclusion rules = 11 unique ordered principles", () => {
    expect(TONE_PRINCIPLES).toHaveLength(11);
    expect(TONE_P0_PRINCIPLES).toHaveLength(7);
    expect(TONE_P1_PRINCIPLES).toHaveLength(4);

    expect(TONE_PRINCIPLES.slice(0, 7)).toEqual(TONE_P0_PRINCIPLES);
    expect(TONE_PRINCIPLES.slice(7)).toEqual(TONE_P1_PRINCIPLES);

    const ids = TONE_PRINCIPLES.map((p) => p.id);
    const codes = TONE_PRINCIPLES.map((p) => p.code);
    const indices = TONE_PRINCIPLES.map((p) => p.index);

    expect(ids).toEqual(EXPECTED_IDS);
    expect(new Set(ids).size).toBe(11);
    expect(codes).toEqual([...EXPECTED_CODES]);
    expect(new Set(codes).size).toBe(11);
    expect(indices).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it("provides non-empty bilingual charter and complete bilingual fields & rule refs for every principle", () => {
    expect(TONE_PRINCIPLES_CHARTER.zh.trim().length).toBeGreaterThan(10);
    expect(TONE_PRINCIPLES_CHARTER.en.trim().length).toBeGreaterThan(10);

    for (const principle of TONE_PRINCIPLES) {
      const tier: TonePrincipleTier = principle.tier;
      const expectedTier: TonePrincipleTier = principle.index < 7 ? "p0" : "p1";
      expect(tier).toBe(expectedTier);

      const textFields: readonly (keyof TonePrinciple)[] = [
        "zhName",
        "enName",
        "zhRule",
        "enRule",
        "zhBad",
        "enBad",
        "zhGood",
        "enGood",
        "zhCheck",
        "enCheck",
      ];
      for (const field of textFields) {
        const value = principle[field];
        expect(typeof value).toBe("string");
        expect((value as string).trim().length, `${principle.code}.${field}`).toBeGreaterThan(0);
      }

      expect(principle.rules.length, `${principle.code}.rules`).toBeGreaterThanOrEqual(2);
      for (const rule of principle.rules) {
        expect(rule).toMatch(/^TONE-(?:VIS-|MOT-)?[A-Z0-9-]+$/);
      }
    }
  });

  it("maps every principle rule ID to a real rule in audit.ts with 100% catalog coverage", () => {
    const allRuleIds = new Set([
      ...TONE_AUDIT_RULES_CATALOG.map((r) => r.id),
      ...TONE_VISUAL_AUDIT_RULES_CATALOG.map((r) => r.id),
      ...TONE_MOTION_AUDIT_RULES_CATALOG.map((r) => r.id),
    ]);
    const mappedRuleIds = new Set<string>();

    for (const principle of TONE_PRINCIPLES) {
      for (const ruleId of principle.rules) {
        expect(
          allRuleIds.has(ruleId),
          `${principle.code} references unknown audit rule ID "${ruleId}"`
        ).toBe(true);
        mappedRuleIds.add(ruleId);
      }
    }

    const unmapped = [...allRuleIds].filter((id) => !mappedRuleIds.has(id));
    expect(
      unmapped,
      `Unmapped audit rules missing from TONE_PRINCIPLES: ${unmapped.join(", ")}`
    ).toEqual([]);
  });

  it("keeps CLI agent guide (zh/en) aligned with all 10 principle codes and enforces P0/P1 static guards", () => {
    const zhGuide = buildToneUiAgentGuide("zh");
    const enGuide = buildToneUiAgentGuide("en");
    for (const principle of TONE_PRINCIPLES) {
      expect(zhGuide, `zh guide missing ${principle.code}`).toContain(principle.code);
      expect(zhGuide, `zh guide missing ${principle.zhName}`).toContain(principle.zhName);
      expect(enGuide, `en guide missing ${principle.code}`).toContain(principle.code);
    }

    const dummyHit = auditBrandComplianceRules({
      slug: "tone",
      mode: "align",
      filePath: "src/Demo.tsx",
      code: `<ToneInput placeholder="Acme Studio" />`,
    });
    expect(dummyHit.violations.some((v) => v.ruleId === "TONE-013")).toBe(true);

    const cardRadiusHit = auditBrandComplianceRules({
      slug: "tone",
      mode: "align",
      filePath: "src/Demo.tsx",
      code: `<ToneCard radius="xl">Hi</ToneCard>`,
    });
    expect(cardRadiusHit.violations.some((v) => v.ruleId === "TONE-021")).toBe(true);

    const blockingDialogHit = auditBrandComplianceRules({
      slug: "tone",
      mode: "align",
      filePath: "src/Demo.tsx",
      code: `function run() { if (window.confirm("Delete?")) remove(); }`,
    });
    expect(blockingDialogHit.violations.some((v) => v.ruleId === "TONE-019")).toBe(true);

    const imeUnsafeHit = auditBrandComplianceRules({
      slug: "tone",
      mode: "align",
      filePath: "src/Demo.tsx",
      code: `<input onKeyDown={(e) => { if (e.key === "Enter") handleSend(); }} />`,
    });
    expect(imeUnsafeHit.violations.some((v) => v.ruleId === "TONE-019")).toBe(true);

    const imeSafeHit = auditBrandComplianceRules({
      slug: "tone",
      mode: "align",
      filePath: "src/Demo.tsx",
      code: `<input onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) handleSend(); }} />`,
    });
    expect(imeSafeHit.violations.some((v) => v.ruleId === "TONE-019")).toBe(false);
  });
});
