import type { Locale } from "@tonenote/core";

export const GALLERY_COPY = {
  zh: {
    actions: {
      copy: "复制",
      copied: "已复制",
    },
    notFound: {
      eyebrow: "404",
      title: "页面不存在",
      cta: "回首页",
      ctaThemes: "浏览组件",
    },
  },
  en: {
    actions: {
      copy: "Copy",
      copied: "Copied",
    },
    notFound: {
      eyebrow: "404",
      title: "Page not found",
      cta: "Home",
      ctaThemes: "Components",
    },
  },
} satisfies Record<Locale, unknown>;

export function getGalleryCopy(locale: Locale) {
  return GALLERY_COPY[locale];
}
