import { ToneGlassSurfaceProvider } from "@registry/systems/brands/tone/modules/glass";
import {
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useModalStack,
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneColorPicker } from "@registry/systems/brands/tone/modules/ui/color-picker";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import {
  deriveToneOklchTheme,
  findPaletteFamilyForPreset,
  resolveToneFontPreset,
  TONE_ALL_ACCENT_PRESETS,
  TONE_BRAND_HOUSE,
  TONE_CANVAS_PRESETS,
  TONE_FONT_PRESETS,
  TONE_PALETTE_FAMILIES,
  TONE_RADIUS_PRESETS,
  TONE_THEME_ARCHETYPES,
  type Locale,
  type ToneAccentPreset,
  type ToneCanvasId,
  type ToneDensityId,
  type ToneFontPreset,
  type ToneFontSizeId,
  type ToneFontWeightId,
  type TonePaletteFamilyId,
  type ToneRadiusId,
} from "@tonenote/core";
import {
  clampRgb,
  converter as culoriConverter,
  formatHex as culoriFormatHex,
  parse as culoriParse,
} from "culori";
import {
  AlertTriangle,
  Check,
  Copy,
  Cpu,
  Dices,
  Link2,
  RotateCcw,
  Terminal,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { CLOSE_STUDIO_PANELS_EVENT } from "@/components/language-switcher";
import { computeAnchoredRight } from "@/lib/floating-anchor";
import { getSiteMessages, pickLocalized } from "@/lib/i18n";
import { OPEN_FONT_STUDIO_EVENT, OPEN_THEME_STUDIO_EVENT } from "@/lib/studio-events";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";
import {
  DEFAULT_TONE_THEME_CONFIG,
  preloadFontPresetStylesheets,
  useGallery,
} from "@/state/gallery-store";

export type StudioPanelKind = "color" | "font" | "shape";
export { OPEN_FONT_STUDIO_EVENT, OPEN_THEME_STUDIO_EVENT };

export function dispatchOpenThemeStudio() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_THEME_STUDIO_EVENT));
  }
}

export function dispatchOpenFontStudio() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_FONT_STUDIO_EVENT));
  }
}

const FAMILY_SHORT_LABELS: Record<TonePaletteFamilyId, string> = {
  radix: "Radix",
  apple: "Apple",
  tailwind: "TW",
  "open-color": "Open",
  geist: "Geist",
  primer: "Primer",
};

type Localized10 = Readonly<Record<Locale, string>>;

const ARCHETYPE_LABELS: Record<string, Localized10> = {
  tone: {
    en: "Tone",
    zh: "基准",
    "zh-tw": "基準",
    ja: "標準",
    ko: "기준",
    fr: "Tone",
    de: "Tone",
    es: "Tone",
    pt: "Tone",
    ar: "قياسي",
  },
  swiss: {
    en: "Swiss",
    zh: "工程",
    "zh-tw": "工程",
    ja: "スイス",
    ko: "스위스",
    fr: "Suisse",
    de: "Swiss",
    es: "Suizo",
    pt: "Suíço",
    ar: "هندسي",
  },
  editorial: {
    en: "Editorial",
    zh: "阅读",
    "zh-tw": "閱讀",
    ja: "読書",
    ko: "읽기",
    fr: "Éditorial",
    de: "Editorial",
    es: "Editorial",
    pt: "Editorial",
    ar: "تحريري",
  },
  crisp: {
    en: "Accessible",
    zh: "清晰",
    "zh-tw": "清晰",
    ja: "高視認",
    ko: "고시인성",
    fr: "Lisible",
    de: "Klar",
    es: "Legible",
    pt: "Legível",
    ar: "واضح",
  },
};

const CANVAS_LABELS: Record<ToneCanvasId, Localized10> = {
  neutral: {
    en: "Pure",
    zh: "纯白",
    "zh-tw": "純白",
    ja: "純白",
    ko: "퓨어",
    fr: "Pur",
    de: "Rein",
    es: "Puro",
    pt: "Puro",
    ar: "نقي",
  },
  sand: {
    en: "Sand",
    zh: "暖沙",
    "zh-tw": "暖沙",
    ja: "サンド",
    ko: "샌드",
    fr: "Sable",
    de: "Sand",
    es: "Arena",
    pt: "Areia",
    ar: "رملي",
  },
  slate: {
    en: "Slate",
    zh: "冷石",
    "zh-tw": "冷石",
    ja: "スレート",
    ko: "슬레이트",
    fr: "Ardoise",
    de: "Schiefer",
    es: "Pizarra",
    pt: "Ardósia",
    ar: "أردوازي",
  },
  paper: {
    en: "Paper",
    zh: "宣纸",
    "zh-tw": "宣紙",
    ja: "和紙",
    ko: "페이퍼",
    fr: "Papier",
    de: "Papier",
    es: "Papel",
    pt: "Papel",
    ar: "ورقي",
  },
};

const FONT_PRESET_LABELS: Record<string, Localized10> = {
  misans: {
    en: "MiSans VF",
    zh: "小米 MiSans",
    "zh-tw": "小米 MiSans",
    ja: "MiSans VF",
    ko: "MiSans VF",
    fr: "MiSans VF",
    de: "MiSans VF",
    es: "MiSans VF",
    pt: "MiSans VF",
    ar: "MiSans VF",
  },
  harmony: {
    en: "HarmonyOS",
    zh: "华为鸿蒙",
    "zh-tw": "華為鴻蒙",
    ja: "HarmonyOS",
    ko: "HarmonyOS",
    fr: "HarmonyOS",
    de: "HarmonyOS",
    es: "HarmonyOS",
    pt: "HarmonyOS",
    ar: "HarmonyOS",
  },
  oppo: {
    en: "OPPO Sans",
    zh: "OPPO Sans",
    "zh-tw": "OPPO Sans",
    ja: "OPPO Sans",
    ko: "OPPO Sans",
    fr: "OPPO Sans",
    de: "OPPO Sans",
    es: "OPPO Sans",
    pt: "OPPO Sans",
    ar: "OPPO Sans",
  },
  system: {
    en: "System Native",
    zh: "系统原生",
    "zh-tw": "系統原生",
    ja: "システム標準",
    ko: "시스템 기본",
    fr: "Système natif",
    de: "Systemschrift",
    es: "Nativa del sistema",
    pt: "Nativa do sistema",
    ar: "خط النظام الأصلي",
  },
};

const ACCENT_COLOR_LABELS: Record<string, Localized10> = {
  Graphite: {
    en: "Graphite",
    zh: "石墨",
    "zh-tw": "石墨",
    ja: "グラファイト",
    ko: "그래파이트",
    fr: "Graphite",
    de: "Graphit",
    es: "Grafito",
    pt: "Grafite",
    ar: "غرافيت",
  },
  Tomato: {
    en: "Tomato",
    zh: "赤陶",
    "zh-tw": "赤陶",
    ja: "トマト",
    ko: "토마토",
    fr: "Tomate",
    de: "Tomate",
    es: "Tomate",
    pt: "Tomate",
    ar: "طماطمي",
  },
  Blue: {
    en: "Blue",
    zh: "蔚蓝",
    "zh-tw": "蔚藍",
    ja: "ブルー",
    ko: "블루",
    fr: "Bleu",
    de: "Blau",
    es: "Azul",
    pt: "Azul",
    ar: "أزرق",
  },
  Jade: {
    en: "Jade",
    zh: "青松",
    "zh-tw": "翡翠綠",
    ja: "ジェイド",
    ko: "제이드",
    fr: "Jade",
    de: "Jade",
    es: "Jade",
    pt: "Jade",
    ar: "يشمي",
  },
  Iris: {
    en: "Iris",
    zh: "鸢尾",
    "zh-tw": "鳶尾紫",
    ja: "アイリス",
    ko: "아이리스",
    fr: "Iris",
    de: "Iris",
    es: "Iris",
    pt: "Íris",
    ar: "سوسني",
  },
  Red: {
    en: "Red",
    zh: "朱砂",
    "zh-tw": "朱紅",
    ja: "レッド",
    ko: "레드",
    fr: "Rouge",
    de: "Rot",
    es: "Rojo",
    pt: "Vermelho",
    ar: "أحمر",
  },
  Ruby: {
    en: "Ruby",
    zh: "红宝石",
    "zh-tw": "紅寶石",
    ja: "ルビー",
    ko: "루비",
    fr: "Rubis",
    de: "Rubin",
    es: "Rubí",
    pt: "Rubi",
    ar: "ياقوتي",
  },
  Crimson: {
    en: "Crimson",
    zh: "绯红",
    "zh-tw": "緋紅",
    ja: "クリムゾン",
    ko: "크림슨",
    fr: "Cramoisi",
    de: "Karmesin",
    es: "Carmesí",
    pt: "Carmesim",
    ar: "قرمزي",
  },
  Pink: {
    en: "Pink",
    zh: "蔷薇",
    "zh-tw": "粉紅",
    ja: "ピンク",
    ko: "핑크",
    fr: "Rose",
    de: "Pink",
    es: "Rosa",
    pt: "Rosa",
    ar: "وردي",
  },
  Plum: {
    en: "Plum",
    zh: "梅紫",
    "zh-tw": "梅紫",
    ja: "プラム",
    ko: "플럼",
    fr: "Prune",
    de: "Pflaume",
    es: "Ciruela",
    pt: "Ameixa",
    ar: "برقوقي",
  },
  Purple: {
    en: "Purple",
    zh: "紫藤",
    "zh-tw": "紫色",
    ja: "パープル",
    ko: "퍼플",
    fr: "Violet",
    de: "Violett",
    es: "Púrpura",
    pt: "Roxo",
    ar: "أرجواني",
  },
  Violet: {
    en: "Violet",
    zh: "紫罗兰",
    "zh-tw": "紫羅蘭",
    ja: "バイオレット",
    ko: "바이올렛",
    fr: "Violette",
    de: "Veilchen",
    es: "Violeta",
    pt: "Violeta",
    ar: "بنفسجي",
  },
  Indigo: {
    en: "Indigo",
    zh: "靛蓝",
    "zh-tw": "靛藍",
    ja: "インディゴ",
    ko: "인디고",
    fr: "Indigo",
    de: "Indigo",
    es: "Índigo",
    pt: "Índigo",
    ar: "نيلي",
  },
  Cyan: {
    en: "Cyan",
    zh: "海青",
    "zh-tw": "青色",
    ja: "シアン",
    ko: "시안",
    fr: "Cyan",
    de: "Cyan",
    es: "Cian",
    pt: "Ciano",
    ar: "سماوي داكن",
  },
  Teal: {
    en: "Teal",
    zh: "青碧",
    "zh-tw": "藍綠",
    ja: "ティール",
    ko: "틸",
    fr: "Sarcelle",
    de: "Petrol",
    es: "Verde azulado",
    pt: "Verde-azulado",
    ar: "أزرق مخضر",
  },
  Green: {
    en: "Green",
    zh: "森绿",
    "zh-tw": "綠色",
    ja: "グリーン",
    ko: "그린",
    fr: "Vert",
    de: "Grün",
    es: "Verde",
    pt: "Verde",
    ar: "أخضر",
  },
  Grass: {
    en: "Grass",
    zh: "草绿",
    "zh-tw": "草綠",
    ja: "グラス",
    ko: "그래스",
    fr: "Prairie",
    de: "Grasgrün",
    es: "Hierba",
    pt: "Grama",
    ar: "عشبي",
  },
  Orange: {
    en: "Orange",
    zh: "暖橙",
    "zh-tw": "暖橙",
    ja: "オレンジ",
    ko: "오렌지",
    fr: "Orange",
    de: "Orange",
    es: "Naranja",
    pt: "Laranja",
    ar: "برتقالي",
  },
  Amber: {
    en: "Amber",
    zh: "琥珀",
    "zh-tw": "琥珀",
    ja: "アンバー",
    ko: "앰버",
    fr: "Ambre",
    de: "Bernstein",
    es: "Ámbar",
    pt: "Âmbar",
    ar: "كهرماني",
  },
  Brown: {
    en: "Brown",
    zh: "焦糖",
    "zh-tw": "棕褐",
    ja: "ブラウン",
    ko: "브라운",
    fr: "Marron",
    de: "Braun",
    es: "Marrón",
    pt: "Marrom",
    ar: "بني",
  },
  Bronze: {
    en: "Bronze",
    zh: "古铜",
    "zh-tw": "古銅",
    ja: "ブロンズ",
    ko: "브론즈",
    fr: "Bronze",
    de: "Bronze",
    es: "Bronce",
    pt: "Bronze",
    ar: "برونزي",
  },
  Mint: {
    en: "Mint",
    zh: "薄荷",
    "zh-tw": "薄荷",
    ja: "ミント",
    ko: "민트",
    fr: "Menthe",
    de: "Minze",
    es: "Menta",
    pt: "Menta",
    ar: "نعناعي",
  },
  Yellow: {
    en: "Yellow",
    zh: "系统黄",
    "zh-tw": "亮黃",
    ja: "イエロー",
    ko: "옐로",
    fr: "Jaune",
    de: "Gelb",
    es: "Amarillo",
    pt: "Amarelo",
    ar: "أصفر",
  },
  Lime: {
    en: "Lime",
    zh: "青柠",
    "zh-tw": "萊姆綠",
    ja: "ライム",
    ko: "라임",
    fr: "Citron vert",
    de: "Limette",
    es: "Lima",
    pt: "Lima",
    ar: "ليموني",
  },
  Emerald: {
    en: "Emerald",
    zh: "祖母绿",
    "zh-tw": "祖母綠",
    ja: "エメラルド",
    ko: "에메랄드",
    fr: "Émeraude",
    de: "Smaragd",
    es: "Esmeralda",
    pt: "Esmeralda",
    ar: "زمردي",
  },
  Sky: {
    en: "Sky",
    zh: "天蓝",
    "zh-tw": "天藍",
    ja: "スカイ",
    ko: "스카이",
    fr: "Ciel",
    de: "Himmelblau",
    es: "Cielo",
    pt: "Céu",
    ar: "سماوي",
  },
  Fuchsia: {
    en: "Fuchsia",
    zh: "品红",
    "zh-tw": "洋紅",
    ja: "フューシャ",
    ko: "푸시아",
    fr: "Fuchsia",
    de: "Fuchsia",
    es: "Fucsia",
    pt: "Fúcsia",
    ar: "فوشي",
  },
  Rose: {
    en: "Rose",
    zh: "玫瑰",
    "zh-tw": "玫瑰紅",
    ja: "ローズ",
    ko: "로즈",
    fr: "Rosée",
    de: "Rosé",
    es: "Rosado",
    pt: "Rosê",
    ar: "وردي داكن",
  },
  Dark: {
    en: "Dark",
    zh: "炭黑",
    "zh-tw": "炭黑",
    ja: "ダーク",
    ko: "다크",
    fr: "Sombre",
    de: "Dunkel",
    es: "Oscuro",
    pt: "Escuro",
    ar: "داكن",
  },
  Grape: {
    en: "Grape",
    zh: "葡萄紫",
    "zh-tw": "葡萄紫",
    ja: "グレープ",
    ko: "그레이프",
    fr: "Raisin",
    de: "Traube",
    es: "Uva",
    pt: "Uva",
    ar: "عنبي",
  },
  Mono: {
    en: "Mono",
    zh: "极简黑",
    "zh-tw": "極簡黑",
    ja: "モノ",
    ko: "모노",
    fr: "Mono",
    de: "Mono",
    es: "Mono",
    pt: "Mono",
    ar: "أحادي",
  },
  Neutral: {
    en: "Neutral",
    zh: "墨黑",
    "zh-tw": "墨黑",
    ja: "ニュートラル",
    ko: "뉴트럴",
    fr: "Neutre",
    de: "Neutral",
    es: "Neutro",
    pt: "Neutro",
    ar: "محايد",
  },
  Coral: {
    en: "Coral",
    zh: "珊瑚红",
    "zh-tw": "珊瑚紅",
    ja: "コーラル",
    ko: "코랄",
    fr: "Corail",
    de: "Koralle",
    es: "Coral",
    pt: "Coral",
    ar: "مرجاني",
  },
};

function getAccentPresetLabel(locale: Locale, preset: ToneAccentPreset): string {
  if (locale === "zh") return preset.labelZh;
  const localized = ACCENT_COLOR_LABELS[preset.labelEn];
  return localized ? pickLocalized(locale, localized) : preset.labelEn;
}

function getFontPresetLabel(locale: Locale, preset: ToneFontPreset): string {
  const localized = FONT_PRESET_LABELS[preset.id];
  return localized ? pickLocalized(locale, localized) : preset.labelEn;
}

/** Static `/r/tone/themes/<preset>.json` files shipped in pure-static builds (sand canvas + default typography/shape). */
const STATIC_THEME_PRESET_IDS = new Set([
  "obsidian",
  "terracotta",
  "cobalt",
  "forest",
  "indigo",
  "crimson",
]);

const RADIUS_GLYPH_PATHS: Record<ToneRadiusId, string> = {
  none: "M 3 13 V 3 H 13",
  sm: "M 3 13 V 5.5 Q 3 3 5.5 3 H 13",
  md: "M 3 13 V 8 Q 3 3 8 3 H 13",
  lg: "M 3 13 V 10.5 Q 3 3 10.5 3 H 13",
  full: "M 3 13 A 10 10 0 0 1 13 3",
};

function RadiusCornerGlyph({ id }: { id: ToneRadiusId }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0">
      <path
        d={RADIUS_GLYPH_PATHS[id]}
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const toCuloriRgb = culoriConverter("rgb");

function findVisibleStudioTrigger(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  const candidates = document.querySelectorAll<HTMLElement>("[data-theme-studio-trigger]");
  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) return el;
  }
  return null;
}

function computeStudioAnchoredRight(): number | null {
  const trigger = findVisibleStudioTrigger();
  return computeAnchoredRight(trigger, 368);
}

export function GlobalThemeStudio({
  defaultOpen = false,
  initialPanel = "color",
  panelRequest,
  onActivePanelChange,
}: {
  defaultOpen?: boolean;
  initialPanel?: StudioPanelKind;
  panelRequest?: { kind: StudioPanelKind; seq: number };
  onActivePanelChange?: (panel: StudioPanelKind | null) => void;
}) {
  const { locale, mode, themeConfig, derivedTheme, updateThemeConfig, previewThemeConfig } =
    useGallery();
  const messages = getSiteMessages(locale);
  const isDark = mode === "dark";

  const [activePanel, setActivePanel] = React.useState<StudioPanelKind | null>(() =>
    defaultOpen ? (panelRequest?.kind ?? initialPanel) : null
  );
  const [anchoredRight, setAnchoredRight] = React.useState<number | null>(() =>
    defaultOpen ? computeStudioAnchoredRight() : null
  );
  const [activeFamilyId, setActiveFamilyId] = React.useState<TonePaletteFamilyId>(() =>
    findPaletteFamilyForPreset(derivedTheme.presetId)
  );
  const [hoveredPreset, setHoveredPreset] = React.useState<ToneAccentPreset | null>(null);
  const [copiedType, setCopiedType] = React.useState<"css" | "cli" | "ai" | "link" | null>(null);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const hoverTimerRef = React.useRef<number | null>(null);
  const copyTimerRef = React.useRef<number | null>(null);
  const colorPickerRafRef = React.useRef<number | null>(null);
  const colorCommitTimerRef = React.useRef<number | null>(null);
  const pendingColorHexRef = React.useRef<string | null>(null);
  const lastHandledSeqRef = React.useRef<number>(panelRequest?.seq ?? 0);

  const isColorCustomized =
    themeConfig.accent !== DEFAULT_TONE_THEME_CONFIG.accent ||
    themeConfig.canvas !== DEFAULT_TONE_THEME_CONFIG.canvas;
  const isTypographyCustomized =
    themeConfig.font !== DEFAULT_TONE_THEME_CONFIG.font ||
    themeConfig.fontSize !== DEFAULT_TONE_THEME_CONFIG.fontSize ||
    themeConfig.fontWeight !== DEFAULT_TONE_THEME_CONFIG.fontWeight;
  const isShapeCustomized =
    themeConfig.radius !== DEFAULT_TONE_THEME_CONFIG.radius ||
    themeConfig.density !== DEFAULT_TONE_THEME_CONFIG.density;

  const activeFontPreset = resolveToneFontPreset(themeConfig.font);
  const activeRadiusPreset =
    TONE_RADIUS_PRESETS.find((r) => r.id === themeConfig.radius) ?? TONE_RADIUS_PRESETS[2]!;

  const radiusLabels: Record<ToneRadiusId, string> = {
    none: messages.themeStudio.radiusNone,
    sm: messages.themeStudio.radiusSm,
    md: messages.themeStudio.radiusMd,
    lg: messages.themeStudio.radiusLg,
    full: messages.themeStudio.radiusFull,
  };

  const densityLabels: Record<ToneDensityId, string> = {
    compact: messages.themeStudio.densityCompact,
    default: messages.themeStudio.densityDefault,
    spacious: messages.themeStudio.densitySpacious,
  };

  React.useEffect(() => {
    if (derivedTheme.presetId) {
      setActiveFamilyId(findPaletteFamilyForPreset(derivedTheme.presetId));
    }
  }, [derivedTheme.presetId]);

  // Preload all font stylesheets + native Latin specimen sheet whenever Typography tab opens.
  React.useEffect(() => {
    if (activePanel === "font") {
      preloadFontPresetStylesheets();
    }
  }, [activePanel]);

  // Keep panel right edge optically anchored under the header Theme Studio button.
  useIsomorphicLayoutEffect(() => {
    if (!activePanel) return;
    const syncPosition = () => setAnchoredRight(computeStudioAnchoredRight());
    syncPosition();
    window.addEventListener("resize", syncPosition, { passive: true });
    return () => window.removeEventListener("resize", syncPosition);
  }, [activePanel !== null]);

  // Notify AppShell so header trigger maintains declarative aria-expanded / data-open state.
  React.useEffect(() => {
    onActivePanelChange?.(activePanel);
    return () => {
      onActivePanelChange?.(null);
    };
  }, [activePanel, onActivePanelChange]);

  const clearHoverPreview = React.useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setHoveredPreset(null);
    previewThemeConfig(null);
  }, [previewThemeConfig]);

  const scheduleAccentPreview = React.useCallback((preset: ToneAccentPreset) => {
    setHoveredPreset(preset);
  }, []);

  React.useEffect(
    () => () => {
      if (hoverTimerRef.current !== null) window.clearTimeout(hoverTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (colorPickerRafRef.current !== null)
        window.cancelAnimationFrame(colorPickerRafRef.current);
      if (colorCommitTimerRef.current !== null) window.clearTimeout(colorCommitTimerRef.current);
    },
    []
  );

  const handleRandomize = React.useCallback(() => {
    clearHoverPreview();
    const pool = TONE_ALL_ACCENT_PRESETS;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) {
      updateThemeConfig({ accent: picked.id });
    }
  }, [clearHoverPreview, updateThemeConfig]);

  const closeStudio = React.useCallback(() => {
    const closingEl = panelRef.current;
    const shouldRestoreFocus =
      typeof document !== "undefined" && Boolean(closingEl?.contains(document.activeElement));
    clearHoverPreview();
    setActivePanel(null);
    if (shouldRestoreFocus) {
      window.requestAnimationFrame(() => {
        const visibleTrigger = findVisibleStudioTrigger();
        if (visibleTrigger) {
          visibleTrigger.focus();
          return;
        }
        const mobileMenuBtn = document.querySelector<HTMLElement>(
          'button[aria-controls="mobile-nav-drawer"]'
        );
        if (mobileMenuBtn) {
          const rect = mobileMenuBtn.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            mobileMenuBtn.focus();
          }
        }
      });
    }
  }, [clearHoverPreview]);

  const { zIndex: studioZIndex } = useModalStack(activePanel !== null, closeStudio, "floating");

  const activePanelRef = React.useRef(activePanel);
  activePanelRef.current = activePanel;
  const clearHoverPreviewRef = React.useRef(clearHoverPreview);
  clearHoverPreviewRef.current = clearHoverPreview;
  const handleRandomizeRef = React.useRef(handleRandomize);
  handleRandomizeRef.current = handleRandomize;

  React.useEffect(() => {
    if (!panelRequest || panelRequest.seq === lastHandledSeqRef.current) return;
    lastHandledSeqRef.current = panelRequest.seq;
    if (panelRequest.kind === "font") {
      preloadFontPresetStylesheets();
    }
    clearHoverPreviewRef.current();
    setActivePanel((prev) => {
      if (panelRequest.kind === "font") {
        return prev === "font" ? null : "font";
      }
      return prev !== null ? null : panelRequest.kind;
    });
  }, [panelRequest]);

  React.useEffect(() => {
    const handleToggleStudio = () => {
      clearHoverPreviewRef.current();
      setActivePanel((prev) => (prev !== null ? null : "color"));
    };
    const handleToggleFont = () => {
      preloadFontPresetStylesheets();
      clearHoverPreviewRef.current();
      setActivePanel((prev) => (prev === "font" ? null : "font"));
    };
    const handleCloseAll = () => {
      clearHoverPreviewRef.current();
      setActivePanel(null);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "t") {
        e.preventDefault();
        handleToggleStudio();
        return;
      }
      if (activePanelRef.current !== "color") return;
      if (
        e.key.toLowerCase() === "r" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        handleRandomizeRef.current();
      }
    };
    window.addEventListener(OPEN_THEME_STUDIO_EVENT, handleToggleStudio);
    window.addEventListener(OPEN_FONT_STUDIO_EVENT, handleToggleFont);
    window.addEventListener(CLOSE_STUDIO_PANELS_EVENT, handleCloseAll);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener(OPEN_THEME_STUDIO_EVENT, handleToggleStudio);
      window.removeEventListener(OPEN_FONT_STUDIO_EVENT, handleToggleFont);
      window.removeEventListener(CLOSE_STUDIO_PANELS_EVENT, handleCloseAll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close when clicking outside the floating popover (no full-screen dim overlay)
  React.useEffect(() => {
    if (!activePanel) return;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        panelRef.current?.contains(target) ||
        target.closest("[data-tone-studio-panel]") ||
        target.closest("[data-tone-portal-layer]")
      ) {
        return;
      }
      if (target.closest("[data-theme-studio-trigger]")) return;
      clearHoverPreview();
      setActivePanel(null);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [activePanel, clearHoverPreview]);

  const activeFamily = React.useMemo(
    () => TONE_PALETTE_FAMILIES.find((f) => f.id === activeFamilyId) ?? TONE_PALETTE_FAMILIES[0],
    [activeFamilyId]
  );

  const activePreset = React.useMemo(
    () =>
      derivedTheme.presetId
        ? (TONE_ALL_ACCENT_PRESETS.find((p) => p.id === derivedTheme.presetId) ?? null)
        : null,
    [derivedTheme.presetId]
  );

  const displayPreset = hoveredPreset ?? activePreset;
  const displayDerived = React.useMemo(
    () =>
      hoveredPreset
        ? deriveToneOklchTheme({
            accent: hoveredPreset.id,
            canvas: themeConfig.canvas,
            font: themeConfig.font,
            fontSize: themeConfig.fontSize,
            density: themeConfig.density,
            fontWeight: themeConfig.fontWeight,
            radius: themeConfig.radius,
          })
        : derivedTheme,
    [
      derivedTheme,
      hoveredPreset,
      themeConfig.canvas,
      themeConfig.density,
      themeConfig.font,
      themeConfig.fontSize,
      themeConfig.fontWeight,
      themeConfig.radius,
    ]
  );
  React.useEffect(() => {
    if (!hoveredPreset) return;
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    const timer = window.setTimeout(() => {
      hoverTimerRef.current = null;
      previewThemeConfig({ accent: hoveredPreset.id }, displayDerived);
    }, 45);
    hoverTimerRef.current = timer;
    return () => {
      window.clearTimeout(timer);
      if (hoverTimerRef.current === timer) {
        hoverTimerRef.current = null;
      }
    };
  }, [displayDerived, hoveredPreset, previewThemeConfig]);

  const displayInkWcag = isDark ? displayDerived.wcag.darkInk : displayDerived.wcag.lightInk;
  const displayInkLc = isDark ? displayDerived.apca.darkInkLc : displayDerived.apca.lightInkLc;
  const displayVars = isDark ? displayDerived.darkVars : displayDerived.lightVars;
  const collisionRole = displayDerived.semanticCollision;
  const collisionHint =
    collisionRole === "danger"
      ? pickLocalized(locale, {
          en: "Near danger red — pair error states with icons",
          zh: "品牌色和报错红太接近，错误提示建议同时加图标",
          "zh-tw": "品牌色與錯誤紅過於接近，錯誤提示建議搭配圖示",
          ja: "エラー用の赤に近い色相です — 警告表示にはアイコンを併用してください",
          ko: "오류 레드와 색상이 가깝습니다 — 오류 상태에 아이콘을 함께 표시하십시오",
          fr: "Proche du rouge d'erreur — associez une icône aux états d'erreur",
          de: "Nahe am Fehlerrot — Fehlerzustände mit Symbolen kombinieren",
          es: "Cercano al rojo de error — acompaña los estados de error con iconos",
          pt: "Próximo ao vermelho de erro — combine estados de erro com ícones",
          ar: "قريب من أحمر الأخطاء — يُنصح بإقران حالات الخطأ بأيقونات",
        })
      : collisionRole === "success"
        ? pickLocalized(locale, {
            en: "Near success green — distinguish states with icons",
            zh: "品牌色和成功绿太接近，状态提示建议加图标区分",
            "zh-tw": "品牌色與成功綠過於接近，狀態提示建議搭配圖示區分",
            ja: "成功用の緑に近い色相です — 状態表示はアイコンで区別してください",
            ko: "성공 그린과 색상이 가깝습니다 — 상태 표시를 아이콘으로 구분하십시오",
            fr: "Proche du vert de succès — distinguez les états par des icônes",
            de: "Nahe am Erfolgsgrün — Zustände mit Symbolen unterscheiden",
            es: "Cercano al verde de éxito — distingue los estados con iconos",
            pt: "Próximo ao verde de sucesso — diferencie estados com ícones",
            ar: "قريب من أخضر النجاح — ميّز الحالات باستخدام الأيقونات",
          })
        : collisionRole === "warning"
          ? pickLocalized(locale, {
              en: "Near warning amber — reinforce warning contrast",
              zh: "品牌色和警示黄太接近，告警框建议加深边框",
              "zh-tw": "品牌色與警示黃過於接近，警告框建議加強邊框對比",
              ja: "警告用のアンバーに近い色相です — 警告枠の境界コントラストを強めてください",
              ko: "경고 앰버와 색상이 가깝습니다 — 경고 테두리 대비를 강화하십시오",
              fr: "Proche de l'ambre d'alerte — renforcez le contraste des avertissements",
              de: "Nahe am Warn-Amber — Kontrast von Warnhinweisen verstärken",
              es: "Cercano al ámbar de alerta — refuerza el contraste de las advertencias",
              pt: "Próximo ao âmbar de alerta — reforce o contraste dos avisos",
              ar: "قريب من كهرماني التحذير — عزّز تباين إطارات التنبيه",
            })
          : null;

  const commitPendingColor = React.useCallback(() => {
    if (colorCommitTimerRef.current !== null) {
      window.clearTimeout(colorCommitTimerRef.current);
      colorCommitTimerRef.current = null;
    }
    const pending = pendingColorHexRef.current;
    if (pending && /^#[0-9a-f]{6}$/.test(pending)) {
      pendingColorHexRef.current = null;
      updateThemeConfig({ accent: pending });
    }
  }, [updateThemeConfig]);

  const handleColorPickerInput = React.useCallback(
    (raw: string) => {
      const parsed = culoriParse(raw.trim());
      const rgb = parsed ? clampRgb(toCuloriRgb(parsed)) : undefined;
      const normalized = rgb ? culoriFormatHex(rgb)?.toLowerCase() : undefined;
      if (!normalized || !/^#[0-9a-f]{6}$/.test(normalized)) return;
      pendingColorHexRef.current = normalized;
      if (colorPickerRafRef.current === null) {
        colorPickerRafRef.current = window.requestAnimationFrame(() => {
          colorPickerRafRef.current = null;
          if (pendingColorHexRef.current) {
            previewThemeConfig({ accent: pendingColorHexRef.current });
          }
        });
      }
      if (colorCommitTimerRef.current !== null) {
        window.clearTimeout(colorCommitTimerRef.current);
      }
      colorCommitTimerRef.current = window.setTimeout(commitPendingColor, 180);
    },
    [commitPendingColor, previewThemeConfig]
  );

  const buildCliCommand = React.useCallback(() => {
    const normalizedAccent = themeConfig.accent.trim().toLowerCase();
    const hasDefaultScaleAndShape =
      themeConfig.font === "misans" &&
      themeConfig.fontSize === "15" &&
      themeConfig.density === "default" &&
      themeConfig.fontWeight === "normal" &&
      themeConfig.radius === "md";
    if (
      STATIC_THEME_PRESET_IDS.has(normalizedAccent) &&
      themeConfig.canvas === "sand" &&
      hasDefaultScaleAndShape
    ) {
      return `npx shadcn@latest add "${TONE_BRAND_HOUSE.siteUrl}/r/tone/themes/${normalizedAccent}.json"`;
    }
    const extraFlags = [
      themeConfig.fontSize !== "15" ? `--size ${themeConfig.fontSize}` : "",
      themeConfig.density !== "default" ? `--density ${themeConfig.density}` : "",
      themeConfig.fontWeight !== "normal" ? `--weight ${themeConfig.fontWeight}` : "",
      themeConfig.radius !== "md" ? `--radius ${themeConfig.radius}` : "",
    ]
      .filter(Boolean)
      .join(" ");
    return `node ~/.agents/skills/tone-ui/scripts/tone.mjs theme --accent "${derivedTheme.accentHex}" --canvas ${themeConfig.canvas} --font ${themeConfig.font}${extraFlags ? ` ${extraFlags}` : ""} --out src/styles/tone-theme-override.css`;
  }, [derivedTheme.accentHex, themeConfig]);

  const handleCopy = async (kind: "css" | "cli" | "ai" | "link") => {
    let text = "";
    if (kind === "css") {
      text = derivedTheme.css;
    } else if (kind === "cli") {
      text = buildCliCommand();
    } else if (kind === "ai") {
      const cliCmd = buildCliCommand();
      text = [
        `Apply this Tone UI theme (7 dimensions):`,
        `- accent: ${themeConfig.accent} (${derivedTheme.accentHex.toUpperCase()})`,
        `- canvas: ${themeConfig.canvas}`,
        `- font: ${themeConfig.font}`,
        `- fontSize: ${themeConfig.fontSize}px`,
        `- density: ${themeConfig.density}`,
        `- fontWeight: ${themeConfig.fontWeight}`,
        `- radius: ${themeConfig.radius}`,
        `- mode: ${mode}`,
        ``,
        `Run:`,
        cliCmd,
      ].join("\n");
    } else if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("accent", themeConfig.accent);
      if (themeConfig.canvas !== "neutral") {
        url.searchParams.set("canvas", themeConfig.canvas);
      } else {
        url.searchParams.delete("canvas");
      }
      if (themeConfig.font !== "misans") {
        url.searchParams.set("font", themeConfig.font);
      } else {
        url.searchParams.delete("font");
      }
      if (themeConfig.fontSize !== "15") {
        url.searchParams.set("size", themeConfig.fontSize);
      } else {
        url.searchParams.delete("size");
      }
      if (themeConfig.density !== "default") {
        url.searchParams.set("density", themeConfig.density);
      } else {
        url.searchParams.delete("density");
      }
      if (themeConfig.fontWeight !== "normal") {
        url.searchParams.set("weight", themeConfig.fontWeight);
      } else {
        url.searchParams.delete("weight");
      }
      if (themeConfig.radius !== "md") {
        url.searchParams.set("radius", themeConfig.radius);
      } else {
        url.searchParams.delete("radius");
      }
      url.searchParams.set("mode", mode);
      text = url.toString();
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(kind);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        copyTimerRef.current = null;
        setCopiedType(null);
      }, 1500);
    } catch {
      // Ignore clipboard failures.
    }
  };

  const motionMode = useToneMotionMode();
  const panelTransition = useToneMotionTransition({
    ...TONE_SPRING_SNAPPY,
    opacity: TONE_ENTER_TRANSITION,
  });
  const panelExitTransition = useToneMotionTransition(TONE_EXIT_TRANSITION);
  const resetEnterTransition = useToneMotionTransition(TONE_ENTER_TRANSITION);
  const resetExitTransition = useToneMotionTransition(TONE_EXIT_TRANSITION);

  const iconBtnCls =
    "tone-focus tone-pressable tone-press-icon inline-flex size-6.5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] pointer-coarse:size-11 pointer-coarse:rounded-[var(--tone-radius-md)]";

  const anchoredStyle: React.CSSProperties =
    anchoredRight !== null
      ? { zIndex: studioZIndex, right: anchoredRight }
      : { zIndex: studioZIndex };

  const showReset =
    activePanel === "font"
      ? isTypographyCustomized
      : activePanel === "shape"
        ? isShapeCustomized
        : isColorCustomized;

  const resetLabel =
    activePanel === "font"
      ? messages.themeStudio.resetFont
      : activePanel === "shape"
        ? messages.themeStudio.resetShape
        : messages.themeStudio.resetColor;

  const handleResetActiveTab = () => {
    clearHoverPreview();
    if (activePanel === "font") {
      updateThemeConfig({
        font: DEFAULT_TONE_THEME_CONFIG.font,
        fontSize: DEFAULT_TONE_THEME_CONFIG.fontSize,
        fontWeight: DEFAULT_TONE_THEME_CONFIG.fontWeight,
      });
    } else if (activePanel === "shape") {
      updateThemeConfig({
        radius: DEFAULT_TONE_THEME_CONFIG.radius,
        density: DEFAULT_TONE_THEME_CONFIG.density,
      });
    } else {
      updateThemeConfig({
        accent: DEFAULT_TONE_THEME_CONFIG.accent,
        canvas: DEFAULT_TONE_THEME_CONFIG.canvas,
      });
    }
  };

  const fontSizeNum = Number(themeConfig.fontSize);
  const fontScalePct = Math.round((fontSizeNum / 15) * 100);

  return (
    <AnimatePresence>
      {activePanel !== null ? (
        <motion.div
          key="theme-studio"
          ref={panelRef}
          data-tone-studio-panel="theme"
          data-tone-studio-tab={activePanel}
          data-tone-studio-isolated="true"
          role="dialog"
          aria-modal="false"
          aria-label={messages.themeStudio.colorPanelAria}
          data-tone-glass-host=""
          data-tone-glass-surface="true"
          initial={motionMode === "normal" ? { opacity: 0, y: -6, scale: 0.98 } : { opacity: 0 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            motionMode === "normal"
              ? { opacity: 0, y: -6, scale: 0.98, transition: panelExitTransition }
              : { opacity: 0, transition: panelExitTransition }
          }
          transition={panelTransition}
          style={anchoredStyle}
          className="tone-no-print tone-glass-floating fixed top-[calc(70px+var(--tone-safe-top))] right-[max(1rem,var(--tone-safe-right))] flex max-h-[calc(100dvh-86px-var(--tone-safe-top)-var(--tone-safe-bottom))] w-[calc(100vw-32px)] max-w-[368px] origin-top flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] sm:right-[max(1.5rem,var(--tone-safe-right))] pointer-coarse:right-[max(0.75rem,var(--tone-safe-right))] pointer-coarse:w-[calc(100vw-24px)] pointer-coarse:max-w-[368px]"
        >
          <ToneGlassSurfaceProvider tier="floating">
            <div className="tone-scrollbar relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
              {/* Header · Live Context Readout + Quiet Utility Icons */}
              <div className="flex items-center justify-between gap-2 px-3.5 pt-3 pb-2 pointer-coarse:gap-1.5 pointer-coarse:px-2.5 pointer-coarse:pt-2 pointer-coarse:pb-1.5">
                {activePanel === "color" ? (
                  <div className="flex min-w-0 flex-1 items-center gap-2 pointer-coarse:gap-1.5">
                    <span
                      className="size-3 shrink-0 rounded-[4px] ring-1 ring-[var(--tone-border-strong)] transition-colors duration-[var(--tone-dur-micro)] ring-inset"
                      style={{ backgroundColor: displayVars["--tone-accent"] }}
                    />
                    <div className="flex max-w-full min-w-0 items-center gap-1">
                      <span className="truncate text-[14px] leading-tight font-medium tracking-[-0.01em] text-[var(--tone-ink)]">
                        {displayPreset
                          ? getAccentPresetLabel(locale, displayPreset)
                          : messages.themeStudio.customColor}
                      </span>
                      {collisionHint ? (
                        <span
                          title={collisionHint}
                          aria-label={collisionHint}
                          className="inline-flex shrink-0 items-center text-[var(--tone-warning-ink)]"
                        >
                          <AlertTriangle
                            className="size-3.5"
                            strokeWidth={1.5}
                            absoluteStrokeWidth
                          />
                        </span>
                      ) : null}
                    </div>
                  </div>
                ) : activePanel === "font" ? (
                  <div className="flex min-w-0 flex-1 items-center gap-1.5">
                    <span className="truncate text-[14px] leading-tight font-medium tracking-[-0.01em] text-[var(--tone-ink)]">
                      {getFontPresetLabel(locale, activeFontPreset)}
                    </span>
                    <span className="tone-tabular shrink-0 font-mono text-[12px] text-[var(--tone-ink-faint)]">
                      {themeConfig.fontSize}px
                    </span>
                  </div>
                ) : (
                  <div className="flex min-w-0 flex-1 items-center gap-1.5">
                    <span className="truncate text-[14px] leading-tight font-medium tracking-[-0.01em] text-[var(--tone-ink)]">
                      {radiusLabels[themeConfig.radius]}
                    </span>
                    <span className="shrink-0 text-[12px] text-[var(--tone-ink-faint)]">·</span>
                    <span className="truncate text-[13px] text-[var(--tone-ink-muted)]">
                      {densityLabels[themeConfig.density]}
                    </span>
                  </div>
                )}

                <div className="flex shrink-0 items-center gap-0.5 pointer-coarse:gap-0">
                  {activePanel === "color" ? (
                    <button
                      type="button"
                      onClick={handleRandomize}
                      aria-label={messages.themeStudio.randomizeAria}
                      title={messages.themeStudio.randomizeTitle}
                      className={iconBtnCls}
                    >
                      <Dices className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => void handleCopy("link")}
                    aria-label={messages.themeStudio.copyLinkAria}
                    title={messages.themeStudio.copyLinkTitle}
                    className={iconBtnCls}
                  >
                    <span aria-hidden="true" className="icon-swap">
                      <Link2
                        className="size-3.5"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType !== "link"}
                      />
                      <Check
                        className="size-3.5 text-[var(--tone-success)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType === "link"}
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {showReset ? (
                      <motion.button
                        key={`theme-studio-reset-${activePanel}`}
                        type="button"
                        initial={
                          motionMode === "normal" ? { opacity: 0, scale: 0.82 } : { opacity: 0 }
                        }
                        animate={{ opacity: 1, scale: 1, transition: resetEnterTransition }}
                        exit={
                          motionMode === "normal"
                            ? { opacity: 0, scale: 0.82, transition: resetExitTransition }
                            : { opacity: 0, transition: resetExitTransition }
                        }
                        onClick={handleResetActiveTab}
                        aria-label={resetLabel}
                        title={resetLabel}
                        className={iconBtnCls}
                      >
                        <RotateCcw className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                      </motion.button>
                    ) : null}
                  </AnimatePresence>
                  <button
                    type="button"
                    onClick={closeStudio}
                    aria-label={messages.actions.close}
                    className={iconBtnCls}
                  >
                    <X className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                  </button>
                </div>
              </div>

              {/* 1-Click 7-Dimension Brand Archetype Bar */}
              <div
                role="group"
                aria-label={messages.themeStudio.archetypesAria}
                className="grid grid-cols-4 gap-1 px-3.5 pb-2"
              >
                {TONE_THEME_ARCHETYPES.map((archetype) => {
                  const cfg = archetype.config;
                  const active =
                    themeConfig.accent === cfg.accent &&
                    themeConfig.canvas === cfg.canvas &&
                    themeConfig.font === cfg.font &&
                    themeConfig.fontSize === cfg.fontSize &&
                    themeConfig.density === cfg.density &&
                    themeConfig.fontWeight === cfg.fontWeight &&
                    themeConfig.radius === cfg.radius;
                  return (
                    <button
                      key={archetype.id}
                      type="button"
                      data-theme-archetype={archetype.id}
                      aria-pressed={active}
                      onClick={() => {
                        clearHoverPreview();
                        updateThemeConfig({ ...cfg });
                      }}
                      className={`tone-focus tone-pressable inline-flex h-7.5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] px-1.5 text-[12px] font-medium transition-colors duration-[var(--tone-dur-micro)] pointer-coarse:h-10 ${
                        active
                          ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] ring-1 ring-[var(--tone-border-control)]"
                          : "bg-[var(--tone-bg-subtle)]/70 text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      }`}
                    >
                      <span className="truncate">
                        {ARCHETYPE_LABELS[archetype.id]
                          ? pickLocalized(locale, ARCHETYPE_LABELS[archetype.id]!)
                          : archetype.labelEn}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Unified 3-Section Switcher · Color | Typography | Shape */}
              <div className="px-3.5 pb-2.5">
                <ToneSegmentedControl<StudioPanelKind>
                  ariaLabel={messages.themeStudio.tabsAria}
                  size="sm"
                  fullWidth
                  value={activePanel}
                  onChange={(next) => {
                    clearHoverPreview();
                    if (next === "font") {
                      preloadFontPresetStylesheets();
                    }
                    setActivePanel(next);
                  }}
                  options={[
                    { value: "color", label: messages.themeStudio.tabColor },
                    { value: "font", label: messages.themeStudio.tabTypography },
                    { value: "shape", label: messages.themeStudio.tabShape },
                  ]}
                />
              </div>

              {activePanel === "color" ? (
                <>
                  {/* Section 1 · 90% Neutral Canvas (4 Paper Swatch Chips) */}
                  <div className="border-t border-[var(--tone-border-subtle)] px-3.5 pt-2.5 pb-3">
                    <div className="mb-2 flex items-center justify-between text-[13px] font-medium text-[var(--tone-ink-muted)]">
                      <span>{messages.themeStudio.canvasHeading}</span>
                      <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-faint)]">
                        90%
                      </span>
                    </div>
                    <div
                      onMouseLeave={() => previewThemeConfig(null)}
                      className="grid grid-cols-4 gap-1.5"
                    >
                      {TONE_CANVAS_PRESETS.map((canvas) => {
                        const selected = themeConfig.canvas === canvas.id;
                        return (
                          <button
                            key={canvas.id}
                            type="button"
                            onClick={() => updateThemeConfig({ canvas: canvas.id })}
                            onMouseEnter={() => previewThemeConfig({ canvas: canvas.id })}
                            aria-pressed={selected}
                            className={`tone-focus tone-pressable inline-flex h-8.5 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] px-1.5 text-[13px] font-medium pointer-coarse:h-11 ${
                              selected
                                ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] ring-1 ring-[var(--tone-border-control)]"
                                : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                            }`}
                          >
                            <span
                              style={{
                                backgroundColor: isDark ? canvas.swatchDark : canvas.swatchLight,
                              }}
                              className="size-3 shrink-0 rounded-[4px] ring-1 ring-[var(--tone-border-strong)]"
                            />
                            <span className="truncate">
                              {pickLocalized(locale, CANVAS_LABELS[canvas.id])}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section 2 · 1% Accent (Liquid Droplet Family Switcher + Fixed 3-Row G² Swatch Matrix) */}
                  <div className="border-t border-[var(--tone-border-subtle)] px-3.5 pt-2.5 pb-3">
                    <ToneSegmentedControl<TonePaletteFamilyId>
                      ariaLabel={messages.themeStudio.colorSystemsAria}
                      size="sm"
                      fullWidth
                      value={activeFamily.id}
                      onChange={setActiveFamilyId}
                      className="mb-2.5 [&_button]:px-1.5"
                      options={TONE_PALETTE_FAMILIES.map((family) => ({
                        value: family.id,
                        label: FAMILY_SHORT_LABELS[family.id],
                      }))}
                    />

                    <div
                      onMouseLeave={clearHoverPreview}
                      className="grid min-h-[104px] grid-cols-7 place-items-center content-start gap-y-2 py-0.5 pointer-coarse:min-h-[128px]"
                    >
                      {activeFamily.presets.map((preset) => {
                        const tokens = isDark ? preset.calibrated.dark : preset.calibrated.light;
                        const active = derivedTheme.presetId === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              if (hoverTimerRef.current !== null) {
                                window.clearTimeout(hoverTimerRef.current);
                                hoverTimerRef.current = null;
                              }
                              setHoveredPreset(null);
                              updateThemeConfig({ accent: preset.id });
                            }}
                            onMouseEnter={() => scheduleAccentPreview(preset)}
                            onFocus={() => scheduleAccentPreview(preset)}
                            onBlur={clearHoverPreview}
                            aria-label={`${getAccentPresetLabel(locale, preset)} ${tokens.accent}`}
                            aria-pressed={active}
                            title={`${getAccentPresetLabel(locale, preset)} · ${tokens.accent.toUpperCase()}`}
                            style={{ backgroundColor: tokens.accent }}
                            className={`tone-focus relative flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] transition-transform duration-[var(--tone-dur-micro)] hover:scale-105 pointer-coarse:size-9 ${
                              active
                                ? "ring-[1.5px] ring-[var(--tone-ink)] ring-offset-2 ring-offset-[var(--tone-bg-surface)]"
                                : "ring-1 ring-[var(--tone-border-strong)] ring-inset"
                            }`}
                          >
                            {active ? (
                              <Check
                                className="size-3.5"
                                strokeWidth={2}
                                absoluteStrokeWidth
                                style={{ color: tokens.onAccent }}
                              />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              ) : activePanel === "font" ? (
                <>
                  {/* Typography Section 1 · Curated Bilingual Typeface Rows */}
                  <div
                    onMouseLeave={() => previewThemeConfig(null)}
                    className="flex flex-col gap-0.5 border-t border-[var(--tone-border-subtle)] px-2.5 py-2"
                  >
                    {TONE_FONT_PRESETS.map((preset) => {
                      const selected = themeConfig.font === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          data-font-preset={preset.id}
                          onClick={() => updateThemeConfig({ font: preset.id })}
                          onMouseEnter={() => previewThemeConfig({ font: preset.id })}
                          onFocus={() => previewThemeConfig({ font: preset.id })}
                          onBlur={() => previewThemeConfig(null)}
                          aria-pressed={selected}
                          style={{
                            fontFamily: preset.previewStack,
                            fontFeatureSettings: "normal",
                            letterSpacing: "0em",
                          }}
                          className={`tone-focus tone-pressable flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-md)] px-3 py-2 text-left transition-colors duration-[var(--tone-dur-micro)] pointer-coarse:min-h-12 ${
                            selected
                              ? "tone-nav-item-active"
                              : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                          }`}
                        >
                          <span className="min-w-0 truncate text-[14px] leading-snug font-medium text-[var(--tone-ink)]">
                            {getFontPresetLabel(locale, preset)}
                          </span>
                          <span className="flex shrink-0 items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className={`text-[14px] leading-snug font-normal whitespace-nowrap ${
                                selected
                                  ? "text-[var(--tone-ink-secondary)]"
                                  : "text-[var(--tone-ink-muted)]"
                              }`}
                            >
                              {messages.themeStudio.fontSpecimenSample}
                            </span>
                            <span
                              aria-hidden="true"
                              className="inline-flex size-4 shrink-0 items-center justify-center"
                            >
                              {selected ? (
                                <Check
                                  className="size-4 text-[var(--tone-ink)]"
                                  strokeWidth={1.75}
                                  absoluteStrokeWidth
                                />
                              ) : null}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Typography Section 2 · Continuous Optical Scale Slider (12–20px) + 3-Tier Weight */}
                  <div className="space-y-3 border-t border-[var(--tone-border-subtle)] px-3.5 py-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[13px]">
                        <span className="font-medium text-[var(--tone-ink-muted)]">
                          {messages.themeStudio.fontSizeHeading}
                        </span>
                        <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink)]">
                          {fontSizeNum}px · {fontScalePct}%
                        </span>
                      </div>
                      <div data-tone-font-size-slider="">
                        <ToneSlider
                          min={12}
                          max={20}
                          step={1}
                          value={fontSizeNum}
                          onValueChange={(next) => {
                            const clamped = Math.min(20, Math.max(12, Math.round(next)));
                            updateThemeConfig({ fontSize: String(clamped) as ToneFontSizeId });
                          }}
                          showValue={false}
                          showDragTooltip={false}
                          locale={locale}
                          aria-label={messages.themeStudio.fontSizeHeading}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="shrink-0 text-[13px] font-medium text-[var(--tone-ink-muted)]">
                        {messages.themeStudio.fontWeightHeading}
                      </span>
                      <div className="max-w-[248px] min-w-0 flex-1">
                        <ToneSegmentedControl<ToneFontWeightId>
                          ariaLabel={messages.themeStudio.fontWeightHeading}
                          size="sm"
                          fullWidth
                          className="[&_button]:px-1.5"
                          value={themeConfig.fontWeight}
                          onChange={(fontWeight) => updateThemeConfig({ fontWeight })}
                          options={[
                            { value: "light", label: messages.themeStudio.fontWeightLight },
                            { value: "normal", label: messages.themeStudio.fontWeightNormal },
                            { value: "bold", label: messages.themeStudio.fontWeightBold },
                          ]}
                        />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Shape Section 1 · 5-Tier Concentric Radius */}
                  <div className="border-t border-[var(--tone-border-subtle)] px-3.5 pt-2.5 pb-3">
                    <div className="mb-2 flex items-center justify-between text-[13px] font-medium text-[var(--tone-ink-muted)]">
                      <span>{messages.themeStudio.radiusHeading}</span>
                      <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-faint)]">
                        {activeRadiusPreset.md}
                      </span>
                    </div>
                    <div
                      onMouseLeave={() => previewThemeConfig(null)}
                      className="grid grid-cols-5 gap-1.5"
                    >
                      {TONE_RADIUS_PRESETS.map((preset) => {
                        const selected = themeConfig.radius === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            data-radius-preset={preset.id}
                            onClick={() => updateThemeConfig({ radius: preset.id })}
                            onMouseEnter={() => previewThemeConfig({ radius: preset.id })}
                            onFocus={() => previewThemeConfig({ radius: preset.id })}
                            onBlur={() => previewThemeConfig(null)}
                            aria-pressed={selected}
                            className={`tone-focus tone-pressable flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[var(--tone-radius-md)] px-1 py-1.5 text-[12px] font-medium transition-colors duration-[var(--tone-dur-micro)] pointer-coarse:min-h-[56px] ${
                              selected
                                ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] ring-1 ring-[var(--tone-border-control)]"
                                : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                            }`}
                          >
                            <RadiusCornerGlyph id={preset.id} />
                            <span className="max-w-full truncate leading-tight">
                              {radiusLabels[preset.id]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Shape Section 2 · 3-Tier Information Density */}
                  <div className="border-t border-[var(--tone-border-subtle)] px-3.5 py-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="shrink-0 text-[13px] font-medium text-[var(--tone-ink-muted)]">
                        {messages.themeStudio.densityHeading}
                      </span>
                      <div className="max-w-[248px] min-w-0 flex-1">
                        <ToneSegmentedControl<ToneDensityId>
                          ariaLabel={messages.themeStudio.densityHeading}
                          size="sm"
                          fullWidth
                          className="[&_button]:px-1.5"
                          value={themeConfig.density}
                          onChange={(density) => updateThemeConfig({ density })}
                          options={[
                            { value: "compact", label: messages.themeStudio.densityCompact },
                            { value: "default", label: messages.themeStudio.densityDefault },
                            { value: "spacious", label: messages.themeStudio.densitySpacious },
                          ]}
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Footer · Color Picker (Color Tab) + Unified 3-Way Export Bar (CSS | CLI | AI) */}
              <div className="space-y-2.5 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/35 px-3.5 py-3">
                {activePanel === "color" ? (
                  <div className="flex items-center gap-2">
                    <div className="min-w-0 flex-1">
                      <ToneColorPicker
                        size="sm"
                        value={derivedTheme.accentHex.toUpperCase()}
                        onChange={handleColorPickerInput}
                        defaultFormat="hex"
                        showAlpha={false}
                        showCopy={false}
                        swatches={[]}
                        locale={locale}
                        aria-label={messages.themeStudio.colorPicker}
                        className="min-w-0"
                      />
                    </div>
                    <span
                      title={`WCAG 2.1 ${displayInkWcag.grade} ${displayInkWcag.formatted} · APCA-W3 Lc ${displayInkLc}`}
                      className="tone-tabular inline-flex h-[var(--tone-control-h-sm)] shrink-0 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 font-mono text-[13px] text-[var(--tone-ink-muted)]"
                    >
                      {displayInkWcag.grade} {displayInkWcag.ratio.toFixed(1)}
                    </span>
                  </div>
                ) : null}

                <div className="grid grid-cols-3 gap-1.5">
                  <ToneButton
                    variant="secondary"
                    size="sm"
                    onClick={() => void handleCopy("css")}
                    aria-label={messages.themeStudio.copyCss}
                    title={messages.themeStudio.copyCssTitle}
                    className="w-full px-2"
                  >
                    <span aria-hidden="true" className="icon-swap">
                      <Copy
                        className="size-3.5 text-[var(--tone-ink-muted)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType !== "css"}
                      />
                      <Check
                        className="size-3.5 text-[var(--tone-success)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType === "css"}
                      />
                    </span>
                    <span className="truncate">
                      {copiedType === "css" ? messages.actions.copied : "CSS"}
                    </span>
                  </ToneButton>

                  <ToneButton
                    variant="secondary"
                    size="sm"
                    onClick={() => void handleCopy("cli")}
                    aria-label={messages.themeStudio.copyCli}
                    title={messages.themeStudio.copyCliTitle}
                    className="w-full px-2"
                  >
                    <span aria-hidden="true" className="icon-swap">
                      <Terminal
                        className="size-3.5 text-[var(--tone-ink-muted)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType !== "cli"}
                      />
                      <Check
                        className="size-3.5 text-[var(--tone-success)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType === "cli"}
                      />
                    </span>
                    <span className="truncate">
                      {copiedType === "cli" ? messages.actions.copied : "CLI"}
                    </span>
                  </ToneButton>

                  <ToneButton
                    variant="primary"
                    size="sm"
                    onClick={() => void handleCopy("ai")}
                    aria-label={messages.themeStudio.copyAi}
                    title={messages.themeStudio.copyAiTitle}
                    className="w-full px-2"
                  >
                    <span aria-hidden="true" className="icon-swap">
                      <Cpu
                        className="size-3.5"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType !== "ai"}
                      />
                      <Check
                        className="size-3.5"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType === "ai"}
                      />
                    </span>
                    <span className="truncate">
                      {copiedType === "ai" ? messages.actions.copied : "AI"}
                    </span>
                  </ToneButton>
                </div>
              </div>
            </div>
          </ToneGlassSurfaceProvider>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
