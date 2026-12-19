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
  type Locale,
} from "@tonenote/core";
import * as React from "react";
import {
  COMPONENT_CATALOG_INDEX,
  COMPONENT_CATEGORIES,
  type ComponentCategoryId,
} from "@/components/docs/catalog-index";
import { copyTextWithFallback } from "@/components/system/system-stage-primitives";
import {
  formatTopicIndex,
  SYSTEM_GROUPS,
  SYSTEM_TOPICS,
  type SystemGroupId,
} from "@/components/system/system-topics";
import { getSiteMessages, pickLocalized, useLocaleCopy } from "@/lib/i18n";
import {
  getLocalizedAboutRoute,
  getLocalizedAiRoute,
  getLocalizedComparisonsGenuiRoute,
  getLocalizedComparisonsRoute,
  getLocalizedComponentsRoute,
  getLocalizedHomeRoute,
  getLocalizedShowcaseRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import {
  OPEN_COMMAND_EVENT,
  OPEN_FONT_STUDIO_EVENT,
  OPEN_THEME_STUDIO_EVENT,
} from "@/lib/studio-events";
import { useGallery } from "@/state/gallery-store";

export const GLOBAL_COMMAND_OPEN_EVENT = OPEN_COMMAND_EVENT;

type Localized10 = Readonly<Record<Locale, string>>;

const COMMAND_CATEGORY_LABELS: Record<ComponentCategoryId, Localized10> = {
  core: {
    en: "Core & Motion",
    zh: "基础与交互",
    "zh-tw": "基礎與互動",
    ja: "コアとモーション",
    ko: "코어 및 모션",
    fr: "Base et mouvement",
    de: "Basis & Motion",
    es: "Base y movimiento",
    pt: "Base e movimento",
    ar: "الأساس والحركة",
  },
  form: {
    en: "Forms",
    zh: "表单输入",
    "zh-tw": "表單輸入",
    ja: "フォーム入力",
    ko: "폼 입력",
    fr: "Formulaires",
    de: "Formulare",
    es: "Formularios",
    pt: "Formulários",
    ar: "النماذج والإدخال",
  },
  overlay: {
    en: "Overlays",
    zh: "浮层与弹窗",
    "zh-tw": "浮層與彈窗",
    ja: "オーバーレイ",
    ko: "오버레이",
    fr: "Surcouches",
    de: "Overlays",
    es: "Capas flotantes",
    pt: "Sobreposições",
    ar: "الطبقات العائمة",
  },
  navigation: {
    en: "Navigation & Layout",
    zh: "导航与布局",
    "zh-tw": "導覽與版面配置",
    ja: "ナビゲーションとレイアウト",
    ko: "내비게이션 및 레이아웃",
    fr: "Navigation et mise en page",
    de: "Navigation & Layout",
    es: "Navegación y diseño",
    pt: "Navegação e layout",
    ar: "التنقّل والتخطيط",
  },
  data: {
    en: "Data & Feedback",
    zh: "数据与反馈",
    "zh-tw": "資料與回饋",
    ja: "データとフィードバック",
    ko: "데이터 및 피드백",
    fr: "Données et retours",
    de: "Daten & Feedback",
    es: "Datos y respuestas",
    pt: "Dados e feedback",
    ar: "البيانات والتنبيهات",
  },
  blocks: {
    en: "AI & Blocks",
    zh: "AI 与区块",
    "zh-tw": "AI 與區塊",
    ja: "AI とブロック",
    ko: "AI 및 블록",
    fr: "IA et blocs",
    de: "KI & Blöcke",
    es: "IA y bloques",
    pt: "IA e blocos",
    ar: "الذكاء الاصطناعي والوحدات",
  },
};

const COMMAND_SYSTEM_GROUP_LABELS: Record<SystemGroupId, Localized10> = {
  brand: {
    en: "Getting Started & Brand",
    zh: "入门与品牌",
    "zh-tw": "入門與品牌",
    ja: "入門とブランド",
    ko: "시작 및 브랜드",
    fr: "Démarrage et marque",
    de: "Einstieg & Marke",
    es: "Inicio y marca",
    pt: "Início e marca",
    ar: "البداية والهوية",
  },
  foundations: {
    en: "Foundations",
    zh: "视觉基础",
    "zh-tw": "視覺基礎",
    ja: "ビジュアル基盤",
    ko: "비주얼 기반",
    fr: "Fondations",
    de: "Grundlagen",
    es: "Fundamentos visuales",
    pt: "Fundamentos visuais",
    ar: "الأسس البصرية",
  },
  inputs: {
    en: "Inputs & Interaction",
    zh: "输入与交互",
    "zh-tw": "輸入與互動",
    ja: "入力とインタラクション",
    ko: "입력 및 인터랙션",
    fr: "Saisie et interaction",
    de: "Eingaben & Interaktion",
    es: "Entradas e interacción",
    pt: "Entradas e interação",
    ar: "الإدخال والتفاعل",
  },
  patterns: {
    en: "Patterns",
    zh: "体验模式",
    "zh-tw": "體驗模式",
    ja: "体験パターン",
    ko: "UX 패턴",
    fr: "Patrons UX",
    de: "UX-Muster",
    es: "Patrones UX",
    pt: "Padrões UX",
    ar: "أنماط التجربة",
  },
  resilience: {
    en: "Inclusivity & Platforms",
    zh: "无障碍、隐私与多端",
    "zh-tw": "無障礙、隱私與多端",
    ja: "アクセシビリティとマルチプラットフォーム",
    ko: "접근성 및 멀티 플랫폼",
    fr: "Accessibilité et plateformes",
    de: "Barrierefreiheit & Plattformen",
    es: "Accesibilidad y plataformas",
    pt: "Acessibilidade e plataformas",
    ar: "الشمولية والمنصات",
  },
};

const COMMAND_SYSTEM_TOPIC_TITLES: Record<string, Localized10> = {
  principles: {
    en: "Principles & Craft",
    zh: "设计原则与品质基准",
    "zh-tw": "設計原則與品質基準",
    ja: "デザイン原則とクラフト基準",
    ko: "디자인 원칙 및 품질 기준",
    fr: "Principes et standards de finition",
    de: "Prinzipien & Qualitätsstandards",
    es: "Principios y estándares de calidad",
    pt: "Princípios e padrões de acabamento",
    ar: "المبادئ ومعايير الحِرفية",
  },
  identity: {
    en: "Brand & Graphics",
    zh: "品牌标志与图形",
    "zh-tw": "品牌標誌與圖形",
    ja: "ブランドロゴとグラフィック",
    ko: "브랜드 로고 및 그래픽",
    fr: "Marque et graphismes",
    de: "Marke & Grafiken",
    es: "Marca y gráficos",
    pt: "Marca e gráficos",
    ar: "الهوية والرسومات",
  },
  tokens: {
    en: "Tokens & Theming",
    zh: "Token 与换肤",
    "zh-tw": "Token 與換膚",
    ja: "トークンとテーマ",
    ko: "토큰 및 테마",
    fr: "Tokens et thèmes",
    de: "Tokens & Theming",
    es: "Tokens y temas",
    pt: "Tokens e temas",
    ar: "الرموز والسمات",
  },
  color: {
    en: "Color & Dark Mode",
    zh: "色彩与深色模式",
    "zh-tw": "色彩與深色模式",
    ja: "カラーとダークモード",
    ko: "색상 및 다크 모드",
    fr: "Couleur et mode sombre",
    de: "Farbe & Dunkelmodus",
    es: "Color y modo oscuro",
    pt: "Cor e modo escuro",
    ar: "الألوان والوضع الداكن",
  },
  typography: {
    en: "Typography",
    zh: "字体与排版",
    "zh-tw": "字體與排版",
    ja: "タイポグラフィ",
    ko: "타이포그래피",
    fr: "Typographie",
    de: "Typografie",
    es: "Tipografía",
    pt: "Tipografia",
    ar: "الطباعة والخطوط",
  },
  layout: {
    en: "Layout & Density",
    zh: "布局与密度",
    "zh-tw": "版面配置與密度",
    ja: "レイアウトと情報密度",
    ko: "레이아웃 및 정보 밀도",
    fr: "Mise en page et densité",
    de: "Layout & Dichte",
    es: "Diseño y densidad",
    pt: "Layout e densidade",
    ar: "التخطيط والكثافة",
  },
  shape: {
    en: "Shape, Elevation & Layering",
    zh: "几何、阴影与层级",
    "zh-tw": "幾何、陰影與層級",
    ja: "形状・影・レイヤー",
    ko: "형태, 그림자 및 레이어",
    fr: "Formes, élévation et couches",
    de: "Form, Tiefe & Ebenen",
    es: "Forma, elevación y capas",
    pt: "Forma, elevação e camadas",
    ar: "الشكل والارتفاع والطبقات",
  },
  materials: {
    en: "Materials",
    zh: "材质与玻璃",
    "zh-tw": "材質與玻璃",
    ja: "マテリアルとグラス",
    ko: "머티리얼 및 글래스",
    fr: "Matériaux",
    de: "Materialien",
    es: "Materiales",
    pt: "Materiais",
    ar: "المواد والزجاج",
  },
  icons: {
    en: "Icons & Symbols",
    zh: "图标与符号",
    "zh-tw": "圖示與符號",
    ja: "アイコンとシンボル",
    ko: "아이콘 및 심볼",
    fr: "Icônes et symboles",
    de: "Icons & Symbole",
    es: "Iconos y símbolos",
    pt: "Ícones e símbolos",
    ar: "الأيقونات والرموز",
  },
  writing: {
    en: "Writing & Format",
    zh: "文案与格式",
    "zh-tw": "文案與格式",
    ja: "ライティングと書式",
    ko: "문구 및 서식",
    fr: "Rédaction et formats",
    de: "Text & Formate",
    es: "Redacción y formato",
    pt: "Redação e formato",
    ar: "الكتابة والتنسيق",
  },
  states: {
    en: "States & Loading",
    zh: "交互与加载状态",
    "zh-tw": "互動與載入狀態",
    ja: "インタラクションと読み込み状態",
    ko: "인터랙션 및 로딩 상태",
    fr: "États et chargement",
    de: "Zustände & Ladeverhalten",
    es: "Estados y carga",
    pt: "Estados e carregamento",
    ar: "الحالات والتحميل",
  },
  keyboards: {
    en: "Keyboard & Focus",
    zh: "键盘、焦点与指针",
    "zh-tw": "鍵盤、焦點與指標",
    ja: "キーボード・フォーカス・ポインター",
    ko: "키보드, 포커스 및 포인터",
    fr: "Clavier et focus",
    de: "Tastatur & Fokus",
    es: "Teclado y foco",
    pt: "Teclado e foco",
    ar: "لوحة المفاتيح والتركيز",
  },
  "touch-gestures": {
    en: "Touch & Gestures",
    zh: "触控与手势",
    "zh-tw": "觸控與手勢",
    ja: "タッチとジェスチャー",
    ko: "터치 및 제스처",
    fr: "Tactile et gestes",
    de: "Touch & Gesten",
    es: "Táctil y gestos",
    pt: "Toque e gestos",
    ar: "اللمس والإيماءات",
  },
  motion: {
    en: "Motion & Transitions",
    zh: "动效与页面转场",
    "zh-tw": "動效與頁面轉場",
    ja: "モーションとページ遷移",
    ko: "모션 및 페이지 전환",
    fr: "Mouvement et transitions",
    de: "Bewegung & Übergänge",
    es: "Movimiento y transiciones",
    pt: "Movimento e transições",
    ar: "الحركة والانتقالات",
  },
  charting: {
    en: "Charting Data",
    zh: "数据可视化",
    "zh-tw": "資料視覺化",
    ja: "データ可視化",
    ko: "데이터 시각화",
    fr: "Visualisation de données",
    de: "Datenvisualisierung",
    es: "Visualización de datos",
    pt: "Visualização de dados",
    ar: "تصوير البيانات",
  },
  "entering-data": {
    en: "Entering Data",
    zh: "表单与输入",
    "zh-tw": "表單與輸入",
    ja: "フォームとデータ入力",
    ko: "폼 및 데이터 입력",
    fr: "Saisie de données",
    de: "Dateneingabe",
    es: "Entrada de datos",
    pt: "Entrada de dados",
    ar: "إدخال البيانات",
  },
  feedback: {
    en: "Feedback & Acoustics",
    zh: "反馈、通知与微声",
    "zh-tw": "回饋、通知與微聲",
    ja: "フィードバックとサウンド",
    ko: "피드백, 알림 및 사운드",
    fr: "Retours et acoustique",
    de: "Feedback & Akustik",
    es: "Respuestas y acústica",
    pt: "Feedback e acústica",
    ar: "الاستجابة والصوتيات",
  },
  modality: {
    en: "Modality & Recovery",
    zh: "弹窗、确认与容错",
    "zh-tw": "彈窗、確認與容錯",
    ja: "モーダルと復元",
    ko: "모달, 확인 및 복구",
    fr: "Modalité et récupération",
    de: "Modalität & Wiederherstellung",
    es: "Modalidad y recuperación",
    pt: "Modalidade e recuperação",
    ar: "النوافذ والاسترداد",
  },
  searching: {
    en: "Searching",
    zh: "搜索与命令",
    "zh-tw": "搜尋與命令",
    ja: "検索とコマンド",
    ko: "검색 및 명령",
    fr: "Recherche et commandes",
    de: "Suche & Befehle",
    es: "Búsqueda y comandos",
    pt: "Busca e comandos",
    ar: "البحث والأوامر",
  },
  settings: {
    en: "Settings & Privacy",
    zh: "设置、隐私与权限",
    "zh-tw": "設定、隱私與權限",
    ja: "設定とプライバシー",
    ko: "설정, 개인정보 및 권한",
    fr: "Paramètres et confidentialité",
    de: "Einstellungen & Datenschutz",
    es: "Ajustes y privacidad",
    pt: "Configurações e privacidade",
    ar: "الإعدادات والخصوصية",
  },
  onboarding: {
    en: "Onboarding & Empty",
    zh: "引导与空状态",
    "zh-tw": "引導與空狀態",
    ja: "オンボーディングと空状態",
    ko: "온보딩 및 빈 상태",
    fr: "Prise en main et états vides",
    de: "Einstieg & Leerzustände",
    es: "Inicio y estados vacíos",
    pt: "Integração e estados vazios",
    ar: "الإرشاد والحالات الفارغة",
  },
  collaboration: {
    en: "Collaboration",
    zh: "协作、分享与文件",
    "zh-tw": "協作、分享與檔案",
    ja: "コラボレーションと共有",
    ko: "협업, 공유 및 파일",
    fr: "Collaboration et partage",
    de: "Zusammenarbeit & Teilen",
    es: "Colaboración y archivos",
    pt: "Colaboração e arquivos",
    ar: "التعاون والمشاركة والملفات",
  },
  "generative-ai": {
    en: "Generative AI",
    zh: "生成式 AI 体验",
    "zh-tw": "生成式 AI 體驗",
    ja: "生成 AI 体験",
    ko: "생성형 AI 경험",
    fr: "IA générative",
    de: "Generative KI",
    es: "IA generativa",
    pt: "IA generativa",
    ar: "تجربة الذكاء الاصطناعي التوليدي",
  },
  accessibility: {
    en: "Accessibility & I18n",
    zh: "无障碍与多语言",
    "zh-tw": "無障礙與多語言",
    ja: "アクセシビリティと多言語",
    ko: "접근성 및 다국어",
    fr: "Accessibilité et i18n",
    de: "Barrierefreiheit & I18n",
    es: "Accesibilidad e i18n",
    pt: "Acessibilidade e i18n",
    ar: "إمكانية الوصول وتعدد اللغات",
  },
  printing: {
    en: "Printing & Offline",
    zh: "打印与离线",
    "zh-tw": "列印與離線",
    ja: "印刷とオフライン",
    ko: "인쇄 및 오프라인",
    fr: "Impression et hors ligne",
    de: "Drucken & Offline",
    es: "Impresión y sin conexión",
    pt: "Impressão e offline",
    ar: "الطباعة والعمل دون اتصال",
  },
  platforms: {
    en: "Platforms & Delivery",
    zh: "多端适配",
    "zh-tw": "多端適配",
    ja: "マルチプラットフォーム",
    ko: "멀티 플랫폼",
    fr: "Plateformes et distribution",
    de: "Plattformen & Auslieferung",
    es: "Plataformas y entrega",
    pt: "Plataformas e entrega",
    ar: "المنصات والتسليم",
  },
  "component-architecture": {
    en: "Component Architecture",
    zh: "组件架构",
    "zh-tw": "元件架構",
    ja: "コンポーネント設計",
    ko: "컴포넌트 아키텍처",
    fr: "Architecture des composants",
    de: "Komponentenarchitektur",
    es: "Arquitectura de componentes",
    pt: "Arquitetura de componentes",
    ar: "معمارية المكوّنات",
  },
};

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
      COMPONENT_CATEGORIES.map((c) => [c.id, pickLocalized(locale, COMMAND_CATEGORY_LABELS[c.id])])
    );
    const systemGroupLabelById = new Map(
      SYSTEM_GROUPS.map((g) => [g.id, pickLocalized(locale, COMMAND_SYSTEM_GROUP_LABELS[g.id])])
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
        id: "page-ai-genui-bridge",
        group: pagesGroup,
        label: pickLocalized(locale, {
          en: "GenUI DevTools & OpenUI / AG-UI / Channels",
          zh: "GenUI 调试台与 OpenUI / AG-UI / 多渠道",
          "zh-tw": "GenUI 除錯台與 OpenUI / AG-UI / 多管道",
          ja: "GenUI DevTools・OpenUI / AG-UI / チャネル",
          ko: "GenUI DevTools 및 OpenUI / AG-UI / 채널",
          fr: "GenUI DevTools et OpenUI / AG-UI / Canaux",
          de: "GenUI DevTools & OpenUI / AG-UI / Kanäle",
          es: "GenUI DevTools y OpenUI / AG-UI / Canales",
          pt: "GenUI DevTools e OpenUI / AG-UI / Canais",
          ar: "أدوات GenUI وOpenUI / AG-UI / القنوات",
        }),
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
      const localizedTitle = COMMAND_SYSTEM_TOPIC_TITLES[topic.slug]
        ? pickLocalized(locale, COMMAND_SYSTEM_TOPIC_TITLES[topic.slug]!)
        : locale === "zh"
          ? topic.titleZh
          : topic.titleEn;
      return {
        id: `system-${topic.slug}`,
        group: `${messages.commandMenu.systemGroupPrefix} · ${groupLabel}`,
        label:
          locale === "zh" || locale === "zh-tw"
            ? `${localizedTitle} · ${topic.titleEn}`
            : localizedTitle,
        hint: `/system/${topic.slug}`,
        keywords: [
          topic.slug,
          topic.titleZh,
          topic.titleEn,
          localizedTitle,
          formatTopicIndex(topic.order),
          ...topic.keywords,
        ],
        onSelect: () => navigateHref(`/${locale}/system/${topic.slug}`),
      };
    });

    const componentItems: ToneCommandItem[] = COMPONENT_CATALOG_INDEX.map((entry) => {
      const catLabel = categoryLabelById.get(entry.category) ?? entry.category;
      const localizedName = tComponentsMeta(entry.nameZh, entry.name);
      return {
        id: `comp-${entry.slug}`,
        group: `${messages.commandMenu.componentsGroupPrefix} · ${catLabel}`,
        label: localizedName !== entry.name ? `${entry.name} · ${localizedName}` : entry.name,
        hint: entry.exportName,
        keywords: [entry.slug, entry.nameZh, localizedName, ...entry.keywords],
        onSelect: () => navigateHref(`/${locale}/components/${entry.slug}`),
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
    />
  );
}
