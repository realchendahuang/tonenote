import { describe, expect, it } from "vitest";
import {
  TONE_P0_PRINCIPLES,
  TONE_P1_PRINCIPLES,
  TONE_PRINCIPLES,
  TONE_PRINCIPLES_CHARTER,
  type TonePrinciple,
  type TonePrincipleId,
  type TonePrincipleTier,
} from "../index.ts";

const EXPECTED_IDS: readonly TonePrincipleId[] = [
  "subtract-first",
  "zero-filler-copy",
  "task-content-first",
  "space-over-chrome",
  "silent-defaults",
  "single-focus-restraint",
  "surface-honesty",
  "type-hierarchy",
  "shape-precision",
  "calm-motion",
  "accessibility",
  "real-craft-sovereignty",
];

const EXPECTED_CODES = [
  "P0-01",
  "P0-02",
  "P0-03",
  "P0-04",
  "P0-05",
  "P0-06",
  "P1-07",
  "P1-08",
  "P1-09",
  "P1-10",
  "P1-11",
  "P1-12",
] as const;

describe("@tonenote/core design principles SSOT", () => {
  it("exports 6 P0 supreme axioms + 6 P1 craft rules = 12 unique ordered principles", () => {
    expect(TONE_PRINCIPLES).toHaveLength(12);
    expect(TONE_P0_PRINCIPLES).toHaveLength(6);
    expect(TONE_P1_PRINCIPLES).toHaveLength(6);

    expect(TONE_PRINCIPLES.slice(0, 6)).toEqual(TONE_P0_PRINCIPLES);
    expect(TONE_PRINCIPLES.slice(6)).toEqual(TONE_P1_PRINCIPLES);

    const ids = TONE_PRINCIPLES.map((p) => p.id);
    const codes = TONE_PRINCIPLES.map((p) => p.code);
    const indices = TONE_PRINCIPLES.map((p) => p.index);

    expect(ids).toEqual(EXPECTED_IDS);
    expect(new Set(ids).size).toBe(12);
    expect(codes).toEqual([...EXPECTED_CODES]);
    expect(new Set(codes).size).toBe(12);
    expect(indices).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  });

  it("provides non-empty bilingual charter and complete bilingual fields & rule refs for every principle", () => {
    expect(TONE_PRINCIPLES_CHARTER.zh.trim().length).toBeGreaterThan(10);
    expect(TONE_PRINCIPLES_CHARTER.en.trim().length).toBeGreaterThan(10);

    for (const principle of TONE_PRINCIPLES) {
      const tier: TonePrincipleTier = principle.tier;
      const expectedTier: TonePrincipleTier = principle.index < 6 ? "p0" : "p1";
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
});
