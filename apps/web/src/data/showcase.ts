/* ==========================================================================
 * Tone UI · Showcase Directory
 *
 * Add a project via PR:
 *   1. Drop a 16:10 preview under `apps/web/public/showcase/` (optional `-dark.webp`).
 *   2. Append an entry to `SHOWCASE_PROJECTS` below.
 * ========================================================================== */

export interface ShowcaseLocalizedText {
  readonly zh: string;
  readonly en: string;
  readonly ja?: string;
}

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

export function buildShowcaseMailtoHref(locale: "zh" | "en" | "ja"): string {
  const subject =
    locale === "zh"
      ? "[Tone UI 作品展投稿] 项目名称"
      : locale === "ja"
        ? "[Tone UI ショーケース応募] プロジェクト名"
        : "[Tone UI Showcase] Project Name";
  const body =
    locale === "zh"
      ? "项目名称：\n在线地址：\n一句话简介：\n（可附 16:10 截图）"
      : "Project Name:\nLive URL:\nOne-line summary:\n(Attach a 16:10 screenshot if available)";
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
      zh: "陈大黄",
      en: "Chen Dahuang",
      ja: "陳大黄",
    },
    url: "https://chendahuang.com",
    displayDomain: "chendahuang.com",
    summary: {
      zh: "个人作品与内容陈列站",
      en: "Personal portfolio & essays",
      ja: "ポートフォリオ・ブログ",
    },
    preview: {
      light: "/showcase/chendahuang-light.webp",
      dark: "/showcase/chendahuang-dark.webp",
      alt: {
        zh: "陈大黄个人主页预览（chendahuang.com）",
        en: "Preview of chendahuang.com",
        ja: "chendahuang.com のプレビュー",
      },
    },
    addedAt: "2026-12-16",
  },
  {
    slug: "mori",
    name: {
      zh: "Mori",
      en: "Mori",
      ja: "Mori",
    },
    url: "https://github.com/lmy414/mori",
    displayDomain: "github.com/lmy414/mori",
    summary: {
      zh: "侧栏与设置由 Tone UI 构建的 AI 浏览器工作区",
      en: "AI browser workspace with a Tone UI sidebar",
      ja: "Tone UI 製サイドバーを備えた AI ブラウザワークスペース",
    },
    preview: {
      light: "/showcase/mori.webp",
      alt: {
        zh: "Mori 侧栏预览：左侧浅色空状态，右侧深色对话与工具步骤",
        en: "Preview of Mori: a light empty state and a dark conversation with tool steps",
        ja: "Mori サイドバーのプレビュー：ライトの空状態とダークの会話・ツールステップ",
      },
    },
    addedAt: "2026-12-16",
  },
];
