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
import {
  COMPONENT_CATALOG_INDEX,
  COMPONENT_INDEX_CATEGORIES,
  getCatalogKind,
  getComponentIndexCategory,
  getPatternCategory,
} from "@/components/docs/catalog-index";
import { copyTextWithFallback } from "@/components/system/system-stage-primitives";
import { formatTopicIndex, SYSTEM_GROUPS, SYSTEM_TOPICS } from "@/components/system/system-topics";
import { getSiteMessages, pickLocalized, useLocaleCopy } from "@/lib/i18n";
import {
  getLocalizedAboutRoute,
  getLocalizedAiRoute,
  getLocalizedComparisonsGenuiRoute,
  getLocalizedComparisonsRoute,
  getLocalizedComponentsRoute,
  getLocalizedHomeRoute,
  getLocalizedPatternsRoute,
  getLocalizedShowcaseRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import {
  OPEN_COMMAND_EVENT,
  OPEN_FONT_STUDIO_EVENT,
  OPEN_THEME_STUDIO_EVENT,
} from "@/lib/studio-events";
import {
  getComponentIndexCategoryLabel,
  getPatternCategoryLabel,
  getSystemGroupLabel,
  getSystemTopicTitle,
} from "@/lib/taxonomy";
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
  const messages = getSiteMessages(locale);
  const tComponentsMeta = useLocaleCopy("components-meta", locale);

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
      COMPONENT_INDEX_CATEGORIES.map((c) => [c.id, getComponentIndexCategoryLabel(c.id, locale)])
    );
    const systemGroupLabelById = new Map(
      SYSTEM_GROUPS.map((g) => [g.id, getSystemGroupLabel(g.id, locale)])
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
        id: "page-system",
        group: pagesGroup,
        label: messages.commandMenu.designSystem,
        hint: `/${locale}/guidelines`,
        keywords: [
          "guidelines",
          "system",
          "design system",
          "hig",
          "tokens",
          "patterns",
          "规范",
          "设计规范",
          "指南",
          "系统",
          "设计系统",
          "ガイドライン",
          "デザインシステム",
        ],
        onSelect: () => navigateHref(getLocalizedSystemRoute(locale)),
      },
      {
        id: "page-components",
        group: pagesGroup,
        label: messages.commandMenu.allComponents,
        hint: `/${locale}/components`,
        keywords: ["ui", "components", "catalog", "gallery", "组件", "组件库", "コンポーネント"],
        onSelect: () => navigateHref(getLocalizedComponentsRoute(locale)),
      },
      {
        id: "page-patterns",
        group: pagesGroup,
        label: messages.commandMenu.patterns,
        hint: `/${locale}/patterns`,
        keywords: [
          "patterns",
          "scenes",
          "blocks",
          "templates",
          "workflows",
          "范例",
          "範例",
          "场景",
          "模板",
          "组合件",
          "区块",
          "パターン",
        ],
        onSelect: () => navigateHref(getLocalizedPatternsRoute(locale)),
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
          "review",
          "critic",
          "habits",
          "claude",
          "cursor",
          "codex",
          "mcp",
          "llms",
          "registry",
          "audit",
          "rules",
          "智能体",
          "审界面",
          "挑毛病",
          "常识",
          "检查",
        ],
        onSelect: () => navigateHref(getLocalizedAiRoute(locale)),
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
        id: "page-comparisons",
        group: pagesGroup,
        label: pickLocalized(locale, {
          en: "Comparisons (Design Systems & GenUI)",
          zh: "客观横向对比（设计系统 & GenUI）",
          "zh-tw": "客觀橫向比較（設計系統 & GenUI）",
          ja: "客観比較（デザインシステム & GenUI）",
          ko: "객관적 비교 (디자인 시스템 & GenUI)",
          fr: "Comparatifs (Design Systems et GenUI)",
          de: "Vergleich (Designsysteme & GenUI)",
          es: "Comparativa (Sistemas de diseño y GenUI)",
          pt: "Comparativo (Design Systems e GenUI)",
          ar: "المقارنة الموضوعية (أنظمة التصميم وGenUI)",
        }),
        hint: `/${locale}/comparisons`,
        keywords: [
          "compare",
          "comparisons",
          "vs",
          "shadcn",
          "base-ui",
          "radix",
          "oil-ui",
          "impeccable",
          "alternative",
          "design system",
          "对比",
          "比較",
          "竞品",
          "选型",
          "비교",
          "comparatif",
          "vergleich",
          "comparativa",
          "comparativo",
          "مقارنة",
        ],
        onSelect: () => navigateHref(getLocalizedComparisonsRoute(locale)),
      },
      {
        id: "page-comparisons-genui",
        group: pagesGroup,
        label: pickLocalized(locale, {
          en: "GenUI Runtime Comparisons (OpenUI / A2UI / AG-UI)",
          zh: "GenUI 运行时对比（OpenUI / A2UI / AG-UI）",
          "zh-tw": "GenUI 執行環境比較（OpenUI / A2UI / AG-UI）",
          ja: "GenUI ランタイム比較（OpenUI / A2UI / AG-UI）",
          ko: "GenUI 런타임 비교 (OpenUI / A2UI / AG-UI)",
          fr: "Comparatif des runtimes GenUI (OpenUI / A2UI / AG-UI)",
          de: "GenUI-Runtime-Vergleich (OpenUI / A2UI / AG-UI)",
          es: "Comparativa de runtimes GenUI (OpenUI / A2UI / AG-UI)",
          pt: "Comparativo de runtimes GenUI (OpenUI / A2UI / AG-UI)",
          ar: "مقارنة بيئات تشغيل GenUI ‏(OpenUI / A2UI / AG-UI)",
        }),
        hint: `/${locale}/comparisons/genui`,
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
          "比較",
          "生成式",
        ],
        onSelect: () => navigateHref(getLocalizedComparisonsGenuiRoute(locale)),
      },
      {
        id: "page-about",
        group: pagesGroup,
        label: messages.nav.about,
        hint: `/${locale}/about`,
        keywords: [
          "about",
          "endpoints",
          "mcp",
          "llms",
          "registry",
          "mit",
          "关于",
          "關於",
          "概要",
          "소개",
          "à propos",
          "über",
          "acerca",
          "sobre",
          "حول",
        ],
        onSelect: () => navigateHref(getLocalizedAboutRoute(locale)),
      },
    ];

    const systemItems: ToneCommandItem[] = SYSTEM_TOPICS.map((topic) => {
      const groupLabel = systemGroupLabelById.get(topic.group) ?? topic.group;
      const localizedTitle = getSystemTopicTitle(topic.slug, locale, topic.titleZh, topic.titleEn);
      return {
        id: `system-${topic.slug}`,
        group: `${messages.commandMenu.systemGroupPrefix} · ${groupLabel}`,
        label: localizedTitle,
        hint: `/guidelines/${topic.slug}`,
        keywords: [
          topic.slug,
          topic.titleZh,
          topic.titleEn,
          localizedTitle,
          formatTopicIndex(topic.order),
          ...topic.keywords,
        ],
        onSelect: () => navigateHref(`/${locale}/guidelines/${topic.slug}`),
      };
    });

    const componentItems: ToneCommandItem[] = COMPONENT_CATALOG_INDEX.map((entry) => {
      const kind = getCatalogKind(entry);
      const compCat = getComponentIndexCategory(entry);
      const patCat = getPatternCategory(entry);
      const catLabel =
        kind === "pattern" && patCat
          ? getPatternCategoryLabel(patCat, locale)
          : compCat
            ? (categoryLabelById.get(compCat) ?? compCat)
            : entry.category;
      const groupPrefix =
        kind === "pattern" ? messages.nav.patterns : messages.commandMenu.componentsGroupPrefix;
      const localizedName = tComponentsMeta(entry.nameZh, entry.name);
      return {
        id: `comp-${entry.slug}`,
        group: `${groupPrefix} · ${catLabel}`,
        label: localizedName,
        hint: entry.exportName,
        keywords: [entry.slug, entry.name, entry.nameZh, localizedName, ...entry.keywords],
        onSelect: () =>
          navigateHref(
            `/${locale}/${kind === "pattern" ? "patterns" : "components"}/${entry.slug}`
          ),
      };
    });

    const actionItems: ToneCommandItem[] = [
      {
        id: "action-toggle-mode",
        group: actionsGroup,
        label:
          mode === "dark" ? messages.commandMenu.switchToLight : messages.commandMenu.switchToDark,
        keywords: [
          "theme",
          "dark",
          "light",
          "浅色",
          "深色",
          "淺色",
          "暗色",
          "ライト",
          "ダーク",
          "라이트",
          "다크",
          "clair",
          "sombre",
          "hell",
          "dunkel",
          "claro",
          "oscuro",
          "escuro",
          "فاتح",
          "داكن",
        ],
        onSelect: toggleMode,
      },
      {
        id: "action-open-theme-studio",
        group: actionsGroup,
        label: pickLocalized(locale, {
          en: "Open Theme Studio",
          zh: "打开主题定制面板",
          "zh-tw": "開啟主題自訂面板",
          ja: "テーマスタジオを開く",
          ko: "테마 스튜디오 열기",
          fr: "Ouvrir le studio de thème",
          de: "Theme-Studio öffnen",
          es: "Abrir estudio de temas",
          pt: "Abrir estúdio de temas",
          ar: "فتح استوديو السمات",
        }),
        hint: "⌘⇧,",
        keywords: [
          "theme",
          "studio",
          "palette",
          "accent",
          "color",
          "radius",
          "density",
          "主题",
          "配色",
          "强调色",
          "圆角",
          "密度",
          "テーマ",
          "테마",
        ],
        onSelect: () => {
          if (typeof window !== "undefined") {
            window.dispatchEvent(new CustomEvent(OPEN_THEME_STUDIO_EVENT));
          }
        },
      },
      {
        id: "action-open-font-studio",
        group: actionsGroup,
        label: pickLocalized(locale, {
          en: "Open Font & Typography settings",
          zh: "打开字体与排版设置",
          "zh-tw": "開啟字體與排版設定",
          ja: "フォントとタイポグラフィ設定を開く",
          ko: "글꼴 및 타이포그래피 설정 열기",
          fr: "Ouvrir les réglages de typographie",
          de: "Schrift- & Typografie-Einstellungen öffnen",
          es: "Abrir ajustes de tipografía",
          pt: "Abrir ajustes de tipografia",
          ar: "فتح إعدادات الخطوط والطباعة",
        }),
        keywords: [
          "font",
          "typography",
          "misans",
          "harmony",
          "oppo",
          "size",
          "weight",
          "字体",
          "排版",
          "字号",
          "字重",
          "フォント",
          "글꼴",
        ],
        onSelect: () => {
          if (typeof window !== "undefined") {
            window.dispatchEvent(new CustomEvent(OPEN_FONT_STUDIO_EVENT));
          }
        },
      },
      {
        id: "action-copy-page-link",
        group: actionsGroup,
        label: pickLocalized(locale, {
          en: "Copy current page link",
          zh: "复制当前页面链接",
          "zh-tw": "複製目前頁面連結",
          ja: "現在のページリンクをコピー",
          ko: "현재 페이지 링크 복사",
          fr: "Copier le lien de la page",
          de: "Seitenlink kopieren",
          es: "Copiar enlace de la página",
          pt: "Copiar link da página",
          ar: "نسخ رابط الصفحة الحالية",
        }),
        keywords: [
          "copy",
          "link",
          "url",
          "share",
          "permalink",
          "复制",
          "链接",
          "分享",
          "コピー",
          "복사",
        ],
        onSelect: () => {
          if (typeof window !== "undefined") {
            void copyTextWithFallback(window.location.href);
          }
        },
      },
      {
        id: "action-copy-skill-url",
        group: actionsGroup,
        label: pickLocalized(locale, {
          en: "Copy SKILL.md URL",
          zh: "复制 SKILL.md 地址",
          "zh-tw": "複製 SKILL.md 網址",
          ja: "SKILL.md の URL をコピー",
          ko: "SKILL.md URL 복사",
          fr: "Copier l'URL de SKILL.md",
          de: "SKILL.md-URL kopieren",
          es: "Copiar URL de SKILL.md",
          pt: "Copiar URL de SKILL.md",
          ar: "نسخ رابط SKILL.md",
        }),
        hint: "/packs/tone/SKILL.md",
        keywords: ["skill", "skill.md", "copy", "agent", "prompt", "url", "复制", "技能", "规范"],
        onSelect: () => {
          if (typeof window !== "undefined") {
            void copyTextWithFallback(`${window.location.origin}/packs/tone/SKILL.md`);
          }
        },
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
          "語言",
          "言語",
          "언어",
          "langue",
          "sprache",
          "idioma",
          "اللغة",
          meta.code,
          meta.isoCode,
          meta.nativeName,
          ...meta.keywords,
        ],
        onSelect: () => {
          if (meta.code !== locale && isActiveSiteLocale(meta.code)) {
            setLocale(meta.code);
          }
        },
      };
    });

    return [...baseItems, ...systemItems, ...componentItems, ...actionItems, ...languageItems];
  }, [locale, messages, mode, navigateHref, setLocale, tComponentsMeta, toggleMode]);

  return (
    <ToneCommandDialog
      open={open}
      onClose={() => setOpen(false)}
      items={items}
      locale={locale}
      triggerSource={triggerSource}
      placeholder={messages.commandMenu.placeholder}
      className="border border-[var(--tone-border)] bg-[var(--tone-bg-popover)] shadow-[var(--tone-shadow-popover)] dark:border-[var(--tone-border-strong)]"
    />
  );
}
