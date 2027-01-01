import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
  useRouter: () => ({ navigate: vi.fn(), state: { location: { pathname: "/zh/system" } } }),
  useRouterState: ({ select }: { select?: (s: unknown) => unknown }) => {
    const state = { location: { pathname: "/zh/system", searchStr: "", hash: "" } };
    return select ? select(state) : state;
  },
  Link: ({
    to,
    children,
    className,
  }: {
    to?: string;
    children?: React.ReactNode;
    className?: string;
  }) => (
    <a href={to ?? "#"} className={className}>
      {children}
    </a>
  ),
}));

vi.mock("@/components/site/plain-link", () => ({
  PlainLink: ({
    to,
    children,
    className,
  }: {
    to?: string;
    children?: React.ReactNode;
    className?: string;
  }) => (
    <a href={to ?? "#"} className={className}>
      {children}
    </a>
  ),
}));
import { COMPONENT_ONLY_INDEX, PATTERN_CATALOG_INDEX } from "@/components/docs/catalog-index";
import { ArchitectureGroupTopic } from "@/components/system/group-architecture";
import { BrandGroupTopic } from "@/components/system/group-brand";
import { FoundationsCoreGroupTopic } from "@/components/system/group-foundations-core";
import { FoundationsCraftGroupTopic } from "@/components/system/group-foundations-craft";
import { GuidelinesCoreGroupTopic } from "@/components/system/group-guidelines-core";
import { InteractionGroupTopic } from "@/components/system/group-interaction";
import { ResilienceGroupTopic } from "@/components/system/group-resilience";
import { SystemThumbnail } from "@/components/system/system-thumbnails";
import {
  getSystemGroup,
  getSystemTopic,
  LEGACY_SYSTEM_TOPIC_ALIASES,
  SYSTEM_CHUNK_TO_GROUP,
  SYSTEM_GROUPS,
  SYSTEM_TOPICS,
  type SystemChunkId,
} from "@/components/system/system-topics";
import { SYSTEM_GROUP_LABELS, SYSTEM_TOPIC_TITLES } from "@/lib/taxonomy";
import { GalleryProvider } from "@/state/gallery-store";

const CHUNK_COMPONENTS: Record<
  SystemChunkId,
  React.ComponentType<{ slug: string; locale: "zh" | "en" }>
> = {
  brand: BrandGroupTopic,
  "foundations-core": FoundationsCoreGroupTopic,
  "foundations-craft": FoundationsCraftGroupTopic,
  interaction: InteractionGroupTopic,
  "guidelines-core": GuidelinesCoreGroupTopic,
  resilience: ResilienceGroupTopic,
  architecture: ArchitectureGroupTopic,
};

describe("Tone UI Plan B system catalog architecture (6 groups · 24 topics)", () => {
  it("enforces 6 balanced groups, 24 unique topics, unique topic icons, and zero cross-group chunk leaks", () => {
    expect(SYSTEM_GROUPS).toHaveLength(6);
    expect(SYSTEM_TOPICS).toHaveLength(24);

    const groupCounts = new Map<string, number>();
    const slugs = new Set<string>();
    const topicIcons = new Set<string>();

    for (const group of SYSTEM_GROUPS) {
      expect(SYSTEM_GROUP_LABELS[group.id]).toBeDefined();
    }

    for (const topic of SYSTEM_TOPICS) {
      expect(slugs.has(topic.slug), `duplicate slug ${topic.slug}`).toBe(false);
      slugs.add(topic.slug);

      expect(topicIcons.has(topic.iconName), `duplicate topic icon ${topic.iconName}`).toBe(false);
      topicIcons.add(topic.iconName);

      expect(getSystemGroup(topic.group)).toBeDefined();
      expect(SYSTEM_CHUNK_TO_GROUP[topic.chunk]).toBe(topic.group);
      expect(SYSTEM_TOPIC_TITLES[topic.slug], `taxonomy missing ${topic.slug}`).toBeDefined();
      expect(topic.slug in LEGACY_SYSTEM_TOPIC_ALIASES).toBe(false);

      groupCounts.set(topic.group, (groupCounts.get(topic.group) ?? 0) + 1);
    }

    expect(Object.fromEntries(groupCounts)).toEqual({
      brand: 2,
      foundations: 6,
      interaction: 5,
      guidelines: 5,
      resilience: 2,
      architecture: 4,
    });

    // Verify legacy aliases resolve cleanly to valid live topics
    for (const [alias, target] of Object.entries(LEGACY_SYSTEM_TOPIC_ALIASES)) {
      expect(getSystemTopic(target), `alias ${alias} -> unknown ${target}`).toBeDefined();
    }
    expect(LEGACY_SYSTEM_TOPIC_ALIASES["rtl-i18n"]).toBe("i18n-rtl");
    expect("accessibility" in LEGACY_SYSTEM_TOPIC_ALIASES).toBe(false);
    expect("sound-haptics" in LEGACY_SYSTEM_TOPIC_ALIASES).toBe(false);
    for (const removed of [
      "searching",
      "settings",
      "onboarding",
      "collaboration",
      "privacy",
      "printing",
    ]) {
      expect(getSystemTopic(removed), `removed topic ${removed} still registered`).toBeUndefined();
      expect(
        removed in LEGACY_SYSTEM_TOPIC_ALIASES,
        `removed topic ${removed} must not have a legacy alias`
      ).toBe(false);
    }

    // Ensure generative-ai and platforms no longer duplicate the 8 GenUI keywords
    const platforms = getSystemTopic("platforms")!;
    const genAi = getSystemTopic("generative-ai")!;
    const shared = platforms.keywords.filter((k) => genAi.keywords.includes(k));
    expect(shared).toEqual([]);
  });

  it("verifies every related cross-link resolves to a real component, pattern, or /ai route", () => {
    const compSlugs = new Set(COMPONENT_ONLY_INDEX.map((e) => e.slug));
    const patSlugs = new Set(PATTERN_CATALOG_INDEX.map((e) => e.slug));
    for (const topic of SYSTEM_TOPICS) {
      for (const link of topic.related ?? []) {
        if (link.kind === "component") {
          expect(compSlugs.has(link.slug), `${topic.slug} bad component ${link.slug}`).toBe(true);
        } else if (link.kind === "pattern") {
          expect(patSlugs.has(link.slug), `${topic.slug} bad pattern ${link.slug}`).toBe(true);
        }
      }
    }
  });

  it("renders thumbnails and SSR bodies for all 24 topics without duplicate #reference-tokens", () => {
    for (const topic of SYSTEM_TOPICS) {
      const Comp = CHUNK_COMPONENTS[topic.chunk];
      for (const locale of ["zh", "en"] as const) {
        const thumb = renderToStaticMarkup(
          <GalleryProvider>
            <SystemThumbnail slug={topic.slug} locale={locale} />
          </GalleryProvider>
        );
        expect(thumb.length, `empty thumb ${topic.slug}/${locale}`).toBeGreaterThan(20);

        const html = renderToStaticMarkup(
          <GalleryProvider>
            <Comp slug={topic.slug} locale={locale} />
          </GalleryProvider>
        );
        expect(html.length, `empty body ${topic.slug}/${locale}`).toBeGreaterThan(100);

        const refIds = html.match(/id="reference-tokens"/g) ?? [];
        expect(
          refIds.length,
          `duplicate #reference-tokens on ${topic.slug}/${locale}`
        ).toBeLessThanOrEqual(1);
      }
    }
  });
});
