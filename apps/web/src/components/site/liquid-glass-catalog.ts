import type { Locale } from "@tonenote/core";

export interface LiquidShowcaseMeta {
  /** Component slug matching Tone UI `/components/$slug` routes. */
  slug: string;
  /** Editorial display title. */
  title: Record<Locale, string>;
  /** Span full 2-column width on the component index showcase grid. */
  wide?: boolean;
}

export const LIQUID_GLASS_SHOWCASE: readonly LiquidShowcaseMeta[] = [
  { slug: "button", title: { zh: "Button 按钮", en: "Button" }, wide: true },
  { slug: "liquid-action-button", title: { zh: "Action Button 液态按钮", en: "Action Button" } },
  { slug: "tabs", title: { zh: "Tabs 标签页", en: "Tabs" } },
  { slug: "slide-to-confirm", title: { zh: "Slide to Confirm 滑动确认", en: "Slide to Confirm" } },
  { slug: "slider", title: { zh: "Slider 滑块", en: "Slider" } },
  { slug: "card", title: { zh: "Card 玻璃卡片", en: "Card" }, wide: true },
  { slug: "switch", title: { zh: "Switch 开关", en: "Switch" } },
  { slug: "checkbox", title: { zh: "Checkbox 复选框", en: "Checkbox" } },
  { slug: "select", title: { zh: "Select 选择器", en: "Select" } },
  { slug: "button-group", title: { zh: "Button Group 按钮组", en: "Button Group" } },
  { slug: "dialog", title: { zh: "Dialog 对话框", en: "Dialog" } },
  { slug: "toaster", title: { zh: "Toaster 吐司通知", en: "Toast" } },
  { slug: "input", title: { zh: "Input 输入框", en: "Input" } },
  { slug: "accordion", title: { zh: "Accordion 手风琴", en: "Accordion" } },
  { slug: "popover", title: { zh: "Popover 气泡浮层", en: "Popover" } },
  { slug: "dropdown-menu", title: { zh: "Dropdown Menu 下拉菜单", en: "Dropdown Menu" } },
];
