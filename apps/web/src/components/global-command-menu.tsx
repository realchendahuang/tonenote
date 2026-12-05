import { ToneCommandDialog, type ToneCommandItem } from "@registry/systems/brands/tone/primitives";
import { useRouter } from "@tanstack/react-router";
import * as React from "react";
import { COMPONENT_CATALOG, COMPONENT_CATEGORIES } from "@/components/docs/component-catalog";
import {
  getLocalizedAboutRoute,
  getLocalizedComponentsRoute,
  getLocalizedFoundationsRoute,
  getLocalizedHomeRoute,
  getLocalizedShowcasesRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

export const GLOBAL_COMMAND_OPEN_EVENT = "tonenote:open-command";

export function openGlobalCommandMenu(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(GLOBAL_COMMAND_OPEN_EVENT));
}

export function GlobalCommandMenu() {
  const router = useRouter();
  const { locale, setLocale, mode, toggleMode } = useGallery();
  const isZh = locale === "zh";

  const [open, setOpen] = React.useState(false);
  const [triggerSource, setTriggerSource] = React.useState<"keyboard" | "pointer">("pointer");

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !e.isComposing) {
        e.preventDefault();
        setTriggerSource("keyboard");
        setOpen((prev) => !prev);
      }
    };

    const onCustomOpen = () => {
      setTriggerSource("pointer");
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(GLOBAL_COMMAND_OPEN_EVENT, onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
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

    const pagesGroup = isZh ? "页面 · Pages" : "Pages";
    const foundationsGroup = isZh ? "设计系统 · Foundations" : "Foundations";
    const showcasesGroup = isZh ? "样板房 · Showcases" : "Showcases";
    const actionsGroup = isZh ? "快捷操作 · Actions" : "Actions";

    const baseItems: ToneCommandItem[] = [
      {
        id: "page-overview",
        group: pagesGroup,
        label: isZh ? "概览 · Overview" : "Overview · 概览",
        hint: `/${locale}`,
        keywords: ["home", "index", "landing"],
        onSelect: () => navigateHref(getLocalizedHomeRoute(locale)),
      },
      {
        id: "page-foundations",
        group: pagesGroup,
        label: isZh ? "设计系统 · Foundations" : "Foundations · 设计系统",
        hint: `/${locale}/foundations`,
        keywords: ["tokens", "color", "typography", "radius", "motion", "theme"],
        onSelect: () => navigateHref(getLocalizedFoundationsRoute(locale)),
      },
      {
        id: "page-components",
        group: pagesGroup,
        label: isZh
          ? `组件库全览 (${COMPONENT_CATALOG.length}) · Components`
          : `All Components (${COMPONENT_CATALOG.length}) · 组件库`,
        hint: `/${locale}/components`,
        keywords: ["ui", "primitives", "catalog", "gallery"],
        onSelect: () => navigateHref(getLocalizedComponentsRoute(locale)),
      },
      {
        id: "page-showcases",
        group: pagesGroup,
        label: isZh ? "样板房 · Showcases" : "Showcases · 样板房",
        hint: `/${locale}/showcases`,
        keywords: ["examples", "demos", "preview"],
        onSelect: () => navigateHref(getLocalizedShowcasesRoute(locale)),
      },
      {
        id: "page-about",
        group: pagesGroup,
        label: isZh ? "关于 · About" : "About · 关于",
        hint: `/${locale}/about`,
        keywords: ["endpoints", "mcp", "llms", "registry", "mit"],
        onSelect: () => navigateHref(getLocalizedAboutRoute(locale)),
      },
      // Foundation anchors
      ...[
        {
          id: "color",
          zh: "色彩与 Token",
          en: "Color & Tokens",
          keywords: ["palette", "zinc", "semantic", "chart"],
        },
        {
          id: "typography",
          zh: "字体标尺",
          en: "Typography",
          keywords: ["font", "scale", "geist", "cjk", "mono"],
        },
        {
          id: "radius",
          zh: "圆角、阴影与间距",
          en: "Radius, Elevation & Spacing",
          keywords: ["shadow", "border"],
        },
        {
          id: "surfaces",
          zh: "液态玻璃与材质",
          en: "Liquid Glass & Surfaces",
          keywords: ["frost", "blur", "opaque"],
        },
        {
          id: "motion",
          zh: "弹簧动效",
          en: "Motion Physics",
          keywords: ["spring", "snappy", "tactile", "fluid"],
        },
        {
          id: "theme",
          zh: "在线主题调色台",
          en: "Live Theme Studio",
          keywords: ["accent", "density", "customize"],
        },
      ].map((sec) => ({
        id: `foundation-${sec.id}`,
        group: foundationsGroup,
        label: isZh ? `${sec.zh} · ${sec.en}` : `${sec.en} · ${sec.zh}`,
        hint: `#${sec.id}`,
        keywords: sec.keywords,
        onSelect: () => {
          navigateHref(`${getLocalizedFoundationsRoute(locale)}#${sec.id}`);
          window.setTimeout(() => {
            document.getElementById(sec.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 80);
        },
      })),
      // Showcases (7 reference scenes)
      ...[
        {
          slug: "landing",
          zh: "产品官网",
          en: "Landing",
          keywords: ["homepage", "marketing", "hero", "editorial"],
        },
        {
          slug: "workspace",
          zh: "工作台",
          en: "Workspace",
          keywords: ["dashboard", "table", "analytics"],
        },
        {
          slug: "content-or-chat",
          zh: "AI 对话",
          en: "AI Chat",
          keywords: ["assistant", "stream", "agent", "diff"],
        },
        {
          slug: "auth-and-settings",
          zh: "登录与设置",
          en: "Auth & Settings",
          keywords: ["login", "preferences", "otp"],
        },
        {
          slug: "issues",
          zh: "研发工单",
          en: "Issues",
          keywords: ["linear", "tracker", "kanban", "filter", "issues"],
        },
        {
          slug: "docs",
          zh: "知识库文档",
          en: "Docs",
          keywords: ["knowledge", "base", "wiki", "toc", "prose", "docs"],
        },
        {
          slug: "mobile",
          zh: "移动与桌面端",
          en: "Mobile & Desktop",
          keywords: ["ios", "dock", "swipe", "sheet", "titlebar", "mobile"],
        },
      ].map((sc) => ({
        id: `showcase-${sc.slug}`,
        group: showcasesGroup,
        label: isZh ? `${sc.zh} · ${sc.en}` : `${sc.en} · ${sc.zh}`,
        hint: sc.slug,
        keywords: sc.keywords,
        onSelect: () => navigateHref(`/${locale}/showcases/${sc.slug}`),
      })),
    ];

    const componentItems: ToneCommandItem[] = COMPONENT_CATALOG.map((entry) => {
      const catLabel = categoryLabelById.get(entry.category) ?? entry.category;
      return {
        id: `comp-${entry.slug}`,
        group: isZh ? `组件 · ${catLabel}` : `Components · ${catLabel}`,
        label: `${entry.name} · ${entry.nameZh}`,
        hint: entry.exportName,
        keywords: [entry.slug, ...entry.keywords],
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
              ? "切换到浅色模式 · Light Mode"
              : "Switch to Light Mode · 浅色"
            : isZh
              ? "切换到暗色模式 · Dark Mode"
              : "Switch to Dark Mode · 暗色",
        keywords: ["theme", "dark", "light", "polarity"],
        onSelect: toggleMode,
      },
      {
        id: "action-toggle-locale",
        group: actionsGroup,
        label: isZh ? "切换为 English · Switch Language" : "切换为简体中文 · Switch Language",
        keywords: ["zh", "en", "i18n", "language"],
        onSelect: () => setLocale(isZh ? "en" : "zh"),
      },
    ];

    return [...baseItems, ...componentItems, ...actionItems];
  }, [isZh, locale, mode, navigateHref, setLocale, toggleMode]);

  return (
    <ToneCommandDialog
      open={open}
      onClose={() => setOpen(false)}
      items={items}
      locale={locale}
      triggerSource={triggerSource}
      placeholder={isZh ? "搜索组件、Token、页面..." : "Search components, tokens, pages..."}
    />
  );
}
