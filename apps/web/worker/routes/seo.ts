import {
  blendHexColors,
  computeWcagContrast,
  normalizeHexOrNull,
  pickReadableForeground,
  type SystemManifestIndexEntry,
} from "@tonenote/core";
import { tonenoteManifestIndex } from "@tonenote/core/manifests";
import { Hono } from "hono";
import {
  baseHeaders,
  buildEtag,
  checkNotModified,
  findSystem,
  getSystemCluster,
  META_CACHE_CONTROL,
  OG_CACHE_CONTROL,
  resolveAllowedOrigin,
  securityHeaders,
  type Bindings,
} from "../lib/shared.ts";

const SHOWCASE_SCENE_IDS = [
  "landing",
  "workspace",
  "content-or-chat",
  "auth-and-settings",
  "issues",
  "docs",
  "mobile",
] as const;

const SHOWCASE_SCENE_ID_SET = new Set<string>(SHOWCASE_SCENE_IDS);

export interface PageMeta {
  status: 200 | 404;
  robots: string;
  htmlLang: string;
  ogLocale: string;
  title: string;
  description: string;
  canonicalUrl: string;
  zhAlternateUrl: string;
  enAlternateUrl: string;
  ogImageUrl: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function truncateText(text: string, maxChars: number): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxChars) return trimmed;
  return `${trimmed.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
}

function wrapTextLines(text: string, maxLineChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxLineChars || !current) {
      current = next;
    } else {
      lines.push(current);
      if (lines.length >= maxLines) break;
      current = word;
    }
  }
  if (lines.length < maxLines && current) {
    lines.push(current);
  }
  if (lines.length === maxLines) {
    const joined = lines.join(" ");
    if (joined.length < text.trim().length) {
      lines[maxLines - 1] = truncateText(lines[maxLines - 1], maxLineChars);
    }
  }
  return lines;
}

function colorSaturationScore(hex: string): number {
  const normalized = normalizeHexOrNull(hex);
  if (!normalized) return 0;
  const r = parseInt(normalized.slice(1, 3), 16);
  const g = parseInt(normalized.slice(3, 5), 16);
  const b = parseInt(normalized.slice(5, 7), 16);
  return Math.max(r, g, b) - Math.min(r, g, b);
}

function renderSystemOgSvg(system: SystemManifestIndexEntry): string {
  const isDark = system.defaultMode === "dark";
  const normalizedSwatches = system.swatches
    .map((sw) => ({
      label: sw.label,
      hex: normalizeHexOrNull(sw.hex) ?? (isDark ? "#18181b" : "#f4f4f5"),
    }))
    .slice(0, 5);

  const fallbackBg = isDark ? "#09090b" : "#ffffff";
  let canvasBg = fallbackBg;
  for (const sw of normalizedSwatches) {
    const contrast = isDark
      ? computeWcagContrast("#fafafa", sw.hex).ratio
      : computeWcagContrast("#09090b", sw.hex).ratio;
    if (contrast >= 8.5) {
      canvasBg = sw.hex;
      break;
    }
  }

  const mostVivid =
    [...normalizedSwatches].sort(
      (a, b) => colorSaturationScore(b.hex) - colorSaturationScore(a.hex)
    )[0]?.hex ?? (isDark ? "#4099ff" : "#0b7fff");
  const accentHex =
    colorSaturationScore(mostVivid) >= 24 ? mostVivid : isDark ? "#4099ff" : "#0b7fff";

  const inkHex = pickReadableForeground(canvasBg, "#fafafa", "#09090b");
  const mutedInkHex = blendHexColors(inkHex, canvasBg, 0.36);
  const subtleSurface = blendHexColors(canvasBg, inkHex, isDark ? 0.07 : 0.04);
  const borderColor = blendHexColors(canvasBg, inkHex, isDark ? 0.16 : 0.12);
  const badgeBg = blendHexColors(canvasBg, inkHex, isDark ? 0.11 : 0.06);

  const cluster = getSystemCluster(system);
  const kindLabel = system.kind === "theme" ? "Style Theme" : "Brand Reference";
  const taxonomyLabel = cluster ?? system.category;
  const polarityLabel = isDark ? "Dark-first" : "Light-first";

  const enName = truncateText(system.name.en, 34);
  const zhName =
    system.name.zh.trim() !== system.name.en.trim() ? truncateText(system.name.zh, 30) : "";
  const titleFontSize = enName.length > 24 ? 50 : enName.length > 16 ? 58 : 66;
  const taglineLines = wrapTextLines(system.tagline.en, 62, 2);

  const swatchCount = Math.max(1, normalizedSwatches.length);
  const stripWidth = 1072;
  const gap = 16;
  const cardWidth = Math.floor((stripWidth - gap * (swatchCount - 1)) / swatchCount);
  const swatchCards = normalizedSwatches
    .map((sw, idx) => {
      const x = 64 + idx * (cardWidth + gap);
      const swText = pickReadableForeground(sw.hex, "#fafafa", "#09090b");
      const label = escapeXml(truncateText(sw.label, 18));
      const hexUpper = escapeXml(sw.hex.toUpperCase());
      return `    <g transform="translate(${x}, 418)">
      <rect width="${cardWidth}" height="122" rx="14" fill="${subtleSurface}" stroke="${borderColor}" stroke-width="1.2" />
      <rect x="8" y="8" width="${cardWidth - 16}" height="64" rx="10" fill="${escapeXml(sw.hex)}" stroke="${borderColor}" stroke-opacity="0.45" stroke-width="1" />
      <text x="16" y="46" font-family="'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="600" fill="${escapeXml(swText)}" opacity="0.92">${hexUpper}</text>
      <text x="14" y="96" font-family="'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="14" font-weight="600" fill="${escapeXml(inkHex)}">${label}</text>
      <text x="14" y="112" font-family="'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="${escapeXml(mutedInkHex)}">${hexUpper}</text>
    </g>`;
    })
    .join("\n");

  const taglineSvg = taglineLines
    .map(
      (line, idx) =>
        `  <text x="64" y="${(zhName ? 326 : 292) + idx * 34}" font-family="'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="23" font-weight="400" fill="${escapeXml(mutedInkHex)}">${escapeXml(line)}</text>`
    )
    .join("\n");

  const zhSvg = zhName
    ? `  <text x="64" y="280" font-family="'PingFang SC', 'Noto Sans SC', 'Geist', sans-serif" font-size="28" font-weight="500" fill="${escapeXml(mutedInkHex)}">${escapeXml(zhName)}</text>`
    : "";

  const routeSegment = system.kind === "theme" ? "themes" : "brands";

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${escapeXml(system.name.en)} — Tone UI">
  <defs>
    <radialGradient id="tn-aura" cx="88%" cy="14%" r="58%">
      <stop offset="0%" stop-color="${escapeXml(accentHex)}" stop-opacity="${isDark ? "0.28" : "0.16"}" />
      <stop offset="100%" stop-color="${escapeXml(accentHex)}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="tn-top-line" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${escapeXml(accentHex)}" stop-opacity="0.9" />
      <stop offset="50%" stop-color="${escapeXml(accentHex)}" stop-opacity="0.25" />
      <stop offset="100%" stop-color="${escapeXml(accentHex)}" stop-opacity="0" />
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="${escapeXml(canvasBg)}" />
  <rect width="1200" height="630" fill="url(#tn-aura)" />
  <rect x="20" y="20" width="1160" height="590" rx="24" fill="none" stroke="${escapeXml(borderColor)}" stroke-width="1.2" />
  <rect x="20" y="20" width="1160" height="4" rx="2" fill="url(#tn-top-line)" />

  <!-- Top Brand & Metadata Bar -->
  <g transform="translate(64, 58)">
    <rect width="140" height="36" rx="18" fill="${escapeXml(badgeBg)}" stroke="${escapeXml(borderColor)}" stroke-width="1" />
    <circle cx="20" cy="18" r="5" fill="${escapeXml(accentHex)}" />
    <text x="35" y="23" font-family="'Geist', -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif" font-size="14" font-weight="600" fill="${escapeXml(inkHex)}">Tone UI</text>
  </g>

  <g transform="translate(620, 58)" text-anchor="end">
    <text x="516" y="23" font-family="'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="14" font-weight="600" fill="${escapeXml(mutedInkHex)}">${escapeXml(system.id)}  ·  ${escapeXml(kindLabel)}  ·  ${escapeXml(taxonomyLabel)}  ·  ${escapeXml(polarityLabel)}</text>
  </g>

  <!-- Hero Title & Tagline -->
  <text x="64" y="226" font-family="'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="${titleFontSize}" font-weight="700" letter-spacing="-0.03em" fill="${escapeXml(inkHex)}">${escapeXml(enName)}</text>
${zhSvg}
${taglineSvg}

  <!-- Palette Swatch Strip -->
${swatchCards}

  <!-- Footer -->
  <line x1="64" y1="564" x2="1136" y2="564" stroke="${escapeXml(borderColor)}" stroke-width="1" />
  <text x="64" y="592" font-family="'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="14" fill="${escapeXml(mutedInkHex)}">tonenote.chendahuang.com/${escapeXml(routeSegment)}/${escapeXml(system.slug)}</text>
  <text x="1136" y="592" text-anchor="end" font-family="'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" fill="${escapeXml(mutedInkHex)}">SKILL.md · DESIGN.md · tokens.css · shadcn v3 · SwiftUI / Compose / WXSS</text>
</svg>
`;
}

export function resolvePageMeta(url: URL): PageMeta {
  const seoOrigin = resolveAllowedOrigin(url);
  const defaultOgImageUrl = `${seoOrigin}/og-image.png`;
  const queryLang = url.searchParams.get("lang");
  const prefixMatch = url.pathname.match(/^\/(zh|en)(?=\/|$)/);
  const locale: "zh" | "en" =
    queryLang === "en" || queryLang === "zh" ? queryLang : prefixMatch?.[1] === "en" ? "en" : "zh";
  const htmlLang = locale === "en" ? "en" : "zh-CN";
  const ogLocale = locale === "en" ? "en_US" : "zh_CN";
  const strippedRaw = url.pathname.replace(/^\/(zh|en)(?=\/|$)/, "") || "/";
  const normalizedSection = strippedRaw.replace(/\/+$/, "") || "/";

  const detailMatch = normalizedSection.match(
    /^\/(brands|themes)\/([^/]+)(?:\/preview\/([^/]+))?$/
  );
  if (detailMatch) {
    const routeSegment = detailMatch[1] as "brands" | "themes";
    const expectedKind = routeSegment === "themes" ? "theme" : "brand";
    const slug = detailMatch[2];
    const previewScene = detailMatch[3];
    const system = findSystem(slug);
    const validPreviewScene =
      !previewScene || Boolean(system?.scenes.some((scene) => scene.id === previewScene));
    if (system && system.kind === expectedKind && validPreviewScene) {
      const zhAlternateUrl = `${seoOrigin}/zh/${routeSegment}/${system.slug}`;
      const enAlternateUrl = `${seoOrigin}/en/${routeSegment}/${system.slug}`;
      return {
        status: 200,
        robots: "index,follow",
        htmlLang,
        ogLocale,
        title: locale === "en" ? `${system.name.en} — Tone UI` : `${system.name.zh} ｜ Tone UI`,
        description:
          locale === "en"
            ? `${system.tagline.en} — ${system.tagline.zh}`
            : `${system.tagline.zh} — ${system.tagline.en}`,
        canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
        zhAlternateUrl,
        enAlternateUrl,
        ogImageUrl: `${seoOrigin}/og/${system.slug}.svg`,
      };
    }

    const zhAlternateUrl = `${seoOrigin}/zh`;
    const enAlternateUrl = `${seoOrigin}/en`;
    return {
      status: 404,
      robots: "noindex,nofollow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "404 — Tone UI" : "404 ｜ Tone UI",
      description:
        locale === "en" ? "The requested page could not be found." : "您访问的页面不存在。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: defaultOgImageUrl,
    };
  }

  if (normalizedSection === "/foundations") {
    const zhAlternateUrl = `${seoOrigin}/zh/foundations`;
    const enAlternateUrl = `${seoOrigin}/en/foundations`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "Foundations — Tone UI" : "基础规范 ｜ Tone UI",
      description:
        locale === "en"
          ? "Tone UI L0 foundations: 14-step Zinc ladder, Geist Variable + Tone CJK Sans typography, neutral Liquid Glass, concentric radii & spring physics."
          : "Tone UI L0 基础规范：14 阶 Zinc 中性色、Geist + CJK 字阶、中性液态玻璃、同心圆角与弹簧动效。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: `${seoOrigin}/og/tone.svg`,
    };
  }

  if (normalizedSection === "/components") {
    const zhAlternateUrl = `${seoOrigin}/zh/components`;
    const enAlternateUrl = `${seoOrigin}/en/components`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "Components — Tone UI" : "组件 ｜ Tone UI",
      description:
        locale === "en"
          ? "Tone UI L1–L4 React component library built on @base-ui/react & Tailwind CSS v4 with live previews and shadcn CLI install."
          : "Tone UI L1–L4 分层组件库：基于 @base-ui/react 与 Tailwind CSS v4，支持按业务场景筛选与 shadcn CLI 安装。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: `${seoOrigin}/og/tone.svg`,
    };
  }

  const componentDetailMatch = normalizedSection.match(/^\/components\/([a-z0-9-]+)$/i);
  if (componentDetailMatch) {
    const compName = componentDetailMatch[1].toLowerCase();
    const zhAlternateUrl = `${seoOrigin}/zh/components/${compName}`;
    const enAlternateUrl = `${seoOrigin}/en/components/${compName}`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title:
        locale === "en" ? `${compName} — Components | Tone UI` : `${compName} — 组件 ｜ Tone UI`,
      description:
        locale === "en"
          ? `Live preview, install command, and Props API for Tone UI ${compName}.`
          : `Tone UI ${compName} 实时预览、安装命令与 Props API。`,
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: `${seoOrigin}/og/tone.svg`,
    };
  }

  const showcaseSceneMatch = normalizedSection.match(/^\/showcases(?:\/([a-z0-9-]+))?$/i);
  if (showcaseSceneMatch) {
    const sceneId = showcaseSceneMatch[1];
    const validScene = !sceneId || SHOWCASE_SCENE_ID_SET.has(sceneId);
    if (validScene) {
      const suffix = sceneId ? `/${sceneId}` : "";
      const zhAlternateUrl = `${seoOrigin}/zh/showcases${suffix}`;
      const enAlternateUrl = `${seoOrigin}/en/showcases${suffix}`;
      return {
        status: 200,
        robots: "index,follow",
        htmlLang,
        ogLocale,
        title:
          locale === "en"
            ? sceneId
              ? `${sceneId} Example — Tone UI`
              : "Examples — Tone UI"
            : sceneId
              ? `${sceneId} 示例 ｜ Tone UI`
              : "示例 ｜ Tone UI",
        description:
          locale === "en"
            ? "7 interactive Tone UI page examples across desktop and mobile."
            : "Tone UI 7 个桌面与移动端页面示例。",
        canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
        zhAlternateUrl,
        enAlternateUrl,
        ogImageUrl: `${seoOrigin}/og/tone.svg`,
      };
    }
  }

  if (normalizedSection === "/examples" || /^\/examples\/[^/]+$/.test(normalizedSection)) {
    const zhAlternateUrl = `${seoOrigin}/zh/showcases`;
    const enAlternateUrl = `${seoOrigin}/en/showcases`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "Examples — Tone UI" : "示例 ｜ Tone UI",
      description:
        locale === "en"
          ? "Interactive Tone UI page examples across viewports."
          : "Tone UI 交互页面示例。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: `${seoOrigin}/og/tone.svg`,
    };
  }

  if (normalizedSection === "/brands") {
    const zhAlternateUrl = `${seoOrigin}/zh/brands`;
    const enAlternateUrl = `${seoOrigin}/en/brands`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "Brand References — Tone UI" : "品牌参考 ｜ Tone UI",
      description:
        locale === "en"
          ? "Tone UI component library and design system references."
          : "Tone UI 组件库与设计系统参考。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: defaultOgImageUrl,
    };
  }

  if (normalizedSection === "/themes") {
    const zhAlternateUrl = `${seoOrigin}/zh/themes`;
    const enAlternateUrl = `${seoOrigin}/en/themes`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "Style Themes — Tone UI" : "风格主题 ｜ Tone UI",
      description:
        locale === "en"
          ? "Tone UI style themes and design token packs."
          : "Tone UI 风格主题与设计 Token 包。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: defaultOgImageUrl,
    };
  }

  if (normalizedSection === "/about") {
    const zhAlternateUrl = `${seoOrigin}/zh/about`;
    const enAlternateUrl = `${seoOrigin}/en/about`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "About — Tone UI" : "关于 ｜ Tone UI",
      description:
        locale === "en"
          ? "Tone UI production Web component library with iOS 26, Android & MiniProgram native token and glass material bridges."
          : "Tone UI Web 生产级组件库，配套 iOS 26 / Android / 小程序原生 Token 与玻璃材质桥接。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: `${seoOrigin}/og/tone.svg`,
    };
  }

  if (normalizedSection === "/") {
    const zhAlternateUrl = `${seoOrigin}/zh`;
    const enAlternateUrl = `${seoOrigin}/en`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: "Tone UI",
      description:
        locale === "en"
          ? "Single-standard Zinc Paper × Neutral Liquid Glass Web component library with Geist + CJK typography, shadcn CLI, Remote MCP & native token bridges."
          : "Tone UI 单一标准界面组件库：Zinc 实色纸面 × 浮空液态玻璃、Geist + CJK 排印、桌面与移动自适应，直出 shadcn CLI 与 Remote MCP。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: `${seoOrigin}/og/tone.svg`,
    };
  }

  // Any other unmatched path (e.g. /foobar, /zh/unknown) is a true HTTP 404 (no Soft 404)
  const zhAlternateUrl = `${seoOrigin}/zh`;
  const enAlternateUrl = `${seoOrigin}/en`;
  return {
    status: 404,
    robots: "noindex,nofollow",
    htmlLang,
    ogLocale,
    title: locale === "en" ? "404 — Tone UI" : "404 ｜ Tone UI",
    description:
      locale === "en" ? "The requested page could not be found." : "您访问的页面不存在。",
    canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
    zhAlternateUrl,
    enAlternateUrl,
    ogImageUrl: defaultOgImageUrl,
  };
}

function rewriteHtmlFallback(html: string, meta: PageMeta): string {
  let out = html;
  out = out.replace(/<html\b[^>]*>/i, `<html lang="${escapeXml(meta.htmlLang)}">`);
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeXml(meta.title)}</title>`);
  if (/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i.test(out)) {
    out = out.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${escapeXml(meta.robots)}" />`
    );
  } else {
    out = out.replace(
      /<\/head>/i,
      `    <meta name="robots" content="${escapeXml(meta.robots)}" />\n  </head>`
    );
  }
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/?>/i,
    `<meta name="description" content="${escapeXml(meta.description)}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeXml(meta.canonicalUrl)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeXml(meta.ogImageUrl)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeXml(meta.ogImageUrl)}" />`
  );
  return out;
}

export const seoRouter = new Hono<{ Bindings: Bindings }>();

seoRouter.get("/llms.txt", (c) => {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`llms-compact-${origin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const brandRows = tonenoteManifestIndex.systems
    .filter((s) => s.kind === "brand")
    .map(
      (s) =>
        `- **${s.name.en}** (\`${s.slug}\`, ${s.defaultMode}-first): ${s.tagline.en} — ${origin}/packs/${s.slug}/SKILL.md`
    )
    .join("\n");

  const themeRows = tonenoteManifestIndex.systems
    .filter((s) => s.kind === "theme")
    .map(
      (s) =>
        `- **${s.name.en}** (\`${s.slug}\`, ${s.defaultMode}-first): ${s.tagline.en} — ${origin}/packs/${s.slug}/SKILL.md`
    )
    .join("\n");

  const doc = `# ToneNote · 氛围手册

> Curating iconic UI aesthetics into context packs coding agents actually follow.
> 收藏顶级界面美学，写成 AI 读得懂的氛围手册。

## Discovery & Machine Endpoints
- **Remote MCP Server v3.1 (Streamable HTTP JSON-RPC 2.0 + Batch)**: ${origin}/mcp
  - Tools: \`list_design_systems\`, \`search_design_systems\`, \`recommend_design_system\`, \`audit_ui_compliance\`, \`get_system_skill\`, \`get_system_file\`, \`get_design_tokens\`, \`search_components\`, \`get_component_spec\`
  - Resources: \`tonenote://systems\`, \`tonenote://packs/{slug}/{file}\`
  - Prompts: \`apply-design-system\`, \`migrate-to-tone-ui\`, \`audit-ui-compliance\`
- **Tone UI Flagship Single Standard (\`tone\`)**: Zinc solid paper × neutral Liquid Glass (\`dispersionPx=0\`), Geist Variable + Geist Mono Variable + Tone CJK Sans, \`@base-ui/react\` + Tailwind CSS v4
  - shadcn v3 Registry: ${origin}/r/tone/registry.json · Manifest: ${origin}/r/tone/manifest.json · Compact AI Guide: ${origin}/r/tone/llms.txt
  - Native Token & Glass Bridges (iOS 26 / Android / MiniProgram): \`${origin}/r/tone/native/{ToneTokens.swift,ToneTheme.kt,tone.wxss}\`
- **Universal shadcn v3 Theme Registry (All 212 Systems)**: \`npx shadcn@latest add ${origin}/r/<slug>/theme.json\`
- **Universal Cross-Platform Native Token Bridges (All 212 Systems)**: \`${origin}/packs/<slug>/native/{Tokens.swift,Theme.kt,tokens.wxss}\`
- **Filterable Systems Catalog JSON**: ${origin}/api/systems?q=&kind=brand|theme&mode=light|dark&category=&cluster=
- **Per-System Dynamic SVG OG Cards**: \`${origin}/og/<slug>.svg\`
- **Full Expanded Index (all scene URLs)**: ${origin}/llms-full.txt
- **Per-System Files**: \`/packs/<slug>/{SKILL.md,DESIGN.md,tokens.css,tailwind-v4.css,shadcn-theme.css,tokens.json,figma-variables.json,pack.json,primitives.tsx,examples/<scene>.tsx,native/Tokens.swift,native/Theme.kt,native/tokens.wxss,bundle.zip}\`
- **CJK Mixed Typography Guardrails**: Append \`?cjk=1\` to \`SKILL.md\`, \`DESIGN.md\`, \`tokens.css\`, \`tailwind-v4.css\`, \`shadcn-theme.css\`, \`/r/<slug>/theme.json\`, or \`bundle.zip\`.

## Brand References
${brandRows}

## Style Themes
${themeRows}
`;

  return c.text(doc, 200, baseHeaders("text/plain; charset=utf-8", etag, META_CACHE_CONTROL));
});

seoRouter.get("/llms-full.txt", (c) => {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`llms-full-${origin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const systemSections = tonenoteManifestIndex.systems
    .map((s) => {
      const slug = s.slug;
      const cluster = getSystemCluster(s);
      const examples = s.scenes
        .filter((scene) => scene.id !== "primitives")
        .map((scene) => `  - ${scene.title.en}: ${origin}/packs/${slug}/${scene.file}`)
        .join("\n");
      return `## ${s.name.en} (\`${slug}\` · ${s.kind}${cluster ? ` · ${cluster}` : ""})
> ${s.tagline.en}

- Entry Skill (Read First): ${origin}/packs/${slug}/SKILL.md
- Manifest Metadata: ${origin}/packs/${slug}/pack.json
- Design Bible: ${origin}/packs/${slug}/DESIGN.md
- Design Tokens CSS: ${origin}/packs/${slug}/tokens.css
- Tailwind CSS v4 Theme: ${origin}/packs/${slug}/tailwind-v4.css
- shadcn/ui CSS Variables: ${origin}/packs/${slug}/shadcn-theme.css
- shadcn v3 Theme Registry JSON: ${origin}/r/${slug}/theme.json
- W3C DTCG 2025.10 Tokens: ${origin}/packs/${slug}/tokens.json
- Figma Variables JSON: ${origin}/packs/${slug}/figma-variables.json
- Native Token Bridges: ${slug === "tone" ? `${origin}/r/tone/native/ToneTokens.swift | ${origin}/r/tone/native/ToneTheme.kt | ${origin}/r/tone/native/tone.wxss` : `${origin}/packs/${slug}/native/Tokens.swift | ${origin}/packs/${slug}/native/Theme.kt | ${origin}/packs/${slug}/native/tokens.wxss`}
- Signature Primitives: ${origin}/packs/${slug}/primitives.tsx
- Dynamic OG Card SVG: ${origin}/og/${slug}.svg
- Full Archive ZIP: ${origin}/packs/${slug}/bundle.zip
- Scene Examples:
${examples}
- Optional CJK Mixed Typography Guardrails: append \`?cjk=1\` to SKILL.md, DESIGN.md, tokens.css, tailwind-v4.css, shadcn-theme.css, /r/${slug}/theme.json, or bundle.zip.`;
    })
    .join("\n\n");

  const doc = `# ToneNote · 氛围手册 (Full Index)

> Curating iconic UI aesthetics into context packs coding agents actually follow.
> 收藏顶级界面美学，写成 AI 读得懂的氛围手册。
> Compact Index: ${origin}/llms.txt
> Catalog JSON: ${origin}/api/systems.json
> Remote MCP v3.1 (Tools + Resources + Prompts): ${origin}/mcp

${systemSections}
`;

  return c.text(doc, 200, baseHeaders("text/plain; charset=utf-8", etag, META_CACHE_CONTROL));
});

seoRouter.get("/robots.txt", (c) => {
  const seoOrigin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`robots-${seoOrigin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const body = `User-agent: *
Allow: /

Sitemap: ${seoOrigin}/sitemap.xml
`;
  return c.text(body, 200, baseHeaders("text/plain; charset=utf-8", etag, META_CACHE_CONTROL));
});

seoRouter.get("/sitemap.xml", (c) => {
  const seoOrigin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`sitemap-${seoOrigin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const lastmod = tonenoteManifestIndex.generatedAt.slice(0, 10);

  const localizedPages: Array<{ path: string; priority: string }> = [
    { path: "", priority: "1.0" },
    { path: "/foundations", priority: "0.95" },
    { path: "/components", priority: "0.95" },
    { path: "/showcases", priority: "0.95" },
    ...SHOWCASE_SCENE_IDS.map((sceneId) => ({
      path: `/showcases/${sceneId}`,
      priority: "0.9",
    })),
    { path: "/about", priority: "0.85" },
    { path: "/brands", priority: "0.85" },
    { path: "/themes", priority: "0.85" },
    ...tonenoteManifestIndex.systems.map((s) => ({
      path: s.kind === "theme" ? `/themes/${s.slug}` : `/brands/${s.slug}`,
      priority: "0.8",
    })),
  ];

  const localizedEntries = localizedPages.flatMap(({ path, priority }) => {
    const zhHref = `${seoOrigin}/zh${path}`;
    const enHref = `${seoOrigin}/en${path}`;
    const alternates = `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhHref}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${zhHref}" />`;
    return [
      `  <url>
    <loc>${zhHref}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
${alternates}
  </url>`,
      `  <url>
    <loc>${enHref}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
${alternates}
  </url>`,
    ];
  });

  const staticEntries = [
    `  <url>
    <loc>${seoOrigin}/llms.txt</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.8</priority>
  </url>`,
    `  <url>
    <loc>${seoOrigin}/llms-full.txt</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.7</priority>
  </url>`,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...localizedEntries, ...staticEntries].join("\n")}
</urlset>
`;
  return c.text(xml, 200, baseHeaders("application/xml; charset=utf-8", etag, META_CACHE_CONTROL));
});

// Per-System Dynamic 1200x630 SVG Open Graph Card
seoRouter.get("/og/:file", (c) => {
  const file = c.req.param("file");
  if (!file.endsWith(".svg")) {
    return c.json({ error: "OG image not found", file }, 404, securityHeaders());
  }
  const slug = file.slice(0, -4);
  const system = findSystem(slug);
  if (!system) {
    return c.json({ error: "Design system OG card not found", slug }, 404, securityHeaders());
  }

  const etag = buildEtag(`og-svg-${system.slug}`);
  const notMod = checkNotModified(c, etag, OG_CACHE_CONTROL);
  if (notMod) return notMod;

  const svg = renderSystemOgSvg(system);
  return c.body(svg, 200, baseHeaders("image/svg+xml; charset=utf-8", etag, OG_CACHE_CONTROL));
});

seoRouter.all("/og/*", (c) =>
  c.json(
    { error: "OG resource not found", path: new URL(c.req.url).pathname },
    404,
    securityHeaders()
  )
);

// Missing hashed static assets must not receive an HTML SPA shell
seoRouter.all("/assets/*", (c) =>
  c.text("Asset not found", 404, {
    ...securityHeaders(),
    "Cache-Control": "no-store",
  })
);

// SPA HTML Catch-All with Edge HTMLRewriter, Real HTTP 404 on invalid routes, and Security Headers
seoRouter.get("*", async (c) => {
  if (!c.env?.ASSETS) {
    return c.text("Static ASSETS binding unavailable", 500, securityHeaders());
  }
  const url = new URL(c.req.url);
  const origin = resolveAllowedOrigin(url);
  const assetRes = await c.env.ASSETS.fetch(new Request(new URL("/", url).toString()));
  if (!assetRes.ok) {
    return assetRes;
  }

  const meta = resolvePageMeta(url);
  const headers = new Headers(assetRes.headers);
  for (const [k, v] of Object.entries(securityHeaders({ isHtml: true, origin }))) {
    headers.set(k, v);
  }
  if (meta.status === 404) {
    headers.set("Cache-Control", "no-store");
  }

  if (typeof HTMLRewriter === "undefined") {
    const contentType = headers.get("content-type") ?? "";
    if (contentType.includes("text/html") || contentType === "") {
      const html = await assetRes.text();
      if (!headers.has("content-type")) {
        headers.set("content-type", "text/html; charset=utf-8");
      }
      return new Response(rewriteHtmlFallback(html, meta), {
        status: meta.status,
        headers,
      });
    }
    return new Response(assetRes.body, {
      status: meta.status,
      headers,
    });
  }

  const baseRes = new Response(assetRes.body, {
    status: meta.status,
    headers,
  });

  const hreflangLinks = `\n    <link rel="alternate" hreflang="zh-CN" href="${meta.zhAlternateUrl}" />\n    <link rel="alternate" hreflang="en" href="${meta.enAlternateUrl}" />\n    <link rel="alternate" hreflang="x-default" href="${meta.zhAlternateUrl}" />`;

  return new HTMLRewriter()
    .on("html", {
      element(el) {
        el.setAttribute("lang", meta.htmlLang);
      },
    })
    .on("title", {
      element(el) {
        el.setInnerContent(meta.title);
      },
    })
    .on('meta[name="robots"]', {
      element(el) {
        el.setAttribute("content", meta.robots);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute("href", meta.canonicalUrl);
        if (meta.status === 200) {
          el.after(hreflangLinks, { html: true });
        }
      },
    })
    .on('meta[property="og:locale"]', {
      element(el) {
        el.setAttribute("content", meta.ogLocale);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute("content", meta.canonicalUrl);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute("content", meta.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    .on('meta[property="og:image"]', {
      element(el) {
        el.setAttribute("content", meta.ogImageUrl);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute("content", meta.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    .on('meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute("content", meta.ogImageUrl);
      },
    })
    .transform(baseRes);
});
