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
export const TONE_UI_ENTITY_DEFINITION_EN =
  "Tone UI is an MIT open-source React 19, Base UI & Tailwind v4 design system with #ffffff/#0a0a0b neutral tokens, Apple G² radii, OKLCH themes & AI gates.";

export interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

export interface HowToStepEntry {
  readonly name: string;
  readonly text: string;
  readonly url?: string;
}

export interface AiHowToMeta {
  readonly name: string;
  readonly description: string;
  readonly steps: readonly HowToStepEntry[];
}

export const HOME_PAGE_SEO: {
  readonly title: FullLocaleTextMap;
  readonly description: FullLocaleTextMap;
} = {
  title: {
    en: "Tone UI — React 19, Base UI & Tailwind v4 Design System",
    zh: "Tone UI — React 19 与 Tailwind v4 开源设计系统",
    ja: "Tone UI — React 19・Base UI デザインシステム",
    "zh-tw": "Tone UI — React 19 與 Tailwind v4 開源設計系統",
    ko: "Tone UI — React 19 · Base UI 디자인 시스템",
    fr: "Tone UI — Design system React 19 & Tailwind v4",
    de: "Tone UI — Designsystem für React 19 & Tailwind v4",
    es: "Tone UI — Sistema de diseño React 19 y Tailwind v4",
    pt: "Tone UI — Design system React 19 e Tailwind v4",
    ar: "Tone UI — نظام تصميم React 19 وTailwind v4",
  },
  description: {
    en: TONE_UI_ENTITY_DEFINITION_EN,
    zh: "Tone UI 是基于 React 19、@base-ui/react 与 Tailwind v4 的 MIT 开源设计系统：#ffffff/#0a0a0b 纯净中性 Token、Apple G² 圆角、OKLCH 换肤与 AI 合规门禁。",
    ja: "Tone UI は React 19・Base UI・Tailwind v4 基盤の MIT 公開デザインシステム。#ffffff/#0a0a0b 中立トークン、Apple G² 角丸、OKLCH テーマ、AI 監査ゲートを提供。",
    "zh-tw":
      "Tone UI 是基於 React 19、@base-ui/react 與 Tailwind v4 的 MIT 開源設計系統：#ffffff/#0a0a0b 純淨中性 Token、Apple G² 圓角、OKLCH 換膚與 AI 合規門禁。",
    ko: "Tone UI는 React 19·Base UI·Tailwind v4 기반 MIT 오픈소스 디자인 시스템입니다. #ffffff/#0a0a0b 뉴트럴 토큰, Apple G² 반경, OKLCH 테마 및 AI 검증 게이트를 제공합니다.",
    fr: "Tone UI est un design system MIT pour React 19, Base UI et Tailwind v4 : tokens neutres #ffffff/#0a0a0b, courbes Apple G², thèmes OKLCH et audits IA.",
    de: "Tone UI ist ein MIT-Designsystem für React 19, Base UI & Tailwind v4 mit neutralen #ffffff/#0a0a0b-Tokens, Apple-G²-Radien, OKLCH-Themes & KI-Gates.",
    es: "Tone UI es un sistema de diseño MIT para React 19, Base UI y Tailwind v4 con tokens neutros #ffffff/#0a0a0b, curvas Apple G², temas OKLCH y puertas IA.",
    pt: "Tone UI é um design system MIT para React 19, Base UI e Tailwind v4 com tokens neutros #ffffff/#0a0a0b, curvas Apple G², temas OKLCH e verificações IA.",
    ar: "Tone UI نظام تصميم MIT لـ React 19 وBase UI وTailwind v4 برموز #ffffff/#0a0a0b محايدة وزوايا Apple G² وسمات OKLCH وبوابات تدقيق AI.",
  },
};

export function formatSystemTopicTitle(locale: Locale, topicTitle: string): string {
  switch (locale) {
    case "en":
      return `${topicTitle} — Design System | Tone UI`;
    case "zh":
      return `${topicTitle} — 设计规范 ｜ Tone UI`;
    case "ja":
      return `${topicTitle} — 設計仕様 ｜ Tone UI`;
    case "zh-tw":
      return `${topicTitle} — 設計規範 ｜ Tone UI`;
    case "ko":
      return `${topicTitle} — 디자인 규격 | Tone UI`;
    case "fr":
      return `${topicTitle} — Design System | Tone UI`;
    case "de":
      return `${topicTitle} — Designsystem | Tone UI`;
    case "es":
      return `${topicTitle} — Sistema | Tone UI`;
    case "pt":
      return `${topicTitle} — Sistema | Tone UI`;
    case "ar":
      return `${topicTitle} — نظام التصميم | Tone UI`;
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

export function buildPatternDetailSeo(pattern: {
  readonly name: string;
  readonly nameZh: string;
  readonly exportName: string;
}): { readonly title: FullLocaleTextMap; readonly description: FullLocaleTextMap } {
  const zhPrefix =
    pattern.nameZh === pattern.name ? `${pattern.name} ` : `${pattern.nameZh}（${pattern.name}）`;
  return {
    title: {
      en: `${pattern.name} — Multi-Component Pattern | Tone UI`,
      zh: `${zhPrefix}— 场景模板 ｜ Tone UI`,
      ja: `${pattern.name} — UI パターン ｜ Tone UI`,
      "zh-tw": `${pattern.name} — 場景範本 ｜ Tone UI`,
      ko: `${pattern.name} — UI 패턴 | Tone UI`,
      fr: `${pattern.name} — Modèle UI | Tone UI`,
      de: `${pattern.name} — UI-Muster | Tone UI`,
      es: `${pattern.name} — Patrón UI | Tone UI`,
      pt: `${pattern.name} — Padrão UI | Tone UI`,
      ar: `${pattern.name} — نمط واجهة | Tone UI`,
    },
    description: {
      en: `Live preview, shadcn CLI install, and Props API for the Tone UI ${pattern.name} (${pattern.exportName}) pattern — built with React 19, @base-ui/react & Tailwind CSS v4.`,
      zh: `Tone UI ${pattern.nameZh}（${pattern.name} / ${pattern.exportName}）场景实时预览、shadcn CLI 安装命令与 Props API，基于 React 19、@base-ui/react 与 Tailwind CSS v4。`,
      ja: `Tone UI ${pattern.name}（${pattern.exportName}）パターンのライブプレビュー、shadcn CLI 導入コマンド、Props API（React 19・@base-ui/react・Tailwind CSS v4 対応）。`,
      "zh-tw": `Tone UI ${pattern.name}（${pattern.exportName}）場景即時預覽、shadcn CLI 安裝指令與 Props API 規格，基於 React 19、@base-ui/react 與 Tailwind CSS v4。`,
      ko: `Tone UI ${pattern.name}(${pattern.exportName}) 패턴 라이브 프리뷰, shadcn CLI 설치 명령어 및 Props API(React 19 · @base-ui/react · Tailwind CSS v4).`,
      fr: `Aperçu interactif, installation shadcn CLI et API Props du modèle Tone UI ${pattern.name} (${pattern.exportName}) pour React 19, @base-ui/react et Tailwind CSS v4.`,
      de: `Live-Vorschau, shadcn-CLI-Installation und Props-API für das Tone-UI-Muster ${pattern.name} (${pattern.exportName}) auf React 19, @base-ui/react & Tailwind CSS v4.`,
      es: `Vista previa interactiva, instalación con shadcn CLI y API de Props para el patrón Tone UI ${pattern.name} (${pattern.exportName}) en React 19, @base-ui/react y Tailwind CSS v4.`,
      pt: `Pré-visualização interativa, instalação via shadcn CLI e API de Props para o padrão Tone UI ${pattern.name} (${pattern.exportName}) em React 19, @base-ui/react e Tailwind CSS v4.`,
      ar: `معاينة تفاعلية وتثبيت عبر shadcn CLI وواجهة Props API لنمط ${pattern.name} (${pattern.exportName}) في Tone UI لـ React 19 و@base-ui/react وTailwind CSS v4.`,
    },
  };
}

export function buildAiPageSeo(): {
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
      es: "Prompts para IA — Tone UI",
      pt: "Guia para IA — Tone UI",
      ar: "للذكاء الاصطناعي — Tone UI",
    },
    description: {
      en: "Copy ready-made Tone UI prompts or install the <=4 KB Agent Skill with L0–L3 progressive disclosure (~95% context saved), CDP gates, SDK & GenUI 2.0.",
      zh: "复制即用 Tone UI Prompt 或安装 <=4 KB Agent Skill：L0–L3 渐进披露（省约 95% 上下文）、静态与 CDP 门禁、@tone-ui/sdk 与 GenUI 2.0。",
      ja: "Tone UI プロンプトを複製、または <=4 KB Agent Skill を導入。L0–L3 段階開示（約 95% 削減）、CDP 監査、@tone-ui/sdk、GenUI 2.0 に対応。",
      "zh-tw":
        "複製即用 Tone UI Prompt 或安裝 <=4 KB Agent Skill：L0–L3 漸進揭露（省約 95% 上下文）、靜態與 CDP 門禁、@tone-ui/sdk 與 GenUI 2.0。",
      ko: "Tone UI 프롬프트 복사 또는 <=4 KB Agent Skill 설치: L0–L3 점진적 공개(컨텍스트 ~95% 절감), CDP 검증, @tone-ui/sdk 및 GenUI 2.0 지원.",
      fr: "Copiez un prompt Tone UI ou installez le skill <=4 Ko : dévoilement L0–L3 (~95 % de contexte économisé), audits CDP, @tone-ui/sdk et GenUI 2.0.",
      de: "Tone-UI-Prompts kopieren oder den <=4-KB-Skill installieren: L0–L3-Offenlegung (~95 % weniger Kontext), CDP-Prüfung, @tone-ui/sdk & GenUI 2.0.",
      es: "Copia prompts de Tone UI o instala el Skill <=4 KB: revelación L0–L3 (~95 % menos contexto), auditoría CDP, @tone-ui/sdk y GenUI 2.0.",
      pt: "Copie prompts do Tone UI ou instale a Skill <=4 KB: revelação L0–L3 (~95% menos contexto), auditoria CDP, @tone-ui/sdk e GenUI 2.0.",
      ar: "انسخ أوامر Tone UI أو ثبّت مهارة <=4 KB مع الكشف التدريجي L0–L3 (توفير ~95% من السياق) وتدقيق CDP و@tone-ui/sdk وGenUI 2.0.",
    },
  };
}

export const PATTERNS_PAGE_SEO: {
  readonly title: FullLocaleTextMap;
  readonly description: FullLocaleTextMap;
} = {
  title: {
    en: "Patterns — Tone UI",
    zh: "场景 ｜ Tone UI",
    ja: "パターン ｜ Tone UI",
    "zh-tw": "場景 ｜ Tone UI",
    ko: "패턴 — Tone UI",
    fr: "Modèles — Tone UI",
    de: "Muster — Tone UI",
    es: "Patrones — Tone UI",
    pt: "Padrões — Tone UI",
    ar: "الأنماط — Tone UI",
  },
  description: {
    en: "Ready-to-use multi-component scenes, full-page workspaces, business workflows, editorial sections, and AI orchestration views built with Tone UI tokens.",
    zh: "由多个 Tone UI 组件组合而成的整页场景、业务流程、内容区块与 AI 编排界面，支持宽幅预览与一键复制代码。",
    ja: "Tone UI の複数コンポーネントを組み合わせたフルページ、業務ワークフロー、エディトリアル構成、AI オーケストレーション画面集。",
    "zh-tw":
      "由多個 Tone UI 元件組合而成的整頁場景、業務流程、內容區塊與 AI 編排介面，支援寬幅預覽與一鍵複製程式碼。",
    ko: "여러 Tone UI 컴포넌트를 조합한 전체 페이지, 비즈니스 워크플로우, 에디토리얼 섹션 및 AI 오케스트레이션 패턴 모음.",
    fr: "Scènes multi-composants prêtes à l'emploi : pages complètes, flux métier, sections éditoriales et vues d'orchestration IA construites avec Tone UI.",
    de: "Sofort einsetzbare Mehrkomponenten-Szenen: komplette Seiten, Workflows, redaktionelle Bereiche und KI-Orchestrierungsansichten mit Tone UI.",
    es: "Escenas multicomponente listas para usar: páginas completas, flujos de negocio, secciones editoriales y vistas de orquestación IA con Tone UI.",
    pt: "Cenas multicomponente prontas para uso: páginas completas, fluxos de negócio, seções editoriais e visualizações de orquestração IA com Tone UI.",
    ar: "مشاهد متعددة المكوّنات جاهزة للاستخدام: صفحات كاملة، وسير عمل، وأقسام تحريرية، وواجهات تنسيق الذكاء الاصطناعي المبنية باستخدام Tone UI.",
  },
};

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
    fr: "Réalisations — Tone UI",
    de: "Showcase & Projekte — Tone UI",
    es: "Muestras — Tone UI",
    pt: "Vitrine — Tone UI",
    ar: "المعرض — Tone UI",
  },
  description: {
    en: "Products, portfolios, and tools built with Tone UI's pure neutral design language. Submit yours via GitHub Issue, PR, or email for permanent listing.",
    zh: "收录使用或借鉴 Tone UI 纯净中性设计语言的优秀产品与个人站。支持通过 GitHub Issue、PR 或邮箱投稿，通过审核即获长期展示与导流链接。",
    ja: "Tone UI のピュアニュートラルな設計言語を採用・参考にしたプロダクトや個人サイト集。GitHub Issue・PR・メールから応募できます。",
    "zh-tw":
      "收錄採用或借鏡 Tone UI 純淨中性設計語言的優秀產品、工具與個人網站。支援透過 GitHub Issue、PR 或電子郵件投稿，通過審核即可長期展示並附來源導流連結。",
    ko: "Tone UI의 순수 뉴트럴 디자인 언어로 만든 제품·포트폴리오·도구 쇼케이스. GitHub Issue, PR 또는 이메일로 제출하면 영구 전시됩니다.",
    fr: "Produits, portfolios et outils conçus avec le langage neutre de Tone UI. Soumettez votre projet via GitHub Issue, PR ou e-mail pour figurer en vitrine.",
    de: "Produkte, Portfolios und Tools im klaren, neutralen Design von Tone UI. Per GitHub Issue, PR oder E-Mail einreichen und dauerhaft gelistet werden.",
    es: "Productos, portafolios y herramientas creados con el lenguaje neutro de Tone UI. Envía tu proyecto por GitHub Issue, PR o correo para aparecer en la galería.",
    pt: "Produtos, portfólios e ferramentas criados com a linguagem neutra do Tone UI. Envie seu projeto via GitHub Issue, PR ou e-mail para entrar na vitrine.",
    ar: "منتجات ومعارض أعمال وأدوات مبنية بلغة Tone UI المحايدة الصافية. قدّم مشروعك عبر GitHub Issue أو PR أو البريد الإلكتروني للعرض الدائم.",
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
    en: "React 19 & Tailwind v4 comparison of Base UI, Radix UI, shadcn/ui, Oil UI, Impeccable, and Tone UI across architecture, tokens, and audit gates.",
    zh: "客观对比 Base UI、Radix UI、shadcn/ui、AI UI Skill（Oil UI、Impeccable）与 Tone UI 在 React 19 与 Tailwind CSS v4 中的架构分层、Token 体系、合规门禁与明确选型边界。",
    ja: "React 19・Tailwind CSS v4 環境における Base UI、Radix UI、shadcn/ui、AI UI Skill（Oil UI・Impeccable）、Tone UI の階層・トークン・品質ゲートを客観比較。",
    "zh-tw":
      "客觀比較 Base UI、Radix UI、shadcn/ui、AI UI Skill（Oil UI、Impeccable）與 Tone UI 在 React 19 與 Tailwind CSS v4 中的架構分層、Token 體系、稽核門禁與明確選型邊界。",
    ko: "React 19 및 Tailwind CSS v4 환경에서 Base UI, Radix UI, shadcn/ui, Oil UI, Impeccable, Tone UI의 아키텍처, 토큰, 검증 게이트 및 선택 기준을 비교합니다.",
    fr: "Comparatif React 19 & Tailwind v4 : Base UI, Radix UI, shadcn/ui, Oil UI, Impeccable et Tone UI (couches, tokens, audits et critères de choix).",
    de: "React-19- & Tailwind-v4-Vergleich von Base UI, Radix UI, shadcn/ui, Oil UI, Impeccable und Tone UI bei Architektur, Tokens und Prüf-Gates.",
    es: "Comparativa React 19 y Tailwind v4: Base UI, Radix UI, shadcn/ui, Oil UI, Impeccable y Tone UI en arquitectura, tokens y auditoría.",
    pt: "Comparativo React 19 e Tailwind v4: Base UI, Radix UI, shadcn/ui, Oil UI, Impeccable e Tone UI em arquitetura, tokens e auditoria.",
    ar: "مقارنة موضوعية في React 19 وTailwind v4 بين Base UI وRadix UI وshadcn/ui وOil UI وImpeccable وTone UI في المعمارية والرموز وبوابات التدقيق.",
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
    en: "Protocol comparison of OpenUI, Google A2UI, AG-UI, Vercel json-render, and @tone-ui/json-render: allowlists, streaming, state sync & channels.",
    zh: "客观横评 OpenUI、Google A2UI、AG-UI、Vercel json-render 与 @tone-ui/json-render 的协议边界、受约束组件白名单、流式传输、状态同步、多端与 IM/邮件通道编译及选型建议。",
    ja: "OpenUI、Google A2UI、AG-UI、Vercel json-render、@tone-ui/json-render の階層・許可目録・ストリーミング・状態同期・マルチチャネル出力を比較。",
    "zh-tw":
      "客觀橫評 OpenUI、Google A2UI、AG-UI、Vercel json-render 與 @tone-ui/json-render 的協議分層、受約束元件目錄、串流傳輸、狀態同步、多端與即時通訊通道編譯及選型邊界。",
    ko: "OpenUI, Google A2UI, AG-UI, Vercel json-render, @tone-ui/json-render의 프로토콜 계층, 허용 컴포넌트, 스트리밍, 상태 동기화 및 멀티채널 컴파일을 비교합니다.",
    fr: "Comparatif OpenUI, Google A2UI, AG-UI, Vercel json-render et @tone-ui/json-render : catalogues, flux continu, synchronisation d'état et multicanal.",
    de: "Vergleich von OpenUI, Google A2UI, AG-UI, Vercel json-render und @tone-ui/json-render: Allowlists, Streaming, State-Sync und Multi-Channel-Ausgabe.",
    es: "Comparativa de OpenUI, Google A2UI, AG-UI, Vercel json-render y @tone-ui/json-render: catálogos, streaming, sincronización de estado y canales.",
    pt: "Comparativo de OpenUI, Google A2UI, AG-UI, Vercel json-render e @tone-ui/json-render: catálogos, streaming, sincronização de estado e canais.",
    ar: "مقارنة OpenUI وGoogle A2UI وAG-UI وVercel json-render و@tone-ui/json-render: القوائم المعتمدة والبث المتدفق ومزامنة الحالة والإخراج متعدد القنوات.",
  },
};

export const SYSTEM_TOPIC_SEO_I18N: Readonly<Record<string, SystemTopicExtraLocaleMap>> = {
  // =========================================================================
  // Group 1 · Getting Started & Brand (3)
  // =========================================================================
  "getting-started": {
    ja: {
      title: "クイックスタートと案内",
      description:
        "Tone UI の 4 本柱（/system 仕様・/components プリミティブ・/patterns 構成レシピ・/ai エンドポイントと Skill）、CLI 導入手順、6 グループ案内。",
    },
    "zh-tw": {
      title: "快速開始與導覽",
      description:
        "Tone UI 四欄全站分工（/system 規範、/components 原子元件、/patterns 可複製組合場景、/ai 端點與 Skill）、CLI 快速接入與六大分組導覽。",
    },
    ko: {
      title: "빠른 시작 및 안내",
      description:
        "Tone UI 4개 영역(/system 규격, /components 컴포넌트, /patterns 패턴, /ai 및 Skill), CLI 설치 명령과 6개 그룹 가이드를 안내합니다.",
    },
    fr: {
      title: "Démarrage rapide",
      description:
        "Architecture en 4 volets (/system, /components, /patterns, /ai), commandes d'installation CLI et guide des 6 groupes de spécifications.",
    },
    de: {
      title: "Erste Schritte",
      description:
        "Vier-Säulen-Struktur (/system, /components, /patterns, /ai), schnelle CLI-Installation und Leitfaden durch die 6 Spezifikationsgruppen.",
    },
    es: {
      title: "Inicio rápido",
      description:
        "Arquitectura en 4 pilares (/system, /components, /patterns, /ai), instalación CLI y guía de los 6 grupos de especificaciones.",
    },
    pt: {
      title: "Primeiros passos",
      description:
        "Arquitetura em 4 pilares (/system, /components, /patterns, /ai), instalação CLI e guia pelos 6 grupos de especificações.",
    },
    ar: {
      title: "البدء السريع",
      description:
        "تقسيم الموقع إلى 4 ركائز (/system و/components و/patterns و/ai) مع أوامر التثبيت عبر CLI ودليل المجموعات الست.",
    },
  },
  principles: {
    ja: {
      title: "デザイン原則とクラフト基準",
      description:
        "Tone UI の 11 の中核デザイン原則（P0 公理 7 件・P1 原則 4 件）と厳選 10 項目のクラフト基準：90/9/1 配色、同心角丸、オーバーレイ限定グラス、3 段階ウェイト、等幅数字、幅固定ローディング、動詞コピー、二重フォーカスリング、250ms 以下のモーション。",
    },
    "zh-tw": {
      title: "設計原則與品質基準",
      description:
        "Tone UI 十一條核心設計原則（7 條 P0 公理與 4 條 P1 底線）及 10 項精選品質基準：90/9/1 色彩分配、同心圓角、浮層玻璃邊界、三檔字重、等寬數字、鎖寬載入、動詞文案、雙環焦點、≤250ms 動效與深色頂高光。",
    },
    ko: {
      title: "디자인 원칙 및 품질 기준",
      description:
        "Tone UI의 11가지 핵심 디자인 원칙(P0 공리 7개·P1 원칙 4개)과 핵심 10대 품질 기준: 90/9/1 색상 균형, 동심 모서리 반경, 오버레이 전용 글래스, 3단계 서체 굵기, 고정폭 숫자, 너비 고정 로딩, 동사형 카피, 이중 포커스 링, 250ms 이하 모션.",
    },
    fr: {
      title: "Principes de design et standards",
      description:
        "Les 11 principes Tone UI (7 axiomes P0, 4 règles P1) et 10 standards : 90/9/1, rayons concentriques, chiffres tabulaires, focus et motion ≤250 ms.",
    },
    de: {
      title: "Designprinzipien & Standards",
      description:
        "11 Designprinzipien (7 P0, 4 P1) und 10 Qualitätsstandards: 90/9/1-Farben, konzentrische Radien, Tabellenziffern, Fokusringe und Motion ≤250 ms.",
    },
    es: {
      title: "Principios de diseño y calidad",
      description:
        "11 principios Tone UI (7 axiomas P0, 4 reglas P1) y 10 estándares: 90/9/1, radios concéntricos, cifras tabulares, foco y movimiento ≤250 ms.",
    },
    pt: {
      title: "Princípios de design e qualidade",
      description:
        "11 princípios Tone UI (7 axiomas P0, 4 regras P1) e 10 padrões: 90/9/1, raios concêntricos, algarismos tabulares, foco e movimento ≤250 ms.",
    },
    ar: {
      title: "مبادئ التصميم ومعايير الحِرفية",
      description:
        "مبادئ Tone UI الـ 11 (7 P0 و4 P1) و10 معايير جودة: توازن 90/9/1، أنصاف أقطار متحدة المركز، أرقام جدولية، حلقات تركيز وحركة ≤250ms.",
    },
  },
  identity: {
    ja: {
      title: "ブランドロゴとグラフィック",
      description:
        "文字に依存しない Apple G² エンブレム、0.25× セーフクリアスペース、最小サイズ、ライト／ダーク／モノクロ Brand Kit 素材に加え、40px 光学グリッド、四隅クロスヘア、1.5px 単色空状態イラスト、スクリーンショット枠線とダーク時減光を規定。",
    },
    "zh-tw": {
      title: "品牌標誌與圖形",
      description:
        "不依賴字母的 Apple G² 建築徽標、0.25× 安全留白、最小尺寸與淺深／單色 Brand Kit 素材，搭配 40px 光學格線、四角定位標記、1.5px 單色空狀態插畫、淺底螢幕截圖描邊與深色模式配圖壓暗。",
    },
    ko: {
      title: "브랜드 로고 및 그래픽",
      description:
        "문자에 의존하지 않는 Apple G² 엠블럼, 0.25× 안전 여백, 최소 크기 및 라이트·다크·모노크롬 Brand Kit 에셋과 함께 40px 광학 그리드, 모서리 크로스헤어, 1.5px 모노크롬 빈 상태 일러스트, 스크린샷 테두리 및 다크 모드 이미지 조도 조절을 규정합니다.",
    },
    fr: {
      title: "Identité de marque et graphismes",
      description:
        "Emblème Apple G², marge 0,25× et Brand Kit clair/sombre/mono, avec grilles 40 px, repères d'angle, tracés 1,5 px et assombrissement des visuels.",
    },
    de: {
      title: "Markenzeichen & Grafik",
      description:
        "Apple-G²-Emblem, 0,25×-Schutzzone und Brand Kit (Hell/Dunkel/Mono), plus 40-px-Raster, Eck-Marken, 1,5-px-Grafiken und dunkle Bilddämpfung.",
    },
    es: {
      title: "Marca y gráficos",
      description:
        "Emblema Apple G², margen 0,25× y Brand Kit claro/oscuro/mono, junto a retículas de 40 px, trazos de 1,5 px y atenuación en modo oscuro.",
    },
    pt: {
      title: "Marca e gráficos",
      description:
        "Emblema Apple G², respiro 0,25× e Brand Kit claro/escuro/mono, com grades de 40 px, traços de 1,5 px e atenuação de imagens no modo escuro.",
    },
    ar: {
      title: "الهوية البصرية والرسوميات",
      description:
        "شعار Apple G² ومساحة 0.25× وأصول Brand Kit، إلى جانب شبكات 40px ورسوم 1.5px أحادية وتأطير اللقطات وخفض سطوع الصور في الوضع الداكن.",
    },
  },

  // =========================================================================
  // Group 2 · Foundations (8)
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
      title: "カラーとダークモード",
      description:
        "90/9/1 配色規律、14 段階ニュートラル階調（Sand/Slate/Paper）、WCAG 2.1 AA 準拠の 5 状態パレットに加え、単純反転ではない暖黒階層（#0a0a0b → #121213 → #171719 → #1d1d20 → #222225）と 1px トップスペキュラーを規定。",
    },
    "zh-tw": {
      title: "色彩與深色模式",
      description:
        "90/9/1 色彩紀律、14 階純淨中性灰（可選暖沙／石板／紙面）、5 組 WCAG 2.1 AA 語意狀態色，以及非單純反色的深色明度遞升（#0a0a0b → #121213 → #171719 → #1d1d20 → #222225）與 1px 頂部高光邊線。",
    },
    ko: {
      title: "색상 및 다크 모드",
      description:
        "90/9/1 색상 규율, 14단계 뉴트럴 계층(Sand/Slate/Paper), WCAG 2.1 AA 5종 상태 팔레트와 함께 단순 반전이 아닌 옵시디언 명도 상승(#0a0a0b → #121213 → #171719 → #1d1d20 → #222225) 및 1px 상단 스페큘러 림을 규정합니다.",
    },
    fr: {
      title: "Couleur et mode sombre",
      description:
        "Discipline 90/9/1, 14 gris neutres, 5 palettes WCAG 2.1 AA et élévation sombre (#0a0a0b → #222225) avec filet supérieur de 1 px.",
    },
    de: {
      title: "Farbe & Dunkelmodus",
      description:
        "90/9/1-Disziplin, 14 Neutralstufen, 5 WCAG-AA-Paletten und Dunkelmodus-Ebenen (#0a0a0b → #222225) mit 1-px-Oberkantenreflex.",
    },
    es: {
      title: "Color y modo oscuro",
      description:
        "Disciplina 90/9/1, escala neutra de 14 pasos, 5 paletas WCAG AA y elevación oscura (#0a0a0b → #222225) con brillo superior de 1 px.",
    },
    pt: {
      title: "Cor e modo escuro",
      description:
        "Disciplina 90/9/1, escala neutra de 14 degraus, 5 paletas WCAG AA e elevação escura (#0a0a0b → #222225) com filete superior de 1 px.",
    },
    ar: {
      title: "الألوان والوضع الداكن",
      description:
        "انضباط 90/9/1 وسلم محايد من 14 درجة و5 لوحات WCAG AA مع تدرّج داكن (#0a0a0b → #222225) وحافة علوية لامعة 1px.",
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
        "Polices variables multilingues : MiSans VF, HarmonyOS Sans, OPPO Sans 4.0 ou système, avec Instrument Sans, Inter v4.1 et IBM Plex Mono.",
    },
    de: {
      title: "Typografie",
      description:
        "Mehrsprachige Variable Fonts: MiSans VF, HarmonyOS Sans, OPPO Sans 4.0 oder Systemschrift mit Instrument Sans, Inter v4.1 und IBM Plex Mono.",
    },
    es: {
      title: "Tipografía",
      description:
        "Fuentes variables multilingües: MiSans VF, HarmonyOS Sans, OPPO Sans 4.0 o sistema, con Instrument Sans, Inter v4.1 e IBM Plex Mono.",
    },
    pt: {
      title: "Tipografia",
      description:
        "Fontes variáveis multilíngues: MiSans VF, HarmonyOS Sans, OPPO Sans 4.0 ou sistema, com Instrument Sans, Inter v4.1 e IBM Plex Mono.",
    },
    ar: {
      title: "الطباعة والخطوط",
      description:
        "خطوط متغيّرة متعددة اللغات: MiSans VF افتراضياً مع HarmonyOS Sans وOPPO Sans 4.0 والخط الأصلي، مقترنة بـ Instrument Sans وInter v4.1 وIBM Plex Mono.",
    },
  },
  layout: {
    ja: {
      title: "レイアウトと情報密度",
      description:
        "4px 基準スペーシング、6 段階ブレイクポイント、4/8/12 カラムグリッド、65ch 読書幅、セーフエリア、および data-tone-density による 3 段階密度（30 / 36 / 44px）。",
    },
    "zh-tw": {
      title: "版面配置與密度",
      description:
        "4px 基準間距階梯、6 檔響應式斷點、4/8/12 欄格線、65ch 閱讀行寬、跨裝置安全區域，以及透過 data-tone-density 切換的三檔容器資訊密度（緊湊 30px／預設 36px／寬鬆 44px）。",
    },
    ko: {
      title: "레이아웃 및 밀도",
      description:
        "4px 기준 간격 스케일, 6단계 브레이크포인트, 4/8/12칼럼 그리드, 65ch 읽기 폭, 세이프 에어리어 및 data-tone-density 기반 3단계 밀도(30 / 36 / 44px).",
    },
    fr: {
      title: "Mise en page et densité",
      description:
        "Échelle de 4 px, 6 breakpoints, grilles 4/8/12, lecture 65ch, zones sûres et 3 densités via data-tone-density (30/36/44 px).",
    },
    de: {
      title: "Layout & Dichte",
      description:
        "4-px-Abstandsleiter, 6 Breakpoints, 4/8/12-Spalten-Raster, 65ch-Lesebreite, Safe Areas und dreistufige Informationsdichte via data-tone-density (30 / 36 / 44 px).",
    },
    es: {
      title: "Maquetación y densidad",
      description:
        "Escala de 4 px, 6 puntos de ruptura, rejillas 4/8/12, medida 65ch, áreas seguras y 3 densidades con data-tone-density (30/36/44 px).",
    },
    pt: {
      title: "Layout e densidade",
      description:
        "Escala base de 4 px, 6 breakpoints, grades 4/8/12 colunas, medida de leitura 65ch, áreas seguras e densidade em três níveis via data-tone-density (30 / 36 / 44 px).",
    },
    ar: {
      title: "التخطيط والكثافة",
      description:
        "سلم مسافات 4px و6 نقاط استجابة وشبكات 4/8/12 عموداً وعرض قراءة 65ch ومناطق الأمان، مع ثلاثة مستويات كثافة عبر data-tone-density (30 / 36 / 44px).",
    },
  },
  shape: {
    ja: {
      title: "形状・エレベーション・レイヤー",
      description:
        "Apple G² 連続曲率 superellipse(1.75)、同心角丸式と 4 段階ヘアライン枠線、5 段階のライト暖灰影／ダーク 1px トップスペキュラー、8 段階セマンティック Z-Index（0 → 80）とスクリム規約。",
    },
    "zh-tw": {
      title: "幾何、陰影與層級",
      description:
        "Apple G² 連續曲率 superellipse(1.75)、同心圓角公式與 4 檔細線描邊、5 檔淺色暖灰描邊陰影／深色 1px 頂部高光層級，以及 0 → 80 八檔語意 Z-Index 堆疊與遮罩規範。",
    },
    ko: {
      title: "형태, 고도 및 레이어링",
      description:
        "Apple G² 연속 곡률 superellipse(1.75), 동심 반경 공식과 4단계 헤어라인 테두리, 5단계 라이트 Shadow-Border／다크 1px 상단 하이라이트, 8단계 시맨틱 Z-Index(0 → 80) 및 스크림 규칙.",
    },
    fr: {
      title: "Formes, élévation et couches",
      description:
        "Courbure Apple G² superellipse(1.75), rayons concentriques, 5 niveaux Shadow-Border / reflet sombre 1 px et z-index sémantique (0–80).",
    },
    de: {
      title: "Form, Ebenen & Schichtung",
      description:
        "Apple-G²-Radien superellipse(1.75), konzentrische Ecken, 5 Shadow-Border-/Oberkantenstufen und 8 semantische Z-Index-Ebenen (0–80).",
    },
    es: {
      title: "Formas, elevación y capas",
      description:
        "Curvatura Apple G² superellipse(1.75), radios concéntricos, 5 niveles Shadow-Border / brillo 1 px y escala z-index semántica (0–80).",
    },
    pt: {
      title: "Formas, elevação e camadas",
      description:
        "Geometria Apple G² superellipse(1.75), raios concêntricos, 5 níveis Shadow-Border / reflexo 1 px e escala z-index semântica (0–80).",
    },
    ar: {
      title: "الأشكال والارتفاع والطبقات",
      description:
        "انحناء Apple G² (superellipse(1.75)) والتمركز الداخلي و5 مستويات ارتفاع بحدود ظل ولمعة 1px وسلم z-index دلالي من 0 إلى 80.",
    },
  },
  materials: {
    ja: {
      title: "マテリアルとグラス",
      description:
        "ヘッダー・ポップオーバー・カードを含む既定 UI はすべて清潔な実底ニュートラル面を維持。写真・地図・動画上の小浮層のみ .tone-glass-media を任意適用し、低透過環境では自動で実色へ退避。",
    },
    "zh-tw": {
      title: "材質與玻璃",
      description:
        "預設 UI（頂欄、彈窗、選單、切換膠囊與卡片）維持乾淨實底紙面，僅於壓在照片、地圖或影片上的小浮層按需套用 .tone-glass-media，並於低透明或高對比環境自動退回實色。",
    },
    ko: {
      title: "머티리얼 및 글래스",
      description:
        "상단바·팝오버·메뉴·카드 등 기본 UI는 모두 불투명 뉴트럴 서페이스를 유지하고, 사진·지도·영상 위 작은 오버레이에만 .tone-glass-media를 선택 적용하며 저투명 환경에서는 자동으로 실색 폴백됩니다.",
    },
    fr: {
      title: "Matériaux et verre",
      description:
        "Surfaces neutres pleines par défaut sur barres, menus et cartes. Le verre .tone-glass-media est réservé aux petits contrôles sur photo, carte ou vidéo.",
    },
    de: {
      title: "Materialien & Glas",
      description:
        "Solide neutrale Flächen für Leisten, Menüs und Karten. Optionales .tone-glass-media gilt nur für kleine Overlays über Fotos, Karten oder Video.",
    },
    es: {
      title: "Materiales y vidrio",
      description:
        "Superficies neutras sólidas en barras, menús y tarjetas; .tone-glass-media se reserva solo a controles sobre fotos, mapas o vídeo con respaldo sólido.",
    },
    pt: {
      title: "Materiais e vidro",
      description:
        "Superfícies neutras sólidas em barras, menus e cartões; .tone-glass-media fica restrito a controles sobre fotos, mapas ou vídeo com fallback sólido.",
    },
    ar: {
      title: "الخامات والزجاج",
      description:
        "أسطح محايدة مصمتة افتراضياً للأشرطة والقوائم والبطاقات، مع قصر .tone-glass-media على عناصر صغيرة فوق الصور أو الخرائط أو الفيديو بتراجع تلقائي.",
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
        "Direkte, ruhige UX-Texte, konkrete Verben, dreiteilige Fehlermeldungen, echtes Minus (−), Geviertstrich (—) und lokalisierte Kompaktzahlen.",
    },
    es: {
      title: "Redacción UX y formato",
      description:
        "Microcopia directa y serena, verbos concretos, errores en tres partes, signo menos real (−), raya vacía (—) y cifras compactas localizadas.",
    },
    pt: {
      title: "Redação UX e formatação",
      description:
        "Microcópia direta e serena, verbos concretos, erros em três partes, menos real (−), travessão para vazio (—) e números compactos localizados.",
    },
    ar: {
      title: "كتابة الواجهات والتنسيق",
      description:
        "نصوص واجهة مباشرة وهادئة ودقيقة، ومعجم أفعال محدد، ورسائل خطأ ثلاثية الأجزاء، وعلامة الطرح الحقيقية (−) والشرطة الطويلة (—) والأرقام المختصرة المحلّية.",
    },
  },

  // =========================================================================
  // Group 3 · Inputs & Interaction (4)
  // =========================================================================
  states: {
    ja: {
      title: "インタラクション状態とローディング",
      description:
        "8 種のコントロール状態マトリクスと優先順位ルール、さらに所要時間別ローディング閾値（150ms 未満の楽観更新、幅固定ボタン、200ms スケルトン、確定プログレス）を規定。",
    },
    "zh-tw": {
      title: "互動與載入狀態",
      description:
        "完整 8 態互動矩陣與優先順序規則，結合依耗時分檔的載入策略：<150ms 樂觀回應、鎖寬防抖動按鈕、200ms 等尺骨架畫面與明確進度條回饋。",
    },
    ko: {
      title: "인터랙션 및 로딩 상태",
      description:
        "8가지 컨트롤 상태 매트릭스와 우선순위 규칙, 소요 시간별 로딩 임계값(150ms 미만 낙관적 업데이트, 너비 고정 버튼, 200ms 스켈레톤, 확정 진행률)을 통합 규정합니다.",
    },
    fr: {
      title: "États d'interaction et charge",
      description:
        "Matrice de 8 états et seuils par durée : optimiste <150 ms, boutons à largeur fixe, squelettes à 200 ms et progression déterminée.",
    },
    de: {
      title: "Interaktions- & Ladezustände",
      description:
        "8-Zustände-Matrix und zeitgestaffelte Ladeschwellen: optimistisch <150 ms, breitenstabile Buttons, 200-ms-Skeletons und klarer Fortschritt.",
    },
    es: {
      title: "Estados y carga",
      description:
        "Matriz de 8 estados y umbrales por duración: optimista <150 ms, botones de ancho fijo, esqueletos a 200 ms y progreso determinado.",
    },
    pt: {
      title: "Estados e carregamento",
      description:
        "Matriz de 8 estados e limites por duração: otimista <150 ms, botões de largura fixa, esqueletos em 200 ms e progresso determinado.",
    },
    ar: {
      title: "حالات التفاعل والتحميل",
      description:
        "مصفوفة من 8 حالات وقواعد الأولوية مقترنة بعتبات التحميل حسب المدة: تحديث تفاؤلي أقل من 150ms وأزرار مثبّتة العرض وهياكل عند 200ms ومؤشرات تقدم محددة.",
    },
  },
  keyboards: {
    ja: {
      title: "キーボード・フォーカス・ポインター",
      description:
        "グローバルショートカット（⌘K・/・階層 Esc・矢印移動）、CJK IME 変換中（isComposing）誤送信防止、二重リング :focus-visible、タッチ端末ホバー残留防止、複数選択とコンテキストメニュー規約。",
    },
    "zh-tw": {
      title: "鍵盤、焦點與指標",
      description:
        "全域快速鍵慣例（⌘K／/／逐層 Esc 關閉／↑↓ 切換）、CJK IME 組字（isComposing）防誤送出、雙環 :focus-visible 鍵盤焦點、觸控 hover 殘留防護、多選高亮與右鍵選單指標提示。",
    },
    ko: {
      title: "키보드, 포커스 및 포인터",
      description:
        "전역 단축키(⌘K, /, 단계별 Esc, 방향키), CJK IME 조합 중(isComposing) 오제출 방지, 이중 링 :focus-visible 포커스, 터치 호버 고착 방지, 다중 선택 및 컨텍스트 메뉴 단서.",
    },
    fr: {
      title: "Clavier, focus et pointeur",
      description:
        "Raccourcis (⌘K, /, Esc, flèches), garde IME isComposing, focus double anneau :focus-visible, hygiène tactile du survol et menus contextuels.",
    },
    de: {
      title: "Tastatur, Fokus & Zeiger",
      description:
        "Kürzel (⌘K, /, Esc, Pfeile), IME-isComposing-Schutz, Doppelring-:focus-visible, saubere Touch-Hover-Regeln und Kontextmenü-Hinweise.",
    },
    es: {
      title: "Teclado, foco y puntero",
      description:
        "Atajos (⌘K, /, Esc, flechas), protección IME isComposing, doble anillo :focus-visible, hover táctil limpio y menús contextuales.",
    },
    pt: {
      title: "Teclado, foco e ponteiro",
      description:
        "Atalhos (⌘K, /, Esc, setas), proteção IME isComposing, anel duplo :focus-visible, hover tátil limpo e menus de contexto.",
    },
    ar: {
      title: "لوحة المفاتيح والتركيز",
      description:
        "اختصارات (⌘K و/ وEsc والأسهم)، وحماية IME isComposing، وحلقة :focus-visible مزدوجة، وتفادي التصاق التمرير اللمسي، والقوائم السياقية.",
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
      title: "モーションとページ遷移",
      description:
        "単一ソースのスプリング物理と加速退場（≤250ms・退出 35% 高速化）、12 項目のランタイム安全監査に加え、ヘッダー・サイドバー固定の空間ページ遷移（同階層 180ms/0px、階層移動 14px、View Transitions API）を規定。",
    },
    "zh-tw": {
      title: "動效與頁面轉場",
      description:
        "單一來源物理彈簧與加速退場曲線（≤250ms、退出提速 35%）、12 項執行期動效安檢，以及空間頁面轉場規範：頂欄與側欄固定不動、同層級 180ms 淡入（0px）、下鑽與返回輕移 14px，支援 View Transitions API。",
    },
    ko: {
      title: "모션 및 페이지 전환",
      description:
        "단일 소스 스프링 물리와 가속 퇴장(≤250ms, 퇴장 35% 가속), 12가지 런타임 모션 안전 검사 및 상단바·사이드바를 고정하는 공간 전환(동급 180ms/0px, 계층 이동 14px, View Transitions API).",
    },
    fr: {
      title: "Mouvement et transitions",
      description:
        "Ressorts ≤250 ms (sorties 35 % plus rapides), 12 contrôles motion et transitions spatiales View Transitions (0 px pair, 14 px hiérarchique).",
    },
    de: {
      title: "Bewegung & Übergänge",
      description:
        "Federphysik ≤250 ms (Exits 35 % schneller), 12 Motion-Checks und räumliche View Transitions mit fixiertem Chrome (0 px / 14 px).",
    },
    es: {
      title: "Movimiento y transiciones",
      description:
        "Resortes ≤250 ms (salidas 35 % más rápidas), 12 controles de seguridad y View Transitions espaciales con barras fijas (0 px / 14 px).",
    },
    pt: {
      title: "Movimento e transições",
      description:
        "Molas ≤250 ms (saídas 35% mais rápidas), 12 verificações de segurança e View Transitions espaciais com barras fixas (0 px / 14 px).",
    },
    ar: {
      title: "الحركة وانتقالات الصفحات",
      description:
        "فيزياء نابض ≤250ms (خروج أسرع 35%) و12 فحص أمان وانتقالات View Transitions مكانية تثبّت الأشرطة (0px للنظائر و14px للتنقل الهرمي).",
    },
  },

  // =========================================================================
  // Group 4 · Patterns (9)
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
        "4 段階の通知選定基準（Inline Alert・Banner・Toast・ConfirmDialog、パステル枠なし）と通知センターのアーカイブ運用。",
    },
    "zh-tw": {
      title: "回饋與通知",
      description:
        "4 類回饋選型（Inline Alert／Banner／Toast／ConfirmDialog，杜絕粉彩框）與訊息通知中心封存策略。",
    },
    ko: {
      title: "피드백 및 알림",
      description:
        "4단계 알림 에스컬레이션(Inline Alert, Banner, Toast, ConfirmDialog, 파스텔 박스 배제)과 알림 센터 정리 패턴.",
    },
    fr: {
      title: "Retours et notifications",
      description:
        "4 niveaux de retour (alerte en ligne, bannière, toast, ConfirmDialog) et gestion de la boîte de notifications.",
    },
    de: {
      title: "Feedback & Benachrichtigungen",
      description:
        "4-stufiges Feedback (Inline, Banner, Toast, ConfirmDialog ohne Pastellboxen) und Benachrichtigungszentrale.",
    },
    es: {
      title: "Avisos y notificaciones",
      description:
        "4 niveles de aviso (en línea, banner, toast, ConfirmDialog) y gestión del centro de notificaciones.",
    },
    pt: {
      title: "Feedback e notificações",
      description:
        "4 níveis de feedback (inline, banner, toast, ConfirmDialog) e organização da central de notificações.",
    },
    ar: {
      title: "الاستجابة والإشعارات",
      description:
        "4 مستويات للاستجابة (تنبيه مضمّن ولافتة وToast وConfirmDialog) مع أنماط إدارة مركز الإشعارات.",
    },
  },
  "sound-haptics": {
    ja: {
      title: "マイクロ音響とハプティクス",
      description:
        "既定ミュート・オプトイン型の Web Audio 6 種提示音（8–24ms・25ms 連発防止）、視差効果軽減時の自動無音化と iOS/Android 触覚対応。",
    },
    "zh-tw": {
      title: "微聲與觸感回饋",
      description:
        "預設靜音、可手動開啟的 6 組 8–24ms Web Audio 微聲提示（25ms 節流防連發）、系統減少動態時自動靜音與 iOS／Android 原生觸覺對應。",
    },
    ko: {
      title: "사운드 및 햅틱 피드백",
      description:
        "기본 음소거·선택형 Web Audio 6종 사운드(8–24ms, 25ms 스로틀), 모션 감소 시 자동 무음 및 iOS·Android 햅틱 매핑.",
    },
    fr: {
      title: "Sons et haptique",
      description:
        "6 signaux Web Audio désactivés par défaut (8–24 ms, limite 25 ms), sourdine automatique sous réduction de mouvement et haptique native.",
    },
    de: {
      title: "Klang & Haptik",
      description:
        "6 optionale Web-Audio-Signale (8–24 ms, 25-ms-Sperre), automatisches Stummschalten bei reduzierter Bewegung und native Haptik.",
    },
    es: {
      title: "Sonido y háptica",
      description:
        "6 señales Web Audio opcionales (8–24 ms, límite 25 ms), silencio automático con movimiento reducido y háptica nativa iOS/Android.",
    },
    pt: {
      title: "Som e háptica",
      description:
        "6 sinais Web Audio opcionais (8–24 ms, limite 25 ms), silêncio automático com movimento reduzido e háptica nativa iOS/Android.",
    },
    ar: {
      title: "الصوت واللمس",
      description:
        "6 إشارات Web Audio صامتة افتراضياً (8–24ms بفاصل 25ms) مع كتم تلقائي عند تقليل الحركة وربط بالاهتزاز اللمسي الأصلي.",
    },
  },
  modality: {
    ja: {
      title: "モーダル・確認・リカバリ",
      description:
        "割り込み度別のサーフェス選定（Popover・Drawer・Dialog・全画面、22px グラスと Esc 解除）に加え、3 段階の破壊的操作保護（可逆トースト取り消し・キャンセル既定の ConfirmDialog・名称入力／スライド確認）。",
    },
    "zh-tw": {
      title: "彈窗、確認與容錯",
      description:
        "依打斷程度選用 Popover／Drawer／Dialog／全螢幕專注模式（22px 浮層玻璃與 Esc 關閉），搭配三級防呆保護：可復原操作即時 Toast 復原、一般刪除預設聚焦取消、高風險操作輸入名稱或滑動確認。",
    },
    ko: {
      title: "모달, 확인 및 복구",
      description:
        "중단 수준별 표면 선택(Popover, Drawer, Dialog, 전체 화면, 22px 글래스 및 Esc 닫기)과 3단계 삭제 보호(가역 토스트 실행 취소, 취소 기본 포커스 ConfirmDialog, 이름 입력·슬라이드 확인).",
    },
    fr: {
      title: "Modalité et récupération",
      description:
        "Popover, tiroir, dialogue et plein écran (Esc) avec 3 garde-fous : annulation toast, ConfirmDialog sur Annuler et confirmation saisie/glissée.",
    },
    de: {
      title: "Modalität & Schutz",
      description:
        "Popover, Drawer, Dialog und Vollbild (Esc) mit 3 Schutzstufen: Toast-Undo, ConfirmDialog mit Fokus auf Abbrechen und Namens-/Schiebesperre.",
    },
    es: {
      title: "Modalidad y recuperación",
      description:
        "Popover, panel, diálogo y pantalla completa (Esc) con 3 niveles: deshacer en toast, ConfirmDialog en Cancelar y confirmación escrita/deslizable.",
    },
    pt: {
      title: "Modalidade e recuperação",
      description:
        "Popover, gaveta, diálogo e tela cheia (Esc) com 3 níveis: desfazer em toast, ConfirmDialog em Cancelar e confirmação digitada/deslizante.",
    },
    ar: {
      title: "النوافذ والتأكيد والاستعادة",
      description:
        "أسطح متدرّجة (Popover وDrawer وDialog وملء الشاشة) مع 3 مستويات حماية: تراجع Toast وتأكيد على الإلغاء وتأكيد بالكتابة أو السحب.",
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
        "即時篩選、全域 ⌘K 命令面板、關鍵字高亮標記、多條件分組範圍過濾，以及查無結果時提供明確下一步建議。",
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
        "静かな既定値・即時トグル・明示的な保存バー・危険操作ゾーンの分離により、設定画面を簡潔に保つ設計。",
    },
    "zh-tw": {
      title: "設定與偏好",
      description:
        "預設靜默生效、即時儲存開關、顯式未儲存底欄與獨立危險操作區，保持設定介面清晰克制。",
    },
    ko: {
      title: "설정 및 환경설정",
      description:
        "조용한 기본값, 즉시 저장 토글, 명시적 저장 바 및 위험 작업 영역 분리로 간결한 설정 화면을 유지합니다.",
    },
    fr: {
      title: "Paramètres et préférences",
      description:
        "Valeurs par défaut silencieuses, interrupteurs immédiats, barre de sauvegarde explicite et zone sensible isolée.",
    },
    de: {
      title: "Einstellungen & Präferenzen",
      description:
        "Stille Standardwerte, Sofort-Schalter, explizite Speicherleiste und klar getrennte Gefahrenzone.",
    },
    es: {
      title: "Ajustes y preferencias",
      description:
        "Valores silenciosos, interruptores inmediatos, guardado explícito y zona peligrosa aislada.",
    },
    pt: {
      title: "Configurações e preferências",
      description:
        "Padrões silenciosos, interruptores imediatos, salvamento explícito e zona de perigo isolada.",
    },
    ar: {
      title: "الإعدادات والتفضيلات",
      description:
        "قيم افتراضية هادئة ومفاتيح فورية وشريط حفظ صريح ومنطقة خطرة معزولة لإعدادات واضحة ومقتضبة.",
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
        "専用の --tone-ai 意味色、操作を奪わないストリーミング推論・ツールカード、高リスク Diff の人間承認、制約付き GenUI 2.0 設計（dirtyPaths・W3C WebMCP・OpenUI/AG-UI/A2UI・IM/メールチャネル）。",
    },
    "zh-tw": {
      title: "生成式 AI 體驗",
      description:
        "獨立 --tone-ai 紫靛語意色、不搶奪焦點的串流思考與工具呼叫卡片、高風險 Diff 人工審核，以及 GenUI 2.0 受約束介面規範（dirtyPaths、W3C WebMCP、OpenUI/AG-UI/A2UI 與 IM／郵件管道）。",
    },
    ko: {
      title: "생성형 AI 경험",
      description:
        "전용 --tone-ai 팔레트, 스트리밍 추론·도구 카드, 고위험 Diff 인간 승인 및 제약형 GenUI 2.0 아키텍처(dirtyPaths, W3C WebMCP, OpenUI/AG-UI/A2UI, IM·이메일 채널).",
    },
    fr: {
      title: "Expérience IA générative",
      description:
        "Palette --tone-ai, flux de raisonnement et validation humaine de diffs, avec GenUI 2.0 (dirtyPaths, W3C WebMCP, OpenUI/AG-UI/A2UI et IM/e-mail).",
    },
    de: {
      title: "Generative KI-Erlebnisse",
      description:
        "--tone-ai-Palette, Streaming-Reasoning, HITL-Diff-Freigaben und Constrained GenUI 2.0 (dirtyPaths, W3C WebMCP, OpenUI/AG-UI/A2UI, IM/E-Mail).",
    },
    es: {
      title: "Experiencia de IA generativa",
      description:
        "Paleta --tone-ai, streaming de razonamiento, aprobaciones humanas de diffs y GenUI 2.0 (dirtyPaths, W3C WebMCP, OpenUI/AG-UI/A2UI, IM/correo).",
    },
    pt: {
      title: "Experiência de IA generativa",
      description:
        "Paleta --tone-ai, streaming de raciocínio, aprovações humanas de diffs e GenUI 2.0 (dirtyPaths, W3C WebMCP, OpenUI/AG-UI/A2UI, IM/e-mail).",
    },
    ar: {
      title: "تجربة الذكاء الاصطناعي",
      description:
        "لوحة --tone-ai، وبطاقات تفكير متدفّقة وموافقة بشرية على التعديلات، ومعمارية GenUI 2.0 (dirtyPaths وW3C WebMCP وOpenUI/AG-UI/A2UI).",
    },
  },

  // =========================================================================
  // Group 5 · Resilience & Platforms (4)
  // =========================================================================
  accessibility: {
    ja: {
      title: "アクセシビリティ",
      description:
        "WCAG 2.1 AA/AAA コントラスト、ARIA ライブリージョン、フォーカス制御と 5 段階の OS 環境設定フォールバック。",
    },
    "zh-tw": {
      title: "無障礙",
      description: "WCAG 2.1 AA/AAA 對比度、ARIA 即時播報、鍵盤焦點秩序與 5 層系統偏好降級策略。",
    },
    ko: {
      title: "접근성",
      description:
        "WCAG 2.1 AA/AAA 명도 대비, ARIA 라이브 영역, 포커스 제어 및 5계층 OS 설정 대응 전략.",
    },
    fr: {
      title: "Accessibilité",
      description:
        "Contraste WCAG 2.1 AA/AAA, régions ARIA live, gestion du focus et 5 replis liés aux préférences système.",
    },
    de: {
      title: "Barrierefreiheit",
      description:
        "WCAG-2.1-Kontrast AA/AAA, ARIA-Live-Regionen, Fokusführung und 5 Systemvorgaben-Fallbacks.",
    },
    es: {
      title: "Accesibilidad",
      description:
        "Contraste WCAG 2.1 AA/AAA, regiones ARIA live, orden de foco y 5 adaptaciones del sistema operativo.",
    },
    pt: {
      title: "Acessibilidade",
      description:
        "Contraste WCAG 2.1 AA/AAA, regiões ARIA live, ordem de foco e 5 adaptações de preferências do sistema.",
    },
    ar: {
      title: "إمكانية الوصول",
      description:
        "تباين WCAG 2.1 AA/AAA ومناطق ARIA live وتنظيم التركيز مع 5 استجابات لتفضيلات النظام.",
    },
  },
  "i18n-rtl": {
    ja: {
      title: "国際化と RTL",
      description:
        "CSS 論理プロパティによる RTL ミラーリング、方向性アイコンの選択的反転、10 言語書式と +35% テキスト伸長保護。",
    },
    "zh-tw": {
      title: "國際化與 RTL",
      description:
        "CSS 邏輯屬性自動 RTL 鏡像、方向性圖示選擇性翻轉、10 語系在地化數字格式與 +35% 文字拉長防溢位保護。",
    },
    ko: {
      title: "국제화 및 RTL",
      description:
        "CSS 논리 속성 기반 RTL 미러링, 방향성 아이콘 선택 반전, 10개 언어 서식 및 +35% 문장 팽창 보호.",
    },
    fr: {
      title: "Internationalisation et RTL",
      description:
        "Miroir RTL par propriétés logiques CSS, inversion sélective d'icônes, 10 langues et garde d'allongement +35 %.",
    },
    de: {
      title: "i18n & RTL",
      description:
        "Logische CSS-RTL-Spiegelung, gezielte Icon-Spiegelung, 10 Sprachen und Schutz bei +35 % Textexpansion.",
    },
    es: {
      title: "Internacionalización y RTL",
      description:
        "Espejado RTL con propiedades lógicas CSS, inversión selectiva de iconos, 10 idiomas y guarda de expansión +35 %.",
    },
    pt: {
      title: "Internacionalização e RTL",
      description:
        "Espelhamento RTL com propriedades lógicas CSS, inversão seletiva de ícones, 10 idiomas e guarda para expansão de +35%.",
    },
    ar: {
      title: "التدويل وRTL",
      description:
        "عكس RTL بالخصائص المنطقية في CSS وعكس انتقائي للأيقونات وتنسيق 10 لغات وحماية تمدّد النصوص بنسبة +35%.",
    },
  },
  privacy: {
    ja: {
      title: "プライバシー・マスク・権限",
      description:
        "API キーや機密項目の既定マスクと自動再マスク、拒否と許可が対等な権限要求、PIN テンキーと撤回可能な AI・テレメトリ同意。",
    },
    "zh-tw": {
      title: "隱私、遮罩與權限",
      description:
        "API Key 與敏感欄位預設遮罩並自動重新遮蔽、拒絕與允許等權的權限視窗、防誤觸隱私鍵盤與可撤回的遙測／AI 授權開關。",
    },
    ko: {
      title: "개인정보·마스킹 및 권한",
      description:
        "API 키와 민감 필드 기본 마스킹·자동 재마스킹, 거절과 허용이 동등한 권한 요청 및 철회 가능한 AI·텔레메트리 동의.",
    },
    fr: {
      title: "Confidentialité et autorisations",
      description:
        "Identifiants masqués avec reverrouillage auto, invites d'autorisation équitables, pavé PIN et consentements IA réversibles.",
    },
    de: {
      title: "Datenschutz & Berechtigungen",
      description:
        "Maskierte Zugangsdaten mit automatischer Neusperre, gleichgewichtige Freigaben, PIN-Tastatur und widerrufbare KI-Zustimmung.",
    },
    es: {
      title: "Privacidad y permisos",
      description:
        "Credenciales ocultas con bloqueo automático, permisos equilibrados, teclado PIN y consentimiento de IA reversible.",
    },
    pt: {
      title: "Privacidade e permissões",
      description:
        "Credenciais mascaradas com rebloqueio automático, permissões equilibradas, teclado PIN e consentimento de IA reversível.",
    },
    ar: {
      title: "الخصوصية والأذونات",
      description:
        "إخفاء بيانات الاعتماد وإعادة قفلها تلقائياً مع طلبات أذونات متكافئة ولوحة مفاتيح PIN وموافقات ذكاء اصطناعي قابلة للعكس.",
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
        "Style @media print blanc (.tone-no-print, break-inside: avoid), bannières hors ligne en lecture seule, files locales et reprises.",
    },
    de: {
      title: "Drucken & Offline",
      description:
        "@media print (.tone-no-print, break-inside: avoid) sowie Offline-Banner, lokale Bearbeitungswarteschlangen und Wiederholungsaktionen.",
    },
    es: {
      title: "Impresión y modo offline",
      description:
        "Estilos @media print blancos (.tone-no-print, break-inside: avoid), avisos de solo lectura sin conexión, colas locales y reintentos.",
    },
    pt: {
      title: "Impressão e modo offline",
      description:
        "Estilos @media print brancos (.tone-no-print, break-inside: avoid), banners offline somente leitura, filas locais e nova tentativa.",
    },
    ar: {
      title: "الطباعة والعمل دون اتصال",
      description:
        "تنسيق طباعة أبيض نظيف عبر @media print (.tone-no-print وbreak-inside: avoid) مع لافتات القراءة فقط دون اتصال وطوابير التعديل المحلية وإعادة المحاولة.",
    },
  },
  platforms: {
    ja: {
      title: "マルチプラットフォーム配信",
      description:
        "単一ソースから Web Tailwind/shadcn、ネイティブ GenUI（SwiftUI・Jetpack Compose・WeChat）、W3C DTCG、Figma Variables、OpenUI/A2UI 1.0、IM/メールチャネルを同時生成。",
    },
    "zh-tw": {
      title: "多端交付與適配",
      description:
        "單一來源同步輸出 Web Tailwind/shadcn、原生 GenUI 套件（iOS SwiftUI／Android Compose／微信小程式）、W3C DTCG、Figma Variables、OpenUI/A2UI 1.0 目錄與 IM／郵件卡片編譯。",
    },
    ko: {
      title: "멀티 플랫폼 및 배포",
      description:
        "단일 소스에서 Web Tailwind/shadcn, 네이티브 GenUI(SwiftUI·Jetpack Compose·WeChat), W3C DTCG, Figma Variables, OpenUI/A2UI 1.0 및 IM·이메일 채널을 일괄 배포합니다.",
    },
    fr: {
      title: "Plateformes et distribution",
      description:
        "Source unique vers Web Tailwind/shadcn, GenUI natif (SwiftUI, Compose, WeChat), W3C DTCG, Figma Variables, OpenUI/A2UI 1.0 et IM/e-mail.",
    },
    de: {
      title: "Plattformen & Auslieferung",
      description:
        "Single-Source-Auslieferung für Web Tailwind/shadcn, native GenUI-Pakete (SwiftUI, Compose, WeChat), W3C DTCG, Figma & IM-/E-Mail-Kanäle.",
    },
    es: {
      title: "Plataformas y entrega",
      description:
        "Fuente única para Web Tailwind/shadcn, GenUI nativo (SwiftUI, Compose, WeChat), W3C DTCG, Figma Variables, OpenUI/A2UI 1.0 e IM/correo.",
    },
    pt: {
      title: "Plataformas e entrega",
      description:
        "Fonte única para Web Tailwind/shadcn, GenUI nativo (SwiftUI, Compose, WeChat), W3C DTCG, Figma Variables, OpenUI/A2UI 1.0 e IM/e-mail.",
    },
    ar: {
      title: "المنصات والتوزيع",
      description:
        "توزيع أحادي المصدر للويب (Tailwind/shadcn) وحزم GenUI الأصلية (SwiftUI وCompose وWeChat) وW3C DTCG وFigma وOpenUI/A2UI 1.0.",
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
        "Spec components.build : composition par parties, contrats data-slot/data-state, polymorphisme render Base UI, toneCn et propriété du code.",
    },
    de: {
      title: "Komponentenarchitektur",
      description:
        "Nach components.build: Compound-Komposition, data-slot-/data-state-Verträge, Base-UI-render, steuerbarer Zustand, toneCn & Code-Eigentum.",
    },
    es: {
      title: "Arquitectura de componentes",
      description:
        "Basado en components.build: composición modular, contratos data-slot/data-state, render de Base UI, estado controlable y prioridad toneCn.",
    },
    pt: {
      title: "Arquitetura de componentes",
      description:
        "Baseado em components.build: composição modular, contratos data-slot/data-state, render do Base UI, estado controlável e prioridade toneCn.",
    },
    ar: {
      title: "معمارية المكوّنات",
      description:
        "مواصفة مستندة إلى components.build: تركيب معياري وعقود data-slot/data-state وrender في Base UI وأولوية toneCn وملكية الشيفرة المصدرية.",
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

export function getPageFaqEntries(pageKind: "home" | "ai", locale: Locale): readonly FaqEntry[] {
  const aiFaqs: Readonly<Record<Locale, readonly FaqEntry[]>> = {
    en: [
      {
        question: "How do I use Tone UI with Claude Code, Cursor, Codex, or Antigravity?",
        answer:
          "Open https://tonenote.chendahuang.com/en/ai, pick an inline option chip if needed, and click Copy to paste the setup prompt into your coding agent so it progressively loads start.md and SKILL.md. For the optional offline `tone.mjs` CLI, run `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh` (verifies SHA-256 against `/.well-known/skills/index.json`).",
      },
      {
        question: "How does Tone UI prevent AI context window bloat?",
        answer:
          "Bounded L0–L3 progressive disclosure keeps the slim Skill charter <= 4 KB (~1K tokens), L0 start.md <= 2 KB, L1 cards <= 2 / 8 KB per turn, and L2 api/<slug>.md cards <= 3.5 KB (capped at 4 APIs / 10 KB per turn), while L3 docs and the 175 KB tokens.css stay behind --internals / --out — saving ~95% context.",
      },
      {
        question: "What does the Tone UI compliance audit verify?",
        answer:
          "It runs offline static AST/CSS rules (`TONE-001`–`TONE-024`), native CDP runtime visual checks (`TONE-VIS-*` for contrast, alignment, and #0a0a0b dark elevation), and motion safety checks (`TONE-MOT-001`–`012`).",
      },
      {
        question: "How does @tone-ui/json-render work with OpenUI, Google A2UI, and AG-UI?",
        answer:
          "It provides a constrained component allowlist with modular registries (`json-render-core`, `json-render-openui`, `json-render-protocols`, `json-render-channels`) that compile validated specs across React, Vue, native platforms, and IM/Email channels.",
      },
    ],
    zh: [
      {
        question: "如何在 Claude Code、Cursor、Codex 或 Antigravity 中接入 Tone UI？",
        answer:
          "前往 https://tonenote.chendahuang.com/zh/ai，按需点选内联选项并点击「复制」，将 Prompt 交给 AI 编程代理即可按需读取 start.md 与 SKILL.md；需要本地离线 CLI（tone.mjs）时，也可经你确认后执行 `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh`，脚本会按 `/.well-known/skills/index.json` 校验 SHA-256。",
      },
      {
        question: "Tone UI 如何避免在 AI 编程时撑爆上下文窗口？",
        answer:
          "采用有界 L0–L3 渐进式披露：极简 Skill 宪章 <= 4 KB（~1K tokens），L0 路由 start.md <= 2 KB，L1 单轮硬上限 <= 2 张 / 8 KB，L2 组件 API 卡 <= 3.5 KB（单轮最多 4 张 / 10 KB），L3 完整源码与 175 KB tokens.css 默认锁定在 --internals / --out 后，相比整包灌入节省约 95% 上下文。",
      },
      {
        question: "Tone UI 的三层合规门禁检查哪些内容？",
        answer:
          "包含离线静态规则（`TONE-001`–`TONE-024`，拦截硬编码色值、transition-all、Radix UI 与语义极性错误）、原生 CDP 视觉门禁（`TONE-VIS-*`，核验对比度、对齐与 #0a0a0b 深色层级）与动效安全门禁（`TONE-MOT-001`–`012`）。",
      },
      {
        question: "@tone-ui/json-render 如何对接 OpenUI、Google A2UI 与 AG-UI？",
        answer:
          "提供受约束组件白名单与模块化注册表（`json-render-core` / `openui` / `protocols` / `channels`），支持将校验后的生成式 UI 规范编译至 React、Vue、原生端及多路 IM/邮件渠道。",
      },
    ],
    "zh-tw": [
      {
        question: "如何在 Claude Code、Cursor、Codex 或 Antigravity 中接入 Tone UI？",
        answer:
          "前往 https://tonenote.chendahuang.com/zh-tw/ai，依需求點選內嵌選項並按「複製」，將 Prompt 貼給 AI 程式代理即可按需讀取 start.md 與 SKILL.md；若需本機離線 CLI（tone.mjs），可在確認後執行 `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh`，安裝腳本會依 `/.well-known/skills/index.json` 驗證 SHA-256。",
      },
      {
        question: "Tone UI 如何避免在 AI 開發時撐爆上下文視窗？",
        answer:
          "採用有界 L0–L3 漸進式揭露：精簡 Skill 憲章 <= 4 KB（約 1K tokens），L0 路由 start.md <= 2 KB，L1 單輪上限 <= 2 張 / 8 KB，L2 元件 API 卡 <= 3.5 KB（單輪最多 4 張 / 10 KB），L3 完整原始碼與 175 KB tokens.css 預設鎖在 --internals / --out 後，節省約 95% 上下文。",
      },
      {
        question: "Tone UI 的三層合規門禁會檢查哪些項目？",
        answer:
          "涵蓋離線靜態規則（`TONE-001`–`TONE-024`，攔截硬編碼色值、transition-all、Radix UI 與語意極性錯誤）、原生 CDP 視覺門禁（`TONE-VIS-*`，驗證對比度、對齊與 #0a0a0b 深色層級）以及動效安全門禁（`TONE-MOT-001`–`012`）。",
      },
      {
        question: "@tone-ui/json-render 如何對接 OpenUI、Google A2UI 與 AG-UI？",
        answer:
          "提供受約束元件白名單與模組化登錄檔（`json-render-core` / `openui` / `protocols` / `channels`），可將驗證後的生成式 UI 規格編譯至 React、Vue、原生端與多路 IM／電子郵件管道。",
      },
    ],
    ja: [
      {
        question: "Claude Code・Cursor・Codex・Antigravity で Tone UI を使う方法は？",
        answer:
          "https://tonenote.chendahuang.com/ja/ai を開き、必要に応じてインラインのチップを選択して「コピー」を押し、AI コーディングエージェントに貼り付けてください。start.md と SKILL.md を段階的に読み込みます。任意のオフライン CLI（`tone.mjs`）は `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh` で導入でき、`/.well-known/skills/index.json` の SHA-256 を検証します。",
      },
      {
        question: "Tone UI は AI のコンテキスト肥大化をどう防ぎますか？",
        answer:
          "有界 L0–L3 段階開示により、軽量 Skill 憲章 <= 4 KB（約 1K tokens）、L0 start.md <= 2 KB、L1 カード <= 2 枚 / 8 KB（単ターン）、L2 api/<slug>.md <= 3.5 KB（最大 4 枚 / 10 KB）に制限し、L3 文書と 175 KB の tokens.css は --internals / --out の後ろに保つことで約 95% のコンテキストを節約します。",
      },
      {
        question: "Tone UI の 3 層コンプライアンス監査は何を検査しますか？",
        answer:
          "オフライン静的ルール（`TONE-001`–`TONE-024`）、ネイティブ CDP 視覚検査（`TONE-VIS-*`：コントラスト・整列・#0a0a0b ダーク階層）、モーション安全検査（`TONE-MOT-001`–`012`）を実行します。",
      },
      {
        question: "@tone-ui/json-render は OpenUI・Google A2UI・AG-UI とどう連携しますか？",
        answer:
          "制約付きコンポーネント許可リストとモジュール式レジストリ（`json-render-core` / `openui` / `protocols` / `channels`）を備え、検証済み生成 UI 仕様を React・Vue・ネイティブ・IM/メールチャネルへコンパイルできます。",
      },
    ],
    ko: [
      {
        question: "Claude Code, Cursor, Codex, Antigravity에서 Tone UI를 어떻게 연결하나요?",
        answer:
          "https://tonenote.chendahuang.com/ko/ai 에서 필요한 인라인 칩을 선택한 뒤 복사를 눌러 AI 코딩 에이전트에 붙여 넣으면 start.md와 SKILL.md를 점진적으로 불러옵니다. 선택형 오프라인 CLI(`tone.mjs`)는 `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh`로 설치하며 `/.well-known/skills/index.json`으로 SHA-256을 검증합니다.",
      },
      {
        question: "Tone UI는 AI 컨텍스트 윈도우 과부하를 어떻게 줄이나요?",
        answer:
          "유계 L0–L3 점진적 공개로 경량 Skill 헌장을 <= 4 KB(~1K tokens), L0 start.md <= 2 KB, L1 턴당 <= 2개 / 8 KB, L2 api/<slug>.md <= 3.5 KB(최대 4개 / 10 KB)로 제한하고, L3 문서와 175 KB tokens.css는 --internals / --out 뒤에 두어 컨텍스트를 약 95% 절감합니다.",
      },
      {
        question: "Tone UI의 3계층 준수 감사는 무엇을 검증하나요?",
        answer:
          "오프라인 정적 AST/CSS 규칙(`TONE-001`–`TONE-024`), 네이티브 CDP 런타임 시각 검사(`TONE-VIS-*`: 대비·정렬·#0a0a0b 다크 계층), 모션 안전 검사(`TONE-MOT-001`–`012`)를 수행합니다.",
      },
      {
        question: "@tone-ui/json-render는 OpenUI, Google A2UI, AG-UI와 어떻게 연동되나요?",
        answer:
          "제약된 컴포넌트 허용 목록과 모듈형 레지스트리(`json-render-core`, `json-render-openui`, `json-render-protocols`, `json-render-channels`)를 제공해 검증된 명세를 React, Vue, 네이티브 및 IM/이메일 채널로 컴파일합니다.",
      },
    ],
    fr: [
      {
        question: "Comment utiliser Tone UI avec Claude Code, Cursor, Codex ou Antigravity ?",
        answer:
          "Ouvrez https://tonenote.chendahuang.com/fr/ai, choisissez une puce d'option si nécessaire puis cliquez sur Copier pour coller le prompt dans votre agent de code afin qu'il charge start.md et SKILL.md à la demande. Pour la CLI hors ligne `tone.mjs`, exécutez `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh` (vérification SHA-256 via `/.well-known/skills/index.json`).",
      },
      {
        question: "Comment Tone UI évite-t-il de saturer la fenêtre de contexte IA ?",
        answer:
          "Le dévoilement progressif borné L0–L3 garde la charte Skill <= 4 Ko (~1K tokens), L0 start.md <= 2 Ko, les fiches L1 <= 2 / 8 Ko par tour et les fiches L2 api/<slug>.md <= 3,5 Ko (max 4 / 10 Ko), tandis que la doc L3 et tokens.css (175 KB) restent derrière --internals / --out, économisant ~95 % du contexte.",
      },
      {
        question: "Que vérifie l'audit de conformité à trois niveaux de Tone UI ?",
        answer:
          "Il exécute des règles statiques AST/CSS hors ligne (`TONE-001`–`TONE-024`), des contrôles visuels CDP natifs (`TONE-VIS-*` : contraste, alignement, élévation sombre #0a0a0b) et des vérifications de mouvement (`TONE-MOT-001`–`012`).",
      },
      {
        question: "Comment @tone-ui/json-render s'intègre-t-il à OpenUI, Google A2UI et AG-UI ?",
        answer:
          "Il fournit une liste blanche de composants et des registres modulaires (`json-render-core`, `json-render-openui`, `json-render-protocols`, `json-render-channels`) pour compiler des spécifications validées vers React, Vue, natif et canaux IM/e-mail.",
      },
    ],
    de: [
      {
        question: "Wie binde ich Tone UI in Claude Code, Cursor, Codex oder Antigravity ein?",
        answer:
          "Öffne https://tonenote.chendahuang.com/de/ai, wähle bei Bedarf einen Inline-Chip und klicke auf Kopieren, um den Prompt in deinen Coding-Agenten einzufügen – er lädt start.md und SKILL.md bedarfsgerecht. Für die optionale Offline-CLI `tone.mjs` führe `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh` aus (prüft SHA-256 gegen `/.well-known/skills/index.json`).",
      },
      {
        question: "Wie verhindert Tone UI ein Überlaufen des KI-Kontextfensters?",
        answer:
          "Begrenzte L0–L3-Offenlegung hält die schlanke Skill-Charta <= 4 KB (~1K Tokens), L0 start.md <= 2 KB, L1-Karten <= 2 / 8 KB pro Turn und L2-api/<slug>.md <= 3,5 KB (max. 4 APIs / 10 KB), während L3-Doku und die 175 KB große tokens.css hinter --internals / --out bleiben – rund 95 % Kontext gespart.",
      },
      {
        question: "Was prüft das dreistufige Compliance-Audit von Tone UI?",
        answer:
          "Es führt statische AST-/CSS-Regeln offline (`TONE-001`–`TONE-024`), native CDP-Sichtprüfungen (`TONE-VIS-*` für Kontrast, Ausrichtung und #0a0a0b-Dunkelstufen) sowie Motion-Sicherheitsprüfungen (`TONE-MOT-001`–`012`) aus.",
      },
      {
        question: "Wie arbeitet @tone-ui/json-render mit OpenUI, Google A2UI und AG-UI zusammen?",
        answer:
          "Es bietet eine eingeschränkte Komponenten-Allowlist mit modularen Registern (`json-render-core`, `json-render-openui`, `json-render-protocols`, `json-render-channels`), die geprüfte Specs für React, Vue, Native-Plattformen und IM-/E-Mail-Kanäle kompilieren.",
      },
    ],
    es: [
      {
        question: "¿Cómo uso Tone UI con Claude Code, Cursor, Codex o Antigravity?",
        answer:
          "Abre https://tonenote.chendahuang.com/es/ai, elige un chip en línea si lo necesitas y pulsa Copiar para pegar el prompt en tu agente de código; cargará start.md y SKILL.md progresivamente. Para la CLI offline `tone.mjs`, ejecuta `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh` (verifica SHA-256 con `/.well-known/skills/index.json`).",
      },
      {
        question: "¿Cómo evita Tone UI saturar la ventana de contexto de la IA?",
        answer:
          "La revelación progresiva acotada L0–L3 mantiene el Skill <= 4 KB (~1K tokens), L0 start.md <= 2 KB, tarjetas L1 <= 2 / 8 KB por turno y L2 api/<slug>.md <= 3,5 KB (máximo 4 / 10 KB), mientras L3 y los 175 KB de tokens.css quedan tras --internals / --out, ahorrando ~95 % del contexto.",
      },
      {
        question: "¿Qué verifica la auditoría de cumplimiento en tres capas de Tone UI?",
        answer:
          "Ejecuta reglas estáticas AST/CSS sin conexión (`TONE-001`–`TONE-024`), controles visuales CDP nativos (`TONE-VIS-*`: contraste, alineación y elevación oscura #0a0a0b) y pruebas de seguridad de movimiento (`TONE-MOT-001`–`012`).",
      },
      {
        question: "¿Cómo funciona @tone-ui/json-render con OpenUI, Google A2UI y AG-UI?",
        answer:
          "Ofrece una lista permitida de componentes y registros modulares (`json-render-core`, `json-render-openui`, `json-render-protocols`, `json-render-channels`) para compilar especificaciones validadas hacia React, Vue, nativo y canales IM/correo.",
      },
    ],
    pt: [
      {
        question: "Como usar o Tone UI no Claude Code, Cursor, Codex ou Antigravity?",
        answer:
          "Acesse https://tonenote.chendahuang.com/pt/ai, escolha um chip de opção se precisar e clique em Copiar para colar o prompt no seu agente de código, carregando start.md e SKILL.md sob demanda. Para a CLI offline `tone.mjs`, execute `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh` (valida SHA-256 via `/.well-known/skills/index.json`).",
      },
      {
        question: "Como o Tone UI evita estourar a janela de contexto da IA?",
        answer:
          "A revelação progressiva limitada L0–L3 mantém a Skill <= 4 KB (~1K tokens), L0 start.md <= 2 KB, cartões L1 <= 2 / 8 KB por turno e L2 api/<slug>.md <= 3,5 KB (máx. 4 / 10 KB), enquanto L3 e os 175 KB de tokens.css ficam sob --internals / --out, economizando ~95% do contexto.",
      },
      {
        question: "O que a auditoria de conformidade em três camadas verifica?",
        answer:
          "Executa regras estáticas AST/CSS offline (`TONE-001`–`TONE-024`), checagens visuais CDP nativas (`TONE-VIS-*`: contraste, alinhamento e elevação escura #0a0a0b) e verificações de segurança de movimento (`TONE-MOT-001`–`012`).",
      },
      {
        question: "Como o @tone-ui/json-render funciona com OpenUI, Google A2UI e AG-UI?",
        answer:
          "Disponibiliza uma lista permitida de componentes e registros modulares (`json-render-core`, `json-render-openui`, `json-render-protocols`, `json-render-channels`) que compilam specs validadas para React, Vue, nativo e canais IM/e-mail.",
      },
    ],
    ar: [
      {
        question: "كيف أستخدم Tone UI مع Claude Code أو Cursor أو Codex أو Antigravity؟",
        answer:
          "افتح https://tonenote.chendahuang.com/ar/ai، واختر الخيار المناسب إن لزم ثم انقر «نسخ» للصق الأمر في وكيل البرمجة ليحمّل start.md وSKILL.md تدريجياً. ولأداة سطر الأوامر غير المتصلة `tone.mjs` يمكنك تشغيل `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh` مع التحقق من SHA-256 عبر `/.well-known/skills/index.json`.",
      },
      {
        question: "كيف يمنع Tone UI تضخّم نافذة السياق لدى الذكاء الاصطناعي؟",
        answer:
          "يُبقي الكشف التدريجي المحدود L0–L3 ميثاق المهارة <= 4 KB (نحو 1K رمز)، وملف L0 start.md <= 2 KB، وبطاقات L1 بحد <= بطاقتين / 8 KB في الدورة، وبطاقات L2 api/<slug>.md <= 3.5 KB (بحد 4 / 10 KB)، بينما تبقى وثائق L3 وملف tokens.css بحجم 175 KB خلف --internals / --out لتوفير نحو 95% من السياق.",
      },
      {
        question: "ما الذي تفحصه بوابة التدقيق ثلاثية الطبقات في Tone UI؟",
        answer:
          "تشغّل قواعد AST/CSS ثابتة دون إنترنت (`TONE-001`–`TONE-024`)، وفحوصاً بصرية أصلية عبر CDP (`TONE-VIS-*` للتباين والمحاذاة وارتفاع #0a0a0b الداكن)، وفحوص سلامة الحركة (`TONE-MOT-001`–`012`).",
      },
      {
        question: "كيف يتكامل @tone-ui/json-render مع OpenUI وGoogle A2UI وAG-UI؟",
        answer:
          "يوفّر قائمة مكوّنات معتمدة وسجلات معيارية (`json-render-core` و`json-render-openui` و`json-render-protocols` و`json-render-channels`) لترجمة المواصفات المتحقَّق منها عبر React وVue والمنصات الأصلية وقنوات المراسلة والبريد.",
      },
    ],
  };

  if (pageKind === "ai") return aiFaqs[locale];

  const homeFaqs: Readonly<Record<Locale, readonly FaqEntry[]>> = {
    en: [
      {
        question: "What is Tone UI and how does it differ from shadcn/ui and Radix UI?",
        answer:
          "Tone UI is an MIT-licensed React 19 design system built on @base-ui/react (zero Radix UI) and Tailwind CSS v4. Distributed via the shadcn v3 CLI, it adds 90/9/1 pure architectural neutral tokens (#ffffff / #0a0a0b; sand, slate, and paper optional), Apple G² squircles, solid-first surfaces with opt-in .tone-glass-media, tactile springs, and an automated compliance audit.",
      },
      {
        question: "How do I install Tone UI in React, Vue 3, or Vanilla HTML projects?",
        answer:
          "Install React components on demand with `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json`, Vue 3 SFCs via `/r/tone-vue/registry.json`, or load `tone.css` and `tone-vanilla.js` for Vanilla HTML, Astro, and Svelte 5.",
      },
      {
        question: "Does Tone UI support OKLCH brand theming, dark mode, and native mobile tokens?",
        answer:
          "Yes. `tone.mjs theme` derives WCAG/APCA-verified light (#ffffff) and dark (#0a0a0b) OKLCH palettes from any accent hex, and static bridges export tokens to SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI, and WeChat WXSS.",
      },
      {
        question: "How does Tone UI support AI coding agents and Generative UI protocols?",
        answer:
          "Tone UI publishes pure-static progressive-disclosure docs (`start.md`, `SKILL.md`, `llms.txt`, `api/<slug>.md`), a prompt-first hub at https://tonenote.chendahuang.com/en/ai, an optional offline CLI (`tone.mjs`), and `@tone-ui/json-render` with OpenUI, Google A2UI, and AG-UI adapters.",
      },
    ],
    zh: [
      {
        question: "Tone UI 是什么？它和 shadcn/ui、Base UI、Radix UI 有什么区别？",
        answer:
          "Tone UI 是基于 React 19、@base-ui/react（零 Radix UI）与 Tailwind CSS v4 构建的 MIT 开源设计系统，在 shadcn v3 CLI 分发模型之上提供 90/9/1 纯净中性 Token（#ffffff / #0a0a0b，可选 sand/slate/paper）、Apple G² 圆角、实底优先与按需 .tone-glass-media 磨砂、弹簧动效与自动合规门禁。",
      },
      {
        question: "如何在现有 React 19、Vue 3 或纯 HTML 项目中接入 Tone UI？",
        answer:
          "React 项目可用 `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json` 按需安装；Vue 3 可通过 `/r/tone-vue/registry.json` 安装；原生 HTML、Astro 或 Svelte 5 可直接引入 `tone.css` 与 `tone-vanilla.js`。",
      },
      {
        question: "Tone UI 是否支持自定义品牌色、深色模式与多端原生 Token 导出？",
        answer:
          "支持。通过 `tone.mjs theme` 可从任意品牌色派生符合 WCAG 与 APCA 对比度的浅色（#ffffff）与深色（#0a0a0b）OKLCH 主题，并同步导出 SwiftUI、Jetpack Compose、Flutter、React Native、HarmonyOS ArkUI 与微信小程序 WXSS。",
      },
      {
        question: "Tone UI 如何配合 AI 编程代理与生成式 UI（GenUI）使用？",
        answer:
          "前往 https://tonenote.chendahuang.com/zh/ai 直接复制 Prompt 即可让代理按需加载 `start.md`、`SKILL.md` 与 `api/<slug>.md`；同时纯静态托管 `llms.txt`、离线/CDP 门禁 CLI（`tone.mjs`）及兼容 OpenUI、Google A2UI 与 AG-UI 的 `@tone-ui/json-render` 引擎。",
      },
    ],
    "zh-tw": [
      {
        question: "Tone UI 是什麼？與 shadcn/ui、Base UI、Radix UI 有何不同？",
        answer:
          "Tone UI 是基於 React 19、@base-ui/react（零 Radix UI）與 Tailwind CSS v4 打造的 MIT 開源設計系統，在 shadcn v3 CLI 分發模型之上提供 90/9/1 純淨中性 Token（#ffffff / #0a0a0b，可選 sand/slate/paper）、Apple G² 圓角、實底優先與按需 .tone-glass-media 磨砂、彈簧動效與自動合規門禁。",
      },
      {
        question: "如何在 React 19、Vue 3 或純 HTML 專案中導入 Tone UI？",
        answer:
          "React 專案可執行 `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json` 按需安裝；Vue 3 可透過 `/r/tone-vue/registry.json` 取得；原生 HTML、Astro 或 Svelte 5 可直接載入 `tone.css` 與 `tone-vanilla.js`。",
      },
      {
        question: "Tone UI 是否提供自訂品牌色、深色模式與多端原生 Token 匯出？",
        answer:
          "可以。透過 `tone.mjs theme` 可自任意品牌色推導符合 WCAG 與 APCA 對比度的淺色（#ffffff）與深色（#0a0a0b）OKLCH 主題，並同步匯出 SwiftUI、Jetpack Compose、Flutter、React Native、HarmonyOS ArkUI 與微信小程式 WXSS。",
      },
      {
        question: "Tone UI 如何配合 AI 程式代理與生成式 UI（GenUI）運作？",
        answer:
          "造訪 https://tonenote.chendahuang.com/zh-tw/ai 複製 Prompt 即可讓代理漸進讀取 `start.md`、`SKILL.md` 與 `api/<slug>.md`；同時純靜態提供 `llms.txt`、離線/CDP 稽核 CLI（`tone.mjs`）以及相容 OpenUI、Google A2UI 與 AG-UI 的 `@tone-ui/json-render` 引擎。",
      },
    ],
    ja: [
      {
        question: "Tone UI とは何ですか？shadcn/ui や Radix UI との違いは？",
        answer:
          "Tone UI は React 19・@base-ui/react（Radix UI ゼロ）・Tailwind CSS v4 で構築された MIT 公開デザインシステムです。shadcn v3 CLI 配布に加え、90/9/1 ピュアニュートラルトークン（#ffffff / #0a0a0b、sand/slate/paper 任意）、Apple G² 角丸、実底優先の面設計と任意 .tone-glass-media、スプリング物理、自動監査を備えます。",
      },
      {
        question: "React 19・Vue 3・素の HTML プロジェクトへの導入方法は？",
        answer:
          "React は `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json`、Vue 3 は `/r/tone-vue/registry.json`、Vanilla HTML・Astro・Svelte 5 は `tone.css` と `tone-vanilla.js` を読み込むだけで導入できます。",
      },
      {
        question: "OKLCH ブランドテーマ、ダークモード、ネイティブトークン出力に対応していますか？",
        answer:
          "はい。`tone.mjs theme` で任意のアクセント色から WCAG/APCA 検証済みのライト（#ffffff）・ダーク（#0a0a0b）OKLCH パレットを生成し、SwiftUI・Jetpack Compose・Flutter・React Native・HarmonyOS ArkUI・WeChat WXSS へ静的出力できます。",
      },
      {
        question: "AI コーディングエージェントや生成 UI（GenUI）とはどう連携しますか？",
        answer:
          "https://tonenote.chendahuang.com/ja/ai から Prompt をコピーすると `start.md`・`SKILL.md`・`api/<slug>.md` を段階参照できます。静的 `llms.txt`、任意のオフライン CLI（`tone.mjs`）、OpenUI・Google A2UI・AG-UI 対応の `@tone-ui/json-render` も同梱します。",
      },
    ],
    ko: [
      {
        question: "Tone UI는 무엇이며 shadcn/ui, Radix UI와 무엇이 다른가요?",
        answer:
          "Tone UI는 React 19, @base-ui/react(Radix UI 미사용), Tailwind CSS v4 기반 MIT 오픈소스 디자인 시스템입니다. shadcn v3 CLI 배포 위에 90/9/1 순수 뉴트럴 토큰(#ffffff / #0a0a0b, sand/slate/paper 선택), Apple G² 곡률, 불투명 기본 표면과 선택형 .tone-glass-media, 스프링 물리, 자동 준수 감사를 더합니다.",
      },
      {
        question: "React, Vue 3, Vanilla HTML 프로젝트에 어떻게 설치하나요?",
        answer:
          "React는 `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json`, Vue 3는 `/r/tone-vue/registry.json`, Vanilla HTML·Astro·Svelte 5는 `tone.css`와 `tone-vanilla.js`를 불러와 사용합니다.",
      },
      {
        question: "OKLCH 브랜드 테마, 다크 모드, 네이티브 모바일 토큰을 지원하나요?",
        answer:
          "네. `tone.mjs theme`로 임의의 강조색에서 WCAG/APCA 검증을 거친 라이트(#ffffff)·다크(#0a0a0b) OKLCH 팔레트를 생성하고 SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI, WeChat WXSS로 내보낼 수 있습니다.",
      },
      {
        question: "AI 코딩 에이전트 및 생성형 UI(GenUI) 프로토콜은 어떻게 지원하나요?",
        answer:
          "https://tonenote.chendahuang.com/ko/ai 에서 프롬프트를 복사해 `start.md`, `SKILL.md`, `api/<slug>.md`를 점진적으로 로드하고, 정적 `llms.txt`, 오프라인 CLI(`tone.mjs`), OpenUI·Google A2UI·AG-UI 어댑터를 갖춘 `@tone-ui/json-render`를 활용할 수 있습니다.",
      },
    ],
    fr: [
      {
        question: "Qu'est-ce que Tone UI et qu'apporte-t-il face à shadcn/ui et Radix UI ?",
        answer:
          "Tone UI est un design system MIT pour React 19, @base-ui/react (zéro Radix UI) et Tailwind CSS v4. Distribué via la CLI shadcn v3, il ajoute des tokens neutres 90/9/1 (#ffffff / #0a0a0b ; sand, slate et paper en option), des courbes Apple G², des surfaces pleines avec .tone-glass-media optionnel, des ressorts tactiles et un audit automatisé.",
      },
      {
        question: "Comment installer Tone UI dans un projet React, Vue 3 ou HTML pur ?",
        answer:
          "Installez les composants React à la demande via `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json`, les SFC Vue 3 via `/r/tone-vue/registry.json`, ou chargez `tone.css` et `tone-vanilla.js` pour HTML, Astro et Svelte 5.",
      },
      {
        question: "Tone UI prend-il en charge OKLCH, le mode sombre et les tokens mobiles natifs ?",
        answer:
          "Oui. `tone.mjs theme` génère des palettes OKLCH claires (#ffffff) et sombres (#0a0a0b) validées WCAG/APCA depuis n'importe quel hexadécimal, et exporte des passerelles vers SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI et WeChat WXSS.",
      },
      {
        question: "Comment Tone UI s'intègre-t-il aux agents de code IA et aux protocoles GenUI ?",
        answer:
          "Le hub https://tonenote.chendahuang.com/fr/ai fournit des prompts prêts à copier chargeant `start.md`, `SKILL.md` et `api/<slug>.md` progressivement, avec `llms.txt`, la CLI `tone.mjs` optionnelle et `@tone-ui/json-render` compatible OpenUI, Google A2UI et AG-UI.",
      },
    ],
    de: [
      {
        question: "Was ist Tone UI und wie unterscheidet es sich von shadcn/ui und Radix UI?",
        answer:
          "Tone UI ist ein MIT-lizenziertes React-19-Designsystem auf Basis von @base-ui/react (ohne Radix UI) und Tailwind CSS v4. Über die shadcn-v3-CLI liefert es 90/9/1-Neutral-Tokens (#ffffff / #0a0a0b; sand, slate und paper optional), Apple-G²-Kurven, solide Flächen mit optionalem .tone-glass-media, Federphysik und ein automatisches Compliance-Audit.",
      },
      {
        question: "Wie installiere ich Tone UI in React-, Vue-3- oder reinen HTML-Projekten?",
        answer:
          "React-Komponenten installierst du per `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json`, Vue-3-SFCs über `/r/tone-vue/registry.json` oder du lädst `tone.css` und `tone-vanilla.js` für HTML, Astro und Svelte 5.",
      },
      {
        question: "Unterstützt Tone UI OKLCH-Theming, Dunkelmodus und native Mobile-Tokens?",
        answer:
          "Ja. `tone.mjs theme` leitet WCAG-/APCA-geprüfte helle (#ffffff) und dunkle (#0a0a0b) OKLCH-Paletten aus jeder Akzentfarbe ab; statische Brücken exportieren nach SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI und WeChat WXSS.",
      },
      {
        question: "Wie unterstützt Tone UI KI-Coding-Agenten und Generative-UI-Protokolle?",
        answer:
          "Über https://tonenote.chendahuang.com/de/ai kopierst du Prompts zum schrittweisen Laden von `start.md`, `SKILL.md` und `api/<slug>.md`, ergänzt durch statisches `llms.txt`, die optionale CLI `tone.mjs` sowie `@tone-ui/json-render` mit OpenUI-, Google-A2UI- und AG-UI-Adaptern.",
      },
    ],
    es: [
      {
        question: "¿Qué es Tone UI y en qué se diferencia de shadcn/ui y Radix UI?",
        answer:
          "Tone UI es un sistema de diseño MIT para React 19 basado en @base-ui/react (cero Radix UI) y Tailwind CSS v4. Distribuido mediante la CLI shadcn v3, añade tokens neutros puros 90/9/1 (#ffffff / #0a0a0b; sand, slate y paper opcionales), curvas Apple G², superficies sólidas con .tone-glass-media opcional, resortes táctiles y auditoría automática.",
      },
      {
        question: "¿Cómo instalo Tone UI en proyectos React, Vue 3 o HTML puro?",
        answer:
          "Instala componentes React bajo demanda con `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json`, SFC de Vue 3 desde `/r/tone-vue/registry.json`, o carga `tone.css` y `tone-vanilla.js` en HTML, Astro y Svelte 5.",
      },
      {
        question: "¿Admite temas OKLCH, modo oscuro y tokens nativos para móvil?",
        answer:
          "Sí. `tone.mjs theme` genera paletas OKLCH claras (#ffffff) y oscuras (#0a0a0b) verificadas con WCAG/APCA desde cualquier color hexadecimal, y exporta a SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI y WeChat WXSS.",
      },
      {
        question: "¿Cómo colabora Tone UI con agentes de código IA y protocolos GenUI?",
        answer:
          "Desde https://tonenote.chendahuang.com/es/ai puedes copiar prompts que cargan progresivamente `start.md`, `SKILL.md` y `api/<slug>.md`, junto a `llms.txt` estático, la CLI opcional `tone.mjs` y `@tone-ui/json-render` con adaptadores OpenUI, Google A2UI y AG-UI.",
      },
    ],
    pt: [
      {
        question: "O que é o Tone UI e qual a diferença para shadcn/ui e Radix UI?",
        answer:
          "O Tone UI é um design system MIT para React 19 baseado em @base-ui/react (zero Radix UI) e Tailwind CSS v4. Distribuído pela CLI shadcn v3, acrescenta tokens neutros puros 90/9/1 (#ffffff / #0a0a0b; sand, slate e paper opcionais), curvas Apple G², superfícies sólidas com .tone-glass-media opcional, molas táteis e auditoria automática.",
      },
      {
        question: "Como instalar o Tone UI em projetos React, Vue 3 ou HTML puro?",
        answer:
          "Instale componentes React sob demanda com `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json`, SFCs Vue 3 via `/r/tone-vue/registry.json`, ou carregue `tone.css` e `tone-vanilla.js` em HTML, Astro e Svelte 5.",
      },
      {
        question: "O Tone UI oferece temas OKLCH, modo escuro e tokens nativos móveis?",
        answer:
          "Sim. `tone.mjs theme` deriva paletas OKLCH claras (#ffffff) e escuras (#0a0a0b) validadas por WCAG/APCA a partir de qualquer hex, com exportação estática para SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI e WeChat WXSS.",
      },
      {
        question: "Como o Tone UI funciona com agentes de código IA e protocolos GenUI?",
        answer:
          "Em https://tonenote.chendahuang.com/pt/ai você copia prompts que carregam `start.md`, `SKILL.md` e `api/<slug>.md` progressivamente, além de `llms.txt` estático, a CLI opcional `tone.mjs` e `@tone-ui/json-render` com adaptadores OpenUI, Google A2UI e AG-UI.",
      },
    ],
    ar: [
      {
        question: "ما هو Tone UI وكيف يختلف عن shadcn/ui وRadix UI؟",
        answer:
          "Tone UI نظام تصميم مفتوح المصدر بترخيص MIT لـ React 19 ومبني على @base-ui/react (دون Radix UI) وTailwind CSS v4. يُوزَّع عبر shadcn v3 CLI ويضيف رموزاً محايدة صافية 90/9/1 (#ffffff / #0a0a0b مع خيارات sand وslate وpaper) وزوايا Apple G² وأسطحاً مصمتة مع .tone-glass-media الاختياري وحركة نابضية وتدقيقاً آلياً.",
      },
      {
        question: "كيف أثبّت Tone UI في مشاريع React أو Vue 3 أو HTML النقي؟",
        answer:
          "ثبّت مكوّنات React عند الطلب عبر `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json`، ومكوّنات Vue 3 عبر `/r/tone-vue/registry.json`، أو حمّل `tone.css` و`tone-vanilla.js` لمشاريع HTML وAstro وSvelte 5.",
      },
      {
        question: "هل يدعم Tone UI سمات OKLCH والوضع الداكن ورموز تطبيقات الجوّال الأصلية؟",
        answer:
          "نعم. يولّد `tone.mjs theme` لوحات OKLCH فاتحة (#ffffff) وداكنة (#0a0a0b) متوافقة مع WCAG/APCA من أي لون سُداسي عشري، وتصدّر الجسور الثابتة الرموز إلى SwiftUI وJetpack Compose وFlutter وReact Native وHarmonyOS ArkUI وWeChat WXSS.",
      },
      {
        question: "كيف يدعم Tone UI وكلاء البرمجة بالذكاء الاصطناعي وبروتوكولات GenUI؟",
        answer:
          "يقدّم مركز https://tonenote.chendahuang.com/ar/ai أوامر جاهزة للنسخ تحمّل `start.md` و`SKILL.md` و`api/<slug>.md` تدريجياً، إلى جانب `llms.txt` الثابت وأداة `tone.mjs` الاختيارية ومحرك `@tone-ui/json-render` المتوافق مع OpenUI وGoogle A2UI وAG-UI.",
      },
    ],
  };

  return homeFaqs[locale];
}

export function getAiHowToMeta(locale: Locale, origin: string): AiHowToMeta {
  const aiUrl = `${origin}/${locale}/ai`;
  const data: Readonly<Record<Locale, AiHowToMeta>> = {
    en: {
      name: "Set up Tone UI with an AI coding agent",
      description: "Three-step prompt-first workflow to connect Tone UI to your coding agent.",
      steps: [
        {
          name: "Open the /ai prompt hub",
          text: `Visit ${aiUrl} to browse ready-made Tone UI setup, refactor, and review prompts.`,
          url: aiUrl,
        },
        {
          name: "Pick options and copy the prompt",
          text: "Select an inline option chip for your stack or task, then click Copy.",
          url: aiUrl,
        },
        {
          name: "Paste into your AI coding agent",
          text: "Paste the prompt into Claude Code, Cursor, Codex, or Antigravity so it progressively loads start.md and SKILL.md.",
        },
      ],
    },
    zh: {
      name: "三步将 Tone UI 接入 AI 编程代理",
      description: "通过 Prompt 优先流程快速让 AI 代理按需读取 Tone UI 规范与门禁。",
      steps: [
        {
          name: "打开 /ai Prompt 中心",
          text: `访问 ${aiUrl}，浏览接入、重构与设计审查等现成 Prompt。`,
          url: aiUrl,
        },
        {
          name: "点选选项并复制 Prompt",
          text: "按需点击内联选项芯片匹配技术栈或任务场景，然后点击「复制」。",
          url: aiUrl,
        },
        {
          name: "粘贴给 AI 编程代理",
          text: "将 Prompt 粘贴到 Claude Code、Cursor、Codex 或 Antigravity，代理会自动按需加载 start.md 与 SKILL.md。",
        },
      ],
    },
    "zh-tw": {
      name: "三步將 Tone UI 接入 AI 程式代理",
      description: "透過 Prompt 優先流程快速讓 AI 代理按需讀取 Tone UI 規範與門禁。",
      steps: [
        {
          name: "開啟 /ai Prompt 中心",
          text: `造訪 ${aiUrl}，瀏覽接入、重構與設計審查等現成 Prompt。`,
          url: aiUrl,
        },
        {
          name: "點選選項並複製 Prompt",
          text: "依需求點選內嵌選項晶片以對應技術棧或任務情境，再按「複製」。",
          url: aiUrl,
        },
        {
          name: "貼給 AI 程式代理",
          text: "將 Prompt 貼進 Claude Code、Cursor、Codex 或 Antigravity，代理即會漸進載入 start.md 與 SKILL.md。",
        },
      ],
    },
    ja: {
      name: "3 ステップで Tone UI を AI コーディングエージェントに接続",
      description: "Prompt ファースト手順で Tone UI 規約と監査ゲートを AI に読み込ませます。",
      steps: [
        {
          name: "/ai プロンプトハブを開く",
          text: `${aiUrl} を開き、導入・改修・レビュー用の定型プロンプトを選びます。`,
          url: aiUrl,
        },
        {
          name: "チップを選んでコピー",
          text: "技術スタックや用途に合うインラインチップを選択し、「コピー」を押します。",
          url: aiUrl,
        },
        {
          name: "AI エージェントに貼り付け",
          text: "Claude Code・Cursor・Codex・Antigravity に貼り付けると start.md と SKILL.md を段階的に参照します。",
        },
      ],
    },
    ko: {
      name: "3단계로 Tone UI를 AI 코딩 에이전트에 연결",
      description: "프롬프트 우선 흐름으로 AI 에이전트에 Tone UI 규칙과 감사 게이트를 로드합니다.",
      steps: [
        {
          name: "/ai 프롬프트 허브 열기",
          text: `${aiUrl} 에 접속해 설정·리팩터링·리뷰용 프롬프트를 확인하세요.`,
          url: aiUrl,
        },
        {
          name: "옵션 칩 선택 후 복사",
          text: "스택이나 작업에 맞는 인라인 칩을 선택한 다음 복사를 클릭합니다.",
          url: aiUrl,
        },
        {
          name: "AI 코딩 에이전트에 붙여넣기",
          text: "Claude Code, Cursor, Codex, Antigravity에 붙여 넣으면 start.md와 SKILL.md를 점진적으로 불러옵니다.",
        },
      ],
    },
    fr: {
      name: "Connecter Tone UI à un agent de code IA en 3 étapes",
      description: "Flux guidé par prompt pour charger les règles et audits Tone UI à la demande.",
      steps: [
        {
          name: "Ouvrir le hub /ai",
          text: `Rendez-vous sur ${aiUrl} pour choisir un prompt d'intégration ou de revue.`,
          url: aiUrl,
        },
        {
          name: "Sélectionner une option et copier",
          text: "Cliquez sur la puce adaptée à votre pile puis sur Copier.",
          url: aiUrl,
        },
        {
          name: "Coller dans votre agent IA",
          text: "Collez le prompt dans Claude Code, Cursor, Codex ou Antigravity pour charger start.md et SKILL.md.",
        },
      ],
    },
    de: {
      name: "Tone UI in 3 Schritten mit einem KI-Coding-Agenten verbinden",
      description: "Prompt-First-Workflow zum bedarfsgerechten Laden von Tone-UI-Regeln und Gates.",
      steps: [
        {
          name: "/ai-Prompt-Hub öffnen",
          text: `Öffne ${aiUrl} und wähle einen Prompt für Setup, Refactoring oder Review.`,
          url: aiUrl,
        },
        {
          name: "Inline-Chip wählen und kopieren",
          text: "Markiere den passenden Stack-Chip und klicke auf Kopieren.",
          url: aiUrl,
        },
        {
          name: "In den KI-Agenten einfügen",
          text: "Füge den Prompt in Claude Code, Cursor, Codex oder Antigravity ein, damit start.md und SKILL.md schrittweise geladen werden.",
        },
      ],
    },
    es: {
      name: "Conecta Tone UI a un agente de código IA en 3 pasos",
      description: "Flujo centrado en prompts para cargar las reglas y puertas de Tone UI.",
      steps: [
        {
          name: "Abre el centro /ai",
          text: `Visita ${aiUrl} para explorar prompts de configuración, refactorización y revisión.`,
          url: aiUrl,
        },
        {
          name: "Elige una opción y copia el prompt",
          text: "Selecciona el chip en línea de tu stack o tarea y pulsa Copiar.",
          url: aiUrl,
        },
        {
          name: "Pégalo en tu agente de código IA",
          text: "Pega el prompt en Claude Code, Cursor, Codex o Antigravity para cargar start.md y SKILL.md progresivamente.",
        },
      ],
    },
    pt: {
      name: "Conecte o Tone UI a um agente de código IA em 3 passos",
      description: "Fluxo guiado por prompts para carregar regras e auditorias do Tone UI.",
      steps: [
        {
          name: "Abra a central /ai",
          text: `Acesse ${aiUrl} para explorar prompts de configuração, refatoração e revisão.`,
          url: aiUrl,
        },
        {
          name: "Escolha um chip e copie o prompt",
          text: "Selecione a opção da sua stack ou tarefa e clique em Copiar.",
          url: aiUrl,
        },
        {
          name: "Cole no seu agente de código IA",
          text: "Cole o prompt no Claude Code, Cursor, Codex ou Antigravity para carregar start.md e SKILL.md sob demanda.",
        },
      ],
    },
    ar: {
      name: "ربط Tone UI بوكيل البرمجة بالذكاء الاصطناعي في 3 خطوات",
      description: "سير عمل يبدأ بالأمر الجاهز لتحميل قواعد وبوابات Tone UI تدريجياً.",
      steps: [
        {
          name: "افتح مركز الأوامر /ai",
          text: `انتقل إلى ${aiUrl} لاستعراض أوامر الإعداد وإعادة الهيكلة والمراجعة.`,
          url: aiUrl,
        },
        {
          name: "اختر الخيار المناسب وانسخ الأمر",
          text: "انقر على الشريحة المضمّنة الموافقة لمشروعك ثم اضغط «نسخ».",
          url: aiUrl,
        },
        {
          name: "ألصق الأمر في وكيل البرمجة",
          text: "ألصق الأمر في Claude Code أو Cursor أو Codex أو Antigravity ليحمّل start.md وSKILL.md عند الحاجة.",
        },
      ],
    },
  };
  return data[locale];
}
