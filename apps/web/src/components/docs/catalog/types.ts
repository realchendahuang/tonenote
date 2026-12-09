import type { Locale } from "@tonenote/core";
import type * as React from "react";

export type ComponentCategoryId = "core" | "form" | "overlay" | "navigation" | "data" | "blocks";

export interface ComponentCategorySpec {
  id: ComponentCategoryId;
  labelZh: string;
  labelEn: string;
}

export const COMPONENT_CATEGORIES: readonly ComponentCategorySpec[] = [
  { id: "core", labelZh: "基础与交互", labelEn: "Core & Motion" },
  { id: "form", labelZh: "表单输入", labelEn: "Forms" },
  { id: "overlay", labelZh: "浮层与弹窗", labelEn: "Overlays" },
  { id: "navigation", labelZh: "导航与布局", labelEn: "Navigation & Layout" },
  { id: "data", labelZh: "数据与反馈", labelEn: "Data & Feedback" },
  { id: "blocks", labelZh: "AI 与区块", labelEn: "AI & Blocks" },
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
