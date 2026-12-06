import type { Locale } from "@tonenote/core";
import type * as React from "react";

export type ComponentCategoryId =
  | "core"
  | "form"
  | "overlay"
  | "navigation"
  | "feedback"
  | "patterns"
  | "data"
  | "ai"
  | "fluid"
  | "mobile"
  | "editorial"
  | "blocks";

export interface ComponentCategorySpec {
  id: ComponentCategoryId;
  labelZh: string;
  labelEn: string;
}

export const COMPONENT_CATEGORIES: readonly ComponentCategorySpec[] = [
  { id: "core", labelZh: "基础组件", labelEn: "Core" },
  { id: "form", labelZh: "表单", labelEn: "Forms" },
  { id: "overlay", labelZh: "弹窗与浮层", labelEn: "Overlays" },
  { id: "navigation", labelZh: "导航", labelEn: "Navigation" },
  { id: "feedback", labelZh: "提示与状态", labelEn: "Feedback" },
  { id: "patterns", labelZh: "SaaS 业务套件", labelEn: "SaaS Patterns" },
  { id: "data", labelZh: "数据与图表", labelEn: "Data & Charts" },
  { id: "ai", labelZh: "AI", labelEn: "AI" },
  { id: "fluid", labelZh: "玻璃与动效", labelEn: "Glass & Motion" },
  { id: "mobile", labelZh: "移动端与桌面", labelEn: "Mobile & Desktop" },
  { id: "editorial", labelZh: "页面模块", labelEn: "Layout" },
  { id: "blocks", labelZh: "完整区块", labelEn: "Blocks" },
] as const;

export interface ComponentPropRow {
  name: string;
  type: string;
  defaultValue?: string;
  descriptionZh: string;
  descriptionEn: string;
}

export interface ComponentDocEntry {
  slug: string;
  name: string;
  nameZh: string;
  exportName: string;
  category: ComponentCategoryId;
  registryItem: string;
  keywords: readonly string[];
  /** Use full-width stretch alignment on the preview stage for wide layouts/blocks. */
  wideStage?: boolean;
  code: string;
  props: readonly ComponentPropRow[];
  renderDemo: (locale: Locale) => React.ReactNode;
  renderThumbnail?: (locale: Locale) => React.ReactNode;
}

export function matchesComponentQuery(entry: ComponentDocEntry, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  if (entry.name.toLowerCase().includes(q)) return true;
  if (entry.nameZh.toLowerCase().includes(q)) return true;
  if (entry.slug.toLowerCase().includes(q)) return true;
  if (entry.exportName.toLowerCase().includes(q)) return true;
  return entry.keywords.some((kw) => kw.toLowerCase().includes(q));
}
