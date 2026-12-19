import { ToneGlassSurfaceProvider } from "@registry/systems/brands/tone/modules/glass";
import {
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  TonePortal,
  useDialogA11y,
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneColorPicker } from "@registry/systems/brands/tone/modules/ui/color-picker";
import {
  ToneDropdownMenu,
  type ToneDropdownMenuItem,
} from "@registry/systems/brands/tone/modules/ui/dropdown-menu";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import {
  deriveToneOklchTheme,
  findPaletteFamilyForPreset,
  TONE_ACCENT_PRESETS,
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
  ChevronDown,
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
import { getSiteMessages, pickLocalized } from "@/lib/i18n";
import { OPEN_FONT_STUDIO_EVENT, OPEN_THEME_STUDIO_EVENT } from "@/lib/studio-events";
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
  tailwind: "Tailwind",
  "open-color": "Open Color",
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

/** Static `/r/tone/themes/<preset>.json` files shipped in pure-static builds (derived from core non-radix presets). */
const STATIC_THEME_PRESET_IDS = new Set(
  TONE_ACCENT_PRESETS.filter((preset) => !preset.id.startsWith("radix-")).map((preset) => preset.id)
);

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

const STUDIO_TAB_ORDER: readonly StudioPanelKind[] = ["color", "font", "shape"];

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback for HTTP / denied permissions / WebViews.
    }
  }
  if (typeof document === "undefined") return false;
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function findVisibleStudioTrigger(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  const candidates = document.querySelectorAll<HTMLElement>("[data-theme-studio-trigger]");
  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) return el;
  }
  return null;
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
  const {
    locale,
    localeMeta,
    mode,
    themeConfig,
    derivedTheme,
    updateThemeConfig,
    previewThemeConfig,
    resetThemeConfig,
  } = useGallery();
  const messages = getSiteMessages(locale);
  const isDark = mode === "dark";
  const isRtl = localeMeta.dir === "rtl";

  const [activePanel, setActivePanel] = React.useState<StudioPanelKind | null>(() =>
    defaultOpen ? (panelRequest?.kind ?? initialPanel) : null
  );
  const [activeFamilyId, setActiveFamilyId] = React.useState<TonePaletteFamilyId>(() =>
    findPaletteFamilyForPreset(derivedTheme.presetId)
  );
  const [hoveredPreset, setHoveredPreset] = React.useState<ToneAccentPreset | null>(null);
  const [copiedType, setCopiedType] = React.useState<"css" | "cli" | "ai" | "link" | null>(null);
  const [copyFailed, setCopyFailed] = React.useState(false);
  const [statusMessage, setStatusMessage] = React.useState("");
  const [showContrastDetail, setShowContrastDetail] = React.useState(false);
  const [familyOverflow, setFamilyOverflow] = React.useState({ start: false, end: false });
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const familyBarRef = React.useRef<HTMLDivElement | null>(null);
  const tabRefs = React.useRef<Record<StudioPanelKind, HTMLButtonElement | null>>({
    color: null,
    font: null,
    shape: null,
  });
  const hoverTimerRef = React.useRef<number | null>(null);
  const copyTimerRef = React.useRef<number | null>(null);
  const statusTimerRef = React.useRef<number | null>(null);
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
  const isAnyCustomized = isColorCustomized || isTypographyCustomized || isShapeCustomized;

  const activeRadiusPreset =
    TONE_RADIUS_PRESETS.find((r) => r.id === themeConfig.radius) ?? TONE_RADIUS_PRESETS[2]!;

  const activeArchetype = React.useMemo(
    () =>
      TONE_THEME_ARCHETYPES.find((archetype) => {
        const cfg = archetype.config;
        return (
          themeConfig.accent === cfg.accent &&
          themeConfig.canvas === cfg.canvas &&
          themeConfig.font === cfg.font &&
          themeConfig.fontSize === cfg.fontSize &&
          themeConfig.density === cfg.density &&
          themeConfig.fontWeight === cfg.fontWeight &&
          themeConfig.radius === cfg.radius
        );
      }) ?? null,
    [themeConfig]
  );

  const radiusLabels: Record<ToneRadiusId, string> = {
    none: messages.themeStudio.radiusNone,
    sm: messages.themeStudio.radiusSm,
    md: messages.themeStudio.radiusMd,
    lg: messages.themeStudio.radiusLg,
    full: messages.themeStudio.radiusFull,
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

  // Notify AppShell so header trigger maintains declarative aria-expanded / data-open state.
  React.useEffect(() => {
    onActivePanelChange?.(activePanel);
    return () => {
      onActivePanelChange?.(null);
    };
  }, [activePanel, onActivePanelChange]);

  const announceStatus = React.useCallback((message: string) => {
    setStatusMessage(message);
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      statusTimerRef.current = null;
      setStatusMessage("");
    }, 2000);
  }, []);

  const commitPendingColor = React.useCallback(() => {
    if (colorCommitTimerRef.current !== null) {
      window.clearTimeout(colorCommitTimerRef.current);
      colorCommitTimerRef.current = null;
    }
    if (colorPickerRafRef.current !== null) {
      window.cancelAnimationFrame(colorPickerRafRef.current);
      colorPickerRafRef.current = null;
    }
    const pending = pendingColorHexRef.current;
    if (pending && /^#[0-9a-f]{6}$/.test(pending)) {
      pendingColorHexRef.current = null;
      updateThemeConfig({ accent: pending });
      return true;
    }
    return false;
  }, [updateThemeConfig]);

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

  React.useEffect(() => {
    const bar = familyBarRef.current;
    if (!bar || activePanel !== "color") return;
    const update = () => {
      const max = bar.scrollWidth - bar.clientWidth;
      if (max <= 2) {
        setFamilyOverflow((prev) => (prev.start || prev.end ? { start: false, end: false } : prev));
        return;
      }
      const dist = Math.abs(bar.scrollLeft);
      const start = dist > 2;
      const end = dist < max - 2;
      setFamilyOverflow((prev) =>
        prev.start === start && prev.end === end ? prev : { start, end }
      );
    };
    update();
    bar.addEventListener("scroll", update, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    ro?.observe(bar);
    return () => {
      bar.removeEventListener("scroll", update);
      ro?.disconnect();
    };
  }, [activePanel, locale]);

  React.useEffect(
    () => () => {
      if (hoverTimerRef.current !== null) window.clearTimeout(hoverTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (statusTimerRef.current !== null) window.clearTimeout(statusTimerRef.current);
      if (colorPickerRafRef.current !== null)
        window.cancelAnimationFrame(colorPickerRafRef.current);
      if (colorCommitTimerRef.current !== null) window.clearTimeout(colorCommitTimerRef.current);
    },
    []
  );

  const handleRandomize = React.useCallback(() => {
    commitPendingColor();
    clearHoverPreview();
    const pool = TONE_ALL_ACCENT_PRESETS;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) {
      updateThemeConfig({ accent: picked.id });
      announceStatus(getAccentPresetLabel(locale, picked));
    }
  }, [announceStatus, clearHoverPreview, commitPendingColor, locale, updateThemeConfig]);

  const closeStudio = React.useCallback(() => {
    const closingEl = panelRef.current;
    const shouldRestoreFocus =
      typeof document !== "undefined" && Boolean(closingEl?.contains(document.activeElement));
    const committed = commitPendingColor();
    if (!committed) {
      clearHoverPreview();
    } else {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
      setHoveredPreset(null);
    }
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
  }, [clearHoverPreview, commitPendingColor]);

  const { zIndex: studioZIndex } = useDialogA11y(activePanel !== null, panelRef, closeStudio, {
    lockScroll: true,
    inertBackground: true,
    restoreFocus: false,
    closeOnEscape: true,
  });

  const activePanelRef = React.useRef(activePanel);
  activePanelRef.current = activePanel;
  const clearHoverPreviewRef = React.useRef(clearHoverPreview);
  clearHoverPreviewRef.current = clearHoverPreview;
  const commitPendingColorRef = React.useRef(commitPendingColor);
  commitPendingColorRef.current = commitPendingColor;

  React.useEffect(() => {
    if (!panelRequest || panelRequest.seq === lastHandledSeqRef.current) return;
    lastHandledSeqRef.current = panelRequest.seq;
    if (panelRequest.kind === "font") {
      preloadFontPresetStylesheets();
    }
    if (!commitPendingColorRef.current()) {
      clearHoverPreviewRef.current();
    }
    setActivePanel((prev) => {
      if (panelRequest.kind === "font") {
        return prev === "font" ? null : "font";
      }
      return prev !== null ? null : panelRequest.kind;
    });
  }, [panelRequest]);

  React.useEffect(() => {
    const flushBeforeToggle = () => {
      if (!commitPendingColorRef.current()) {
        clearHoverPreviewRef.current();
      }
    };
    const handleToggleStudio = () => {
      flushBeforeToggle();
      setActivePanel((prev) => (prev !== null ? null : "color"));
    };
    const handleToggleFont = () => {
      preloadFontPresetStylesheets();
      flushBeforeToggle();
      setActivePanel((prev) => (prev === "font" ? null : "font"));
    };
    const handleCloseAll = () => {
      flushBeforeToggle();
      setActivePanel(null);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === "," || e.code === "Comma")) {
        e.preventDefault();
        handleToggleStudio();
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

  // Close when clicking outside the modal panel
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
      if (!commitPendingColor()) {
        clearHoverPreview();
      }
      setActivePanel(null);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [activePanel, clearHoverPreview, commitPendingColor]);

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
    const ok = await copyTextWithFallback(text);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    if (ok) {
      setCopyFailed(false);
      setCopiedType(kind);
      announceStatus(messages.actions.copied);
    } else {
      setCopiedType(null);
      setCopyFailed(true);
      announceStatus(
        pickLocalized(locale, {
          en: "Copy failed — please copy manually",
          zh: "复制失败，请手动复制",
          "zh-tw": "複製失敗，請手動複製",
          ja: "コピーに失敗しました",
          ko: "복사에 실패했습니다",
          fr: "Échec de la copie",
          de: "Kopieren fehlgeschlagen",
          es: "Error al copiar",
          pt: "Falha ao copiar",
          ar: "فشل النسخ",
        })
      );
    }
    copyTimerRef.current = window.setTimeout(
      () => {
        copyTimerRef.current = null;
        setCopiedType(null);
        setCopyFailed(false);
      },
      ok ? 1500 : 2200
    );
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
    "tone-focus tone-pressable tone-press-icon inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] pointer-coarse:size-11 pointer-coarse:rounded-[var(--tone-radius-md)]";

  const showReset = isAnyCustomized;
  const resetLabel = messages.themeStudio.resetAll;

  const handleResetAll = () => {
    pendingColorHexRef.current = null;
    if (colorCommitTimerRef.current !== null) {
      window.clearTimeout(colorCommitTimerRef.current);
      colorCommitTimerRef.current = null;
    }
    if (colorPickerRafRef.current !== null) {
      window.cancelAnimationFrame(colorPickerRafRef.current);
      colorPickerRafRef.current = null;
    }
    clearHoverPreview();
    resetThemeConfig();
    announceStatus(messages.themeStudio.resetAll);
  };

  const fontSizeNum = Number(themeConfig.fontSize);
  const fontScalePct = Math.round((fontSizeNum / 15) * 100);

  const handleSwitchTab = React.useCallback(
    (next: StudioPanelKind) => {
      if (!commitPendingColor()) {
        clearHoverPreview();
      } else {
        if (hoverTimerRef.current !== null) {
          window.clearTimeout(hoverTimerRef.current);
          hoverTimerRef.current = null;
        }
        setHoveredPreset(null);
      }
      if (next === "font") {
        preloadFontPresetStylesheets();
      }
      setActivePanel(next);
    },
    [clearHoverPreview, commitPendingColor]
  );

  const handleTabKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, current: StudioPanelKind) => {
      const idx = STUDIO_TAB_ORDER.indexOf(current);
      let nextIdx: number | null = null;
      const forwardKey = isRtl ? "ArrowLeft" : "ArrowRight";
      const backKey = isRtl ? "ArrowRight" : "ArrowLeft";
      if (e.key === forwardKey) nextIdx = (idx + 1) % STUDIO_TAB_ORDER.length;
      else if (e.key === backKey)
        nextIdx = (idx - 1 + STUDIO_TAB_ORDER.length) % STUDIO_TAB_ORDER.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = STUDIO_TAB_ORDER.length - 1;
      if (nextIdx === null) return;
      e.preventDefault();
      const nextTab = STUDIO_TAB_ORDER[nextIdx]!;
      handleSwitchTab(nextTab);
      tabRefs.current[nextTab]?.focus();
    },
    [handleSwitchTab, isRtl]
  );

  const tabItems: ReadonlyArray<{ value: StudioPanelKind; label: string }> = [
    { value: "color", label: messages.themeStudio.tabColor },
    { value: "font", label: messages.themeStudio.tabTypography },
    { value: "shape", label: messages.themeStudio.tabShape },
  ];

  const presetMenuItems: ToneDropdownMenuItem[] = TONE_THEME_ARCHETYPES.map((archetype) => {
    const label = ARCHETYPE_LABELS[archetype.id]
      ? pickLocalized(locale, ARCHETYPE_LABELS[archetype.id]!)
      : archetype.labelEn;
    const isActive = activeArchetype?.id === archetype.id;
    return {
      id: `archetype-${archetype.id}`,
      label,
      icon: isActive ? (
        <Check className="size-3.5 text-[var(--tone-ink)]" strokeWidth={1.75} absoluteStrokeWidth />
      ) : (
        <span className="inline-block size-3.5" />
      ),
      onSelect: () => {
        if (!commitPendingColor()) {
          clearHoverPreview();
        }
        updateThemeConfig({ ...archetype.config });
      },
    };
  });

  const copyMenuItems: ToneDropdownMenuItem[] = [
    {
      id: "copy-css",
      label: copiedType === "css" ? messages.actions.copied : messages.themeStudio.copyCssTitle,
      icon:
        copiedType === "css" ? (
          <Check
            className="size-3.5 text-[var(--tone-success)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
        ) : (
          <Copy
            className="size-3.5 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        ),
      onSelect: () => void handleCopy("css"),
    },
    {
      id: "copy-cli",
      label: copiedType === "cli" ? messages.actions.copied : messages.themeStudio.copyCliTitle,
      icon:
        copiedType === "cli" ? (
          <Check
            className="size-3.5 text-[var(--tone-success)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
        ) : (
          <Terminal
            className="size-3.5 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        ),
      onSelect: () => void handleCopy("cli"),
    },
    {
      id: "copy-ai",
      label: copiedType === "ai" ? messages.actions.copied : messages.themeStudio.copyAiTitle,
      icon:
        copiedType === "ai" ? (
          <Check
            className="size-3.5 text-[var(--tone-success)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
        ) : (
          <Cpu
            className="size-3.5 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        ),
      onSelect: () => void handleCopy("ai"),
    },
    { type: "separator" },
    {
      id: "copy-link",
      label: copiedType === "link" ? messages.actions.copied : messages.themeStudio.copyLinkTitle,
      icon:
        copiedType === "link" ? (
          <Check
            className="size-3.5 text-[var(--tone-success)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
        ) : (
          <Link2
            className="size-3.5 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        ),
      onSelect: () => void handleCopy("link"),
    },
  ];

  const activePresetLabel = activeArchetype
    ? ARCHETYPE_LABELS[activeArchetype.id]
      ? pickLocalized(locale, ARCHETYPE_LABELS[activeArchetype.id]!)
      : activeArchetype.labelEn
    : messages.themeStudio.archetypesAria;

  const activeColorName = displayPreset
    ? getAccentPresetLabel(locale, displayPreset)
    : messages.themeStudio.customColor;

  const familyFadeMask =
    familyOverflow.start || familyOverflow.end
      ? `linear-gradient(to ${isRtl ? "left" : "right"}, ${
          familyOverflow.start ? "transparent 0%, #000 18px" : "#000 0%"
        }, ${familyOverflow.end ? "#000 calc(100% - 18px), transparent 100%" : "#000 100%"})`
      : undefined;

  return (
    <TonePortal>
      <AnimatePresence>
        {activePanel !== null ? (
          <React.Fragment key="theme-studio-overlay">
            <motion.div
              key="theme-studio-scrim"
              aria-hidden="true"
              data-tone-studio-scrim=""
              onClick={closeStudio}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: panelExitTransition }}
              transition={panelTransition}
              style={{ zIndex: studioZIndex, backgroundColor: "var(--tone-scrim)" }}
              className="tone-no-print fixed inset-0"
            />
            <div
              style={{ zIndex: studioZIndex }}
              className="tone-no-print pointer-events-none fixed inset-0 flex items-center justify-center p-3 pt-[max(1rem,var(--tone-safe-top))] pb-[max(1rem,var(--tone-safe-bottom))] sm:p-6"
            >
              <motion.div
                key="theme-studio"
                ref={panelRef}
                tabIndex={-1}
                data-tone-studio-panel="theme"
                data-tone-studio-tab={activePanel}
                data-tone-studio-isolated="true"
                role="dialog"
                aria-modal="true"
                aria-label={messages.themeStudio.colorPanelAria}
                data-tone-glass-host=""
                data-tone-glass-surface="true"
                initial={
                  motionMode === "normal" ? { opacity: 0, y: 8, scale: 0.975 } : { opacity: 0 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  motionMode === "normal"
                    ? { opacity: 0, y: 6, scale: 0.98, transition: panelExitTransition }
                    : { opacity: 0, transition: panelExitTransition }
                }
                transition={panelTransition}
                style={{ zIndex: studioZIndex }}
                className="tone-no-print tone-glass-floating pointer-events-auto relative flex max-h-[calc(100dvh-24px-var(--tone-safe-top)-var(--tone-safe-bottom))] w-full max-w-[540px] origin-center flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] sm:max-h-[calc(100dvh-48px-var(--tone-safe-top)-var(--tone-safe-bottom))]"
              >
                <ToneGlassSurfaceProvider tier="floating">
                  <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                    <span role="status" aria-live="polite" className="sr-only">
                      {statusMessage}
                    </span>
                    {/* Header · Static Calm Title + Reset All (when modified) + Close */}
                    <div className="flex items-center justify-between gap-2 px-3.5 pt-3 pb-2 sm:px-5 sm:pt-4 sm:pb-2.5 pointer-coarse:gap-1.5 pointer-coarse:px-3 pointer-coarse:pt-2.5 pointer-coarse:pb-1.5">
                      <h2 className="text-[15px] leading-tight font-medium tracking-[-0.015em] text-[var(--tone-ink)]">
                        {messages.themeStudio.colorPanelAria}
                      </h2>

                      <div className="flex shrink-0 items-center gap-1 pointer-coarse:gap-0.5">
                        <AnimatePresence initial={false}>
                          {showReset ? (
                            <motion.button
                              key="theme-studio-reset-all"
                              type="button"
                              initial={
                                motionMode === "normal"
                                  ? { opacity: 0, scale: 0.82 }
                                  : { opacity: 0 }
                              }
                              animate={{ opacity: 1, scale: 1, transition: resetEnterTransition }}
                              exit={
                                motionMode === "normal"
                                  ? { opacity: 0, scale: 0.82, transition: resetExitTransition }
                                  : { opacity: 0, transition: resetExitTransition }
                              }
                              onClick={handleResetAll}
                              aria-label={resetLabel}
                              title={resetLabel}
                              className={iconBtnCls}
                            >
                              <RotateCcw
                                className="size-3.5"
                                strokeWidth={1.5}
                                absoluteStrokeWidth
                              />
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

                    {/* Single-Row Underline Tabs + Quiet Presets Dropdown (Zero Stacked Rows) */}
                    <div className="flex items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] px-3.5 sm:px-5">
                      <div
                        role="tablist"
                        aria-label={messages.themeStudio.tabsAria}
                        className="flex shrink-0 items-center gap-4 sm:gap-5"
                      >
                        {tabItems.map((tab) => {
                          const selected = activePanel === tab.value;
                          return (
                            <button
                              key={tab.value}
                              id={`tone-studio-tab-${tab.value}`}
                              ref={(el) => {
                                tabRefs.current[tab.value] = el;
                              }}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              aria-controls={`tone-studio-tabpanel-${tab.value}`}
                              tabIndex={selected ? 0 : -1}
                              onClick={() => handleSwitchTab(tab.value)}
                              onKeyDown={(e) => handleTabKeyDown(e, tab.value)}
                              className={`tone-touch-target tone-focus relative inline-flex cursor-pointer items-center pt-1 pb-2.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] sm:pb-3 pointer-coarse:min-h-11 ${
                                selected
                                  ? "text-[var(--tone-ink)]"
                                  : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                              }`}
                            >
                              <span>{tab.label}</span>
                              {selected ? (
                                <motion.span
                                  layoutId="tone-studio-tab-underline"
                                  transition={
                                    motionMode === "normal" ? TONE_SPRING_SNAPPY : { duration: 0 }
                                  }
                                  className="absolute right-0 -bottom-px left-0 h-[1.5px] rounded-full bg-[var(--tone-ink)]"
                                />
                              ) : null}
                            </button>
                          );
                        })}
                      </div>

                      <div className="pb-1.5 sm:pb-2">
                        <ToneDropdownMenu
                          align="end"
                          locale={locale}
                          mobileTitle={messages.themeStudio.archetypesAria}
                          items={presetMenuItems}
                          trigger={
                            <button
                              type="button"
                              data-theme-presets-trigger=""
                              aria-label={messages.themeStudio.archetypesAria}
                              className="tone-touch-target tone-focus tone-pressable inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 text-[12.5px] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] pointer-coarse:h-11"
                            >
                              <span className="max-w-[96px] truncate">{activePresetLabel}</span>
                              <ChevronDown
                                className="size-3.5 text-[var(--tone-ink-muted)]"
                                strokeWidth={1.5}
                                absoluteStrokeWidth
                              />
                            </button>
                          }
                        />
                      </div>
                    </div>

                    {/* Fixed-Height Content Stage — 0px Height Jump Across All 3 Tabs */}
                    <div
                      role="tabpanel"
                      id={`tone-studio-tabpanel-${activePanel}`}
                      aria-labelledby={`tone-studio-tab-${activePanel}`}
                      className="tone-scrollbar h-[min(396px,60dvh)] overflow-y-auto overscroll-contain sm:h-[348px]"
                    >
                      {activePanel === "color" ? (
                        <div className="flex h-full flex-col divide-y divide-[var(--tone-border-subtle)]">
                          {/* Section 1 · Neutral Canvas */}
                          <div className="flex flex-col gap-2 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3">
                            <span className="shrink-0 text-[13px] font-medium text-[var(--tone-ink-muted)]">
                              {messages.themeStudio.canvasHeading}
                            </span>
                            <div
                              onMouseLeave={() => previewThemeConfig(null)}
                              className="grid grid-cols-4 gap-1.5 sm:flex sm:items-center sm:gap-1"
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
                                    className={`tone-touch-target tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-[13px] font-medium transition-colors duration-[var(--tone-dur-micro)] pointer-coarse:h-11 ${
                                      selected
                                        ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] ring-1 ring-[var(--tone-border-control)]"
                                        : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                    }`}
                                  >
                                    <span
                                      style={{
                                        backgroundColor: isDark
                                          ? canvas.swatchDark
                                          : canvas.swatchLight,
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

                          {/* Section 2 · Accent Palette (Families + Scoped Randomize + Flush 7×3 Grid + Picker) */}
                          <div className="flex flex-1 flex-col justify-between gap-2.5 px-3.5 py-2.5 sm:px-5 sm:py-3">
                            <div className="flex items-center justify-between gap-2">
                              <div
                                ref={familyBarRef}
                                role="group"
                                aria-label={messages.themeStudio.colorSystemsAria}
                                style={
                                  familyFadeMask
                                    ? { maskImage: familyFadeMask, WebkitMaskImage: familyFadeMask }
                                    : undefined
                                }
                                className="tone-no-scrollbar flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto sm:gap-1"
                              >
                                {TONE_PALETTE_FAMILIES.map((family) => {
                                  const active = activeFamily.id === family.id;
                                  return (
                                    <button
                                      key={family.id}
                                      type="button"
                                      aria-pressed={active}
                                      onClick={() => setActiveFamilyId(family.id)}
                                      className={`tone-touch-target tone-focus tone-pressable inline-flex h-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] px-2 text-[12px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] sm:px-2.5 sm:text-[13px] pointer-coarse:h-11 ${
                                        active
                                          ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                                          : "bg-transparent text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                      }`}
                                    >
                                      {FAMILY_SHORT_LABELS[family.id]}
                                    </button>
                                  );
                                })}
                              </div>

                              <button
                                type="button"
                                onClick={handleRandomize}
                                aria-label={messages.themeStudio.randomizeAria}
                                title={messages.themeStudio.randomizeTitle}
                                className={iconBtnCls}
                              >
                                <Dices className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                              </button>
                            </div>

                            <div
                              onMouseLeave={clearHoverPreview}
                              className="grid grid-cols-7 content-start gap-2 py-0.5 sm:gap-2.5"
                            >
                              {activeFamily.presets.map((preset) => {
                                const tokens = isDark
                                  ? preset.calibrated.dark
                                  : preset.calibrated.light;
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
                                    className={`tone-touch-target tone-focus relative flex h-8.5 w-full cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] transition-transform duration-[var(--tone-dur-micro)] hover:scale-[1.04] sm:h-9 pointer-coarse:h-11 ${
                                      active
                                        ? "ring-[1.5px] ring-[var(--tone-ink)]/85 ring-offset-2 ring-offset-[var(--tone-bg-surface)]"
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

                            <div className="space-y-1.5 pt-0.5">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex min-w-0 items-center gap-2.5">
                                  <div className="w-[136px] shrink-0 sm:w-[168px]">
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
                                  <div className="flex min-w-0 items-center gap-1">
                                    <span
                                      data-tone-color-name=""
                                      className="truncate text-[13px] font-medium text-[var(--tone-ink)]"
                                    >
                                      {activeColorName}
                                    </span>
                                    {collisionHint ? (
                                      <AlertTriangle
                                        aria-hidden="true"
                                        className="size-3.5 shrink-0 text-[var(--tone-warning-ink)]"
                                        strokeWidth={1.5}
                                        absoluteStrokeWidth
                                      />
                                    ) : null}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  aria-expanded={showContrastDetail}
                                  onClick={() => setShowContrastDetail((v) => !v)}
                                  className="tone-focus tone-touch-target tone-tabular inline-flex min-h-7 shrink-0 cursor-pointer items-center rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 font-mono text-[12.5px] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                >
                                  {displayInkWcag.grade} {displayInkWcag.ratio.toFixed(1)}
                                </button>
                              </div>
                              <div className="min-h-[38px] space-y-1">
                                {collisionHint ? (
                                  <p
                                    role="note"
                                    className="flex items-center gap-1.5 text-[length:var(--tone-text-caption)] leading-snug text-[var(--tone-warning-ink)]"
                                  >
                                    <span>{collisionHint}</span>
                                  </p>
                                ) : null}
                                {showContrastDetail ? (
                                  <p className="tone-tabular font-mono text-[length:var(--tone-text-caption)] leading-snug text-[var(--tone-ink-muted)]">
                                    WCAG 2.1 {displayInkWcag.grade} {displayInkWcag.formatted} ·
                                    APCA-W3 Lc {displayInkLc}
                                  </p>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : activePanel === "font" ? (
                        <div className="flex h-full flex-col divide-y divide-[var(--tone-border-subtle)]">
                          {/* Typography Section 1 · Curated Bilingual Typeface Rows */}
                          <div
                            onMouseLeave={() => previewThemeConfig(null)}
                            className="flex flex-col gap-0.5 px-2.5 py-2 sm:px-3.5 sm:py-2"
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
                                  className={`tone-focus tone-pressable flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-md)] px-3 py-1.5 text-start transition-colors duration-[var(--tone-dur-micro)] pointer-coarse:min-h-11 ${
                                    selected
                                      ? "tone-nav-item-active"
                                      : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                  }`}
                                >
                                  <span className="min-w-0 truncate text-[14px] leading-snug font-medium text-[var(--tone-ink)]">
                                    {getFontPresetLabel(locale, preset)}
                                  </span>
                                  <span className="flex shrink-0 items-center gap-3">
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

                          {/* Typography Section 2 · Optical Scale Slider (12–20px) + 3-Tier Weight */}
                          <div className="flex flex-1 flex-col justify-center gap-3.5 px-3.5 py-3 sm:px-5">
                            <div className="space-y-1.5">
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
                                    updateThemeConfig({
                                      fontSize: String(clamped) as ToneFontSizeId,
                                    });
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
                              <div className="max-w-[260px] min-w-0 flex-1">
                                <ToneSegmentedControl<ToneFontWeightId>
                                  ariaLabel={messages.themeStudio.fontWeightHeading}
                                  size="sm"
                                  fullWidth
                                  className="[&_button]:px-1.5"
                                  value={themeConfig.fontWeight}
                                  onChange={(fontWeight) => updateThemeConfig({ fontWeight })}
                                  options={[
                                    { value: "light", label: messages.themeStudio.fontWeightLight },
                                    {
                                      value: "normal",
                                      label: messages.themeStudio.fontWeightNormal,
                                    },
                                    { value: "bold", label: messages.themeStudio.fontWeightBold },
                                  ]}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex h-full flex-col divide-y divide-[var(--tone-border-subtle)]">
                          {/* Shape Section 1 · 5-Tier Concentric Radius */}
                          <div className="flex flex-1 flex-col justify-center px-3.5 py-4 sm:px-5">
                            <div className="mb-3 flex items-center justify-between text-[13px] font-medium text-[var(--tone-ink-muted)]">
                              <span>{messages.themeStudio.radiusHeading}</span>
                              <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-muted)]">
                                {activeRadiusPreset.md}
                              </span>
                            </div>
                            <div
                              onMouseLeave={() => previewThemeConfig(null)}
                              className="grid grid-cols-5 gap-2"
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
                                    className={`tone-focus tone-pressable flex min-h-[72px] cursor-pointer flex-col items-center justify-center gap-2 rounded-[var(--tone-radius-md)] px-1 py-2 text-[12px] font-medium transition-colors duration-[var(--tone-dur-micro)] pointer-coarse:min-h-[72px] ${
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
                          <div className="px-3.5 py-5 sm:px-5 sm:py-6">
                            <div className="flex items-center justify-between gap-3">
                              <span className="shrink-0 text-[13px] font-medium text-[var(--tone-ink-muted)]">
                                {messages.themeStudio.densityHeading}
                              </span>
                              <div className="max-w-[260px] min-w-0 flex-1">
                                <ToneSegmentedControl<ToneDensityId>
                                  ariaLabel={messages.themeStudio.densityHeading}
                                  size="sm"
                                  fullWidth
                                  className="[&_button]:px-1.5"
                                  value={themeConfig.density}
                                  onChange={(density) => updateThemeConfig({ density })}
                                  options={[
                                    {
                                      value: "compact",
                                      label: messages.themeStudio.densityCompact,
                                    },
                                    {
                                      value: "default",
                                      label: messages.themeStudio.densityDefault,
                                    },
                                    {
                                      value: "spacious",
                                      label: messages.themeStudio.densitySpacious,
                                    },
                                  ]}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Footer · Single Progressive-Disclosure Copy Menu (CSS | CLI | AI | Link) */}
                    <div className="flex items-center justify-end border-t border-[var(--tone-border-subtle)] px-3.5 py-2.5 sm:px-5 sm:py-3">
                      <ToneDropdownMenu
                        side="top"
                        align="end"
                        locale={locale}
                        mobileTitle={messages.actions.copy}
                        items={copyMenuItems}
                        trigger={
                          <ToneButton
                            variant="secondary"
                            size="sm"
                            data-theme-copy-trigger=""
                            aria-label={messages.actions.copy}
                            className="gap-1.5 px-3"
                          >
                            <span aria-hidden="true" className="icon-swap">
                              <Copy
                                className="size-3.5 text-[var(--tone-ink-muted)]"
                                strokeWidth={1.5}
                                absoluteStrokeWidth
                                data-shown={copiedType === null && !copyFailed}
                              />
                              <Check
                                className="size-3.5 text-[var(--tone-success)]"
                                strokeWidth={1.5}
                                absoluteStrokeWidth
                                data-shown={copiedType !== null}
                              />
                              <X
                                className="size-3.5 text-[var(--tone-danger-ink)]"
                                strokeWidth={1.5}
                                absoluteStrokeWidth
                                data-shown={copyFailed}
                              />
                            </span>
                            <span>
                              {copyFailed
                                ? pickLocalized(locale, {
                                    en: "Copy failed",
                                    zh: "复制失败",
                                    "zh-tw": "複製失敗",
                                    ja: "コピー失敗",
                                    ko: "복사 실패",
                                    fr: "Échec",
                                    de: "Fehler",
                                    es: "Error",
                                    pt: "Falhou",
                                    ar: "فشل",
                                  })
                                : copiedType !== null
                                  ? messages.actions.copied
                                  : messages.actions.copy}
                            </span>
                            <ChevronDown
                              className="size-3.5 text-[var(--tone-ink-muted)]"
                              strokeWidth={1.5}
                              absoluteStrokeWidth
                            />
                          </ToneButton>
                        }
                      />
                    </div>
                  </div>
                </ToneGlassSurfaceProvider>
              </motion.div>
            </div>
          </React.Fragment>
        ) : null}
      </AnimatePresence>
    </TonePortal>
  );
}
