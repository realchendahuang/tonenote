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

    const pagesGroup = isZh ? "页面" : "Pages";
    const foundationsGroup = isZh ? "样式" : "Styles";
    const showcasesGroup = isZh ? "示例" : "Examples";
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
        id: "page-foundations",
        group: pagesGroup,
        label: isZh ? "样式" : "Styles",
        hint: `/${locale}/foundations`,
        keywords: [
          "styles",
          "foundations",
          "tokens",
          "color",
          "typography",
          "radius",
          "motion",
          "theme",
          "样式",
          "设计系统",
        ],
        onSelect: () => navigateHref(getLocalizedFoundationsRoute(locale)),
      },
      {
        id: "page-components",
        group: pagesGroup,
        label: isZh
          ? `全部组件 (${COMPONENT_CATALOG.length})`
          : `All Components (${COMPONENT_CATALOG.length})`,
        hint: `/${locale}/components`,
        keywords: ["ui", "components", "catalog", "gallery", "组件", "组件库"],
        onSelect: () => navigateHref(getLocalizedComponentsRoute(locale)),
      },
      {
        id: "page-showcases",
        group: pagesGroup,
        label: isZh ? "示例" : "Examples",
        hint: `/${locale}/showcases`,
        keywords: ["examples", "showcases", "demos", "preview", "示例", "样板房"],
        onSelect: () => navigateHref(getLocalizedShowcasesRoute(locale)),
      },
      {
        id: "page-about",
        group: pagesGroup,
        label: isZh ? "关于" : "About",
        hint: `/${locale}/about`,
        keywords: ["about", "endpoints", "mcp", "llms", "registry", "mit", "关于"],
        onSelect: () => navigateHref(getLocalizedAboutRoute(locale)),
      },
      // Style anchors
      ...[
        {
          id: "surfaces",
          zh: "物理液态玻璃",
          en: "Liquid Glass",
          keywords: [
            "glass",
            "liquid",
            "webgl",
            "refraction",
            "clear",
            "radial",
            "lens",
            "dialog",
            "液态玻璃",
            "折射",
            "光学",
          ],
        },
        {
          id: "color",
          zh: "色彩",
          en: "Color",
          keywords: ["palette", "zinc", "semantic", "chart", "色彩", "配色"],
        },
        {
          id: "typography",
          zh: "字体",
          en: "Typography",
          keywords: ["font", "scale", "geist", "cjk", "mono", "字体", "排版"],
        },
        {
          id: "radius",
          zh: "圆角与间距",
          en: "Spacing & Radius",
          keywords: ["radius", "shadow", "border", "sound", "圆角", "间距"],
        },
        {
          id: "motion",
          zh: "动效",
          en: "Motion",
          keywords: ["spring", "motion", "animation", "动效"],
        },
        {
          id: "theme",
          zh: "调主题",
          en: "Theme",
          keywords: ["theme", "accent", "density", "customize", "主题"],
        },
      ].map((sec) => ({
        id: `foundation-${sec.id}`,
        group: foundationsGroup,
        label: isZh ? sec.zh : sec.en,
        hint: `#${sec.id}`,
        keywords: sec.keywords,
        onSelect: () => {
          navigateHref(`${getLocalizedFoundationsRoute(locale)}#${sec.id}`);
          window.setTimeout(() => {
            document.getElementById(sec.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 80);
        },
      })),
      // Examples (7 reference scenes)
      ...[
        {
          slug: "landing",
          zh: "官网",
          en: "Landing",
          keywords: ["homepage", "marketing", "hero", "官网"],
        },
        {
          slug: "workspace",
          zh: "工作台",
          en: "Workspace",
          keywords: ["dashboard", "table", "analytics", "工作台"],
        },
        {
          slug: "content-or-chat",
          zh: "AI 对话",
          en: "AI Chat",
          keywords: ["assistant", "stream", "agent", "diff", "AI"],
        },
        {
          slug: "auth-and-settings",
          zh: "登录与设置",
          en: "Auth & Settings",
          keywords: ["login", "preferences", "otp", "登录", "设置"],
        },
        {
          slug: "issues",
          zh: "任务列表",
          en: "Issues",
          keywords: ["linear", "tracker", "kanban", "filter", "issues", "任务"],
        },
        {
          slug: "docs",
          zh: "文档",
          en: "Docs",
          keywords: ["knowledge", "base", "wiki", "toc", "prose", "docs", "文档"],
        },
        {
          slug: "mobile",
          zh: "手机端",
          en: "Mobile",
          keywords: ["ios", "dock", "swipe", "sheet", "mobile", "手机"],
        },
        {
          slug: "spatial",
          zh: "空间智控",
          en: "Spatial Control",
          keywords: ["spatial", "arc", "slider", "smart home", "glass", "空间", "智控"],
        },
      ].map((sc) => ({
        id: `showcase-${sc.slug}`,
        group: showcasesGroup,
        label: isZh ? sc.zh : sc.en,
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

    return [...baseItems, ...componentItems, ...actionItems];
  }, [isZh, locale, mode, navigateHref, setLocale, toggleMode]);

  return (
    <ToneCommandDialog
      open={open}
      onClose={() => setOpen(false)}
      items={items}
      locale={locale}
      triggerSource={triggerSource}
      placeholder={isZh ? "搜索组件、样式或页面..." : "Search components, styles, pages..."}
    />
  );
}
