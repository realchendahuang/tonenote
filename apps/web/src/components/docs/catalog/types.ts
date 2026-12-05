import type { Locale } from "@tonenote/core";
import type * as React from "react";

export type ComponentCategoryId =
  | "core"
  | "form"
  | "overlay"
  | "navigation"
  | "feedback"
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
  { id: "core", labelZh: "基础原语", labelEn: "Core" },
  { id: "form", labelZh: "表单输入", labelEn: "Forms" },
  { id: "overlay", labelZh: "浮层弹层", labelEn: "Overlays" },
  { id: "navigation", labelZh: "导航布局", labelEn: "Navigation" },
  { id: "feedback", labelZh: "反馈状态", labelEn: "Feedback" },
  { id: "data", labelZh: "数据与图表", labelEn: "Data & Charts" },
  { id: "ai", labelZh: "AI 套件", labelEn: "AI Suite" },
  { id: "fluid", labelZh: "流体与玻璃", labelEn: "Glass & Fluid" },
  { id: "mobile", labelZh: "移动与桌面", labelEn: "Mobile & Desktop" },
  { id: "editorial", labelZh: "门户编辑", labelEn: "Editorial" },
  { id: "blocks", labelZh: "业务区块", labelEn: "Blocks" },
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
