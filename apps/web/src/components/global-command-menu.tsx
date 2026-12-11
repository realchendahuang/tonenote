import { useToneHotkeys } from "@registry/systems/brands/tone/modules/portal";
import {
  ToneCommandDialog,
  type ToneCommandItem,
} from "@registry/systems/brands/tone/modules/ui/command-dialog";
import { useRouter } from "@tanstack/react-router";
import * as React from "react";
import { COMPONENT_CATALOG_INDEX, COMPONENT_CATEGORIES } from "@/components/docs/catalog-index";
import { formatTopicIndex, SYSTEM_GROUPS, SYSTEM_TOPICS } from "@/components/system/system-topics";
import {
  getLocalizedAboutRoute,
  getLocalizedAiRoute,
  getLocalizedComponentsRoute,
  getLocalizedHomeRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

export const GLOBAL_COMMAND_OPEN_EVENT = "tonenote:open-command";

export function openGlobalCommandMenu(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(GLOBAL_COMMAND_OPEN_EVENT));
}

export function GlobalCommandMenu({
  defaultOpen = false,
  initialTriggerSource = "pointer",
}: {
  defaultOpen?: boolean;
  initialTriggerSource?: "keyboard" | "pointer";
}) {
  const router = useRouter();
  const { locale, setLocale, mode, toggleMode } = useGallery();
  const isZh = locale === "zh";

  const [open, setOpen] = React.useState(defaultOpen);
  const [triggerSource, setTriggerSource] = React.useState<"keyboard" | "pointer">(
    initialTriggerSource
  );

  useToneHotkeys({
    "$mod+KeyK": (e) => {
      e.preventDefault();
      setTriggerSource("keyboard");
      setOpen((prev) => !prev);
    },
  });

  React.useEffect(() => {
    const onCustomOpen = () => {
      setTriggerSource("pointer");
      setOpen(true);
    };

    window.addEventListener(GLOBAL_COMMAND_OPEN_EVENT, onCustomOpen);
    return () => {
      window.removeEventListener(GLOBAL_COMMAND_OPEN_EVENT, onCustomOpen);
    };
  }, []);

  const navigateHref = React.useCallback(
    (href: string) => {
      void router.navigate({ href });
    },
    [router]
  );

  const items = React.useMemo<ToneCommandItem[]>(() => {
    const categoryLabelById = new Map(
      COMPONENT_CATEGORIES.map((c) => [c.id, isZh ? c.labelZh : c.labelEn])
    );
    const systemGroupLabelById = new Map(
      SYSTEM_GROUPS.map((g) => [g.id, isZh ? g.titleZh : g.titleEn])
    );

    const pagesGroup = isZh ? "页面" : "Pages";
    const actionsGroup = isZh ? "快捷操作" : "Actions";

    const baseItems: ToneCommandItem[] = [
      {
        id: "page-overview",
        group: pagesGroup,
        label: isZh ? "首页" : "Home",
        hint: `/${locale}`,
        keywords: ["home", "index", "landing", "overview", "首页", "概览"],
        onSelect: () => navigateHref(getLocalizedHomeRoute(locale)),
      },
      {
        id: "page-components",
        group: pagesGroup,
        label: isZh
          ? `全部组件 (${COMPONENT_CATALOG_INDEX.length})`
          : `All Components (${COMPONENT_CATALOG_INDEX.length})`,
        hint: `/${locale}/components`,
        keywords: ["ui", "components", "catalog", "gallery", "组件", "组件库"],
        onSelect: () => navigateHref(getLocalizedComponentsRoute(locale)),
      },
      {
        id: "page-system",
        group: pagesGroup,
        label: isZh
          ? `设计系统总览 (${SYSTEM_TOPICS.length})`
          : `Design System (${SYSTEM_TOPICS.length})`,
        hint: `/${locale}/system`,
        keywords: [
          "system",
          "design system",
          "hig",
          "guidelines",
          "tokens",
          "patterns",
          "系统",
          "设计系统",
          "规范",
          "指南",
        ],
        onSelect: () => navigateHref(getLocalizedSystemRoute(locale)),
      },
      {
        id: "page-ai",
        group: pagesGroup,
        label: isZh ? "给 AI 用" : "For AI",
        hint: `/${locale}/ai`,
        keywords: ["ai", "agent", "skill", "mcp", "llms", "registry", "audit", "智能体"],
        onSelect: () => navigateHref(getLocalizedAiRoute(locale)),
      },
      {
        id: "page-about",
        group: pagesGroup,
        label: isZh ? "关于" : "About",
        hint: `/${locale}/about`,
        keywords: ["about", "endpoints", "mcp", "llms", "registry", "mit", "关于"],
        onSelect: () => navigateHref(getLocalizedAboutRoute(locale)),
      },
    ];

    const systemItems: ToneCommandItem[] = SYSTEM_TOPICS.map((topic) => {
      const groupLabel = systemGroupLabelById.get(topic.group) ?? topic.group;
      return {
        id: `system-${topic.slug}`,
        group: isZh ? `系统 · ${groupLabel}` : `System · ${groupLabel}`,
        label: isZh ? `${topic.titleZh} · ${topic.titleEn}` : topic.titleEn,
        hint: `/system/${topic.slug}`,
        keywords: [
          topic.slug,
          topic.titleZh,
          topic.titleEn,
          formatTopicIndex(topic.order),
          ...topic.keywords,
        ],
        onSelect: () => navigateHref(`/${locale}/system/${topic.slug}`),
      };
    });

    const componentItems: ToneCommandItem[] = COMPONENT_CATALOG_INDEX.map((entry) => {
      const catLabel = categoryLabelById.get(entry.category) ?? entry.category;
      return {
        id: `comp-${entry.slug}`,
        group: isZh ? `组件 · ${catLabel}` : `Components · ${catLabel}`,
        label: isZh ? `${entry.name} · ${entry.nameZh}` : entry.name,
        hint: entry.exportName,
        keywords: [entry.slug, entry.nameZh, ...entry.keywords],
        onSelect: () => navigateHref(`/${locale}/components/${entry.slug}`),
      };
    });

    const actionItems: ToneCommandItem[] = [
      {
        id: "action-toggle-mode",
        group: actionsGroup,
        label:
          mode === "dark"
            ? isZh
              ? "切换到浅色模式"
              : "Switch to Light Mode"
            : isZh
              ? "切换到深色模式"
              : "Switch to Dark Mode",
        keywords: ["theme", "dark", "light", "浅色", "深色", "暗色"],
        onSelect: toggleMode,
      },
      {
        id: "action-toggle-locale",
        group: actionsGroup,
        label: isZh ? "切换为 English" : "Switch to 简体中文",
        keywords: ["zh", "en", "i18n", "language", "语言"],
        onSelect: () => setLocale(isZh ? "en" : "zh"),
      },
    ];

    return [...baseItems, ...systemItems, ...componentItems, ...actionItems];
  }, [isZh, locale, mode, navigateHref, setLocale, toggleMode]);

  return (
    <ToneCommandDialog
      open={open}
      onClose={() => setOpen(false)}
      items={items}
      locale={locale}
      triggerSource={triggerSource}
      placeholder={
        isZh ? "搜索组件、系统规范或页面..." : "Search components, system specs, pages..."
      }
    />
  );
}
