/* ==========================================================================
 * Tone UI · Showcase Directory
 *
 * Add a project via PR:
 *   1. Drop a 16:10 preview under `apps/web/public/showcase/` (optional `-dark.webp`).
 *   2. Append an entry to `SHOWCASE_PROJECTS` below.
 * ========================================================================== */

import type { Locale } from "@tonenote/core";
import { pickLocalized } from "@/lib/i18n";

export type ShowcaseLocalizedText = Readonly<Record<Locale, string>>;

export interface ShowcaseProject {
  readonly slug: string;
  readonly name: ShowcaseLocalizedText;
  readonly url: string;
  readonly displayDomain: string;
  readonly summary: ShowcaseLocalizedText;
  readonly preview: {
    readonly light: string;
    readonly dark?: string;
    readonly alt: ShowcaseLocalizedText;
  };
  readonly addedAt: string;
}

export const SHOWCASE_ISSUE_URL =
  "https://github.com/realchendahuang/tonenote/issues/new?template=submit-showcase.yml";
export const SHOWCASE_PR_EDIT_URL =
  "https://github.com/realchendahuang/tonenote/edit/main/apps/web/src/data/showcase.ts";
export const SHOWCASE_EMAIL = "realchendahuang@gmail.com";

export function buildShowcaseMailtoHref(locale: Locale): string {
  const subject = pickLocalized(locale, {
    en: "[Tone UI Showcase] Project Name",
    zh: "[Tone UI 作品展投稿] 项目名称",
    "zh-tw": "[Tone UI 作品展投稿] 專案名稱",
    ja: "[Tone UI ショーケース応募] プロジェクト名",
    ko: "[Tone UI 쇼케이스 제출] 프로젝트 이름",
    fr: "[Vitrine Tone UI] Nom du projet",
    de: "[Tone UI Showcase] Projektname",
    es: "[Muestras Tone UI] Nombre del proyecto",
    pt: "[Vitrine Tone UI] Nome do projeto",
    ar: "[معرض Tone UI] اسم المشروع",
  });
  const body = pickLocalized(locale, {
    en: "Project Name:\nLive URL:\nOne-line summary:\n(Attach a 16:10 screenshot if available)",
    zh: "项目名称：\n在线地址：\n一句话简介：\n（可附 16:10 截图）",
    "zh-tw": "專案名稱：\n線上網址：\n一句話簡介：\n（可附上 16:10 螢幕截圖）",
    ja: "プロジェクト名：\n公開 URL：\n一行紹介：\n（可能であれば 16:10 のスクリーンショットを添付してください）",
    ko: "프로젝트 이름:\n라이브 URL:\n한 줄 소개:\n(가능하다면 16:10 스크린샷을 첨부해 주시기 바랍니다)",
    fr: "Nom du projet :\nURL en ligne :\nRésumé en une phrase :\n(Joignez une capture d'écran 16:10 si disponible)",
    de: "Projektname:\nLive-URL:\nKurzbeschreibung (ein Satz):\n(Falls vorhanden, bitte einen 16:10-Screenshot anhängen)",
    es: "Nombre del proyecto:\nURL en línea:\nResumen en una línea:\n(Adjunta una captura 16:10 si la tienes)",
    pt: "Nome do projeto:\nURL no ar:\nResumo em uma frase:\n(Anexe uma captura 16:10 se disponível)",
    ar: "اسم المشروع:\nالرابط المباشر:\nملخص في سطر واحد:\n(يُرجى إرفاق لقطة شاشة بنسبة 16:10 إن توفرت)",
  });
  return `mailto:${SHOWCASE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildShowcaseOutboundUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (!parsed.searchParams.has("ref")) {
      parsed.searchParams.set("ref", "tonenote");
    }
    return parsed.toString();
  } catch {
    return rawUrl;
  }
}

export const SHOWCASE_PROJECTS: readonly ShowcaseProject[] = [
  {
    slug: "chendahuang",
    name: {
      en: "Chen Dahuang",
      zh: "陈大黄",
      "zh-tw": "陳大黃",
      ja: "陳大黄",
      ko: "Chen Dahuang",
      fr: "Chen Dahuang",
      de: "Chen Dahuang",
      es: "Chen Dahuang",
      pt: "Chen Dahuang",
      ar: "Chen Dahuang",
    },
    url: "https://chendahuang.com",
    displayDomain: "chendahuang.com",
    summary: {
      en: "Personal portfolio & essays",
      zh: "个人作品与内容陈列站",
      "zh-tw": "個人作品與文章陳列站",
      ja: "ポートフォリオ・ブログ",
      ko: "개인 포트폴리오 및 에세이",
      fr: "Portfolio personnel et essais",
      de: "Persönliches Portfolio & Essays",
      es: "Portafolio personal y ensayos",
      pt: "Portfólio pessoal e ensaios",
      ar: "معرض أعمال شخصي ومقالات",
    },
    preview: {
      light: "/showcase/chendahuang-light.webp",
      dark: "/showcase/chendahuang-dark.webp",
      alt: {
        en: "Preview of chendahuang.com",
        zh: "陈大黄个人主页预览（chendahuang.com）",
        "zh-tw": "陳大黃個人首頁預覽（chendahuang.com）",
        ja: "chendahuang.com のプレビュー",
        ko: "chendahuang.com 미리보기",
        fr: "Aperçu de chendahuang.com",
        de: "Vorschau von chendahuang.com",
        es: "Vista previa de chendahuang.com",
        pt: "Prévia de chendahuang.com",
        ar: "معاينة موقع chendahuang.com",
      },
    },
    addedAt: "2026-12-16",
  },
  {
    slug: "mori",
    name: {
      en: "Mori",
      zh: "Mori",
      "zh-tw": "Mori",
      ja: "Mori",
      ko: "Mori",
      fr: "Mori",
      de: "Mori",
      es: "Mori",
      pt: "Mori",
      ar: "Mori",
    },
    url: "https://github.com/lmy414/mori",
    displayDomain: "github.com/lmy414/mori",
    summary: {
      en: "AI browser workspace with a Tone UI sidebar",
      zh: "基于 Tone UI 的 AI 浏览器工作区",
      "zh-tw": "基於 Tone UI 的 AI 瀏覽器工作區",
      ja: "Tone UI 製サイドバーを備えた AI ブラウザワークスペース",
      ko: "Tone UI 사이드바를 갖춘 AI 브라우저 워크스페이스",
      fr: "Espace de travail navigateur IA avec barre latérale Tone UI",
      de: "KI-Browser-Arbeitsbereich mit Tone-UI-Seitenleiste",
      es: "Espacio de navegador con IA y barra lateral en Tone UI",
      pt: "Espaço de navegador com IA e barra lateral em Tone UI",
      ar: "مساحة متصفّح بالذكاء الاصطناعي بواجهة Tone UI",
    },
    preview: {
      light: "/showcase/mori.webp",
      dark: "/showcase/mori-dark.webp",
      alt: {
        en: "Preview of Mori: a light empty state and a dark conversation with tool steps",
        zh: "Mori 侧栏预览：左侧浅色空状态，右侧深色对话与工具步骤",
        "zh-tw": "Mori 側欄預覽：左側淺色空狀態，右側深色對話與工具步驟",
        ja: "Mori サイドバーのプレビュー：ライトの空状態とダークの会話・ツールステップ",
        ko: "Mori 사이드바 미리보기: 라이트 빈 상태와 다크 대화 및 도구 단계",
        fr: "Aperçu de Mori : état vide en mode clair et conversation avec étapes d'outils en mode sombre",
        de: "Vorschau von Mori: heller Leerzustand und dunkle Unterhaltung mit Werkzeugschritten",
        es: "Vista previa de Mori: estado vacío claro y conversación oscura con pasos de herramientas",
        pt: "Prévia do Mori: estado vazio claro e conversa escura com etapas de ferramentas",
        ar: "معاينة Mori: حالة فارغة في الوضع الفاتح ومحادثة مع خطوات الأدوات في الوضع الداكن",
      },
    },
    addedAt: "2026-12-16",
  },
  {
    slug: "flaremo",
    name: {
      en: "FlareMo",
      zh: "FlareMo",
      "zh-tw": "FlareMo",
      ja: "FlareMo",
      ko: "FlareMo",
      fr: "FlareMo",
      de: "FlareMo",
      es: "FlareMo",
      pt: "FlareMo",
      ar: "FlareMo",
    },
    url: "https://flaremo.app",
    displayDomain: "flaremo.app",
    summary: {
      en: "AI-native second brain on Cloudflare",
      zh: "跑在 Cloudflare 上的 AI 原生第二大脑",
      "zh-tw": "運行於 Cloudflare 上的 AI 原生第二大腦",
      ja: "Cloudflare 上で動く AI ネイティブなセカンドブレイン",
      ko: "Cloudflare 위에서 실행되는 AI 네이티브 세컨드 브레인",
      fr: "Second cerveau natif IA propulsé par Cloudflare",
      de: "KI-natives Second Brain auf Cloudflare",
      es: "Segundo cerebro nativo de IA sobre Cloudflare",
      pt: "Segundo cérebro nativo de IA na Cloudflare",
      ar: "عقل ثانٍ أصيل للذكاء الاصطناعي يعمل على Cloudflare",
    },
    preview: {
      light: "/showcase/flaremo-light.webp",
      dark: "/showcase/flaremo-dark.webp",
      alt: {
        en: "Preview of FlareMo, an AI-native second brain on Cloudflare",
        zh: "FlareMo 首页预览，零服务器 AI 第二大脑",
        "zh-tw": "FlareMo 首頁預覽，無伺服器 AI 第二大腦",
        ja: "FlareMo のトップページプレビュー（Cloudflare 上の AI セカンドブレイン）",
        ko: "Cloudflare 기반 AI 네이티브 세컨드 브레인 FlareMo 미리보기",
        fr: "Aperçu de FlareMo, un second cerveau natif IA sur Cloudflare",
        de: "Vorschau von FlareMo, einem KI-nativen Second Brain auf Cloudflare",
        es: "Vista previa de FlareMo, un segundo cerebro nativo de IA en Cloudflare",
        pt: "Prévia do FlareMo, um segundo cérebro nativo de IA na Cloudflare",
        ar: "معاينة FlareMo، عقل ثانٍ أصيل للذكاء الاصطناعي على Cloudflare",
      },
    },
    addedAt: "2026-12-16",
  },
  {
    slug: "feedsieve",
    name: {
      en: "FeedSieve",
      zh: "福滤娃 FeedSieve",
      "zh-tw": "福濾娃 FeedSieve",
      ja: "FeedSieve",
      ko: "FeedSieve",
      fr: "FeedSieve",
      de: "FeedSieve",
      es: "FeedSieve",
      pt: "FeedSieve",
      ar: "FeedSieve",
    },
    url: "https://feedsieve.win",
    displayDomain: "feedsieve.win",
    summary: {
      en: "Local-first copilot for a cleaner X timeline",
      zh: "净化 X 信息流的本地优先副驾驶",
      "zh-tw": "淨化 X 動態時報的本機優先副駕駛",
      ja: "X のタイムラインを浄化するローカル優先コパイロット",
      ko: "더 깔끔한 X 타임라인을 위한 로컬 우선 코파일럿",
      fr: "Copilote local-first pour un fil X plus serein",
      de: "Local-first-Copilot für eine aufgeräumte X-Timeline",
      es: "Copiloto local-first para un cronograma de X más limpio",
      pt: "Copiloto local-first para uma linha do tempo do X mais limpa",
      ar: "مساعد محلي أولاً لتنقية الخط الزمني على X",
    },
    preview: {
      light: "/showcase/feedsieve-light.webp",
      dark: "/showcase/feedsieve-dark.webp",
      alt: {
        en: "Preview of FeedSieve, a cleaner X timeline copilot",
        zh: "福滤娃 FeedSieve 首页预览，X 信息流净化工具",
        "zh-tw": "福濾娃 FeedSieve 首頁預覽，X 動態時報淨化工具",
        ja: "FeedSieve のトップページプレビュー（X タイムライン浄化コパイロット）",
        ko: "X 타임라인 정화 코파일럿 FeedSieve 미리보기",
        fr: "Aperçu de FeedSieve, copilote pour un fil X plus propre",
        de: "Vorschau von FeedSieve, dem Copiloten für eine sauberere X-Timeline",
        es: "Vista previa de FeedSieve, copiloto para limpiar el cronograma de X",
        pt: "Prévia do FeedSieve, copiloto para uma linha do tempo do X mais limpa",
        ar: "معاينة FeedSieve، مساعد لتنقية الخط الزمني على X",
      },
    },
    addedAt: "2026-12-16",
  },
  {
    slug: "ladybox",
    name: {
      en: "LadyBox",
      zh: "LadyBox",
      "zh-tw": "LadyBox",
      ja: "LadyBox",
      ko: "LadyBox",
      fr: "LadyBox",
      de: "LadyBox",
      es: "LadyBox",
      pt: "LadyBox",
      ar: "LadyBox",
    },
    url: "https://ladybox.chendahuang.com",
    displayDomain: "ladybox.chendahuang.com",
    summary: {
      en: "An isolated macOS workbench for Claude Code",
      zh: "为 Claude Code 隔离出的 macOS 工作台",
      "zh-tw": "為 Claude Code 打造的隔離式 macOS 工作台",
      ja: "Claude Code のための隔離された macOS ワークベンチ",
      ko: "Claude Code를 위한 격리된 macOS 워크벤치",
      fr: "Établi macOS isolé pour Claude Code",
      de: "Isolierte macOS-Workbench für Claude Code",
      es: "Entorno de trabajo macOS aislado para Claude Code",
      pt: "Bancada macOS isolada para o Claude Code",
      ar: "بيئة عمل macOS معزولة لـ Claude Code",
    },
    preview: {
      light: "/showcase/ladybox-light.webp",
      dark: "/showcase/ladybox-dark.webp",
      alt: {
        en: "Preview of LadyBox, an isolated macOS workbench for Claude Code",
        zh: "LadyBox 首页预览，Claude Code 的隔离 macOS 工作台",
        "zh-tw": "LadyBox 首頁預覽，Claude Code 的隔離式 macOS 工作台",
        ja: "LadyBox のトップページプレビュー（Claude Code 用隔離 macOS ワークベンチ）",
        ko: "Claude Code용 격리 macOS 워크벤치 LadyBox 미리보기",
        fr: "Aperçu de LadyBox, un établi macOS isolé pour Claude Code",
        de: "Vorschau von LadyBox, einer isolierten macOS-Workbench für Claude Code",
        es: "Vista previa de LadyBox, un entorno macOS aislado para Claude Code",
        pt: "Prévia do LadyBox, uma bancada macOS isolada para o Claude Code",
        ar: "معاينة LadyBox، بيئة عمل macOS معزولة لـ Claude Code",
      },
    },
    addedAt: "2026-12-16",
  },
  {
    slug: "cleanyourdroid",
    name: {
      en: "CleanYourDroid",
      zh: "CleanYourDroid",
      "zh-tw": "CleanYourDroid",
      ja: "CleanYourDroid",
      ko: "CleanYourDroid",
      fr: "CleanYourDroid",
      de: "CleanYourDroid",
      es: "CleanYourDroid",
      pt: "CleanYourDroid",
      ar: "CleanYourDroid",
    },
    url: "https://github.com/realchendahuang/cleanyourdroid",
    displayDomain: "github.com/realchendahuang/cleanyourdroid",
    summary: {
      en: "AI-native, rootless Android optimization studio",
      zh: "AI 原生的 Android 免 Root 优化工作台",
      "zh-tw": "AI 原生的 Android 免 Root 最佳化工作台",
      ja: "AI ネイティブの root 不要 Android 最適化スタジオ",
      ko: "AI 네이티브 무루팅 Android 최적화 스튜디오",
      fr: "Studio d'optimisation Android natif IA sans root",
      de: "KI-natives Android-Optimierungsstudio ohne Root",
      es: "Estudio de optimización Android nativo de IA sin root",
      pt: "Estúdio de otimização Android nativo de IA sem root",
      ar: "استوديو تحسين Android أصيل بالذكاء الاصطناعي دون روت",
    },
    preview: {
      light: "/showcase/cleanyourdroid.webp",
      dark: "/showcase/cleanyourdroid-dark.webp",
      alt: {
        en: "Preview of CleanYourDroid's device checkup dashboard",
        zh: "CleanYourDroid 全面体检界面预览",
        "zh-tw": "CleanYourDroid 全面體檢介面預覽",
        ja: "CleanYourDroid のデバイス診断画面プレビュー",
        ko: "CleanYourDroid 기기 진단 대시보드 미리보기",
        fr: "Aperçu du tableau de bord de diagnostic de CleanYourDroid",
        de: "Vorschau des Geräte-Checkup-Dashboards von CleanYourDroid",
        es: "Vista previa del panel de diagnóstico de dispositivos de CleanYourDroid",
        pt: "Prévia do painel de diagnóstico de dispositivos do CleanYourDroid",
        ar: "معاينة لوحة فحص الجهاز في CleanYourDroid",
      },
    },
    addedAt: "2026-12-16",
  },
];
