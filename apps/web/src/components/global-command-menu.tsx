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
import { OPEN_COMMAND_EVENT } from "@/lib/studio-events";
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
    en: "Principles",
    zh: "设计原则",
    "zh-tw": "設計原則",
    ja: "デザイン原則",
    ko: "디자인 원칙",
    fr: "Principes",
    de: "Prinzipien",
    es: "Principios",
    pt: "Princípios",
    ar: "المبادئ",
  },
  identity: {
    en: "Brand & App Icons",
    zh: "品牌与标志",
    "zh-tw": "品牌與標誌",
    ja: "ブランドとアプリアイコン",
    ko: "브랜드 및 앱 아이콘",
    fr: "Marque et icônes d'app",
    de: "Marke & App-Icons",
    es: "Marca e iconos de app",
    pt: "Marca e ícones de app",
    ar: "الهوية وأيقونات التطبيق",
  },
  graphics: {
    en: "Graphics & Images",
    zh: "图形与图片",
    "zh-tw": "圖形與圖片",
    ja: "グラフィックと画像",
    ko: "그래픽 및 이미지",
    fr: "Graphismes et images",
    de: "Grafiken & Bilder",
    es: "Gráficos e imágenes",
    pt: "Gráficos e imagens",
    ar: "الرسومات والصور",
  },
  redlines: {
    en: "Craft Standards",
    zh: "品质基准",
    "zh-tw": "品質基準",
    ja: "クラフト基準",
    ko: "품질 기준",
    fr: "Standards de finition",
    de: "Qualitätsstandards",
    es: "Estándares de calidad",
    pt: "Padrões de acabamento",
    ar: "معايير الحِرفية",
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
    en: "Color",
    zh: "色彩",
    "zh-tw": "色彩",
    ja: "カラー",
    ko: "색상",
    fr: "Couleur",
    de: "Farbe",
    es: "Color",
    pt: "Cor",
    ar: "الألوان",
  },
  "dark-mode": {
    en: "Dark Mode",
    zh: "深色模式",
    "zh-tw": "深色模式",
    ja: "ダークモード",
    ko: "다크 모드",
    fr: "Mode sombre",
    de: "Dunkelmodus",
    es: "Modo oscuro",
    pt: "Modo escuro",
    ar: "الوضع الداكن",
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
    en: "Layout & Spacing",
    zh: "布局与间距",
    "zh-tw": "版面配置與間距",
    ja: "レイアウトと余白",
    ko: "레이아웃 및 간격",
    fr: "Mise en page et espacement",
    de: "Layout & Abstände",
    es: "Diseño y espaciado",
    pt: "Layout e espaçamento",
    ar: "التخطيط والتباعد",
  },
  density: {
    en: "Density",
    zh: "信息密度",
    "zh-tw": "資訊密度",
    ja: "情報密度",
    ko: "정보 밀도",
    fr: "Densité",
    de: "Dichte",
    es: "Densidad",
    pt: "Densidade",
    ar: "كثافة المعلومات",
  },
  shape: {
    en: "Shape & Borders",
    zh: "圆角与边框",
    "zh-tw": "圓角與邊框",
    ja: "形状と境界線",
    ko: "형태 및 테두리",
    fr: "Formes et bordures",
    de: "Formen & Konturen",
    es: "Formas y bordes",
    pt: "Formas e bordas",
    ar: "الأشكال والحدود",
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
  elevation: {
    en: "Elevation & Shadows",
    zh: "阴影与层级",
    "zh-tw": "陰影與層級",
    ja: "エレベーションと影",
    ko: "고도 및 그림자",
    fr: "Élévation et ombres",
    de: "Tiefe & Schatten",
    es: "Elevación y sombras",
    pt: "Elevação e sombras",
    ar: "الارتفاع والظلال",
  },
  layering: {
    en: "Layering & Z-Index",
    zh: "堆叠层级",
    "zh-tw": "堆疊層級",
    ja: "レイヤーと Z-Index",
    ko: "레이어 및 Z-Index",
    fr: "Empilement et Z-Index",
    de: "Ebenen & Z-Index",
    es: "Capas y Z-Index",
    pt: "Camadas e Z-Index",
    ar: "الطبقات وZ-Index",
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
    en: "Interaction States",
    zh: "交互状态",
    "zh-tw": "互動狀態",
    ja: "インタラクション状態",
    ko: "인터랙션 상태",
    fr: "États d'interaction",
    de: "Interaktionszustände",
    es: "Estados de interacción",
    pt: "Estados de interação",
    ar: "حالات التفاعل",
  },
  "focus-pointer": {
    en: "Focus & Pointer",
    zh: "焦点与指针",
    "zh-tw": "焦點與指標",
    ja: "フォーカスとポインター",
    ko: "포커스 및 포인터",
    fr: "Focus et pointeur",
    de: "Fokus & Zeiger",
    es: "Foco y puntero",
    pt: "Foco e ponteiro",
    ar: "التركيز والمؤشّر",
  },
  keyboards: {
    en: "Keyboards",
    zh: "键盘与快捷键",
    "zh-tw": "鍵盤與快速鍵",
    ja: "キーボードとショートカット",
    ko: "키보드 및 단축키",
    fr: "Clavier et raccourcis",
    de: "Tastatur & Kürzel",
    es: "Teclado y atajos",
    pt: "Teclado e atalhos",
    ar: "لوحة المفاتيح والاختصارات",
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
    en: "Motion",
    zh: "动态效果",
    "zh-tw": "動態效果",
    ja: "モーション",
    ko: "모션",
    fr: "Mouvement",
    de: "Bewegung",
    es: "Movimiento",
    pt: "Movimento",
    ar: "الحركة",
  },
  transitions: {
    en: "Page Transitions",
    zh: "页面转场",
    "zh-tw": "頁面轉場",
    ja: "ページ遷移",
    ko: "페이지 전환",
    fr: "Transitions de page",
    de: "Seitenübergänge",
    es: "Transiciones de página",
    pt: "Transições de página",
    ar: "انتقالات الصفحة",
  },
  "sound-haptics": {
    en: "Audio & Haptics",
    zh: "音效与触感",
    "zh-tw": "音效與觸覺回饋",
    ja: "サウンドと触覚",
    ko: "사운드 및 햅틱",
    fr: "Son et haptique",
    de: "Ton & Haptik",
    es: "Audio y háptica",
    pt: "Áudio e resposta tátil",
    ar: "الصوت والاهتزاز اللمسي",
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
    en: "Feedback & Alerts",
    zh: "反馈与通知",
    "zh-tw": "回饋與通知",
    ja: "フィードバックと通知",
    ko: "피드백 및 알림",
    fr: "Retours et alertes",
    de: "Feedback & Hinweise",
    es: "Avisos y alertas",
    pt: "Feedback e alertas",
    ar: "الاستجابة والتنبيهات",
  },
  loading: {
    en: "Loading",
    zh: "加载策略",
    "zh-tw": "載入策略",
    ja: "読み込み戦略",
    ko: "로딩 전략",
    fr: "Chargement",
    de: "Ladeverhalten",
    es: "Carga",
    pt: "Carregamento",
    ar: "استراتيجيات التحميل",
  },
  modality: {
    en: "Modality",
    zh: "弹窗与浮层",
    "zh-tw": "彈窗與浮層",
    ja: "モーダルとオーバーレイ",
    ko: "모달 및 오버레이",
    fr: "Modalité et surcouches",
    de: "Modalität & Overlays",
    es: "Modalidad y capas",
    pt: "Modalidade e sobreposições",
    ar: "النوافذ والطبقات العائمة",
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
    en: "Settings",
    zh: "设置与偏好",
    "zh-tw": "設定與偏好",
    ja: "設定と環境設定",
    ko: "설정 및 환경설정",
    fr: "Paramètres",
    de: "Einstellungen",
    es: "Ajustes",
    pt: "Configurações",
    ar: "الإعدادات والتفضيلات",
  },
  "undo-destructive": {
    en: "Undo & Destructive",
    zh: "撤销与容错",
    "zh-tw": "復原與容錯",
    ja: "元に戻すと破壊的操作",
    ko: "실행 취소 및 파괴적 작업",
    fr: "Annulation et actions destructives",
    de: "Rückgängig & Destruktives",
    es: "Deshacer y acciones destructivas",
    pt: "Desfazer e ações destrutivas",
    ar: "التراجع والإجراءات التدميرية",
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
    en: "Accessibility",
    zh: "无障碍与系统偏好",
    "zh-tw": "無障礙與系統偏好",
    ja: "アクセシビリティ",
    ko: "접근성",
    fr: "Accessibilité",
    de: "Barrierefreiheit",
    es: "Accesibilidad",
    pt: "Acessibilidade",
    ar: "إمكانية الوصول",
  },
  "rtl-i18n": {
    en: "RTL & I18n",
    zh: "多语言与排版方向",
    "zh-tw": "多語言與排版方向",
    ja: "多言語と RTL",
    ko: "다국어 및 RTL",
    fr: "RTL et internationalisation",
    de: "RTL & I18n",
    es: "RTL e i18n",
    pt: "RTL e i18n",
    ar: "تعدد اللغات واتجاه RTL",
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
  privacy: {
    en: "Privacy & Trust",
    zh: "隐私、权限与信任",
    "zh-tw": "隱私、權限與信任",
    ja: "プライバシーと信頼",
    ko: "개인정보 및 신뢰",
    fr: "Confidentialité et confiance",
    de: "Datenschutz & Vertrauen",
    es: "Privacidad y confianza",
    pt: "Privacidade e confiança",
    ar: "الخصوصية والثقة",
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
          "openui",
          "ag-ui",
          "a2ui",
          "json-render",
          "genui",
          "webmcp",
          "channels",
          "devtools",
          "智能体",
          "审界面",
          "挑毛病",
          "常识",
          "检查",
          "生成式",
          "渠道",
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
          if (isActiveSiteLocale(meta.code)) {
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
