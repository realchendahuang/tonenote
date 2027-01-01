import { describe, expect, it } from "vitest";
import { SCENE_CATALOG } from "@/components/home/scene-kit";
import { getSystemTopic, SYSTEM_TOPICS } from "@/components/system/system-topics";

describe("Homepage 5-Act 23-Scene Exhibition Catalog", () => {
  it("contains 23 unique scenes distributed across 5 acts (6, 5, 6, 4, 2)", () => {
    expect(SCENE_CATALOG).toHaveLength(23);

    const ids = new Set(SCENE_CATALOG.map((scene) => scene.id));
    expect(ids.size).toBe(SCENE_CATALOG.length);

    const byAct = [1, 2, 3, 4, 5].map(
      (act) => SCENE_CATALOG.filter((scene) => scene.act === act).length
    );
    expect(byAct).toEqual([6, 5, 6, 4, 2]);
  });

  it("maps every specimen scene to an existing /guidelines/$topic specification", () => {
    const validSlugs = new Set(SYSTEM_TOPICS.map((topic) => topic.slug));
    for (const scene of SCENE_CATALOG) {
      expect(validSlugs.has(scene.systemTopic), `${scene.id} -> ${scene.systemTopic}`).toBe(true);
      expect(getSystemTopic(scene.systemTopic)).toBeDefined();
    }
  });

  it("keeps sequential ZH/EN scene labels and exact lead+tail captions", () => {
    SCENE_CATALOG.forEach((scene, index) => {
      const n = index + 1;
      expect(scene.labelZh.startsWith(`第 ${n} 景 · `)).toBe(true);
      expect(scene.labelEn.startsWith(`Scene ${n} · `)).toBe(true);
      expect(scene.captionZh).toBe(`${scene.captionLeadZh}${scene.captionTailZh}`);
      const enJoiner = scene.captionLeadEn.endsWith("—") ? "" : " ";
      expect(scene.captionEn).toBe(`${scene.captionLeadEn}${enJoiner}${scene.captionTailEn}`);
    });
  });
});
