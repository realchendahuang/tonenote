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
      en: `Install the <= 4 KB Tone UI Agent Skill with bounded L0–L3 progressive disclosure (<= 10 KB/turn, ~95% context saved), ${totalAuditRuleCount}-rule static + CDP visual & motion gates, @tone-ui/sdk, GenUI 2.0, and native token bridges.`,
      zh: `安装 <= 4 KB Tone UI Agent Skill：有界 L0–L3 渐进式披露（单轮 <= 10 KB、省约 95% 上下文）、${totalAuditRuleCount} 条三层门禁（静态 + 原生 CDP 视觉与动效）、@tone-ui/sdk、GenUI 2.0 与多端原生变量。`,
      ja: `<= 4 KB の Tone UI Agent Skill 導入、単ターン <= 10 KB の有界 L0–L3 段階的開示（約 95% コンテキスト削減）、${totalAuditRuleCount} ルール静的・CDP 視覚/モーション監査、@tone-ui/sdk、GenUI 2.0、ネイティブ連携。`,
      "zh-tw": `安裝 <= 4 KB Tone UI Agent Skill：有界 L0–L3 漸進式揭露（單輪 <= 10 KB、省約 95% 上下文）、${totalAuditRuleCount} 條三層稽核（靜態 + 原生 CDP 視覺與動效）、@tone-ui/sdk、GenUI 2.0 與多端原生變數。`,
      ko: `<= 4 KB Tone UI Agent Skill 설치, 턴당 <= 10 KB 유계 L0–L3 점진적 공개(컨텍스트 ~95% 절감), ${totalAuditRuleCount}개 규칙 정적·CDP 시각·모션 검증, @tone-ui/sdk, GenUI 2.0 및 네이티브 토큰 브리지.`,
      fr: `Installez le skill agent Tone UI (<= 4 Ko) avec dévoilement progressif borné L0–L3 (<= 10 Ko/tour, ~95 % de contexte économisé), audit en ${totalAuditRuleCount} règles (statique + CDP), @tone-ui/sdk, GenUI 2.0 et ponts natifs.`,
      de: `Tone UI Agent Skill (<= 4 KB) mit begrenzter L0–L3-Offenlegung (<= 10 KB/Turn, ~95 % Kontext gespart), ${totalAuditRuleCount}-Regeln-Prüfung (statisch + CDP), @tone-ui/sdk, GenUI 2.0 und nativen Token-Brücken.`,
      es: `Instala el Agent Skill de Tone UI (<= 4 KB) con revelación progresiva acotada L0–L3 (<= 10 KB/turno, ~95 % de contexto ahorrado), auditoría de ${totalAuditRuleCount} reglas (estática + CDP), @tone-ui/sdk, GenUI 2.0 y puentes nativos.`,
      pt: `Instale a Agent Skill do Tone UI (<= 4 KB) com revelação progressiva limitada L0–L3 (<= 10 KB/turno, ~95% de contexto economizado), auditoria de ${totalAuditRuleCount} regras (estática + CDP), @tone-ui/sdk, GenUI 2.0 e pontes nativas.`,
      ar: `ثبّت مهارة Tone UI (<= 4 KB) مع الكشف التدريجي المحدود L0–L3 (<= 10 KB لكل دورة وتوفير ~95% من السياق)، وتدقيق ${totalAuditRuleCount} قاعدة (ثابت + CDP)، و@tone-ui/sdk وGenUI 2.0 وجسور المنصات الأصلية.`,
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
  // Group 1 · Getting Started & Brand (2)
  // =========================================================================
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
      title: "Principes de design et standards de finition",
      description:
        "Les 11 principes clés de Tone UI (7 axiomes P0, 4 règles P1) associés à 10 standards de finition : équilibre 90/9/1, rayons concentriques, verre réservé aux surcouches, trois graisses, chiffres tabulaires, chargement à largeur fixe, anneaux de focus et mouvement ≤250 ms.",
    },
    de: {
      title: "Designprinzipien & Qualitätsstandards",
      description:
        "Die 11 zentralen Designprinzipien von Tone UI (7 P0-Axiome, 4 P1-Regeln) kombiniert mit 10 Qualitätsstandards: 90/9/1-Farbbalance, konzentrische Radien, Overlay-Glasgrenzen, drei Schriftstärken, Tabellenziffern, breitenstabile Ladezustände, Fokusringe und Motion ≤250 ms.",
    },
    es: {
      title: "Principios de diseño y estándares de calidad",
      description:
        "Los 11 principios clave de Tone UI (7 axiomas P0, 4 reglas P1) junto a 10 estándares de calidad: balance 90/9/1, radios concéntricos, vidrio solo en capas flotantes, tres pesos tipográficos, cifras tabulares, carga de ancho fijo, anillos de foco y movimiento ≤250 ms.",
    },
    pt: {
      title: "Princípios de design e padrões de acabamento",
      description:
        "Os 11 princípios centrais do Tone UI (7 axiomas P0, 4 regras P1) aliados a 10 padrões de acabamento: equilíbrio 90/9/1, raios concêntricos, vidro apenas em sobreposições, três pesos, algarismos tabulares, carregamento de largura fixa, anéis de foco e movimento ≤250 ms.",
    },
    ar: {
      title: "مبادئ التصميم ومعايير الحِرفية",
      description:
        "مبادئ التصميم الـ 11 في Tone UI (7 مسلّمات P0 و4 قواعد P1) مقترنة بـ 10 معايير حِرفية تشمل توازن 90/9/1 وأنصاف الأقطار متحدة المركز وزجاج الطبقات العائمة والأرقام الجدولية وتثبيت العرض وحلقات التركيز وحركة ≤250ms.",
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
        "Emblème architectural Apple G², zone de protection 0,25× et Brand Kit clair, sombre et monochrome, associés aux grilles optiques 40 px, repères d'angle, illustrations monochromes 1,5 px, cadrage des captures et atténuation en mode sombre.",
    },
    de: {
      title: "Markenzeichen & Grafik",
      description:
        "Buchstabenunabhängiges Apple-G²-Emblem, 0,25×-Schutzzone und Brand-Kit-Assets für Hell/Dunkel/Mono, ergänzt durch 40-px-Raster, Eck-Fadenkreuze, monochrome 1,5-px-Grafiken, Schattenrahmen für Screenshots und Abdunkelung im Dunkelmodus.",
    },
    es: {
      title: "Marca y gráficos",
      description:
        "Emblema arquitectónico Apple G², resguardo 0,25× y recursos Brand Kit claros, oscuros y monocromos, junto a retículas ópticas de 40 px, marcas de esquina, ilustraciones monocromas de 1,5 px, marcos para capturas y atenuación en modo oscuro.",
    },
    pt: {
      title: "Marca e gráficos",
      description:
        "Emblema arquitetônico Apple G², área de respiro 0,25× e ativos Brand Kit claro, escuro e monocromático, somados a grades ópticas de 40 px, miras de canto, ilustrações monocromáticas de 1,5 px, molduras para capturas e atenuação no modo escuro.",
    },
    ar: {
      title: "الهوية البصرية والرسوميات",
      description:
        "شعار Apple G² المعماري ومساحة الأمان 0.25× وأصول Brand Kit الفاتحة والداكنة والأحادية، إلى جانب شبكات بصرية 40px وعلامات زاوية ورسوم أحادية 1.5px وتأطير لقطات الشاشة وخفض سطوع الصور في الوضع الداكن.",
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
        "Discipline chromatique 90/9/1, échelle neutre de 14 paliers (Sand/Slate/Paper), 5 palettes WCAG 2.1 AA et élévation sombre calibrée (#0a0a0b → #121213 → #171719 → #1d1d20 → #222225) avec filet supérieur de 1 px.",
    },
    de: {
      title: "Farbe & Dunkelmodus",
      description:
        "90/9/1-Farbdisziplin, 14-stufige Neutralleiter (Sand/Slate/Paper), 5 WCAG-2.1-AA-Statuspaletten sowie kalibrierte Dunkelmodus-Ebenen (#0a0a0b → #121213 → #171719 → #1d1d20 → #222225) mit 1-px-Oberkantenreflex.",
    },
    es: {
      title: "Color y modo oscuro",
      description:
        "Disciplina cromática 90/9/1, escala neutra de 14 pasos (Sand/Slate/Paper), 5 paletas WCAG 2.1 AA y elevación oscura calibrada (#0a0a0b → #121213 → #171719 → #1d1d20 → #222225) con brillo superior de 1 px.",
    },
    pt: {
      title: "Cor e modo escuro",
      description:
        "Disciplina cromática 90/9/1, escala neutra de 14 degraus (Sand/Slate/Paper), 5 paletas WCAG 2.1 AA e elevação escura calibrada (#0a0a0b → #121213 → #171719 → #1d1d20 → #222225) com filete superior de 1 px.",
    },
    ar: {
      title: "الألوان والوضع الداكن",
      description:
        "انضباط الألوان 90/9/1 وسلم محايد من 14 درجة (Sand/Slate/Paper) و5 لوحات حالة متوافقة مع WCAG 2.1 AA مع تدرّج سطوع داكن معاير (#0a0a0b → #121213 → #171719 → #1d1d20 → #222225) وحافة علوية لامعة 1px.",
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
        "Échelle de 4 px, 6 points de rupture, grilles 4/8/12 colonnes, justification 65ch, zones de sécurité et densité à trois niveaux via data-tone-density (30 / 36 / 44 px).",
    },
    de: {
      title: "Layout & Dichte",
      description:
        "4-px-Abstandsleiter, 6 Breakpoints, 4/8/12-Spalten-Raster, 65ch-Lesebreite, Safe Areas und dreistufige Informationsdichte via data-tone-density (30 / 36 / 44 px).",
    },
    es: {
      title: "Maquetación y densidad",
      description:
        "Escala base de 4 px, 6 puntos de ruptura, cuadrículas 4/8/12, medida de lectura 65ch, áreas seguras y densidad en tres niveles mediante data-tone-density (30 / 36 / 44 px).",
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
      title: "Formes, élévation et empilement",
      description:
        "Courbure Apple G² (superellipse(1.75)), calcul concentrique et 4 filets, 5 niveaux d'élévation Shadow-Border / reflet 1 px sombre, et échelle sémantique de z-index (0 à 80) avec règles de voile.",
    },
    de: {
      title: "Form, Ebenen & Schichtung",
      description:
        "Apple-G²-Geometrie (superellipse(1.75)), konzentrische Verschachtelung, 4 Haarlinien, 5 Höhenstufen mit Shadow-Borders / 1-px-Oberkantenreflex und 8 semantische Z-Index-Ebenen (0 bis 80).",
    },
    es: {
      title: "Formas, elevación y capas",
      description:
        "Curvatura Apple G² (superellipse(1.75)), cálculo concéntrico y 4 bordes finos, 5 niveles de elevación con Shadow-Border / brillo 1 px oscuro y escala semántica de z-index (0 a 80).",
    },
    pt: {
      title: "Formas, elevação e camadas",
      description:
        "Geometria Apple G² (superellipse(1.75)), matemática concêntrica e 4 bordas finas, 5 níveis de elevação com Shadow-Border / reflexo 1 px escuro e escada semântica de z-index (0 a 80).",
    },
    ar: {
      title: "الأشكال والارتفاع وترتيب الطبقات",
      description:
        "انحناء Apple G² (superellipse(1.75)) ومعادلة التمركز الداخلي و4 حدود دقيقة و5 مستويات ارتفاع بحدود ظل ولمعة علوية 1px وسلم دلالي لـ z-index من 0 إلى 80 مع قواعد التظليل.",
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
      title: "États d'interaction et chargement",
      description:
        "Matrice complète en 8 états et règles de priorité associées aux seuils de chargement : mise à jour optimiste <150 ms, boutons à largeur fixe, squelettes à 200 ms et progression déterminée.",
    },
    de: {
      title: "Interaktions- & Ladezustände",
      description:
        "8-Zustände-Matrix und Vorrangregeln kombiniert mit zeitgestaffelten Ladeschwellen: optimistische Updates <150 ms, breitenstabile Ladebuttons, 200-ms-Skeletons und determinierter Fortschritt.",
    },
    es: {
      title: "Estados de interacción y carga",
      description:
        "Matriz de 8 estados y reglas de precedencia junto a umbrales de carga por duración: actualizaciones optimistas <150 ms, botones de ancho fijo, esqueletos a 200 ms y progreso determinado.",
    },
    pt: {
      title: "Estados de interação e carregamento",
      description:
        "Matriz de 8 estados e regras de precedência aliadas a limites de carregamento por duração: atualizações otimistas <150 ms, botões de largura travada, esqueletos em 200 ms e progresso determinado.",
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
        "Raccourcis globaux (⌘K, /, Esc par niveau, flèches), protection isComposing pour IME CJK, focus :focus-visible à double anneau, hygiène tactile du survol, sélection multiple et menus contextuels.",
    },
    de: {
      title: "Tastatur, Fokus & Zeiger",
      description:
        "Globale Kürzel (⌘K, /, gestuftes Esc, Pfeilnavigation), isComposing-Schutz für CJK-IME, Doppelring-:focus-visible, saubere Touch-Hover-Regeln, Mehrfachauswahl und Kontextmenü-Hinweise.",
    },
    es: {
      title: "Teclado, foco y puntero",
      description:
        "Atajos globales (⌘K, /, Esc por capas, flechas), protección isComposing para IME CJK, foco :focus-visible de doble anillo, higiene de hover táctil, selección múltiple y menús contextuales.",
    },
    pt: {
      title: "Teclado, foco e ponteiro",
      description:
        "Atalhos globais (⌘K, /, Esc em camadas, setas), proteção isComposing para IME CJK, foco :focus-visible em anel duplo, higiene de hover tátil, seleção múltipla e menus de contexto.",
    },
    ar: {
      title: "لوحة المفاتيح والتركيز والمؤشر",
      description:
        "اختصارات عامة (⌘K و/ وEsc المتدرّج والأسهم)، وحماية isComposing أثناء الإدخال المركّب، وحلقة تركيز مزدوجة :focus-visible، وتفادي التصاق التمرير اللمسي، والتحديد المتعدد والقوائم السياقية.",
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
        "Physique de ressort et sorties accélérées (≤250 ms, sorties 35 % plus rapides), 12 contrôles de sécurité d'animation et transitions spatiales avec chrome ancré, fondu pair 180 ms/0 px, glissement hiérarchique 14 px et View Transitions API.",
    },
    de: {
      title: "Bewegung & Übergänge",
      description:
        "Single-Source-Federphysik und beschleunigte Ausblendungen (≤250 ms, 35 % schnellere Exits), 12 Sicherheitsprüfungen sowie räumliche Seitenübergänge mit fixiertem Chrome, 180 ms/0 px auf gleicher Ebene, 14 px beim Ebenenwechsel und View Transitions API.",
    },
    es: {
      title: "Movimiento y transiciones",
      description:
        "Física de resortes y salidas aceleradas (≤250 ms, salidas 35 % más rápidas), 12 controles de seguridad y transiciones espaciales con barras fijas, fundido entre pares de 180 ms/0 px, desplazamiento jerárquico de 14 px y View Transitions API.",
    },
    pt: {
      title: "Movimento e transições",
      description:
        "Física de molas e saídas aceleradas (≤250 ms, saídas 35% mais rápidas), 12 verificações de segurança e transições espaciais com barras fixas, fade irmão de 180 ms/0 px, deslocamento hierárquico de 14 px e View Transitions API.",
    },
    ar: {
      title: "الحركة وانتقالات الصفحات",
      description:
        "فيزياء نابض أحادية المصدر وخروج متسارع (≤250ms، وأسرع بنسبة 35%) و12 فحص أمان، مع انتقالات صفحات مكانية تثبّت الأشرطة (180ms/0px للنظائر وإزاحة هرمية 14px ودعم View Transitions API).",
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
      title: "フィードバックとマイクロ音響",
      description:
        "4 段階の通知選定基準（Inline Alert・Banner・Toast・ConfirmDialog、パステル枠なし）と既定ミュート・オプトイン型の Web Audio 6 種提示音（8–24ms・25ms スロットル）および iOS/Android 触覚対応。",
    },
    "zh-tw": {
      title: "回饋、通知與微聲",
      description:
        "4 類回饋選型（Inline Alert／Banner／Toast／ConfirmDialog，杜絕粉彩框），搭配預設靜音、可手動開啟的 6 組 8–24ms Web Audio 提示音（25ms 節流防連發）與 iOS／Android 原生觸覺回饋對應。",
    },
    ko: {
      title: "피드백, 알림 및 마이크로 사운드",
      description:
        "4단계 알림 에스컬레이션(Inline Alert, Banner, Toast, ConfirmDialog, 파스텔 박스 배제)과 기본 음소거·선택형 Web Audio 6종 사운드(8–24ms, 25ms 스로틀) 및 iOS·Android 햅틱 매핑.",
    },
    fr: {
      title: "Retours, alertes et acoustique",
      description:
        "Escalade de retours à quatre niveaux (alerte en ligne, bannière, toast, ConfirmDialog, sans encadrés pastel) associée à 6 signaux Web Audio opt-in (8–24 ms, limite 25 ms) et au retour haptique iOS/Android.",
    },
    de: {
      title: "Feedback, Hinweise & Akustik",
      description:
        "Vierstufige Feedback-Eskalation (Inline-Hinweis, Banner, Toast, ConfirmDialog ohne Pastellboxen) kombiniert mit 6 optionalen, stummen Web-Audio-Signalen (8–24 ms, 25 ms Drossel) und iOS-/Android-Haptik.",
    },
    es: {
      title: "Avisos, alertas y acústica",
      description:
        "Escalonamiento de avisos en cuatro niveles (alerta en línea, banner, toast, ConfirmDialog sin cajas pastel) junto a 6 señales Web Audio opcionales (8–24 ms, límite 25 ms) y háptica iOS/Android.",
    },
    pt: {
      title: "Feedback, alertas e acústica",
      description:
        "Escalonamento de feedback em quatro níveis (alerta inline, banner, toast, ConfirmDialog sem caixas pastel) aliado a 6 sinais Web Audio opcionais (8–24 ms, limite 25 ms) e resposta tátil iOS/Android.",
    },
    ar: {
      title: "الاستجابة والتنبيهات والمؤثرات الصوتية",
      description:
        "تصعيد الاستجابة من أربعة مستويات (تنبيه مضمّن ولافتة وToast وConfirmDialog بلا صناديق باستيل) مع 6 إشارات Web Audio اختيارية صامتة افتراضياً (8–24ms وحد 25ms) مرتبطة بالاهتزاز اللمسي.",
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
      title: "Modalité, confirmation et récupération",
      description:
        "Surfaces graduées (Popover, tiroir, dialogue, plein écran avec verre 22 px et Esc) et garde-fous destructifs en trois niveaux : annulation par toast, ConfirmDialog focalisé sur Annuler et confirmation saisie ou glissée.",
    },
    de: {
      title: "Modalität, Bestätigung & Schutz",
      description:
        "Unterbrechungsstufen (Popover, Drawer, Dialog, Vollbild mit 22-px-Glas und Esc) kombiniert mit dreistufigem Verlustschutz: Toast-Rückgängig, ConfirmDialog mit Fokus auf Abbrechen sowie Namenseingabe oder Schieberegler.",
    },
    es: {
      title: "Modalidad, confirmación y recuperación",
      description:
        "Superficies según interrupción (Popover, panel, diálogo, pantalla completa con vidrio de 22 px y Esc) junto a protección en tres niveles: deshacer en toast, ConfirmDialog enfocado en Cancelar y confirmación escrita o deslizable.",
    },
    pt: {
      title: "Modalidade, confirmação e recuperação",
      description:
        "Superfícies por interrupção (Popover, gaveta, diálogo, tela cheia com vidro de 22 px e Esc) somadas à proteção em três níveis: desfazer via toast, ConfirmDialog focado em Cancelar e confirmação digitada ou deslizante.",
    },
    ar: {
      title: "النوافذ والتأكيد والاستعادة",
      description:
        "أسطح متدرّجة حسب المقاطعة (Popover وDrawer وDialog وملء الشاشة بزجاج 22px وEsc) مع حماية ثلاثية: تراجع عبر Toast وتأكيد يتركّز على الإلغاء وتأكيد بالكتابة أو السحب للحذف الحرج.",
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
      title: "設定・プライバシー・権限",
      description:
        "静かな既定値・即時トグル・保存バー・危険操作ゾーンの整理に加え、API キーや電話番号の既定マスクと自動再マスク、同意と拒否が対等な権限要求、撤回可能なテレメトリ／AI 許可スイッチ。",
    },
    "zh-tw": {
      title: "設定、隱私與權限",
      description:
        "預設靜默生效與即時／顯式儲存分區、獨立危險操作區，結合 API Key 與手機號碼預設遮罩並自動重新遮蔽、拒絕與同意等權的權限視窗及可隨時關閉的遙測／AI 授權開關。",
    },
    ko: {
      title: "설정, 개인정보 및 권한",
      description:
        "조용한 기본값·즉시 토글·저장 바·위험 작업 영역 구조화와 함께 API 키·전화번호 기본 마스킹 및 자동 재마스킹, 거절과 허용이 동등한 권한 요청, 철회 가능한 텔레메트리·AI 동의 스위치.",
    },
    fr: {
      title: "Paramètres, confidentialité et droits",
      description:
        "Réglages séparant valeurs par défaut silencieuses, interrupteurs immédiats, barre d'enregistrement et zone sensible, avec identifiants masqués automatiquement, refus à poids égal et consentements télémétrie/IA réversibles.",
    },
    de: {
      title: "Einstellungen, Datenschutz & Rechte",
      description:
        "Struktur aus stillen Standardwerten, Sofort-Schaltern, Speicherleiste und Gefahrenzone, ergänzt durch automatisch remaskierte Zugangsdaten, gleichwertige Ablehnen-Buttons und widerrufbare Telemetrie-/KI-Freigaben.",
    },
    es: {
      title: "Ajustes, privacidad y permisos",
      description:
        "Configuración que separa valores por defecto silenciosos, interruptores inmediatos, barra de guardado y zona peligrosa, junto a credenciales ocultas con reocultación, botón Rechazar equivalente y permisos reversibles de telemetría e IA.",
    },
    pt: {
      title: "Configurações, privacidade e permissões",
      description:
        "Configurações separando padrões silenciosos, interruptores imediatos, barra de salvamento e zona de perigo, com credenciais mascaradas com remascaramento automático, Recusar equivalente e consentimentos reversíveis de telemetria e IA.",
    },
    ar: {
      title: "الإعدادات والخصوصية والأذونات",
      description:
        "إعدادات تفصل بين القيم الافتراضية الهادئة والمفاتيح الفورية وشريط الحفظ والمنطقة الخطرة، مع إخفاء بيانات الاعتماد تلقائياً وتكافؤ خياري الرفض والقبول ومفاتيح قابلة للعكس لبيانات القياس والذكاء الاصطناعي.",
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
  // Group 5 · Resilience & Platforms (4)
  // =========================================================================
  accessibility: {
    ja: {
      title: "アクセシビリティと多言語",
      description:
        "WCAG 2.1 AA/AAA コントラスト、ARIA ライブリージョン、5 段階 OS 環境設定への適応に加え、CSS 論理プロパティの RTL ミラーリング、方向性アイコンの選択的反転、10 言語対応と +35% テキスト伸長保護。",
    },
    "zh-tw": {
      title: "無障礙與多語言",
      description:
        "WCAG 2.1 AA/AAA 對比度、ARIA 即時播報與 5 層系統偏好降級，結合 CSS 邏輯屬性 RTL 鏡像、方向性圖示選擇性翻轉、10 語系適配與 +35% 文字拉長防溢位保護。",
    },
    ko: {
      title: "접근성 및 다국어",
      description:
        "WCAG 2.1 AA/AAA 명도 대비, ARIA 라이브 영역 및 5계층 OS 설정 대응과 함께 CSS 논리 속성 RTL 미러링, 방향성 아이콘 선택 반전, 10개 언어 지원 및 +35% 문장 팽창 보호.",
    },
    fr: {
      title: "Accessibilité et internationalisation",
      description:
        "Contraste WCAG 2.1, régions dynamiques ARIA et 5 niveaux de préférences système, associés au miroir RTL par propriétés logiques CSS, au retournement sélectif d'icônes, à 10 langues et à la protection +35 %.",
    },
    de: {
      title: "Barrierefreiheit & Mehrsprachigkeit",
      description:
        "WCAG-2.1-Kontrast, ARIA-Live-Regionen und 5 Systemvorgabe-Ebenen, ergänzt durch RTL-Spiegelung über logische CSS-Eigenschaften, selektive Icon-Spiegelung, 10 Sprachen und +35-%-Textexpansionsschutz.",
    },
    es: {
      title: "Accesibilidad e internacionalización",
      description:
        "Contraste WCAG 2.1, regiones activas ARIA y 5 capas de preferencias del sistema, junto al espejado RTL con propiedades lógicas CSS, inversión selectiva de iconos, 10 idiomas y protección de +35 %.",
    },
    pt: {
      title: "Acessibilidade e internacionalização",
      description:
        "Contraste WCAG 2.1, regiões dinâmicas ARIA e 5 camadas de preferências do sistema, aliados ao espelhamento RTL com propriedades lógicas CSS, inversão seletiva de ícones, 10 idiomas e proteção de +35%.",
    },
    ar: {
      title: "إمكانية الوصول والتعددية اللغوية",
      description:
        "تباين WCAG 2.1 ومناطق البث الحي ARIA و5 طبقات لتفضيلات النظام، مقترنة بعكس RTL عبر الخصائص المنطقية في CSS والقلب الانتقائي للأيقونات ودعم 10 لغات وحماية التخطيط عند تمدّد النصوص بنسبة +35%.",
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
