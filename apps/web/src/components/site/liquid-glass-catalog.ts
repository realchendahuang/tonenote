import type { Locale } from "@tonenote/core";

export interface LiquidShowcaseMeta {
  /** Component slug matching Tone UI `/components/$slug` routes. */
  slug: string;
  /** Clean localized title. */
  title: Record<Locale, string>;
  /** Optional wide flag kept for backward compatibility. */
  wide?: boolean;
}

/**
 * Curated high-frequency core components displayed in the top navigation menu
 * and the component documentation sidebar.
 */
export const LIQUID_GLASS_SHOWCASE: readonly LiquidShowcaseMeta[] = [
  { slug: "button", title: { zh: "按钮", en: "Button" }, wide: true },
  { slug: "card", title: { zh: "卡片", en: "Card" }, wide: true },
  { slug: "input", title: { zh: "输入框", en: "Input" } },
  { slug: "select", title: { zh: "选择器", en: "Select" } },
  { slug: "dialog", title: { zh: "对话框", en: "Dialog" } },
  { slug: "tabs", title: { zh: "标签页", en: "Tabs" } },
  { slug: "switch", title: { zh: "开关", en: "Switch" } },
  { slug: "checkbox", title: { zh: "复选框", en: "Checkbox" } },
  { slug: "slider", title: { zh: "滑块", en: "Slider" } },
  { slug: "toaster", title: { zh: "吐司通知", en: "Toast" } },
  { slug: "dropdown-menu", title: { zh: "下拉菜单", en: "Dropdown Menu" } },
  { slug: "popover", title: { zh: "气泡浮层", en: "Popover" } },
  { slug: "accordion", title: { zh: "手风琴", en: "Accordion" } },
  { slug: "button-group", title: { zh: "按钮组", en: "Button Group" } },
  { slug: "liquid-action-button", title: { zh: "状态按钮", en: "Action Button" } },
  { slug: "slide-to-confirm", title: { zh: "滑动确认", en: "Slide to Confirm" } },
];
