import { useToneHotkeys } from "@registry/systems/brands/tone/modules/portal";
import {
  ToneCommandDialog,
  type ToneCommandItem,
} from "@registry/systems/brands/tone/modules/ui/command-dialog";
import { useRouter } from "@tanstack/react-router";
import {
  getToneLocaleDisplayName,
  isActiveSiteLocale,
  listActiveSiteLocaleMetas,
} from "@tonenote/core";
import * as React from "react";
import { COMPONENT_CATALOG_INDEX, COMPONENT_CATEGORIES } from "@/components/docs/catalog-index";
import { formatTopicIndex, SYSTEM_GROUPS, SYSTEM_TOPICS } from "@/components/system/system-topics";
import { getSiteMessages, isChineseLocale } from "@/lib/i18n";
import {
  getLocalizedAboutRoute,
  getLocalizedAiRoute,
  getLocalizedComparisonsRoute,
  getLocalizedComponentsRoute,
  getLocalizedHomeRoute,
  getLocalizedShowcaseRoute,
  getLocalizedSkillRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import { OPEN_COMMAND_EVENT } from "@/lib/studio-events";
import { useGallery } from "@/state/gallery-store";

export const GLOBAL_COMMAND_OPEN_EVENT = OPEN_COMMAND_EVENT;

export function openGlobalCommandMenu(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(GLOBAL_COMMAND_OPEN_EVENT));
}

export function GlobalCommandMenu({
  defaultOpen = false,
  initialTriggerSource = "pointer",
  openRequestSeq = 0,
}: {
  defaultOpen?: boolean;
  initialTriggerSource?: "keyboard" | "pointer";
  openRequestSeq?: number;
}) {
  const router = useRouter();
  const { locale, setLocale, mode, toggleMode } = useGallery();
  const isZh = isChineseLocale(locale);
  const messages = getSiteMessages(locale);

  const [open, setOpen] = React.useState(defaultOpen);
  const [triggerSource, setTriggerSource] = React.useState<"keyboard" | "pointer">(
    initialTriggerSource
  );
  const lastHandledSeqRef = React.useRef(openRequestSeq);

  React.useEffect(() => {
    if (openRequestSeq === lastHandledSeqRef.current) return;
    lastHandledSeqRef.current = openRequestSeq;
    setTriggerSource(initialTriggerSource);
    setOpen(true);
  }, [initialTriggerSource, openRequestSeq]);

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

    const pagesGroup = messages.commandMenu.pagesGroup;
    const actionsGroup = messages.commandMenu.actionsGroup;
    const languagesGroup = messages.commandMenu.languagesGroup;

    const baseItems: ToneCommandItem[] = [
      {
        id: "page-overview",
        group: pagesGroup,
        label: messages.nav.home,
        hint: `/${locale}`,
        keywords: ["home", "index", "landing", "overview", "首页", "概览", "ホーム"],
        onSelect: () => navigateHref(getLocalizedHomeRoute(locale)),
      },
      {
        id: "page-components",
        group: pagesGroup,
        label: messages.commandMenu.allComponents(COMPONENT_CATALOG_INDEX.length),
        hint: `/${locale}/components`,
        keywords: ["ui", "components", "catalog", "gallery", "组件", "组件库", "コンポーネント"],
        onSelect: () => navigateHref(getLocalizedComponentsRoute(locale)),
      },
      {
        id: "page-system",
        group: pagesGroup,
        label: messages.commandMenu.designSystem(SYSTEM_TOPICS.length),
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
          "システム",
          "デザインシステム",
        ],
        onSelect: () => navigateHref(getLocalizedSystemRoute(locale)),
      },
      {
        id: "page-ai",
        group: pagesGroup,
        label: messages.commandMenu.forAi,
        hint: `/${locale}/ai`,
        keywords: [
          "ai",
          "agent",
          "skill",
          "mcp",
          "llms",
          "registry",
          "audit",
          "openui",
          "ag-ui",
          "a2ui",
          "json-render",
          "genui",
          "webmcp",
          "channels",
          "devtools",
          "智能体",
          "生成式",
          "渠道",
        ],
        onSelect: () => navigateHref(getLocalizedAiRoute(locale)),
      },
      {
        id: "page-skill",
        group: pagesGroup,
        label: isZh ? "Skill（12 条界面常识与 52 项检查）" : "Skill (12 Craft Habits & 52 Checks)",
        hint: `/${locale}/skill`,
        keywords: [
          "skill",
          "review",
          "critic",
          "audit",
          "habits",
          "claude",
          "cursor",
          "codex",
          "审界面",
          "挑毛病",
          "常识",
          "检查",
        ],
        onSelect: () => navigateHref(getLocalizedSkillRoute(locale)),
      },
      {
        id: "page-showcase",
        group: pagesGroup,
        label: messages.commandMenu.showcase,
        hint: `/${locale}/showcase`,
        keywords: [
          "showcase",
          "built with",
          "gallery",
          "projects",
          "community",
          "submit",
          "promote",
          "chendahuang",
          "作品展",
          "案例",
          "投稿",
          "推广",
          "引流",
          "ショーケース",
        ],
        onSelect: () => navigateHref(getLocalizedShowcaseRoute(locale)),
      },
      {
        id: "page-ai-genui-bridge",
        group: pagesGroup,
        label: isZh
          ? "GenUI DevTools & OpenUI / AG-UI / Channels"
          : "GenUI DevTools & OpenUI / AG-UI / Channels",
        hint: `/${locale}/ai#genui-ecosystem-bridge`,
        keywords: [
          "genui",
          "devtools",
          "openui",
          "ag-ui",
          "a2ui",
          "json-render",
          "webmcp",
          "channels",
          "feishu",
          "slack",
          "email",
          "飞书",
          "渠道",
          "生成式",
        ],
        onSelect: () => navigateHref(`${getLocalizedAiRoute(locale)}#genui-ecosystem-bridge`),
      },
      {
        id: "page-comparisons",
        group: pagesGroup,
        label: isZh ? "客观横向对比（设计系统 & GenUI）" : "Comparisons (Design Systems & GenUI)",
        hint: `/${locale}/comparisons`,
        keywords: [
          "compare",
          "comparisons",
          "vs",
          "shadcn",
          "base-ui",
          "oil-ui",
          "impeccable",
          "openui",
          "ag-ui",
          "a2ui",
          "json-render",
          "genui",
          "webmcp",
          "channels",
          "devtools",
          "alternative",
          "对比",
          "竞品",
          "选型",
        ],
        onSelect: () => navigateHref(getLocalizedComparisonsRoute(locale)),
      },
      {
        id: "page-comparisons-genui",
        group: pagesGroup,
        label: isZh
          ? "GenUI 运行时对比（OpenUI / A2UI / AG-UI）"
          : "GenUI Runtime Comparisons (OpenUI / A2UI / AG-UI)",
        hint: `/${locale}/comparisons#genui-comparisons`,
        keywords: [
          "compare",
          "comparisons",
          "vs",
          "genui",
          "openui",
          "a2ui",
          "ag-ui",
          "json-render",
          "vercel",
          "copilotkit",
          "thesys",
          "webmcp",
          "channels",
          "devtools",
          "对比",
          "生成式",
        ],
        onSelect: () => navigateHref(`${getLocalizedComparisonsRoute(locale)}#genui-comparisons`),
      },
      {
        id: "page-about",
        group: pagesGroup,
        label: messages.nav.about,
        hint: `/${locale}/about`,
        keywords: ["about", "endpoints", "mcp", "llms", "registry", "mit", "关于", "概要"],
        onSelect: () => navigateHref(getLocalizedAboutRoute(locale)),
      },
    ];

    const systemItems: ToneCommandItem[] = SYSTEM_TOPICS.map((topic) => {
      const groupLabel = systemGroupLabelById.get(topic.group) ?? topic.group;
      return {
        id: `system-${topic.slug}`,
        group: `${messages.commandMenu.systemGroupPrefix} · ${groupLabel}`,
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
        group: `${messages.commandMenu.componentsGroupPrefix} · ${catLabel}`,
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
          mode === "dark" ? messages.commandMenu.switchToLight : messages.commandMenu.switchToDark,
        keywords: ["theme", "dark", "light", "浅色", "深色", "暗色", "ライト", "ダーク"],
        onSelect: toggleMode,
      },
    ];

    const languageItems: ToneCommandItem[] = listActiveSiteLocaleMetas().map((meta) => {
      const localizedName = getToneLocaleDisplayName(meta, locale);
      const active = meta.code === locale;
      return {
        id: `action-locale-${meta.code}`,
        group: languagesGroup,
        label: messages.commandMenu.switchLanguageTo(meta.nativeName, localizedName),
        hint: active ? `${meta.isoCode} · ${messages.commandMenu.currentTag}` : meta.isoCode,
        keywords: [
          "language",
          "locale",
          "i18n",
          "语言",
          "言語",
          meta.code,
          meta.isoCode,
          meta.nativeName,
          ...meta.keywords,
        ],
        onSelect: () => {
          if (isActiveSiteLocale(meta.code)) {
            setLocale(meta.code);
          }
        },
      };
    });

    return [...baseItems, ...systemItems, ...componentItems, ...actionItems, ...languageItems];
  }, [isZh, locale, messages, mode, navigateHref, setLocale, toggleMode]);

  return (
    <ToneCommandDialog
      open={open}
      onClose={() => setOpen(false)}
      items={items}
      locale={locale}
      triggerSource={triggerSource}
      placeholder={messages.commandMenu.placeholder}
    />
  );
}
