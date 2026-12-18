/* ==========================================================================
 * Tone UI · 10-Locale Editorial SEO Metadata Catalog
 *
 * Handcrafted, publication-grade SEO titles & meta descriptions across all
 * 10 active site locales: en, zh, ja, zh-tw, ko, fr, de, es, pt, ar.
 * Consumed exclusively by `scripts/site-meta.ts` at static build/prerender time.
 * ========================================================================== */

import type { Locale } from "../packages/core/src/index.ts";

export type ExtraSeoLocale = Exclude<Locale, "en" | "zh">;
export type FullLocaleTextMap = Readonly<Record<Locale, string>>;

export interface LocalizedTopicSeo {
  readonly title: string;
  readonly description: string;
}

export type SystemTopicExtraLocaleMap = Readonly<Record<ExtraSeoLocale, LocalizedTopicSeo>>;

/**
 * Formats a `/system/$topic` document `<title>` using each locale's native
 * section separator and localized "System" label.
 */
export function formatSystemTopicTitle(locale: Locale, topicTitle: string): string {
  switch (locale) {
    case "en":
      return `${topicTitle} — Design System & Tailwind v4 Spec | Tone UI`;
    case "zh":
      return `${topicTitle} — 设计系统规范与 CSS Tokens ｜ Tone UI`;
    case "ja":
      return `${topicTitle} — デザインシステム仕様・CSS Tokens ｜ Tone UI`;
    case "zh-tw":
      return `${topicTitle} — 設計系統規範與 CSS Tokens ｜ Tone UI`;
    case "ko":
      return `${topicTitle} — 디자인 시스템 규격 · CSS Tokens | Tone UI`;
    case "fr":
      return `${topicTitle} — Spécification Design System & CSS Tokens | Tone UI`;
    case "de":
      return `${topicTitle} — Designsystem & CSS Tokens Spezifikation | Tone UI`;
    case "es":
      return `${topicTitle} — Especificación Design System y CSS Tokens | Tone UI`;
    case "pt":
      return `${topicTitle} — Especificação Design System e CSS Tokens | Tone UI`;
    case "ar":
      return `${topicTitle} — مواصفات نظام التصميم ورموز CSS | Tone UI`;
  }
}

export function buildComponentDetailSeo(comp: {
  readonly name: string;
  readonly nameZh: string;
  readonly exportName: string;
}): { readonly title: FullLocaleTextMap; readonly description: FullLocaleTextMap } {
  const zhPrefix = comp.nameZh === comp.name ? `${comp.name} ` : `${comp.nameZh}（${comp.name}）`;
  return {
    title: {
      en: `${comp.name} — React 19, Base UI & Tailwind v4 Component | Tone UI`,
      zh: `${zhPrefix}— React 19 & Base UI 组件 ｜ Tone UI`,
      ja: `${comp.name} — React 19・Base UI コンポーネント ｜ Tone UI`,
      "zh-tw": `${comp.name} — React 19 與 Base UI 元件 ｜ Tone UI`,
      ko: `${comp.name} — React 19 · Base UI 컴포넌트 | Tone UI`,
      fr: `${comp.name} — Composant React 19 & Base UI | Tone UI`,
      de: `${comp.name} — React 19 & Base UI Komponente | Tone UI`,
      es: `${comp.name} — Componente React 19 y Base UI | Tone UI`,
      pt: `${comp.name} — Componente React 19 e Base UI | Tone UI`,
      ar: `${comp.name} — مكوّن React 19 وBase UI | Tone UI`,
    },
    description: {
      en: `Live preview, shadcn CLI install, and Props API for Tone UI ${comp.name} (${comp.exportName}) — a React 19, @base-ui/react & Tailwind CSS v4 component.`,
      zh: `Tone UI ${comp.nameZh}（${comp.name} / ${comp.exportName}）实时预览、shadcn CLI 安装命令与 Props API，基于 React 19、@base-ui/react 与 Tailwind CSS v4。`,
      ja: `Tone UI ${comp.name}（${comp.exportName}）のライブプレビュー、shadcn CLI 導入コマンド、Props API（React 19・@base-ui/react・Tailwind CSS v4 対応）。`,
      "zh-tw": `Tone UI ${comp.name}（${comp.exportName}）元件即時預覽、shadcn CLI 安裝指令與 Props API 規格，基於 React 19、@base-ui/react 與 Tailwind CSS v4。`,
      ko: `Tone UI ${comp.name}(${comp.exportName}) 컴포넌트 라이브 프리뷰, shadcn CLI 설치 명령어 및 Props API(React 19 · @base-ui/react · Tailwind CSS v4).`,
      fr: `Aperçu interactif, installation shadcn CLI et API Props du composant Tone UI ${comp.name} (${comp.exportName}) pour React 19, @base-ui/react et Tailwind CSS v4.`,
      de: `Live-Vorschau, shadcn-CLI-Installation und Props-API für die Tone-UI-Komponente ${comp.name} (${comp.exportName}) auf React 19, @base-ui/react & Tailwind CSS v4.`,
      es: `Vista previa interactiva, instalación con shadcn CLI y API de Props para el componente Tone UI ${comp.name} (${comp.exportName}) en React 19, @base-ui/react y Tailwind CSS v4.`,
      pt: `Pré-visualização interativa, instalação via shadcn CLI e API de Props para o componente Tone UI ${comp.name} (${comp.exportName}) em React 19, @base-ui/react e Tailwind CSS v4.`,
      ar: `معاينة تفاعلية وتثبيت عبر shadcn CLI وواجهة Props API لمكوّن ${comp.name} (${comp.exportName}) في Tone UI لـ React 19 و@base-ui/react وTailwind CSS v4.`,
    },
  };
}

export function buildAiPageSeo(totalAuditRuleCount: number): {
  readonly title: FullLocaleTextMap;
  readonly description: FullLocaleTextMap;
} {
  return {
    title: {
      en: "For AI — Tone UI",
      zh: "给 AI 用 ｜ Tone UI",
      ja: "AI 向け ｜ Tone UI",
      "zh-tw": "給 AI 用 ｜ Tone UI",
      ko: "AI용 가이드 — Tone UI",
      fr: "Pour l'IA — Tone UI",
      de: "Für KI — Tone UI",
      es: "Para IA — Tone UI",
      pt: "Para IA — Tone UI",
      ar: "للذكاء الاصطناعي — Tone UI",
    },
    description: {
      en: `Install the Tone UI Live-Sync Agent Skill, run ${totalAuditRuleCount}-rule static + zero-Playwright CDP visual & motion gates, explore @tone-ui/sdk, GenUI 2.0 (@tone-ui/json-render), OpenUI / AG-UI / A2UI 1.0 bridges, 8 IM/Email channels, and native packages.`,
      zh: `安装 Tone UI Live-Sync Skill、执行 ${totalAuditRuleCount} 条三层门禁（静态 + 原生 CDP 视觉与动效）、体验 @tone-ui/sdk 与 GenUI 2.0（OpenUI / AG-UI / A2UI 1.0 / 8 大 IM 与邮件渠道 / 离线 DevTools）及原生包。`,
      ja: `Tone UI Live-Sync Agent Skill の導入、${totalAuditRuleCount} ルール静的・CDP 視覚/モーション監査、@tone-ui/sdk、GenUI 2.0（OpenUI / AG-UI / A2UI 1.0 / 8 チャネル / オフライン DevTools）とネイティブ連携。`,
      "zh-tw": `安裝 Tone UI Live-Sync Agent Skill、執行 ${totalAuditRuleCount} 條三層稽核（靜態 + 原生 CDP 視覺與動效）、體驗 @tone-ui/sdk 與 GenUI 2.0（OpenUI / AG-UI / A2UI 1.0 / 8 大即時通訊與郵件管道 / 離線 DevTools）及原生套件。`,
      ko: `Tone UI Live-Sync Agent Skill 설치, ${totalAuditRuleCount}개 규칙의 정적 및 CDP 시각·모션 검증, @tone-ui/sdk, GenUI 2.0(OpenUI / AG-UI / A2UI 1.0 / 8개 메시징·이메일 채널 / 오프라인 DevTools) 및 네이티브 패키지.`,
      fr: `Installez le skill agent Tone UI Live-Sync, exécutez l'audit en ${totalAuditRuleCount} règles (statique + CDP visuel et mouvement), explorez @tone-ui/sdk, GenUI 2.0 (@tone-ui/json-render), les ponts OpenUI / AG-UI / A2UI 1.0, 8 canaux IM/e-mail et les paquets natifs.`,
      de: `Tone UI Live-Sync Agent Skill installieren, ${totalAuditRuleCount}-Regeln-Prüfung (statisch + CDP-Visuell & Motion) ausführen sowie @tone-ui/sdk, GenUI 2.0 (@tone-ui/json-render), OpenUI-/AG-UI-/A2UI-1.0-Brücken, 8 IM-/E-Mail-Kanäle und native Pakete nutzen.`,
      es: `Instala el Agent Skill Live-Sync de Tone UI, ejecuta la auditoría de ${totalAuditRuleCount} reglas (estática + CDP visual y de movimiento) y explora @tone-ui/sdk, GenUI 2.0 (@tone-ui/json-render), puentes OpenUI / AG-UI / A2UI 1.0, 8 canales IM/correo y paquetes nativos.`,
      pt: `Instale a Agent Skill Live-Sync do Tone UI, execute a auditoria de ${totalAuditRuleCount} regras (estática + CDP visual e de movimento) e explore @tone-ui/sdk, GenUI 2.0 (@tone-ui/json-render), pontes OpenUI / AG-UI / A2UI 1.0, 8 canais IM/e-mail e pacotes nativos.`,
      ar: `ثبّت مهارة Live-Sync Agent Skill من Tone UI وشغّل تدقيق ${totalAuditRuleCount} قاعدة (ثابت + فحص CDP بصري وحركي)، واستكشف @tone-ui/sdk وGenUI 2.0 وجسور OpenUI وAG-UI وA2UI 1.0 و8 قنوات مراسلة وبريد وحزم المنصات الأصلية.`,
    },
  };
}

export const SHOWCASE_PAGE_SEO: {
  readonly title: FullLocaleTextMap;
  readonly description: FullLocaleTextMap;
} = {
  title: {
    en: "Showcase — Tone UI",
    zh: "作品展 ｜ Tone UI",
    ja: "ショーケース ｜ Tone UI",
    "zh-tw": "作品展 ｜ Tone UI",
    ko: "쇼케이스 — Tone UI",
    fr: "Vitrine — Tone UI",
    de: "Showcase & Projekte — Tone UI",
    es: "Muestras — Tone UI",
    pt: "Vitrine — Tone UI",
    ar: "المعرض — Tone UI",
  },
  description: {
    en: "Products, portfolios, and tools built with Tone UI or inspired by its warm-neutral design language. Submit your project via GitHub Issue, PR, or email for permanent showcase placement and referral traffic.",
    zh: "收录使用或借鉴 Tone UI 设计风格的优秀产品与个人站。支持通过 GitHub Issue、PR 或邮箱投稿，通过审核即获长期展示与带来源标识的外链导流。",
    ja: "Tone UI のデザイン言語を採用・参考にした優れたプロダクトや個人サイトのショーケース。GitHub Issue / PR / メールから随時応募できます。",
    "zh-tw":
      "收錄採用或借鏡 Tone UI 暖中性設計語言的優秀產品、工具與個人網站。支援透過 GitHub Issue、PR 或電子郵件投稿，通過審核即可獲得長期展示與來源導流連結。",
    ko: "Tone UI로 구축되었거나 따뜻한 뉴트럴 디자인 언어에서 영감을 받은 제품, 포트폴리오 및 도구 쇼케이스. GitHub Issue, PR 또는 이메일로 프로젝트를 제출하고 영구 전시와 유입 링크를 받아보세요.",
    fr: "Produits, portfolios et outils conçus avec Tone UI ou inspirés par son langage neutre chaleureux. Soumettez votre projet via GitHub Issue, PR ou e-mail pour figurer durablement en vitrine.",
    de: "Produkte, Portfolios und Werkzeuge, die mit Tone UI gebaut oder von seiner warm-neutralen Formensprache inspiriert wurden. Reichen Sie Ihr Projekt per GitHub Issue, PR oder E-Mail für eine dauerhafte Aufnahme ein.",
    es: "Productos, portafolios y herramientas creados con Tone UI o inspirados en su lenguaje visual neutro y cálido. Envía tu proyecto por GitHub Issue, PR o correo para obtener presencia permanente en la galería.",
    pt: "Produtos, portfólios e ferramentas construídos com Tone UI ou inspirados em sua linguagem visual neutra e acolhedora. Envie seu projeto via GitHub Issue, PR ou e-mail para destaque permanente na vitrine.",
    ar: "منتجات ومعارض أعمال وأدوات مبنية باستخدام Tone UI أو مستلهمة من لغته البصرية المحايدة والدافئة. قدّم مشروعك عبر GitHub Issue أو PR أو البريد الإلكتروني للعرض الدائم في المعرض.",
  },
};

export const COMPARISONS_PAGE_SEO: {
  readonly title: FullLocaleTextMap;
  readonly description: FullLocaleTextMap;
} = {
  title: {
    en: "Base UI vs Radix UI & shadcn/ui — React 19 Design System Comparison | Tone UI",
    zh: "Base UI vs Radix UI 与 shadcn/ui：React 19 设计系统选型对比 ｜ Tone UI",
    ja: "Base UI vs Radix UI・shadcn/ui：React 19 デザインシステム比較 ｜ Tone UI",
    "zh-tw": "Base UI vs Radix UI 與 shadcn/ui：React 19 設計系統選型比較 ｜ Tone UI",
    ko: "Base UI vs Radix UI & shadcn/ui — React 19 디자인 시스템 비교 | Tone UI",
    fr: "Base UI vs Radix UI & shadcn/ui — Comparatif Design System React 19 | Tone UI",
    de: "Base UI vs. Radix UI & shadcn/ui — React 19 Designsystem-Vergleich | Tone UI",
    es: "Base UI vs Radix UI y shadcn/ui — Comparativa Design System React 19 | Tone UI",
    pt: "Base UI vs Radix UI e shadcn/ui — Comparativo Design System React 19 | Tone UI",
    ar: "مقارنة Base UI وRadix UI وshadcn/ui — أنظمة تصميم React 19 | Tone UI",
  },
  description: {
    en: "Objective React 19 & Tailwind CSS v4 comparison of Base UI, Radix UI, shadcn/ui, AI UI Skills (Oil UI, Impeccable), and Tone UI—covering architecture layers, design tokens, compliance gates, and when to choose each.",
    zh: "客观对比 Base UI、Radix UI、shadcn/ui、AI UI Skill（Oil UI、Impeccable）与 Tone UI 在 React 19 与 Tailwind CSS v4 中的架构分层、Token 体系、合规门禁与明确选型边界。",
    ja: "React 19・Tailwind CSS v4 環境における Base UI、Radix UI、shadcn/ui、AI UI Skill（Oil UI・Impeccable）、Tone UI のアーキテクチャ階層、トークン設計、品質ゲートと選定基準を客観比較。",
    "zh-tw":
      "客觀比較 Base UI、Radix UI、shadcn/ui、AI UI Skill（Oil UI、Impeccable）與 Tone UI 在 React 19 與 Tailwind CSS v4 中的架構分層、Token 體系、稽核門禁與明確選型邊界。",
    ko: "React 19 및 Tailwind CSS v4 환경에서 Base UI, Radix UI, shadcn/ui, AI UI Skill(Oil UI, Impeccable), Tone UI의 아키텍처 계층, 디자인 토큰, 검증 게이트 및 선택 기준을 객관적으로 비교합니다.",
    fr: "Comparatif objectif React 19 & Tailwind CSS v4 entre Base UI, Radix UI, shadcn/ui, les AI UI Skills (Oil UI, Impeccable) et Tone UI : couches d'architecture, tokens, audits et critères de choix.",
    de: "Objektiver Vergleich von Base UI, Radix UI, shadcn/ui, AI UI Skills (Oil UI, Impeccable) und Tone UI für React 19 & Tailwind CSS v4: Architekturschichten, Design-Tokens, Prüf-Gates und Auswahlkriterien.",
    es: "Comparativa objetiva en React 19 y Tailwind CSS v4 entre Base UI, Radix UI, shadcn/ui, AI UI Skills (Oil UI, Impeccable) y Tone UI: capas de arquitectura, tokens, auditoría y criterios de selección.",
    pt: "Comparativo objetivo em React 19 e Tailwind CSS v4 entre Base UI, Radix UI, shadcn/ui, AI UI Skills (Oil UI, Impeccable) e Tone UI: camadas de arquitetura, tokens, auditoria e critérios de escolha.",
    ar: "مقارنة موضوعية لـ Base UI وRadix UI وshadcn/ui ومهارات AI UI (Oil UI وImpeccable) مع Tone UI في React 19 وTailwind CSS v4: طبقات المعمارية ورموز التصميم وبوابات التدقيق وحدود الاختيار.",
  },
};

export const COMPARISONS_GENUI_PAGE_SEO: {
  readonly title: FullLocaleTextMap;
  readonly description: FullLocaleTextMap;
} = {
  title: {
    en: "OpenUI vs Google A2UI vs AG-UI vs Vercel json-render — Generative UI Comparison | Tone UI",
    zh: "OpenUI vs Google A2UI vs AG-UI vs json-render：生成式 UI 协议横评 ｜ Tone UI",
    ja: "OpenUI vs Google A2UI vs AG-UI vs Vercel json-render：生成 UI プロトコル比較 ｜ Tone UI",
    "zh-tw": "OpenUI vs Google A2UI vs AG-UI vs json-render：生成式 UI 協議橫評 ｜ Tone UI",
    ko: "OpenUI vs Google A2UI vs AG-UI vs Vercel json-render — 생성형 UI 프로토콜 비교 | Tone UI",
    fr: "OpenUI vs Google A2UI vs AG-UI vs Vercel json-render — Comparatif UI Générative | Tone UI",
    de: "OpenUI vs. Google A2UI vs. AG-UI vs. Vercel json-render — Generative-UI-Vergleich | Tone UI",
    es: "OpenUI vs Google A2UI vs AG-UI vs Vercel json-render — Comparativa UI Generativa | Tone UI",
    pt: "OpenUI vs Google A2UI vs AG-UI vs Vercel json-render — Comparativo UI Generativa | Tone UI",
    ar: "مقارنة OpenUI وGoogle A2UI وAG-UI وVercel json-render — بروتوكولات الواجهات التوليدية | Tone UI",
  },
  description: {
    en: "Objective protocol and runtime comparison of OpenUI, Google A2UI, AG-UI, Vercel json-render, and @tone-ui/json-render—covering component allowlists, streaming transport, state sync, multi-channel output, and selection boundaries.",
    zh: "客观横评 OpenUI、Google A2UI、AG-UI、Vercel json-render 与 @tone-ui/json-render 的协议边界、受约束组件白名单、流式传输、状态同步、多端与 IM/邮件通道编译及选型建议。",
    ja: "OpenUI、Google A2UI、AG-UI、Vercel json-render、@tone-ui/json-render のプロトコル階層、許可コンポーネント目録、ストリーミング転送、状態同期、マルチチャネル出力と選定基準を客観比較。",
    "zh-tw":
      "客觀橫評 OpenUI、Google A2UI、AG-UI、Vercel json-render 與 @tone-ui/json-render 的協議分層、受約束元件目錄、串流傳輸、狀態同步、多端與即時通訊通道編譯及選型邊界。",
    ko: "OpenUI, Google A2UI, AG-UI, Vercel json-render, @tone-ui/json-render의 프로토콜 계층, 허용 컴포넌트 카탈로그, 스트리밍 전송, 상태 동기화, 멀티채널 컴파일 및 선택 기준을 객관적으로 비교합니다.",
    fr: "Comparatif objectif d'OpenUI, Google A2UI, AG-UI, Vercel json-render et @tone-ui/json-render : couches protocolaires, catalogues de composants, transport en flux, synchronisation d'état et diffusion multicanale.",
    de: "Objektiver Protokoll- und Laufzeitvergleich von OpenUI, Google A2UI, AG-UI, Vercel json-render und @tone-ui/json-render: Komponenten-Allowlists, Streaming-Transport, State-Sync und Multi-Channel-Ausgabe.",
    es: "Comparativa objetiva de protocolos y runtimes entre OpenUI, Google A2UI, AG-UI, Vercel json-render y @tone-ui/json-render: catálogos de componentes, streaming, sincronización de estado y salida multicanal.",
    pt: "Comparativo objetivo de protocolos e runtimes entre OpenUI, Google A2UI, AG-UI, Vercel json-render e @tone-ui/json-render: catálogos de componentes, streaming, sincronização de estado e saída multicanal.",
    ar: "مقارنة موضوعية لبروتوكولات ومحركات OpenUI وGoogle A2UI وAG-UI وVercel json-render و@tone-ui/json-render: قوائم المكوّنات المعتمدة والبث المتدفق ومزامنة الحالة والإخراج متعدد القنوات.",
  },
};

export const SYSTEM_TOPIC_SEO_I18N: Readonly<Record<string, SystemTopicExtraLocaleMap>> = {
  // =========================================================================
  // Group 1 · Getting Started & Brand (4)
  // =========================================================================
  principles: {
    ja: {
      title: "デザイン原則",
      description:
        "「簡素にして単調ならず、節制して放恣ならず」を掲げる Tone UI の 10 の中核デザイン原則：オッカムの剃刀、関心事の分離、段階的開示、視覚秩序、慣例、寛容性、アクセシビリティを実例比較で解説。",
    },
    "zh-tw": {
      title: "設計原則",
      description:
        "以「簡約不簡單，克制不放肆」為總綱的 Tone UI 十條核心設計原則：奧卡姆剃刀、關注點分離、高頻外露高階收納、留白材質、90/9/1 焦點、辨識優於回憶，以及互動易用正反例對比指南。",
    },
    ko: {
      title: "디자인 원칙",
      description:
        "‘단순하되 단조롭지 않게, 절제하되 방종하지 않게’를 기조로 한 Tone UI의 10가지 핵심 디자인 원칙: 오컴의 면도날, 관심사 분리, 점진적 공개, 시각적 질서, 관례, 관용성 및 접근성의 실전 비교 가이드.",
    },
    fr: {
      title: "Principes de design",
      description:
        "Les 10 principes de design de Tone UI — guidés par « Simple sans simplisme, sobre sans austérité » — couvrant rasoir d'Ockham, séparation des préoccupations, dévoilement progressif, ordre visuel, conventions, tolérance à l'erreur et accessibilité.",
    },
    de: {
      title: "Designprinzipien",
      description:
        "Die 10 zentralen Designprinzipien von Tone UI — geleitet von „Einfach, nicht simpel; zurückhaltend, nicht laut“ — zu Ockhams Rasiermesser, Trennung der Belange, schrittweiser Offenlegung, visueller Ordnung, Konventionen, Fehlertoleranz und Barrierefreiheit.",
    },
    es: {
      title: "Principios de diseño",
      description:
        "Los 10 principios clave de Tone UI — guiados por «Simple, no simplista; sobrio, no estridente» — sobre la navaja de Ockham, separación de responsabilidades, revelación progresiva, orden visual, convenciones, tolerancia a errores y accesibilidad.",
    },
    pt: {
      title: "Princípios de design",
      description:
        "Os 10 princípios centrais do Tone UI — guiados por “Simples, não simplista; contido, não barulhento” — abrangendo navalha de Occam, separação de responsabilidades, revelação progressiva, ordem visual, convenções, tolerância a erros e acessibilidade.",
    },
    ar: {
      title: "مبادئ التصميم",
      description:
        "مبادئ التصميم الـ 10 في Tone UI — وفق شعار «بسيط دون تبسيط مخلّ، رصين دون صخب» — وتشمل نصل أوكام، وفصل الاهتمامات، والكشف التدريجي، والنظام البصري، والأعراف، والتسامح مع الأخطاء، وإمكانية الوصول مع مقارنات تفاعلية.",
    },
  },
  identity: {
    ja: {
      title: "ブランドとアプリアイコン",
      description:
        "文字に依存しない Apple G² エンブレム、0.25× セーフクリアスペース、最小サイズ、ロックアップ構成、ライト／ダーク／モノクロ Brand Kit 素材。",
    },
    "zh-tw": {
      title: "品牌與標誌",
      description:
        "不依賴字母的 Apple G² 建築徽標、0.25× 安全留白、最小尺寸、組合幾何與淺色／深色／單色 Brand Kit 素材。",
    },
    ko: {
      title: "브랜드 및 앱 아이콘",
      description:
        "문자에 의존하지 않는 Apple G² 엠블럼, 0.25× 안전 여백, 최소 크기, 로고 락업 규격 및 라이트·다크·모노크롬 Brand Kit 에셋.",
    },
    fr: {
      title: "Marque et icônes d'application",
      description:
        "Emblème architectural Apple G² indépendant des lettres, zone de protection 0,25×, tailles minimales, assemblages et ressources Brand Kit clair, sombre et monochrome.",
    },
    de: {
      title: "Marke & App-Icons",
      description:
        "Buchstabenunabhängiges Apple-G²-Emblem, 0,25×-Schutzzone, Mindestgrößen, Lockup-Geometrie sowie helle, dunkle und monochrome Brand-Kit-Assets.",
    },
    es: {
      title: "Marca e iconos de aplicación",
      description:
        "Emblema arquitectónico Apple G² independiente de letras, área de resguardo 0,25×, tamaños mínimos, geometría de composición y recursos Brand Kit claros, oscuros y monocromos.",
    },
    pt: {
      title: "Marca e ícones de aplicativo",
      description:
        "Emblema arquitetônico Apple G² independente de letras, área de respiro 0,25×, tamanhos mínimos, geometria de composição e ativos Brand Kit claro, escuro e monocromático.",
    },
    ar: {
      title: "الهوية وأيقونات التطبيقات",
      description:
        "شعار Apple G² المعماري المستقل عن الحروف، ومساحة الأمان 0.25×، والأحجام الدنيا، وهندسة التركيب، وأصول Brand Kit للفاتح والداكن والأحادي.",
    },
  },
  graphics: {
    ja: {
      title: "グラフィックと画像",
      description:
        "精密グリッド背景、四隅のクロスヘア、1.5px モノクロ空状態イラスト、白背景でのスクリーンショット枠線処理、ダークモード時の画像減光ルール。",
    },
    "zh-tw": {
      title: "圖形與圖片",
      description:
        "精密格線背景、四角定位標記、1.5px 單色空狀態插畫、淺底螢幕截圖描邊防融入背景，以及深色模式配圖壓暗規範。",
    },
    ko: {
      title: "그래픽 및 이미지",
      description:
        "정밀 광학 그리드, 모서리 크로스헤어, 1.5px 모노크롬 빈 상태 일러스트, 밝은 배경 스크린샷 그림자 테두리 처리 및 다크 모드 이미지 조도 조절.",
    },
    fr: {
      title: "Graphismes et images",
      description:
        "Grilles optiques de précision, repères d'angle, illustrations d'état vide monochromes 1,5 px, cadrage à bordure ombrée des captures d'écran et atténuation d'image en mode sombre.",
    },
    de: {
      title: "Grafik & Bilder",
      description:
        "Präzise optische Raster, Eck-Fadenkreuze, monochrome 1,5-px-Leerzustandsgrafiken, Schattenrahmen für helle Screenshots und abgedunkelte Bilder im Dunkelmodus.",
    },
    es: {
      title: "Gráficos e imágenes",
      description:
        "Retículas ópticas de precisión, marcas de esquina, ilustraciones monocromas de 1,5 px para estados vacíos, marcos con borde sombreado en capturas y atenuación de imágenes en modo oscuro.",
    },
    pt: {
      title: "Gráficos e imagens",
      description:
        "Grades ópticas de precisão, miras de canto, ilustrações monocromáticas de 1,5 px para estados vazios, molduras com borda sombreada em capturas e atenuação de imagens no modo escuro.",
    },
    ar: {
      title: "الرسوميات والصور",
      description:
        "شبكات بصرية دقيقة وعلامات زاوية ورسوم حالات فارغة أحادية بسمك 1.5px، وتأطير لقطات الشاشة بحدود ظلية، وخفض سطوع الصور في الوضع الداكن.",
    },
  },
  redlines: {
    ja: {
      title: "クラフト基準",
      description:
        "厳選 10 項目のクラフト基準：90/9/1 配色バランス、同心角丸、オーバーレイ限定グラス、3 段階ウェイト、等幅数字、幅固定ローディング、動詞コピー、二重フォーカスリング、250ms 以下のモーション。",
    },
    "zh-tw": {
      title: "品質基準",
      description:
        "10 項精選品質基準：90/9/1 色彩分配、同心圓角、浮層玻璃邊界、三檔字重、等寬數字、鎖寬載入、動詞文案、雙環焦點、≤250ms 動效與暖黑頂高光。",
    },
    ko: {
      title: "품질 기준",
      description:
        "핵심 10대 품질 기준: 90/9/1 색상 균형, 동심 모서리 반경, 오버레이 전용 글래스, 3단계 서체 굵기, 고정폭 숫자, 너비 고정 로딩, 동사형 카피, 이중 포커스 링, 250ms 이하 모션.",
    },
    fr: {
      title: "Standards de finition",
      description:
        "Dix standards de finition : équilibre chromatique 90/9/1, rayons concentriques, verre dépoli limité aux surcouches, trois graisses, chiffres tabulaires, boutons à largeur fixe, anneaux de focus et mouvement ≤250 ms.",
    },
    de: {
      title: "Qualitätsstandards",
      description:
        "Zehn kuratierte Qualitätsstandards: 90/9/1-Farbbalance, konzentrische Radien, Overlay-Glasgrenzen, drei Schriftstärken, Tabellenziffern, breitenstabile Ladezustände, Fokusringe und Motion ≤250 ms.",
    },
    es: {
      title: "Estándares de calidad",
      description:
        "Diez estándares de oficio: balance cromático 90/9/1, radios concéntricos, vidrio solo en capas flotantes, tres pesos tipográficos, cifras tabulares, carga de ancho fijo, anillos de foco y movimiento ≤250 ms.",
    },
    pt: {
      title: "Padrões de acabamento",
      description:
        "Dez padrões de acabamento: equilíbrio cromático 90/9/1, raios concêntricos, vidro apenas em sobreposições, três pesos tipográficos, algarismos tabulares, carregamento de largura fixa, anéis de foco e movimento ≤250 ms.",
    },
    ar: {
      title: "معايير الحِرفية",
      description:
        "عشرة معايير حِرفية منتقاة تشمل توازن الألوان 90/9/1 وأنصاف الأقطار متحدة المركز وحدود زجاج الطبقات العائمة والأرقام الجدولية وتثبيت العرض أثناء التحميل وحلقات التركيز وحركة ≤250ms.",
    },
  },

  // =========================================================================
  // Group 2 · Foundations (12)
  // =========================================================================
  tokens: {
    ja: {
      title: "トークンとテーマ設計",
      description:
        "Primitive → Semantic → Component の 3 層単方向参照、意図ベースの命名規約、OKLCH 動的ブランドテーマ生成、shadcn/ui 変数マッピング。",
    },
    "zh-tw": {
      title: "Token 與換膚",
      description:
        "Primitive → Semantic → Component 三層單向參照、依用途命名變數、OKLCH 動態換膚與 shadcn/ui 變數對應。",
    },
    ko: {
      title: "토큰 및 테마 설계",
      description:
        "Primitive → Semantic → Component 3계층 단방향 토큰 아키텍처, 의도 중심 명명 규칙, 동적 OKLCH 브랜드 테마 파생 및 shadcn/ui 매핑.",
    },
    fr: {
      title: "Tokens et thématisation",
      description:
        "Architecture de tokens en trois couches Primitive → Semantic → Component, nommage par intention, dérivation dynamique de marque en OKLCH et correspondance shadcn/ui.",
    },
    de: {
      title: "Design-Tokens & Theming",
      description:
        "Dreistufige Primitive → Semantic → Component Token-Architektur, zweckorientierte Benennung, dynamische OKLCH-Markenableitung und shadcn/ui-Zuordnung.",
    },
    es: {
      title: "Tokens y tematización",
      description:
        "Arquitectura de tokens en tres capas Primitive → Semantic → Component, nomenclatura por intención, derivación dinámica de marca en OKLCH y mapeo con shadcn/ui.",
    },
    pt: {
      title: "Tokens e tematização",
      description:
        "Arquitetura de tokens em três camadas Primitive → Semantic → Component, nomenclatura por intenção, derivação dinâmica de marca em OKLCH e mapeamento para shadcn/ui.",
    },
    ar: {
      title: "رموز التصميم وتخصيص السمات",
      description:
        "بنية رموز تصميم ثلاثية الطبقات (Primitive → Semantic → Component)، وتسمية دلالية حسب الغرض، واشتقاق ألوان العلامة عبر OKLCH، وربط متغيرات shadcn/ui.",
    },
  },
  color: {
    ja: {
      title: "カラー",
      description:
        "90% Radix Sand 14 段階ウォームニュートラル、9% 4 段階モノクロインク階層、1% Pure Ink / OKLCH アクセント、WCAG 2.1 AA 準拠の 5 状態パレット。",
    },
    "zh-tw": {
      title: "色彩",
      description:
        "90% Radix Sand 14 階暖中性灰、9% 四級文字墨階、1% 純墨單色／OKLCH 品牌強調色，以及 5 組符合 WCAG 2.1 AA 的語意狀態色。",
    },
    ko: {
      title: "색상",
      description:
        "90% Radix Sand 14단계 웜 뉴트럴, 9% 모노크롬 잉크 위계, 1% Pure Ink / OKLCH 브랜드 강조색과 WCAG 2.1 AA 준수 5종 시맨틱 상태 팔레트.",
    },
    fr: {
      title: "Couleur",
      description:
        "90 % de neutres chauds Radix Sand en 14 paliers, 9 % de hiérarchie d'encre monochrome, 1 % d'accent Pure Ink / OKLCH et 5 palettes d'état WCAG 2.1 AA.",
    },
    de: {
      title: "Farbe",
      description:
        "90 % warme Radix-Sand-Neutraltöne in 14 Stufen, 9 % monochrome Tintenhierarchie, 1 % Pure-Ink-/OKLCH-Akzent sowie 5 WCAG-2.1-AA-Statuspaletten.",
    },
    es: {
      title: "Color",
      description:
        "90 % neutros cálidos Radix Sand en 14 pasos, 9 % jerarquía de tinta monocroma, 1 % acento Pure Ink / OKLCH y 5 paletas semánticas de estado WCAG 2.1 AA.",
    },
    pt: {
      title: "Cor",
      description:
        "90% de neutros quentes Radix Sand em 14 degraus, 9% de hierarquia de tinta monocromática, 1% de destaque Pure Ink / OKLCH e 5 paletas semânticas WCAG 2.1 AA.",
    },
    ar: {
      title: "الألوان",
      description:
        "90% محايدات Radix Sand الدافئة بـ 14 درجة، و9% تدرّج حبر أحادي للنصوص، و1% لون إبراز Pure Ink / OKLCH، و5 لوحات حالة متوافقة مع WCAG 2.1 AA.",
    },
  },
  "dark-mode": {
    ja: {
      title: "ダークモード",
      description:
        "単純反転ではない暖黒サーフェス階層（#111110 → #151514 → #222220）、高度に応じた明度リフト、1px トップスペキュラー、ライト・ダーク両対応のコントラスト保証。",
    },
    "zh-tw": {
      title: "深色模式",
      description:
        "非單純反色的暖黑分層（#111110 → #151514 → #222220）、層級愈高底色愈亮、1px 頂部高光邊線，確保淺深雙模式對比度一致達標。",
    },
    ko: {
      title: "다크 모드",
      description:
        "단순 반전이 아닌 웜 옵시디언 표면 계층(#111110 → #151514 → #222220), 높이에 따른 명도 상승, 1px 상단 스페큘러 림과 라이트·다크 대비 일관성.",
    },
    fr: {
      title: "Mode sombre",
      description:
        "Élévation obsidienne chaude calibrée (#111110 → #151514 → #222220), éclaircissement progressif des surfaces, filet spéculaire supérieur de 1 px et parité de contraste.",
    },
    de: {
      title: "Dunkelmodus",
      description:
        "Kalibrierte Warm-Obsidian-Ebenen (#111110 → #151514 → #222220), gezielte Helligkeitsanhebung nach Ebene, 1-px-Oberkantenreflex und Kontrastparität in Hell und Dunkel.",
    },
    es: {
      title: "Modo oscuro",
      description:
        "Elevación en obsidiana cálida calibrada (#111110 → #151514 → #222220), aclarado progresivo por nivel, brillo especular superior de 1 px y paridad de contraste en ambos modos.",
    },
    pt: {
      title: "Modo escuro",
      description:
        "Elevação calibrada em obsidiana quente (#111110 → #151514 → #222220), elevação de luminância por camada, filete especular superior de 1 px e paridade de contraste.",
    },
    ar: {
      title: "الوضع الداكن",
      description:
        "تدرّج سطوح داكنة دافئة معايرة (#111110 → #151514 → #222220) مع رفع مدروس للسطوع حسب الارتفاع وحافة علوية لامعة 1px وتكافؤ التباين بين الوضعين.",
    },
  },
  typography: {
    ja: {
      title: "タイポグラフィ",
      description:
        "厳選された多言語バリアブルフォント構成：MiSans VF を既定とし HarmonyOS Sans・OPPO Sans 4.0・OS ネイティブ書体へ切替可能。Instrument Sans・Inter v4.1 opsz・IBM Plex Mono と調和。",
    },
    "zh-tw": {
      title: "字體與排版",
      description:
        "精選可變雙語字體方案：預設 MiSans VF，支援一鍵切換 HarmonyOS Sans、OPPO Sans 4.0 與系統原生字體，搭配 Instrument Sans、Inter v4.1 opsz 與 IBM Plex Mono。",
    },
    ko: {
      title: "타이포그래피",
      description:
        "엄선된 다국어 가변 서체 구성: 기본 MiSans VF와 전환 가능한 HarmonyOS Sans, OPPO Sans 4.0, OS 네이티브 프리셋에 Instrument Sans, Inter v4.1 opsz, IBM Plex Mono를 조합합니다.",
    },
    fr: {
      title: "Typographie",
      description:
        "Système typographique multilingue variable : MiSans VF par défaut avec préréglages HarmonyOS Sans, OPPO Sans 4.0 et police système, associés à Instrument Sans, Inter v4.1 opsz et IBM Plex Mono.",
    },
    de: {
      title: "Typografie",
      description:
        "Kuratierte mehrsprachige Variable-Font-Presets: MiSans VF als Standard plus HarmonyOS Sans, OPPO Sans 4.0 und Systemschrift, kombiniert mit Instrument Sans, Inter v4.1 opsz und IBM Plex Mono.",
    },
    es: {
      title: "Tipografía",
      description:
        "Tipografía bilingüe variable seleccionada: MiSans VF por defecto con perfiles HarmonyOS Sans, OPPO Sans 4.0 y fuente del sistema junto a Instrument Sans, Inter v4.1 opsz e IBM Plex Mono.",
    },
    pt: {
      title: "Tipografia",
      description:
        "Tipografia variável multilíngue selecionada: MiSans VF padrão com perfis HarmonyOS Sans, OPPO Sans 4.0 e fonte do sistema combinados com Instrument Sans, Inter v4.1 opsz e IBM Plex Mono.",
    },
    ar: {
      title: "الطباعة والخطوط",
      description:
        "منظومة خطوط متغيّرة متعددة اللغات: MiSans VF افتراضياً مع خيارات HarmonyOS Sans وOPPO Sans 4.0 والخط الأصلي للنظام، مقترنة بـ Instrument Sans وInter v4.1 opsz وIBM Plex Mono.",
    },
  },
  layout: {
    ja: {
      title: "レイアウトと余白",
      description:
        "4px 基準スペーシング、6 段階レスポンシブブレイクポイント、4/8/12 カラムグリッド、コンテナ最大幅、65ch 読書幅、マルチデバイスセーフエリア。",
    },
    "zh-tw": {
      title: "版面配置與間距",
      description:
        "4px 基準間距階梯、6 檔響應式斷點、4/8/12 欄格線、容器最大寬度、65ch 閱讀行寬與跨裝置安全區域。",
    },
    ko: {
      title: "레이아웃 및 간격",
      description:
        "4px 기준 간격 스케일, 6단계 반응형 브레이크포인트, 4/8/12칼럼 그리드, 컨테이너 최대 너비, 65ch 읽기 폭 및 멀티 플랫폼 세이프 에어리어.",
    },
    fr: {
      title: "Mise en page et espacement",
      description:
        "Échelle d'espacement en pas de 4 px, 6 points de rupture responsives, grilles 4/8/12 colonnes, largeurs maximales de conteneur, justification de lecture 65ch et zones de sécurité.",
    },
    de: {
      title: "Layout & Abstände",
      description:
        "4-px-Abstandsleiter, 6 responsive Breakpoints, 4/8/12-Spalten-Raster, Container-Grenzen, 65ch-Lesebreite und plattformübergreifende Safe Areas.",
    },
    es: {
      title: "Maquetación y espaciado",
      description:
        "Escala de espaciado base 4 px, 6 puntos de ruptura responsivos, cuadrículas de 4/8/12 columnas, límites de contenedor, medida de lectura 65ch y áreas seguras multiplataforma.",
    },
    pt: {
      title: "Layout e espaçamento",
      description:
        "Escala de espaçamento de 4 px, 6 breakpoints responsivos, grades de 4/8/12 colunas, limites de contêiner, medida de leitura de 65ch e áreas seguras multiplataforma.",
    },
    ar: {
      title: "التخطيط والمسافات",
      description:
        "سلم مسافات بقاعدة 4px و6 نقاط استجابة وشبكات 4/8/12 عموداً وحدود الحاويات وعرض قراءة 65ch ومناطق الأمان عبر المنصات.",
    },
  },
  density: {
    ja: {
      title: "情報密度",
      description:
        "data-tone-density でコンテナ単位に制御する 3 段階の情報密度（コンパクト／標準／ゆったり）。要素高さ・行間リズム・カード余白を一貫管理。",
    },
    "zh-tw": {
      title: "資訊密度",
      description:
        "透過 data-tone-density 以容器為單位切換三檔資訊密度（緊湊／預設／寬鬆），統一控管元件高度、行距節奏與卡片內距。",
    },
    ko: {
      title: "정보 밀도",
      description:
        "data-tone-density로 컨테이너별 3단계 정보 밀도(조밀·기본·여유)를 제어해 컨트롤 높이, 행 리듬, 카드 패딩의 일관성을 유지합니다.",
    },
    fr: {
      title: "Densité d'information",
      description:
        "Densité d'information à trois niveaux par conteneur via data-tone-density (compact, standard, aéré) harmonisant hauteurs de contrôle, rythme de lignes et marges.",
    },
    de: {
      title: "Informationsdichte",
      description:
        "Containerbezogene dreistufige Informationsdichte via data-tone-density (kompakt, standard, großzügig) für einheitliche Höhen, Zeilenrhythmen und Kartenabstände.",
    },
    es: {
      title: "Densidad de información",
      description:
        "Densidad de información en tres niveles por contenedor mediante data-tone-density (compacto, estándar, amplio) que alinea alturas, ritmo de filas y rellenos.",
    },
    pt: {
      title: "Densidade de informação",
      description:
        "Densidade de informação em três níveis por contêiner via data-tone-density (compacto, padrão, espaçoso), mantendo altura de controles, ritmo de linhas e preenchimentos coerentes.",
    },
    ar: {
      title: "كثافة المعلومات",
      description:
        "ثلاثة مستويات لكثافة المعلومات على مستوى الحاوية عبر data-tone-density (مضغوط وقياسي وواسع) لضبط ارتفاع العناصر وإيقاع الصفوف وهوامش البطاقات.",
    },
  },
  shape: {
    ja: {
      title: "形状とボーダー",
      description:
        "Apple G² 連続曲率スーパー楕円（superellipse(1.75)）、5 段階角丸ラダー、同心角丸式 R_inner = max(2px, R_outer - pad)、4 段階ヘアライン枠線。",
    },
    "zh-tw": {
      title: "圓角與邊框",
      description:
        "Apple G² 連續曲率 superellipse(1.75)、5 檔圓角階梯、同心圓角公式 R_inner = max(2px, R_outer - pad) 與 4 檔細線描邊。",
    },
    ko: {
      title: "형태 및 테두리",
      description:
        "Apple G² 연속 곡률 스퀘어클(superellipse(1.75)), 5단계 반경 스케일, 동심 중첩 공식 R_inner = max(2px, R_outer - pad) 및 4단계 헤어라인 테두리.",
    },
    fr: {
      title: "Formes et bordures",
      description:
        "Courbure continue Apple G² (superellipse(1.75)), échelle verrouillée de 5 rayons, calcul concentrique R_inner = max(2px, R_outer - pad) et 4 niveaux de filets.",
    },
    de: {
      title: "Form & Rahmen",
      description:
        "Kontinuierliche Apple-G²-Squircle-Geometrie (superellipse(1.75)), 5-stufige Radienleiter, konzentrische Verschachtelungsformel und 4 Haarlinien-Rahmenstufen.",
    },
    es: {
      title: "Formas y bordes",
      description:
        "Curvatura continua Apple G² (superellipse(1.75)), escala cerrada de 5 radios, cálculo concéntrico R_inner = max(2px, R_outer - pad) y 4 niveles de bordes finos.",
    },
    pt: {
      title: "Formas e bordas",
      description:
        "Geometria contínua Apple G² (superellipse(1.75)), escala travada de 5 raios, matemática concêntrica R_inner = max(2px, R_outer - pad) e 4 níveis de bordas finas.",
    },
    ar: {
      title: "الأشكال والحدود",
      description:
        "انحناء Apple G² المستمر (superellipse(1.75)) وسلم مقفول من 5 درجات لنصف القطر ومعادلة التمركز الداخلي و4 مستويات من الحدود الدقيقة.",
    },
  },
  materials: {
    ja: {
      title: "マテリアルとグラス",
      description:
        "通常レイアウトは不透明なニュートラル面を維持し、オーバーレイのみ 3 種の純 CSS グラス（.tone-glass-bar / .tone-glass-floating / .tone-glass-pill-active）を適用。透明度低減時は自動でソリッドフォールバック。",
    },
    "zh-tw": {
      title: "材質與玻璃",
      description:
        "一般版面維持實色中性面板，僅於浮層採用 3 種純 CSS 磨砂玻璃（.tone-glass-bar／.tone-glass-floating／.tone-glass-pill-active），在低透明或高對比環境下自動退回實色。",
    },
    ko: {
      title: "머티리얼 및 글래스",
      description:
        "일반 레이아웃은 불투명 뉴트럴 서페이스를 유지하고, 오버레이에만 3종 순수 CSS 글래스(.tone-glass-bar, .tone-glass-floating, .tone-glass-pill-active)와 자동 불투명 폴백을 적용합니다.",
    },
    fr: {
      title: "Matériaux et verre",
      description:
        "Panneaux opaques neutres pour la mise en page, associés à 3 primitives de verre pur CSS réservées aux superpositions (.tone-glass-bar, .tone-glass-floating, .tone-glass-pill-active) avec repli opaque automatique.",
    },
    de: {
      title: "Materialien & Glas",
      description:
        "Opake neutrale Layoutflächen kombiniert mit 3 reinen CSS-Glas-Primitiven nur für Overlays (.tone-glass-bar, .tone-glass-floating, .tone-glass-pill-active) samt automatischem Solid-Fallback.",
    },
    es: {
      title: "Materiales y vidrio",
      description:
        "Paneles neutros opacos para el contenido combinados con 3 primitivas de vidrio CSS puro solo para capas flotantes (.tone-glass-bar, .tone-glass-floating, .tone-glass-pill-active) y respaldo opaco automático.",
    },
    pt: {
      title: "Materiais e vidro",
      description:
        "Painéis neutros opacos para o layout combinados com 3 primitivas de vidro CSS puro exclusivas de sobreposições (.tone-glass-bar, .tone-glass-floating, .tone-glass-pill-active) e recuo opaco automático.",
    },
    ar: {
      title: "الخامات والزجاج",
      description:
        "ألواح تخطيط معتمة محايدة مقترنة بثلاثة عناصر زجاج أوّلية من CSS النقي للطبقات العائمة فقط (.tone-glass-bar و.tone-glass-floating و.tone-glass-pill-active) مع تراجع تلقائي للألوان المعتمة.",
    },
  },
  elevation: {
    ja: {
      title: "エレベーションと影",
      description:
        "5 段階のエレベーション階層：ライトモードでは暖灰インクの Shadow-Border、ダークモードでは繊細な 1px トップスペキュラーで奥行きを表現。",
    },
    "zh-tw": {
      title: "陰影與層級",
      description:
        "5 檔層級陰影：淺色模式下以暖灰描邊投影建立邊界，深色模式下以細膩 1px 頂部高光拉開立體層次。",
    },
    ko: {
      title: "고도 및 그림자",
      description:
        "5단계 엘리베이션 시스템: 라이트 모드의 웜 잉크 Shadow-Border와 다크 모드의 섬세한 1px 상단 스페큘러 하이라이트로 층위를 구분합니다.",
    },
    fr: {
      title: "Élévation et ombres",
      description:
        "Cinq niveaux d'élévation combinant des bordures ombrées à l'encre chaude en mode clair et un discret reflet spéculaire supérieur de 1 px en mode sombre.",
    },
    de: {
      title: "Ebenen & Schatten",
      description:
        "Fünf Höhenstufen, die im hellen Modus warme Shadow-Borders und im dunklen Modus dezente 1-px-Oberkantenreflexe zur Tiefenstaffelung verbinden.",
    },
    es: {
      title: "Elevación y sombras",
      description:
        "Cinco niveles de elevación que combinan bordes sombreados en tinta cálida en modo claro con un sutil brillo especular superior de 1 px en modo oscuro.",
    },
    pt: {
      title: "Elevação e sombras",
      description:
        "Cinco níveis de elevação combinando bordas sombreadas em tinta quente no modo claro com um sutil reflexo especular superior de 1 px no modo escuro.",
    },
    ar: {
      title: "الارتفاع والظلال",
      description:
        "خمسة مستويات ارتفاع تجمع بين حدود الظل بالحبر الدافئ في الوضع الفاتح ولمعة علوية دقيقة بسُمك 1px في الوضع الداكن.",
    },
  },
  layering: {
    ja: {
      title: "レイヤーと Z-Index",
      description:
        "8 段階のセマンティック Z-Index（0 → 80）とスクリム規約。Popover(60) が常に Modal(50) の前面に表示されクリップされない設計を保証。",
    },
    "zh-tw": {
      title: "堆疊層級",
      description:
        "8 檔語意 Z-Index（0 → 80）與遮罩規範，確保 Popover(60) 永遠疊於 Modal(50) 之上而不遭裁切。",
    },
    ko: {
      title: "레이어링 및 Z-Index",
      description:
        "8단계 시맨틱 Z-Index(0~80)와 스크림 규칙으로 Popover(60)가 Modal(50) 위에서 잘림 없이 안전하게 겹치도록 보장합니다.",
    },
    fr: {
      title: "Empilement et Z-Index",
      description:
        "Huit niveaux sémantiques de z-index (0 à 80) et règles de voile garantissant que les popovers (60) se superposent proprement aux modales (50) sans découpe.",
    },
    de: {
      title: "Schichtung & Z-Index",
      description:
        "Acht semantische Z-Index-Ebenen (0 bis 80) und Scrim-Regeln sorgen dafür, dass Popover (60) sauber und ohne Clipping über Modals (50) liegen.",
    },
    es: {
      title: "Capas y Z-Index",
      description:
        "Ocho niveles semánticos de z-index (0 a 80) y reglas de velo que garantizan que los popovers (60) se sitúen siempre sobre los modales (50) sin recortes.",
    },
    pt: {
      title: "Camadas e Z-Index",
      description:
        "Oito níveis semânticos de z-index (0 a 80) e regras de véu que garantem que popovers (60) permaneçam acima de modais (50) sem recortes.",
    },
    ar: {
      title: "ترتيب الطبقات وZ-Index",
      description:
        "ثماني درجات دلالية لـ z-index (من 0 إلى 80) وقواعد تظليل تضمن ظهور القوائم المنبثقة (60) فوق النوافذ الحوارية (50) دون اقتصاص.",
    },
  },
  icons: {
    ja: {
      title: "アイコンとシンボル",
      description:
        "全サイズ共通の 1.5px 光学ストローク、5 段階サイズ、3 種の塗りスタイル（アウトライン／デュオトーン／塗り）、Lucide・SF Symbols・Material の 32 対照表。",
    },
    "zh-tw": {
      title: "圖示與符號",
      description:
        "全尺寸維持 1.5px 視覺描邊、5 檔大小、3 種填色形態（線框／雙色／實心），以及 32 組 Lucide／SF Symbols／Material 對應表。",
    },
    ko: {
      title: "아이콘 및 심볼",
      description:
        "모든 크기에서 일정한 1.5px 광학 선 두께, 5단계 크기, 3가지 스타일(아웃라인·듀오톤·채움) 및 Lucide·SF Symbols·Material 32종 매핑.",
    },
    fr: {
      title: "Icônes et symboles",
      description:
        "Trait optique constant de 1,5 px sur 5 tailles, 3 poids visuels (contour, bichrome, plein) et 32 correspondances Lucide / SF Symbols / Material.",
    },
    de: {
      title: "Icons & Symbole",
      description:
        "Konstante optische 1,5-px-Strichstärke über 5 Größen, 3 Stilvarianten (Outline, Duotone, Gefüllt) sowie 32 Zuordnungen für Lucide, SF Symbols und Material.",
    },
    es: {
      title: "Iconos y símbolos",
      description:
        "Trazo óptico constante de 1,5 px en 5 tamaños, 3 pesos visuales (contorno, duotono, relleno) y 32 equivalencias entre Lucide, SF Symbols y Material.",
    },
    pt: {
      title: "Ícones e símbolos",
      description:
        "Traço óptico constante de 1,5 px em 5 tamanhos, 3 pesos visuais (contorno, duotone, preenchido) e 32 equivalências entre Lucide, SF Symbols e Material.",
    },
    ar: {
      title: "الأيقونات والرموز",
      description:
        "سُمك خط بصري ثابت 1.5px عبر 5 أحجام و3 أنماط (محيطي وثنائي اللون وممتلئ) مع 32 مطابقة بين Lucide وSF Symbols وMaterial.",
    },
  },
  writing: {
    ja: {
      title: "UX ライティングと書式",
      description:
        "簡潔で的確な静かな UI コピー、具体動詞ボキャブラリー、3 段構成エラーメッセージ、真のマイナス記号 −・全角ダッシュ —・多言語短縮数値書式。",
    },
    "zh-tw": {
      title: "文案與格式",
      description:
        "直接、精準且克制的介面文案、具體動詞對照表、三段式錯誤訊息，以及標準減號 −、空值破折號 — 與在地化精簡數字格式。",
    },
    ko: {
      title: "UX 라이팅 및 서식",
      description:
        "명확하고 차분한 UI 카피, 구체적 동사 어휘, 3단계 오류 메시지 구조, 표준 마이너스(−)·빈 값 대시(—) 및 다국어 축약 숫자 표기.",
    },
    fr: {
      title: "Rédaction UX et formats",
      description:
        "Microcopie sobre et précise, vocabulaire verbal concret, messages d'erreur en trois parties, vrai signe moins (−), tiret cadratin (—) et nombres compacts localisés.",
    },
    de: {
      title: "Text & Format",
      description:
        "Direkte, präzise und ruhige UX-Texte, konkretes Verbvokabular, dreiteilige Fehlermeldungen, echtes Minuszeichen (−), Geviertstrich (—) und lokalisierte Kompaktzahlen.",
    },
    es: {
      title: "Redacción UX y formato",
      description:
        "Microcopia directa, precisa y serena, vocabulario de verbos concretos, errores en tres partes, signo menos real (−), raya de valor vacío (—) y cifras compactas localizadas.",
    },
    pt: {
      title: "Redação UX e formatação",
      description:
        "Microcópia direta, precisa e serena, vocabulário de verbos concretos, erros em três partes, sinal de menos real (−), travessão para vazio (—) e números compactos localizados.",
    },
    ar: {
      title: "كتابة الواجهات والتنسيق",
      description:
        "نصوص واجهة مباشرة وهادئة ودقيقة، ومعجم أفعال محدد، ورسائل خطأ ثلاثية الأجزاء، وعلامة الطرح الحقيقية (−) والشرطة الطويلة (—) والأرقام المختصرة المحلّية.",
    },
  },

  // =========================================================================
  // Group 3 · Inputs & Interaction (7)
  // =========================================================================
  states: {
    ja: {
      title: "インタラクション状態",
      description:
        "8 種のコントロール状態マトリクス（rest / hover / selected / focus-visible / active / error / loading / disabled）、優先順位ルール、レイアウトずれを防ぐ幅固定ローディングボタン。",
    },
    "zh-tw": {
      title: "互動狀態",
      description:
        "完整 8 種互動狀態（rest / hover / selected / focus-visible / active / error / loading / disabled）、優先順序規則，以及載入時不抖動寬度的鎖寬按鈕。",
    },
    ko: {
      title: "인터랙션 상태",
      description:
        "8가지 컨트롤 상태 매트릭스(rest / hover / selected / focus-visible / active / error / loading / disabled), 우선순위 규칙 및 레이아웃 흔들림을 막는 너비 고정 로딩 버튼.",
    },
    fr: {
      title: "États d'interaction",
      description:
        "Matrice complète en 8 états (repos, survol, sélectionné, focus-visible, actif, erreur, chargement, désactivé), règles de priorité et boutons de chargement à largeur verrouillée.",
    },
    de: {
      title: "Interaktionszustände",
      description:
        "Vollständige 8-Zustände-Matrix (Rest, Hover, Ausgewählt, Focus-Visible, Aktiv, Fehler, Laden, Deaktiviert), Vorrangregeln und breitenstabile Ladebuttons ohne Layoutsprung.",
    },
    es: {
      title: "Estados de interacción",
      description:
        "Matriz completa de 8 estados de control, reglas de precedencia y botones con indicador de carga de ancho fijo que evitan desplazamientos de diseño.",
    },
    pt: {
      title: "Estados de interação",
      description:
        "Matriz completa de 8 estados de controle, regras de precedência e botões de carregamento com largura travada que impedem saltos de layout.",
    },
    ar: {
      title: "حالات التفاعل",
      description:
        "مصفوفة كاملة من 8 حالات لعناصر التحكم وقواعد الأولوية، وأزرار تحميل مثبّتة العرض لمنع اهتزاز التخطيط.",
    },
  },
  "focus-pointer": {
    ja: {
      title: "フォーカスとポインター",
      description:
        "二重リング :focus-visible キーボードフォーカス、タッチ端末のホバー残留防止、複数選択ハイライト、コンテキストメニューのポインター手がかり。",
    },
    "zh-tw": {
      title: "焦點與指標",
      description:
        "雙環 :focus-visible 鍵盤焦點、避免觸控裝置 hover 殘留卡住、多選高亮狀態與右鍵選單指標提示。",
    },
    ko: {
      title: "포커스 및 포인터",
      description:
        "이중 링 :focus-visible 키보드 포커스, 터치 환경 호버 고착 방지, 다중 선택 하이라이트 및 컨텍스트 메뉴 포인터 단서.",
    },
    fr: {
      title: "Focus et pointeur",
      description:
        "Focus clavier :focus-visible à double anneau, hygiène du survol sur écran tactile, mise en évidence de sélection multiple et indices de pointeur pour menus contextuels.",
    },
    de: {
      title: "Fokus & Zeiger",
      description:
        "Doppelring-Tastaturfokus (:focus-visible), saubere Hover-Regeln für Touchgeräte, Mehrfachauswahl-Markierungen und Zeigerhinweise für Kontextmenüs.",
    },
    es: {
      title: "Foco y puntero",
      description:
        "Foco de teclado :focus-visible de doble anillo, higiene de hover en pantallas táctiles, resaltado de selección múltiple y señales de puntero en menús contextuales.",
    },
    pt: {
      title: "Foco e ponteiro",
      description:
        "Foco de teclado :focus-visible em anel duplo, higiene de hover em telas sensíveis ao toque, destaque de seleção múltipla e pistas de ponteiro em menus de contexto.",
    },
    ar: {
      title: "التركيز والمؤشر",
      description:
        "حلقة تركيز مزدوجة :focus-visible للوحة المفاتيح، وتفادي التصاق حالة التمرير على الشاشات اللمسية، وإبراز التحديد المتعدد وإشارات القوائم السياقية.",
    },
  },
  keyboards: {
    ja: {
      title: "キーボードとショートカット",
      description:
        "グローバル規約（⌘K・/・階層 Esc・矢印キー移動）、モーダル内フォーカストラップ、日本語・中国語 IME 変換中の Enter 誤送信防止（isComposing）。",
    },
    "zh-tw": {
      title: "鍵盤與快速鍵",
      description:
        "全域快速鍵慣例（⌘K／/／逐層 Esc 關閉／↑↓ 切換）、對話框焦點鎖定，以及中文輸入法組字（isComposing）時按 Enter 防誤送出。",
    },
    ko: {
      title: "키보드 및 단축키",
      description:
        "전역 단축키 규약(⌘K, /, 단계별 Esc, 방향키 탐색), 포커스 트랩 및 한글·CJK IME 조합 중(isComposing) 오제출 방지.",
    },
    fr: {
      title: "Clavier et raccourcis",
      description:
        "Conventions clavier globales (⌘K, /, fermeture Esc par niveau, navigation par flèches), piège de focus et protection isComposing pour la saisie IME CJK.",
    },
    de: {
      title: "Tastatur & Kürzel",
      description:
        "Globale Tastaturkonventionen (⌘K, /, gestuftes Esc, Pfeilnavigation), Focus-Trapping und isComposing-Schutz für CJK-IME-Eingaben.",
    },
    es: {
      title: "Teclado y atajos",
      description:
        "Convenciones globales de teclado (⌘K, /, Esc por capas, navegación con flechas), captura de foco y protección isComposing para entrada IME CJK.",
    },
    pt: {
      title: "Teclado e atalhos",
      description:
        "Convenções globais de teclado (⌘K, /, Esc em camadas, navegação por setas), retenção de foco e proteção isComposing contra envio acidental em IME CJK.",
    },
    ar: {
      title: "لوحة المفاتيح والاختصارات",
      description:
        "اختصارات عامة موحّدة (⌘K و/ وEsc المتدرّج والتنقل بالأسهم)، وحصر التركيز داخل النوافذ، وحماية isComposing أثناء الإدخال المركّب.",
    },
  },
  "touch-gestures": {
    ja: {
      title: "タッチとジェスチャー",
      description:
        "モバイル最小 44×44px タップ領域（.tone-touch-target）、誤操作を防ぐスライド確認ゲート、ドラッグ並び替えジェスチャー規約。",
    },
    "zh-tw": {
      title: "觸控與手勢",
      description:
        "行動裝置最小 44×44px 透明外擴點擊區（.tone-touch-target）、防誤觸滑動確認閘門與拖曳排序手勢規範。",
    },
    ko: {
      title: "터치 및 제스처",
      description:
        "모바일 최소 44×44px 터치 영역(.tone-touch-target), 오조작을 막는 슬라이드 확인 게이트 및 드래그 재정렬 제스처 규격.",
    },
    fr: {
      title: "Tactile et gestes",
      description:
        "Cibles tactiles minimales de 44×44 px (.tone-touch-target), glissières de confirmation intentionnelle et gestes de réorganisation anti-erreur.",
    },
    de: {
      title: "Touch & Gesten",
      description:
        "Mindestens 44×44 px große Touch-Ziele (.tone-touch-target), Schiebe-Bestätigungen gegen Fehlbedienung und Gesten zum Neuanordnen.",
    },
    es: {
      title: "Táctil y gestos",
      description:
        "Áreas táctiles mínimas de 44×44 px (.tone-touch-target), gestos de deslizar para confirmar y reordenación protegida frente a toques accidentales.",
    },
    pt: {
      title: "Toque e gestos",
      description:
        "Alvos táteis mínimos de 44×44 px (.tone-touch-target), gestos de deslizar para confirmar e reordenação com proteção contra toques acidentais.",
    },
    ar: {
      title: "اللمس والإيماءات",
      description:
        "مناطق لمس لا تقل عن 44×44px عبر (.tone-touch-target)، وبوابات التأكيد بالسحب، وإيماءات إعادة الترتيب المحمية من اللمس العرضي.",
    },
  },
  motion: {
    ja: {
      title: "モーション",
      description:
        "単一ソースのスプリング物理と加速イグジット（通常 ≤250ms）、ゼロ依存 WAAPI motion-kit、初フレーム応答性、12 項目のランタイムモーション安全監査。",
    },
    "zh-tw": {
      title: "動態效果",
      description:
        "單一來源物理彈簧與加速退場曲線（常規 ≤250ms）、零依賴 WAAPI motion-kit、首幀回應力與 12 項執行期動效安全檢查。",
    },
    ko: {
      title: "모션",
      description:
        "단일 소스 스프링 물리 및 가속 퇴장 곡선(일반 ≤250ms), 무의존 WAAPI motion-kit, 첫 프레임 반응성과 12가지 런타임 모션 안전 검사.",
    },
    fr: {
      title: "Mouvement",
      description:
        "Physique de ressort à source unique et sorties accélérées (≤250 ms), motion-kit WAAPI sans dépendance, réactivité dès la première image et 12 contrôles de sécurité d'animation.",
    },
    de: {
      title: "Bewegung & Motion",
      description:
        "Single-Source-Federphysik und beschleunigte Ausblendungen (≤250 ms), abhängigkeitsfreies WAAPI motion-kit, Erstbild-Reaktion und 12 Laufzeit-Sicherheitsprüfungen.",
    },
    es: {
      title: "Movimiento",
      description:
        "Física de resortes de fuente única y salidas aceleradas (≤250 ms), motion-kit WAAPI sin dependencias, respuesta en el primer fotograma y 12 controles de seguridad de animación.",
    },
    pt: {
      title: "Movimento",
      description:
        "Física de molas de fonte única e saídas aceleradas (≤250 ms), motion-kit WAAPI sem dependências, resposta no primeiro quadro e 12 verificações de segurança em execução.",
    },
    ar: {
      title: "الحركة",
      description:
        "فيزياء نابض أحادية المصدر وخروج متسارع (≤250ms)، ومكتبة WAAPI motion-kit بلا اعتمادات، واستجابة الإطار الأول، و12 فحص أمان للحركة وقت التشغيل.",
    },
  },
  transitions: {
    ja: {
      title: "ページ遷移",
      description:
        "空間ナビゲーション遷移：ヘッダーとサイドバーを固定し、同階層は 180ms クロスフェード、階層移動は 14px 軽微スライド。View Transitions API とマルチプラットフォーム対応。",
    },
    "zh-tw": {
      title: "頁面轉場",
      description:
        "空間導覽轉場規範：頂部導覽列與側邊欄固定不動、同層級頁面 180ms 淡入、下鑽與返回輕移 14px，支援 View Transitions API 與跨平台對應。",
    },
    ko: {
      title: "페이지 전환",
      description:
        "공간 내비게이션 전환 규칙: 상단바·사이드바 고정, 동급 경로 180ms 크로스페이드, 계층 이동 14px 미세 슬라이드, View Transitions API 및 멀티 플랫폼 매핑.",
    },
    fr: {
      title: "Transitions de page",
      description:
        "Transitions spatiales : en-tête et barre latérale ancrés sans redessin, fondu croisé de 180 ms entre pairs, glissement hiérarchique de 14 px et API View Transitions.",
    },
    de: {
      title: "Seitenübergänge",
      description:
        "Räumliche Navigation: fixierte Kopf- und Seitenleiste ohne Neuzeichnen, 180-ms-Überblendung auf gleicher Ebene, 14-px-Ebenenwechsel und View Transitions API.",
    },
    es: {
      title: "Transiciones de página",
      description:
        "Transiciones espaciales: barra superior y lateral fijas sin redibujo, fundido cruzado de 180 ms entre vistas pares, desplazamiento jerárquico de 14 px y View Transitions API.",
    },
    pt: {
      title: "Transições de página",
      description:
        "Transições espaciais: cabeçalho e barra lateral fixos sem redesenho, fade cruzado de 180 ms entre rotas irmãs, deslocamento hierárquico de 14 px e View Transitions API.",
    },
    ar: {
      title: "انتقالات الصفحات",
      description:
        "انتقالات تنقل مكاني: تثبيت الشريط العلوي والجانبي بلا إعادة رسم، وتلاشي متبادل 180ms للنظائر، وإزاحة هرمية 14px، مع دعم View Transitions API.",
    },
  },
  "sound-haptics": {
    ja: {
      title: "サウンドと触覚",
      description:
        "既定ミュート・オプトイン型のゼロアセット Web Audio マイクロ音響（6 種・8–24ms・25ms スロットル）と iOS／Android ネイティブ触覚の 1:1 対応。",
    },
    "zh-tw": {
      title: "音效與觸覺回饋",
      description:
        "預設靜音、可手動開啟的 6 種 8–24ms 零素材 Web Audio 提示音（25ms 節流防連發），並一對一對應 iOS 與 Android 原生觸覺回饋。",
    },
    ko: {
      title: "사운드 및 햅틱",
      description:
        "기본 음소거·선택 활성화 방식의 무에셋 Web Audio 마이크로 사운드(6종, 8–24ms, 25ms 스로틀)와 iOS·Android 네이티브 햅틱 1:1 매핑.",
    },
    fr: {
      title: "Son et haptique",
      description:
        "Micro-acoustique Web Audio opt-in sans fichier externe (6 signaux, 8–24 ms, limitation à 25 ms) associée 1:1 au retour haptique natif iOS et Android.",
    },
    de: {
      title: "Ton & Haptik",
      description:
        "Stumme Standardeinstellung mit zuschaltbarer, assetfreier Web-Audio-Mikroakustik (6 Signale, 8–24 ms, 25-ms-Drosselung), 1:1 abgebildet auf native iOS- und Android-Haptik.",
    },
    es: {
      title: "Audio y háptica",
      description:
        "Microacústica Web Audio opcional y sin activos externos (6 señales, 8–24 ms, límite de 25 ms) mapeada 1:1 a la respuesta háptica nativa de iOS y Android.",
    },
    pt: {
      title: "Áudio e resposta tátil",
      description:
        "Microacústica Web Audio opcional e sem arquivos externos (6 sinais, 8–24 ms, intervalo de 25 ms) mapeada 1:1 à resposta tátil nativa de iOS e Android.",
    },
    ar: {
      title: "الصوت والاهتزاز اللمسي",
      description:
        "مؤثرات Web Audio صوتية اختيارية بلا ملفات (6 إشارات بطول 8–24ms وحد 25ms) مرتبطة 1:1 بالاهتزاز اللمسي الأصلي على iOS وAndroid.",
    },
  },

  // =========================================================================
  // Group 4 · Patterns (11)
  // =========================================================================
  charting: {
    ja: {
      title: "データ可視化",
      description:
        "カテゴリ 8 色・連続 5 段階・発散 3 段階のチャート配色。色覚多様性に配慮した二重エンコーディング、端正なグリッド、tabular-nums 数値整列。",
    },
    "zh-tw": {
      title: "資料視覺化",
      description:
        "8 色分類、5 階順序與 3 階發散圖表配色，兼顧色弱雙重編碼辨識、去除多餘裝飾，並以 tabular-nums 對齊數值。",
    },
    ko: {
      title: "데이터 시각화",
      description:
        "범주형 8색·순차형 5단계·발산형 3단계 차트 팔레트, 색각 이상 대응 이중 인코딩, 간결한 그리드 및 tabular-nums 숫자 정렬.",
    },
    fr: {
      title: "Visualisation de données",
      description:
        "Palettes graphiques catégorielle (8), séquentielle (5) et divergente (3) avec double codage daltonien, grilles épurées et chiffres tabulaires.",
    },
    de: {
      title: "Datenvisualisierung",
      description:
        "Kategoriale (8), sequenzielle (5) und divergierende (3) Diagrammpaletten mit doppelter Kodierung für Farbsehschwächen, ruhigen Rastern und Tabellenziffern.",
    },
    es: {
      title: "Visualización de datos",
      description:
        "Paletas de gráficos categórica (8), secuencial (5) y divergente (3) con doble codificación accesible para daltonismo, cuadrículas limpias y números tabulares.",
    },
    pt: {
      title: "Visualização de dados",
      description:
        "Paletas gráficas categórica (8), sequencial (5) e divergente (3) com codificação dupla para daltonismo, grades limpas e números tabulares.",
    },
    ar: {
      title: "تصوير البيانات",
      description:
        "لوحات رسوم بيانية فئوية (8) ومتتابعة (5) ومتشعّبة (3) بترميز مزدوج يراعي عمى الألوان، وشبكات نظيفة وأرقام جدولية محاذية.",
    },
  },
  "entering-data": {
    ja: {
      title: "フォームとデータ入力",
      description:
        "フォーム階層とレイアウト、フォーカス離脱で検出し修正時に即解除する検証タイミング（Reward Early / Punish Late）、控えめな任意項目ラベル。",
    },
    "zh-tw": {
      title: "表單與輸入",
      description:
        "表單分組與版面層級、失焦報錯並於修改時即時消錯的驗證時機（Reward Early / Punish Late），以及克制的選填欄位標註。",
    },
    ko: {
      title: "폼 및 데이터 입력",
      description:
        "폼 구조와 배치, 포커스 해제 시 오류 표시 및 수정 즉시 해제하는 검증 타이밍(Reward Early / Punish Late), 절제된 선택 항목 표기.",
    },
    fr: {
      title: "Formulaires et saisie",
      description:
        "Hiérarchie de formulaire, validation au bon moment (erreur à la perte de focus, disparition immédiate à la correction) et mention sobre des champs facultatifs.",
    },
    de: {
      title: "Formulare & Eingaben",
      description:
        "Formularhierarchie, faires Validierungs-Timing (Fehler bei onBlur, sofortige Entwarnung bei onChange) und zurückhaltende Kennzeichnung optionaler Felder.",
    },
    es: {
      title: "Formularios y entrada de datos",
      description:
        "Jerarquía de formularios, validación oportuna (error al perder foco, corrección inmediata al editar) y etiquetado sobrio de campos opcionales.",
    },
    pt: {
      title: "Formulários e entrada de dados",
      description:
        "Hierarquia de formulários, validação no momento certo (erro no onBlur, recuperação imediata no onChange) e marcação discreta de campos opcionais.",
    },
    ar: {
      title: "النماذج وإدخال البيانات",
      description:
        "تنظيم النماذج وتوقيت التحقق المتوازن (إظهار الخطأ عند مغادرة الحقل ورفعه فوراً عند التصحيح) ووسم هادئ للحقول الاختيارية.",
    },
  },
  feedback: {
    ja: {
      title: "フィードバックと通知",
      description:
        "4 段階のフィードバック選定基準：インライン警告（Inline Alert）、ページ上部バナー（Banner）、一時トースト（Toast）、確認ダイアログ（ConfirmDialog）。",
    },
    "zh-tw": {
      title: "回饋與通知",
      description:
        "4 類回饋選型樹：就地提示（Inline Alert）、頁頂橫幅（Banner）、輕提示（Toast）與阻斷確認對話框（ConfirmDialog）的明確邊界。",
    },
    ko: {
      title: "피드백 및 알림",
      description:
        "4단계 피드백 에스컬레이션 기준: 인라인 알림(Inline Alert), 상단 배너(Banner), 일시적 토스트(Toast), 차단형 확인 대화상자(ConfirmDialog).",
    },
    fr: {
      title: "Retours et alertes",
      description:
        "Arbre de décision en quatre niveaux clarifiant les frontières entre alerte en ligne, bannière supérieure, toast transitoire et dialogue de confirmation bloquant.",
    },
    de: {
      title: "Feedback & Hinweise",
      description:
        "Vierstufiger Eskalationsbaum mit klaren Grenzen zwischen Inline-Hinweis, oberem Banner, flüchtigem Toast und blockierendem Bestätigungsdialog.",
    },
    es: {
      title: "Avisos y alertas",
      description:
        "Árbol de decisión en cuatro niveles con límites claros entre alerta en línea, banner superior, toast transitorio y diálogo de confirmación bloqueante.",
    },
    pt: {
      title: "Feedback e alertas",
      description:
        "Árvore de escalonamento em quatro níveis definindo limites claros entre alerta inline, banner superior, toast transitório e diálogo de confirmação bloqueante.",
    },
    ar: {
      title: "الاستجابة والتنبيهات",
      description:
        "شجرة تصعيد من أربع درجات ترسم حدوداً واضحة بين التنبيه المضمّن، واللافتة العلوية، والإشعار العابر (Toast)، ونافذة التأكيد الحاجزة.",
    },
  },
  loading: {
    ja: {
      title: "ローディング戦略",
      description:
        "所要時間別 4 段階パターン：150ms 未満の楽観更新、幅固定ボタンスピナー、実レイアウト一致スケルトン、進捗率が分かるプログレス表示。",
    },
    "zh-tw": {
      title: "載入策略",
      description:
        "依耗時分 4 檔處理：<150ms 樂觀回應、鎖寬按鈕載入指示、與真實版面等尺的骨架畫面，以及明確進度條回饋。",
    },
    ko: {
      title: "로딩 전략",
      description:
        "소요 시간별 4단계 로딩 패턴: 150ms 미만 낙관적 업데이트, 너비 고정 버튼 스피너, 레이아웃 일치 스켈레톤 및 확정 진행률 표시.",
    },
    fr: {
      title: "Chargement",
      description:
        "Stratégies de chargement par durée : mise à jour optimiste <150 ms, boutons à largeur verrouillée, squelettes fidèles à la mise en page et progression déterminée.",
    },
    de: {
      title: "Ladezustände",
      description:
        "Zeitgestaffelte Lademuster: optimistische Updates <150 ms, breitenstabile Ladebuttons, layouttreue Skeletons und determinierte Fortschrittsanzeigen.",
    },
    es: {
      title: "Estrategias de carga",
      description:
        "Patrones de carga según duración: actualizaciones optimistas <150 ms, botones con ancho fijo, esqueletos fieles al diseño y progreso determinado.",
    },
    pt: {
      title: "Estratégias de carregamento",
      description:
        "Padrões de carregamento por duração: atualizações otimistas <150 ms, botões de largura travada, esqueletos fiéis ao layout e progresso determinado.",
    },
    ar: {
      title: "استراتيجيات التحميل",
      description:
        "أنماط تحميل متدرّجة حسب المدة: تحديث تفاؤلي أقل من 150ms، ومؤشرات تحميل مثبّتة العرض، وهياكل مطابقة للتخطيط، ومؤشرات تقدم محددة.",
    },
  },
  modality: {
    ja: {
      title: "モーダルとオーバーレイ",
      description:
        "割り込み度に応じたサーフェス選定（Popover・Sheet/Drawer・Dialog・全画面フォーカス）と一貫したフォーカストラップ・Esc 解除。",
    },
    "zh-tw": {
      title: "彈窗與浮層",
      description:
        "依打斷程度選用氣泡卡片（Popover）、側滑抽屜（Drawer）、對話框（Dialog）或全螢幕專注模式，搭配完整焦點管理與 Esc 關閉。",
    },
    ko: {
      title: "모달리티 및 오버레이",
      description:
        "작업 중단 수준에 따른 표면 선택(Popover, Sheet/Drawer, Dialog, 전체 화면 집중)과 일관된 포커스 관리 및 Esc 닫기 규약.",
    },
    fr: {
      title: "Modalité et superpositions",
      description:
        "Choisir la bonne surface selon le degré d'interruption — Popover, tiroir, dialogue ou vue plein écran — avec gestion du focus et fermeture Esc cohérente.",
    },
    de: {
      title: "Modalität & Overlays",
      description:
        "Wahl der passenden Oberfläche nach Unterbrechungsgrad — Popover, Drawer, Dialog oder Vollbildfokus — mit sauberem Fokus-Management und Esc-Schließen.",
    },
    es: {
      title: "Modalidad y capas flotantes",
      description:
        "Selección de superficies según el nivel de interrupción — Popover, panel lateral, diálogo o vista a pantalla completa — con gestión de foco y cierre Esc.",
    },
    pt: {
      title: "Modalidade e sobreposições",
      description:
        "Escolha de superfícies por nível de interrupção — Popover, gaveta, diálogo ou foco em tela cheia — com gerenciamento de foco e fechamento por Esc.",
    },
    ar: {
      title: "النوافذ والطبقات العائمة",
      description:
        "اختيار السطح المناسب حسب مستوى المقاطعة — القائمة المنبثقة أو الدرج الجانبي أو الحوار أو ملء الشاشة — مع إدارة التركيز والإغلاق بزر Esc.",
    },
  },
  searching: {
    ja: {
      title: "検索とコマンド",
      description:
        "即時フィルタリング、グローバル ⌘K コマンドメニュー、一致キーワードのハイライト、スコープ別グループ化、0 件時の建設的な次アクション提示。",
    },
    "zh-tw": {
      title: "搜尋與命令",
      description:
        "即時篩選、全域 ⌘K 命令面板、關鍵字高亮標記、分組範圍過濾，以及查無結果時提供明確下一步建議。",
    },
    ko: {
      title: "검색 및 명령 팔레트",
      description:
        "즉시 필터링, 전역 ⌘K 명령 팔레트, 일치어 강조, 범위별 그룹화 및 검색 결과 없음 시 건설적인 복구 안내.",
    },
    fr: {
      title: "Recherche et commandes",
      description:
        "Filtrage instantané, palette de commandes globale ⌘K, mise en évidence des correspondances, groupes filtrés et états sans résultat constructifs.",
    },
    de: {
      title: "Suche & Befehle",
      description:
        "Sofortige Filterung, globales ⌘K-Befehlsmenü, Trefferhervorhebung, bereichsbezogene Gruppen und hilfreiche Rückfalloptionen bei leeren Ergebnissen.",
    },
    es: {
      title: "Búsqueda y comandos",
      description:
        "Filtrado instantáneo, menú global de comandos ⌘K, resaltado de coincidencias, grupos acotados y recuperación útil ante búsquedas sin resultados.",
    },
    pt: {
      title: "Busca e comandos",
      description:
        "Filtragem instantânea, menu global de comandos ⌘K, destaque de correspondências, grupos delimitados e recuperação útil quando não há resultados.",
    },
    ar: {
      title: "البحث والأوامر",
      description:
        "تصفية فورية وقائمة أوامر شاملة ⌘K وإبراز المطابقات ومجموعات مصنّفة وحالات تعافٍ مفيدة عند انعدام النتائج.",
    },
  },
  settings: {
    ja: {
      title: "設定と環境設定",
      description:
        "構造化された設定アーキテクチャ：即時反映トグルと下部保存バーの使い分け、未保存変更の離脱警告、隔離された危険操作ゾーン。",
    },
    "zh-tw": {
      title: "設定與偏好",
      description:
        "結構化設定分組方式、開關即時生效與底部儲存確認列的分界、未儲存變更提醒，以及獨立隔離的危險操作區。",
    },
    ko: {
      title: "설정 및 환경설정",
      description:
        "구조화된 설정 아키텍처: 즉시 저장 스위치와 하단 저장 바의 구분, 미저장 변경 알림 및 격리된 위험 작업 영역.",
    },
    fr: {
      title: "Paramètres et préférences",
      description:
        "Architecture de paramètres structurée distinguant interrupteurs à sauvegarde immédiate, barre d'enregistrement explicite avec alerte de perte et zone sensible isolée.",
    },
    de: {
      title: "Einstellungen",
      description:
        "Strukturierte Einstellungsarchitektur mit klarer Trennung von Sofort-Schaltern, expliziter Speicherleiste bei Änderungen und isolierter Gefahrenzone.",
    },
    es: {
      title: "Ajustes y preferencias",
      description:
        "Arquitectura de configuración estructurada que separa interruptores de guardado inmediato, barra de confirmación con aviso de cambios sin guardar y zona de peligro aislada.",
    },
    pt: {
      title: "Configurações e preferências",
      description:
        "Arquitetura de configurações estruturada que separa interruptores de salvamento imediato, barra explícita de salvamento com aviso de alterações e zona de perigo isolada.",
    },
    ar: {
      title: "الإعدادات والتفضيلات",
      description:
        "بنية إعدادات منظّمة تفصل بين المفاتيح الفورية وشريط الحفظ الصريح مع تنبيه التغييرات غير المحفوظة ومنطقة الإجراءات الخطرة المعزولة.",
    },
  },
  "undo-destructive": {
    ja: {
      title: "元に戻すと破壊的操作",
      description:
        "3 段階の安全保護：可逆操作の即時トースト取り消し、キャンセル既定フォーカスの ConfirmDialog、高リスク削除の名称入力・スライド確認。",
    },
    "zh-tw": {
      title: "復原與容錯",
      description:
        "三級防呆保護：可復原操作立即執行並附輕提示復原、一般刪除彈出預設聚焦取消的 ConfirmDialog、高風險刪除要求輸入名稱或滑動確認。",
    },
    ko: {
      title: "실행 취소 및 삭제 보호",
      description:
        "3단계 파괴적 작업 보호: 가역 작업의 즉시 토스트 실행 취소, 취소 기본 포커스 ConfirmDialog, 고위험 삭제의 이름 입력·슬라이드 확인.",
    },
    fr: {
      title: "Annulation et actions destructrices",
      description:
        "Garde-fous à trois niveaux : annulation instantanée par toast pour les actions réversibles, ConfirmDialog focalisé sur Annuler et saisie ou glissement pour les suppressions critiques.",
    },
    de: {
      title: "Rückgängig & Löschen",
      description:
        "Dreistufiger Schutz vor Datenverlust: sofortiges Toast-Rückgängig, ConfirmDialog mit Fokus auf Abbrechen sowie Namenseingabe oder Schieberegler bei kritischen Löschungen.",
    },
    es: {
      title: "Deshacer y acciones destructivas",
      description:
        "Protección en tres niveles: deshacer instantáneo en toast para acciones reversibles, ConfirmDialog enfocado en Cancelar y confirmación escrita o deslizable en borrados críticos.",
    },
    pt: {
      title: "Desfazer e ações destrutivas",
      description:
        "Proteção em três níveis: desfazer imediato via toast para ações reversíveis, ConfirmDialog focado em Cancelar e confirmação digitada ou deslizante em exclusões críticas.",
    },
    ar: {
      title: "التراجع والإجراءات التدميرية",
      description:
        "حماية ثلاثية المستويات: تراجع فوري عبر Toast للإجراءات القابلة للعكس، ونافذة تأكيد يتركّز فيها زر الإلغاء، وتأكيد بالكتابة أو السحب للحذف عالي الخطورة.",
    },
  },
  onboarding: {
    ja: {
      title: "オンボーディングと空状態",
      description:
        "空状態の定型構成（1.5px イラスト＋事実を述べる 1 行＋単一 CTA）、段階的開示（プログレッシブ・ディスクロージャー）、控えめな文脈ガイド。",
    },
    "zh-tw": {
      title: "引導與空狀態",
      description:
        "空狀態結構（1.5px 單色插畫 + 一句精準說明 + 單一主操作按鈕）、漸進式揭露與不打擾使用者的情境引導。",
    },
    ko: {
      title: "온보딩 및 빈 상태",
      description:
        "빈 상태 공식(1.5px 일러스트 + 사실 기반 한 줄 설명 + 단일 핵심 액션), 점진적 공개 및 방해 없는 맥락형 가이드.",
    },
    fr: {
      title: "Accueil et états vides",
      description:
        "Formule d'état vide (illustration 1,5 px, une phrase factuelle, une action unique), dévoilement progressif et guidage contextuel discret.",
    },
    de: {
      title: "Onboarding & Leerzustände",
      description:
        "Leerzustandsformel (1,5-px-Illustration, ein sachlicher Satz, eine Hauptaktion), schrittweise Offenlegung und unaufdringliche Kontexthinweise.",
    },
    es: {
      title: "Bienvenida y estados vacíos",
      description:
        "Fórmula de estado vacío (ilustración de 1,5 px, una línea factual y una acción principal), revelación progresiva y guía contextual discreta.",
    },
    pt: {
      title: "Onboarding e estados vazios",
      description:
        "Fórmula de estado vazio (ilustração de 1,5 px, uma frase factual e uma ação principal), revelação progressiva e orientação contextual discreta.",
    },
    ar: {
      title: "التهيئة والحالات الفارغة",
      description:
        "صيغة الحالة الفارغة (رسم 1.5px وسطراً واقعياً واحداً وإجراءً رئيسياً واحداً) مع الكشف التدريجي والإرشاد السياقي الهادئ.",
    },
  },
  collaboration: {
    ja: {
      title: "コラボレーション・共有・ファイル",
      description:
        "プレゼンス付きアバタースタック、ロール別権限管理の共有パネル、リンクコピー即時フィードバック、ファイルアップロード・エクスポート状態設計。",
    },
    "zh-tw": {
      title: "協作、分享與檔案",
      description:
        "多人頭像堆疊與線上狀態、依角色控權的分享面板、複製連結即時回饋，以及結構化的檔案上傳與匯出進度狀態。",
    },
    ko: {
      title: "협업, 공유 및 파일",
      description:
        "접속 상태 아바타 스택, 역할 기반 공유 권한 패널, 링크 복사 즉시 피드백 및 구조화된 파일 업로드·내보내기 상태.",
    },
    fr: {
      title: "Collaboration, partage et fichiers",
      description:
        "Piles d'avatars de présence, panneau de partage par rôle, retour immédiat à la copie de lien et états structurés d'envoi et d'export de fichiers.",
    },
    de: {
      title: "Kollaboration, Teilen & Dateien",
      description:
        "Präsenz-Avatarstapel, rollenbasierte Freigabedialoge, sofortiges Link-Kopier-Feedback und strukturierte Datei-Upload- und Exportzustände.",
    },
    es: {
      title: "Colaboración, uso compartido y archivos",
      description:
        "Pilas de avatares con presencia, controles de acceso por rol, confirmación instantánea al copiar enlaces y estados estructurados de carga y exportación.",
    },
    pt: {
      title: "Colaboração, compartilhamento e arquivos",
      description:
        "Pilhas de avatares de presença, controles de compartilhamento por função, feedback imediato ao copiar link e estados estruturados de envio e exportação de arquivos.",
    },
    ar: {
      title: "التعاون والمشاركة والملفات",
      description:
        "تكديس صور الحضور، وضوابط المشاركة حسب الصلاحيات، وتأكيد نسخ الرابط فوراً، وحالات منظّمة لرفع الملفات وتصديرها.",
    },
  },
  "generative-ai": {
    ja: {
      title: "生成 AI 体験",
      description:
        "専用の --tone-ai インディゴ意味色、操作を奪わないストリーミング推論・ツール呼び出しカード、高リスク Diff の人間承認、および制約付き GenUI 2.0 設計（59 コンポーネント許可リスト・dirtyPaths・W3C WebMCP・OpenUI/AG-UI/A2UI・8 配信チャネル）。",
    },
    "zh-tw": {
      title: "生成式 AI 體驗",
      description:
        "獨立 --tone-ai 紫靛語意色、不搶奪焦點的串流思考與工具呼叫卡片、高風險 Diff 人工審核，以及 GenUI 2.0 受約束介面規範（59 元件白名單、dirtyPaths、W3C WebMCP、OpenUI/AG-UI/A2UI 與 8 大 IM／郵件管道）。",
    },
    ko: {
      title: "생성형 AI 경험",
      description:
        "전용 --tone-ai 시맨틱 팔레트, 흐름을 방해하지 않는 스트리밍 추론·도구 호출 카드, 고위험 Diff 인간 승인 및 제약형 GenUI 2.0 아키텍처(59개 컴포넌트 허용 목록, dirtyPaths, W3C WebMCP, OpenUI/AG-UI/A2UI, 8개 IM·이메일 채널).",
    },
    fr: {
      title: "Expérience IA générative",
      description:
        "Palette sémantique dédiée --tone-ai, cartes de raisonnement et d'appels d'outils en flux continu, validation humaine des diffs critiques et architecture GenUI 2.0 contrainte (59 composants, dirtyPaths, W3C WebMCP, OpenUI/AG-UI/A2UI et 8 canaux IM/e-mail).",
    },
    de: {
      title: "Generative KI-Erlebnisse",
      description:
        "Eigene --tone-ai-Semantikpalette, nicht-blockierendes Streaming für Reasoning & Tool-Calls, HITL-Diff-Freigaben sowie Constrained GenUI 2.0 (59-Komponenten-Allowlist, dirtyPaths, W3C WebMCP, OpenUI/AG-UI/A2UI & 8 IM-/E-Mail-Kanäle).",
    },
    es: {
      title: "Experiencia de IA generativa",
      description:
        "Paleta semántica dedicada --tone-ai, razonamiento y llamadas a herramientas en streaming sin secuestrar el foco, aprobaciones humanas de diffs y arquitectura GenUI 2.0 restringida (59 componentes, dirtyPaths, W3C WebMCP, OpenUI/AG-UI/A2UI y 8 canales IM/correo).",
    },
    pt: {
      title: "Experiência de IA generativa",
      description:
        "Paleta semântica dedicada --tone-ai, cartões de raciocínio e chamadas de ferramentas em streaming sem roubar foco, aprovações humanas de diffs e arquitetura GenUI 2.0 restrita (59 componentes, dirtyPaths, W3C WebMCP, OpenUI/AG-UI/A2UI e 8 canais IM/e-mail).",
    },
    ar: {
      title: "تجربة الذكاء الاصطناعي التوليدي",
      description:
        "لوحة دلالية مخصّصة --tone-ai، وبطاقات تفكير واستدعاء أدوات متدفّقة دون خطف التركيز، وموافقات بشرية للتعديلات الحساسة، ومعمارية GenUI 2.0 المقيّدة (59 مكوّناً وdirtyPaths وW3C WebMCP وOpenUI/AG-UI/A2UI و8 قنوات مراسلة وبريد).",
    },
  },

  // =========================================================================
  // Group 5 · Inclusivity, Privacy & Platforms (6)
  // =========================================================================
  accessibility: {
    ja: {
      title: "アクセシビリティと OS 設定",
      description:
        "WCAG 2.1 AA/AAA コントラスト、ARIA ライブリージョン（polite と alert）、視差効果を減らす・透明度を下げる・高コントラスト・強制カラーの 4 環境への自然な適応。",
    },
    "zh-tw": {
      title: "無障礙與系統偏好",
      description:
        "WCAG 2.1 AA/AAA 對比度、ARIA 即時播報（polite 與 alert），以及減少動態效果、降低透明、高對比與強制色彩四種系統偏好優雅降級。",
    },
    ko: {
      title: "접근성 및 시스템 환경설정",
      description:
        "WCAG 2.1 AA/AAA 명도 대비, ARIA 라이브 영역(polite vs alert) 및 동작 줄이기·투명도 줄이기·고대비·강제 색상 4종 시스템 설정 대응.",
    },
    fr: {
      title: "Accessibilité et préférences système",
      description:
        "Contraste WCAG 2.1 AA/AAA, régions dynamiques ARIA (polite et alert) et adaptation progressive à reduced-motion, reduced-transparency, contrast:more et forced-colors.",
    },
    de: {
      title: "Barrierefreiheit & Systemvorgaben",
      description:
        "WCAG-2.1-Kontrast, ARIA-Live-Regionen (polite vs. alert) sowie saubere Anpassung an reduced-motion, reduced-transparency, contrast:more und forced-colors.",
    },
    es: {
      title: "Accesibilidad y preferencias del sistema",
      description:
        "Contraste WCAG 2.1 AA/AAA, regiones activas ARIA (polite y alert) y degradación elegante ante reduced-motion, reduced-transparency, contrast:more y forced-colors.",
    },
    pt: {
      title: "Acessibilidade e preferências do sistema",
      description:
        "Contraste WCAG 2.1 AA/AAA, regiões dinâmicas ARIA (polite e alert) e degradação elegante para reduced-motion, reduced-transparency, contrast:more e forced-colors.",
    },
    ar: {
      title: "إمكانية الوصول وتفضيلات النظام",
      description:
        "تباين WCAG 2.1 AA/AAA ومناطق البث الحي ARIA (polite وalert) وتكيّف سلس مع تقليل الحركة وتقليل الشفافية والتباين العالي والألوان الإجبارية.",
    },
  },
  "rtl-i18n": {
    ja: {
      title: "多言語と RTL 組版",
      description:
        "CSS 論理プロパティによる左右ミラーリング、方向性アイコンの選択的反転（チェックマークと時計は反転しない）、35% のテキスト伸長でも崩れないレイアウト保護。",
    },
    "zh-tw": {
      title: "多語言與排版方向",
      description:
        "CSS 邏輯屬性自動左右鏡像、方向性圖示選擇性翻轉（勾選與時鐘保持不翻轉），以及因應德語／俄語文字拉長 35% 的版面防溢位保護。",
    },
    ko: {
      title: "다국어 및 RTL 레이아웃",
      description:
        "CSS 논리 속성 기반 좌우 미러링, 방향성 아이콘 선택 반전(체크·시계는 유지) 및 번역 문장 35% 팽창에도 무너지지 않는 말줄임 보호.",
    },
    fr: {
      title: "RTL et internationalisation",
      description:
        "Miroir automatique par propriétés logiques CSS, retournement sélectif des icônes directionnelles (coches et horloges préservées) et garde-fous pour +35 % d'expansion textuelle.",
    },
    de: {
      title: "RTL & Lokalisierung",
      description:
        "Spiegelung über logische CSS-Eigenschaften, selektives Spiegeln richtungsgebundener Icons (Häkchen und Uhren bleiben unverändert) sowie Schutz für +35 % Textexpansion.",
    },
    es: {
      title: "RTL e internacionalización",
      description:
        "Espejado con propiedades lógicas CSS, inversión selectiva de iconos direccionales (manteniendo marcas de verificación y relojes intactos) y protección ante +35 % de expansión de texto.",
    },
    pt: {
      title: "RTL e internacionalização",
      description:
        "Espelhamento via propriedades lógicas CSS, inversão seletiva de ícones direcionais (mantendo marcas de seleção e relógios inalterados) e proteção para +35% de expansão textual.",
    },
    ar: {
      title: "دعم RTL والتدويل",
      description:
        "عكس الاتجاه عبر الخصائص المنطقية في CSS، وقلب انتقائي للأيقونات الاتجاهية (مع إبقاء علامة الصح والساعة ثابتتين)، وحماية التخطيط عند تمدّد النصوص بنسبة +35%.",
    },
  },
  printing: {
    ja: {
      title: "印刷とオフライン",
      description:
        "@media print による白紙黒字出力（.tone-no-print と break-inside: avoid）に加え、オフライン読み取り専用バナー、ローカル編集キュー、再試行コントロールを規定。",
    },
    "zh-tw": {
      title: "列印與離線",
      description:
        "@media print 自動隱藏玻璃與陰影以輸出白底黑字（.tone-no-print 與 break-inside: avoid），搭配離線唯讀橫幅、本機編輯佇列與重試狀態。",
    },
    ko: {
      title: "인쇄 및 오프라인",
      description:
        "@media print 백지 인쇄 스타일(.tone-no-print 및 break-inside: avoid)과 오프라인 읽기 전용 배너, 로컬 편집 큐 및 재시도 제어 규격.",
    },
    fr: {
      title: "Impression et hors ligne",
      description:
        "Feuille de style @media print sur fond blanc (.tone-no-print et break-inside: avoid), accompagnée de bannières hors ligne en lecture seule, files locales et reprises.",
    },
    de: {
      title: "Drucken & Offline",
      description:
        "@media-print-Weißpapierstil (.tone-no-print & break-inside: avoid) kombiniert mit Offline-Lesemodus-Bannern, lokalen Bearbeitungswarteschlangen und Wiederholungsaktionen.",
    },
    es: {
      title: "Impresión y modo sin conexión",
      description:
        "Estilos @media print sobre papel blanco (.tone-no-print y break-inside: avoid) junto a avisos de solo lectura sin conexión, colas locales de edición y controles de reintento.",
    },
    pt: {
      title: "Impressão e modo offline",
      description:
        "Estilização @media print em papel branco (.tone-no-print e break-inside: avoid) aliada a banners offline somente leitura, filas locais de edição e controles de nova tentativa.",
    },
    ar: {
      title: "الطباعة والعمل دون اتصال",
      description:
        "تنسيق طباعة أبيض نظيف عبر @media print (.tone-no-print وbreak-inside: avoid) مع لافتات القراءة فقط دون اتصال وطوابير التعديل المحلية وإعادة المحاولة.",
    },
  },
  privacy: {
    ja: {
      title: "プライバシー・権限・信頼",
      description:
        "API キーや電話番号の既定マスクと閲覧後の自動再マスク、同意と拒否が対等な権限プロンプト、いつでも撤回できるテレメトリ／AI 許可スイッチ。",
    },
    "zh-tw": {
      title: "隱私、權限與信任",
      description:
        "API Key 與手機號碼預設遮罩並於檢視後自動重新遮蔽、權限視窗的拒絕與同意同等顯眼，以及隨時可關閉的遙測／AI 授權開關。",
    },
    ko: {
      title: "개인정보, 권한 및 신뢰",
      description:
        "API 키·전화번호 기본 마스킹 및 열람 후 자동 재마스킹, 거절과 허용을 동등하게 배치한 권한 요청, 언제든 되돌릴 수 있는 텔레메트리·AI 동의 스위치.",
    },
    fr: {
      title: "Confidentialité, permissions et confiance",
      description:
        "Identifiants masqués par défaut avec remasquage automatique, demandes d'autorisation donnant un poids égal au refus et interrupteurs réversibles de télémétrie et d'IA.",
    },
    de: {
      title: "Datenschutz, Rechte & Vertrauen",
      description:
        "Standardmäßig maskierte Zugangsdaten mit automatischer Remaskierung, gleichwertige Ablehnen-Optionen in Berechtigungsdialogen und jederzeit widerrufbare Telemetrie-/KI-Schalter.",
    },
    es: {
      title: "Privacidad, permisos y confianza",
      description:
        "Credenciales ocultas por defecto con reocultación automática, solicitudes de permisos con botón Rechazar del mismo peso e interruptores reversibles de telemetría e IA.",
    },
    pt: {
      title: "Privacidade, permissões e confiança",
      description:
        "Credenciais mascaradas por padrão com remascaramento automático, solicitações de permissão com Recusar em igual destaque e interruptores reversíveis de telemetria e IA.",
    },
    ar: {
      title: "الخصوصية والأذونات والثقة",
      description:
        "إخفاء افتراضي لبيانات الاعتماد مع إعادة إخفاء تلقائية، ومطالبات أذونات بوزن متكافئ للرفض والقبول، ومفاتيح قابلة للعكس لبيانات القياس والذكاء الاصطناعي.",
    },
  },
  platforms: {
    ja: {
      title: "マルチプラットフォーム配信",
      description:
        "単一ソースから Web Tailwind/shadcn、59 コンポーネントネイティブ GenUI（SwiftUI / Jetpack Compose / WeChat ミニプログラム）、W3C DTCG、Figma Variables、OpenUI/A2UI 1.0、8 チャネル IM/メールを同時生成。",
    },
    "zh-tw": {
      title: "多端交付與適配",
      description:
        "單一來源同步輸出 Web Tailwind/shadcn、59 元件原生 GenUI 套件（iOS SwiftUI／Android Compose／微信小程式）、W3C DTCG、Figma Variables、OpenUI/A2UI 1.0 目錄與 8 大 IM／郵件卡片編譯。",
    },
    ko: {
      title: "멀티 플랫폼 및 배포",
      description:
        "단일 소스에서 Web Tailwind/shadcn, 59개 컴포넌트 네이티브 GenUI(SwiftUI·Jetpack Compose·WeChat 미니프로그램), W3C DTCG, Figma Variables, OpenUI/A2UI 1.0 및 8개 IM·이메일 채널을 일괄 배포합니다.",
    },
    fr: {
      title: "Plateformes et distribution",
      description:
        "Distribution statique depuis une source unique vers Web Tailwind/shadcn, paquets natifs GenUI de 59 composants (SwiftUI, Jetpack Compose, WeChat), W3C DTCG, Figma Variables, OpenUI/A2UI 1.0 et 8 canaux IM/e-mail.",
    },
    de: {
      title: "Plattformen & Auslieferung",
      description:
        "Statische Single-Source-Auslieferung für Web Tailwind/shadcn, native 59-Komponenten-GenUI-Pakete (SwiftUI, Jetpack Compose, WeChat), W3C DTCG, Figma Variables, OpenUI/A2UI 1.0 und 8 IM-/E-Mail-Kanäle.",
    },
    es: {
      title: "Plataformas y entrega",
      description:
        "Entrega estática desde una sola fuente para Web Tailwind/shadcn, paquetes nativos GenUI de 59 componentes (SwiftUI, Jetpack Compose, WeChat), W3C DTCG, Figma Variables, OpenUI/A2UI 1.0 y 8 canales IM/correo.",
    },
    pt: {
      title: "Plataformas e entrega",
      description:
        "Entrega estática de fonte única para Web Tailwind/shadcn, pacotes nativos GenUI de 59 componentes (SwiftUI, Jetpack Compose, WeChat), W3C DTCG, Figma Variables, OpenUI/A2UI 1.0 e 8 canais IM/e-mail.",
    },
    ar: {
      title: "المنصات والتوزيع",
      description:
        "توزيع ثابت أحادي المصدر عبر الويب (Tailwind/shadcn) وحزم GenUI الأصلية لـ 59 مكوّناً (SwiftUI وJetpack Compose وWeChat) وW3C DTCG وFigma Variables وOpenUI/A2UI 1.0 و8 قنوات مراسلة وبريد.",
    },
  },
  "component-architecture": {
    ja: {
      title: "コンポーネントアーキテクチャ",
      description:
        "components.build 仕様を取り込んだ Tone UI 設計規約：合成優先、data-slot／data-state 契約、Base UI render ポリモーフィズム、制御／非制御両対応、toneCn 優先度、HTML 型転送、ソースコード所有権。",
    },
    "zh-tw": {
      title: "元件架構",
      description:
        "吸收並在地化 components.build 工程規範：組合優先、data-slot 與 data-state 契約、Base UI render 多型算繪、受控與非受控雙模式、toneCn 樣式優先級、TypeScript HTML 型別透傳與原始碼歸屬。",
    },
    ko: {
      title: "컴포넌트 아키텍처",
      description:
        "components.build 공학 규격을 반영한 Tone UI 아키텍처: 합성 우선, data-slot·data-state 계약, Base UI render 다형성, 제어/비제어 상태, toneCn 스타일 우선순위, HTML 타입 전달 및 소스 소유권.",
    },
    fr: {
      title: "Architecture des composants",
      description:
        "Spécification d'ingénierie inspirée de components.build : composition par parties, contrats data-slot et data-state, polymorphisme render de Base UI, état contrôlé/non contrôlé, priorité toneCn et propriété du code source.",
    },
    de: {
      title: "Komponentenarchitektur",
      description:
        "Komponenten-Spezifikation nach components.build: Compound-Komposition, data-slot- & data-state-Verträge, Base-UI-render-Polymorphie, steuerbarer Zustand, toneCn-Vorrang, HTML-Typweiterleitung und Code-Eigentum.",
    },
    es: {
      title: "Arquitectura de componentes",
      description:
        "Especificación de ingeniería basada en components.build: composición modular, contratos data-slot y data-state, polimorfismo render de Base UI, estado controlable, precedencia toneCn y propiedad del código.",
    },
    pt: {
      title: "Arquitetura de componentes",
      description:
        "Especificação de engenharia baseada em components.build: composição modular, contratos data-slot e data-state, polimorfismo render do Base UI, estado controlável, precedência toneCn e posse do código-fonte.",
    },
    ar: {
      title: "معمارية المكوّنات",
      description:
        "مواصفة هندسة مكوّنات Tone UI المستندة إلى components.build: التركيب المعياري، وعقود data-slot وdata-state، وتعدد أشكال render في Base UI، والحالة المتحكَّم بها، وأولوية toneCn، وملكية الشيفرة المصدرية.",
    },
  },
};

export function resolveSystemTopicSeo(
  topic: {
    readonly slug: string;
    readonly enTitle: string;
    readonly zhTitle: string;
    readonly enDescription: string;
    readonly zhDescription: string;
  },
  locale: Locale
): { readonly title: string; readonly description: string } {
  if (locale === "en") {
    return {
      title: formatSystemTopicTitle("en", topic.enTitle),
      description: topic.enDescription,
    };
  }
  if (locale === "zh") {
    return {
      title: formatSystemTopicTitle("zh", topic.zhTitle),
      description: topic.zhDescription,
    };
  }
  const extra = SYSTEM_TOPIC_SEO_I18N[topic.slug]?.[locale];
  if (extra) {
    return {
      title: formatSystemTopicTitle(locale, extra.title),
      description: extra.description,
    };
  }
  const fallbackTitle = locale === "zh-tw" ? topic.zhTitle : topic.enTitle;
  const fallbackDescription = locale === "zh-tw" ? topic.zhDescription : topic.enDescription;
  return {
    title: formatSystemTopicTitle(locale, fallbackTitle),
    description: fallbackDescription,
  };
}
