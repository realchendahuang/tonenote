import type { Locale } from "@tonenote/core";

export interface ManifestPropLocalizedDesc {
  readonly zh: string;
  readonly "zh-tw": string;
}

/**
 * Localized descriptions for shared & high-frequency manifest.json prop docstrings.
 * Keys match the exact English string emitted in `/r/tone/manifest.json` so component
 * pages inherit crisp Chinese descriptions without duplicating `props` arrays.
 */
const MANIFEST_PROP_DESCRIPTIONS: Readonly<Record<string, ManifestPropLocalizedDesc>> = {
  "Play opt-in micro-acoustic cue when `ToneSoundProvider` is enabled.": {
    zh: "在启用 `ToneSoundProvider` 时播放可选的微声效提示。",
    "zh-tw": "在啟用 `ToneSoundProvider` 時播放可選的微聲效提示。",
  },
  "Optional key that animates label transitions with `ToneGlassSwap`.": {
    zh: "可选键值，用于配合 `ToneGlassSwap` 驱动文案切换动画。",
    "zh-tw": "可選鍵值，用於搭配 `ToneGlassSwap` 驅動文案切換動畫。",
  },
  'Render a custom host element (e.g. `<a href="...">`, router `<Link>`, or `(props, state) => ReactElement`).':
    {
      zh: '自定义渲染宿主元素（如 `<a href="...">`、路由 `<Link>` 或 `(props, state) => ReactElement`）。',
      "zh-tw":
        '自訂渲染宿主元素（如 `<a href="...">`、路由 `<Link>` 或 `(props, state) => ReactElement`）。',
    },
  "Native HTML size attribute forwarded to the underlying input.": {
    zh: "透传至底层输入框的原生 HTML `size` 属性。",
    "zh-tw": "透傳至底層輸入框的原生 HTML `size` 屬性。",
  },
  "Leading prefix slot inside the input container.": {
    zh: "输入框容器内的前置插槽。",
    "zh-tw": "輸入框容器內的前置插槽。",
  },
  "Trailing element or adornment inside the control.": {
    zh: "控件内部的后置元素或装饰插槽。",
    "zh-tw": "控制項內部的後置元素或裝飾插槽。",
  },
  "Trailing suffix slot inside the input container.": {
    zh: "输入框容器内的后置插槽。",
    "zh-tw": "輸入框容器內的後置插槽。",
  },
  "Callback invoked when the clear button is triggered.": {
    zh: "点击清除按钮时触发的回调。",
    "zh-tw": "點擊清除按鈕時觸發的回呼。",
  },
  "Validation error message or invalid boolean state.": {
    zh: "校验错误提示文案或无效态布尔值。",
    "zh-tw": "驗證錯誤提示文案或無效態布林值。",
  },
  'Display language locale ("zh" | "en").': {
    zh: '界面显示语言（`"zh" | "en"`）。',
    "zh-tw": '介面顯示語言（`"zh" | "en"`）。',
  },
  "Initial uncontrolled value.": {
    zh: "非受控模式下的初始值。",
    "zh-tw": "非受控模式下的初始值。",
  },
  "Callback invoked with the next selected value.": {
    zh: "选中值变化时触发的回调。",
    "zh-tw": "選取值變更時觸發的回呼。",
  },
  "Placeholder text shown when the input is empty.": {
    zh: "输入为空时显示的占位提示文案。",
    "zh-tw": "輸入為空時顯示的佔位提示文案。",
  },
  "Disables interaction and applies non-interactive styling.": {
    zh: "禁用交互并应用禁用态样式。",
    "zh-tw": "停用互動並套用停用態樣式。",
  },
  "Accessible aria-label string for assistive technologies.": {
    zh: "供辅助技术读取的无障碍 `aria-label` 文案。",
    "zh-tw": "供輔助技術讀取的無障礙 `aria-label` 文案。",
  },
  "Automatically adapts the popup into a bottom sheet on mobile viewports.": {
    zh: "在移动端视口自动将浮层转换为底部抽屉。",
    "zh-tw": "在行動裝置視窗自動將浮層轉換為底部抽屜。",
  },
  "Header title displayed when rendered as a mobile bottom sheet.": {
    zh: "渲染为移动端底部抽屉时显示的标题。",
    "zh-tw": "渲染為行動裝置底部抽屜時顯示的標題。",
  },
  "Forces bottom sheet presentation regardless of viewport width.": {
    zh: "忽略视口宽度，强制以底部抽屉形态展示。",
    "zh-tw": "忽略視窗寬度，強制以底部抽屜形態顯示。",
  },
  "Unique HTML id attribute for accessibility and label binding.": {
    zh: "用于无障碍与标签关联的唯一 HTML `id` 属性。",
    "zh-tw": "用於無障礙與標籤關聯的唯一 HTML `id` 屬性。",
  },
  "Form field name attribute submitted with form data.": {
    zh: "随表单提交的字段 `name` 属性。",
    "zh-tw": "隨表單送出的欄位 `name` 屬性。",
  },
  "Marks the field as required for form validation.": {
    zh: "将该字段标记为表单必填项。",
    "zh-tw": "將該欄位標記為表單必填項。",
  },
  "ARIA invalid state propagated to assistive technologies.": {
    zh: "向辅助技术传递的 `aria-invalid` 校验状态。",
    "zh-tw": "向輔助技術傳遞的 `aria-invalid` 驗證狀態。",
  },
  "ID reference(s) describing this control for screen readers.": {
    zh: "指向描述该控件说明文字的元素 `id` 引用。",
    "zh-tw": "指向描述該控制項說明文字的元素 `id` 引用。",
  },
  "Optional extra CSS classes merged last via toneCn.": {
    zh: "可选扩展 CSS 类名，最后通过 `toneCn` 合并。",
    "zh-tw": "可選擴充 CSS 類別名稱，最後透過 `toneCn` 合併。",
  },
  "Callback invoked when open state changes.": {
    zh: "展开/收起状态变化时触发的回调。",
    "zh-tw": "開啟/收合狀態變更時觸發的回呼。",
  },
  "Child elements or render content.": {
    zh: "子元素或渲染内容。",
    "zh-tw": "子元素或渲染內容。",
  },
  "Custom footer slot content (e.g. dialog actions).": {
    zh: "自定义底部插槽内容（如对话框操作按钮）。",
    "zh-tw": "自訂底部插槽內容（如對話框操作按鈕）。",
  },
  "Maximum container width preset.": {
    zh: "容器最大宽度预设。",
    "zh-tw": "容器最大寬度預設值。",
  },
  "Automatically morph into a bottom `ToneSheet` on mobile `< 768px` viewports.": {
    zh: "在 `< 768px` 移动端视口自动转为底部 `ToneSheet`。",
    "zh-tw": "在 `< 768px` 行動裝置視窗自動轉為底部 `ToneSheet`。",
  },
  "WAI-ARIA role attribute.": {
    zh: "WAI-ARIA `role` 语义角色属性。",
    "zh-tw": "WAI-ARIA `role` 語意角色屬性。",
  },
  "Closes the modal when clicking the backdrop.": {
    zh: "点击遮罩背景时关闭弹窗。",
    "zh-tw": "點擊遮罩背景時關閉彈窗。",
  },
  "Closes the overlay when pressing Escape.": {
    zh: "按下 `Escape` 键时关闭浮层。",
    "zh-tw": "按下 `Escape` 鍵時關閉浮層。",
  },
  "Forwarded React ref to the underlying DOM node.": {
    zh: "透传至底层 DOM 节点的 React `ref`。",
    "zh-tw": "透傳至底層 DOM 節點的 React `ref`。",
  },
  "Controlled active value.": {
    zh: "受控模式下的当前激活值。",
    "zh-tw": "受控模式下的目前啟用值。",
  },
  "Callback invoked when the value changes.": {
    zh: "值发生变化时触发的回调。",
    "zh-tw": "值發生變更時觸發的回呼。",
  },
  "Enables opt-in Web Audio tactile micro-acoustic feedback when audio is active.": {
    zh: "在音频开启时启用可选的 Web Audio 触感微声效反馈。",
    "zh-tw": "在音訊開啟時啟用可選的 Web Audio 觸感微聲效回饋。",
  },
  "Optional CSS classes applied to the outermost wrapper element.": {
    zh: "作用于最外层包裹元素的可选 CSS 类名。",
    "zh-tw": "套用於最外層包裹元素的可選 CSS 類別名稱。",
  },
  "Initial uncontrolled checked state.": {
    zh: "非受控模式下的初始勾选状态。",
    "zh-tw": "非受控模式下的初始勾選狀態。",
  },
  "Callback invoked when checked state toggles.": {
    zh: "勾选或开关状态切换时触发的回调。",
    "zh-tw": "勾選或開關狀態切換時觸發的回呼。",
  },
  "Concise supporting description text.": {
    zh: "简明辅助说明文案。",
    "zh-tw": "簡明輔助說明文案。",
  },
  "Semantic color tone (neutral, accent, info, success, warning, destructive, ai).": {
    zh: "语义色调（`neutral`、`accent`、`info`、`success`、`warning`、`destructive`、`ai`）。",
    "zh-tw": "語意色調（`neutral`、`accent`、`info`、`success`、`warning`、`destructive`、`ai`）。",
  },
  "Enables subtle vibration feedback on supported touch devices.": {
    zh: "在支持的触控设备上启用轻量震动反馈。",
    "zh-tw": "在支援的觸控裝置上啟用輕量震動回饋。",
  },
  'Physical checkbox size (`"sm"` 14px, `"md"` 16px default, `"lg"` 20px).': {
    zh: '复选框物理尺寸（`"sm"` 14px、`"md"` 16px 默认、`"lg"` 20px）。',
    "zh-tw": '核取方塊物理尺寸（`"sm"` 14px、`"md"` 16px 預設、`"lg"` 20px）。',
  },
  "Minimum numeric or date boundary.": {
    zh: "允许的最小数值或日期边界。",
    "zh-tw": "允許的最小數值或日期邊界。",
  },
  "Maximum numeric or date boundary.": {
    zh: "允许的最大数值或日期边界。",
    "zh-tw": "允許的最大數值或日期邊界。",
  },
  "Numeric increment step.": {
    zh: "数值增减步长。",
    "zh-tw": "數值增減步長。",
  },
  "Track length in vertical orientation (px or CSS length, default `168`).": {
    zh: "垂直方向下的轨道长度（像素或 CSS 长度，默认 `168`）。",
    "zh-tw": "垂直方向下的軌道長度（像素或 CSS 長度，預設 `168`）。",
  },
  "Accessible visible label text or element.": {
    zh: "可见的无障碍标签文案或元素。",
    "zh-tw": "可見的無障礙標籤文案或元素。",
  },
  "Show a floating value bubble above the active thumb(s) while dragging (default `true`).": {
    zh: "拖拽时在滑块手柄上方显示浮动数值气泡（默认 `true`）。",
    "zh-tw": "拖曳時在滑桿手把上方顯示浮動數值氣泡（預設 `true`）。",
  },
  "Cross-axis alignment relative to the anchor or container.": {
    zh: "相对于锚点或容器的交叉轴对齐方式。",
    "zh-tw": "相對於錨點或容器的交叉軸對齊方式。",
  },
  "Preferred popup placement side relative to its trigger.": {
    zh: "浮层相对于触发器的优先弹出方向。",
    "zh-tw": "浮層相對於觸發器的優先彈出方向。",
  },
  "Controlled open state.": {
    zh: "受控模式下的展开状态。",
    "zh-tw": "受控模式下的開啟狀態。",
  },
  "Initial uncontrolled open state.": {
    zh: "非受控模式下的初始展开状态。",
    "zh-tw": "非受控模式下的初始開啟狀態。",
  },
  "Primary heading or dialog/card title.": {
    zh: "主标题或对话框/卡片标题。",
    "zh-tw": "主標題或對話框/卡片標題。",
  },
  "Pixel gap between the anchor element and floating popup.": {
    zh: "锚点元素与浮层之间的像素间距。",
    "zh-tw": "錨點元素與浮層之間的像素間距。",
  },
  "Pixel offset along the alignment axis.": {
    zh: "沿对齐轴方向的像素偏移量。",
    "zh-tw": "沿對齊軸方向的像素偏移量。",
  },
  "Optional inline CSS styles forwarded to the root element.": {
    zh: "透传至根元素的可选行内 CSS 样式。",
    "zh-tw": "透傳至根元素的可選行內 CSS 樣式。",
  },
  "Click event handler.": {
    zh: "点击事件处理函数。",
    "zh-tw": "點擊事件處理函式。",
  },
  "Control or display size step aligned with Tone UI density.": {
    zh: "与 Tone UI 密度规范对齐的控件尺寸档位。",
    "zh-tw": "與 Tone UI 密度規範對齊的控制項尺寸級距。",
  },
  "Returns a stable unique string ID for each row.": {
    zh: "为每一行返回稳定的唯一字符串 ID。",
    "zh-tw": "為每一列傳回穩定的唯一字串 ID。",
  },
  "Row fields searched by the built-in filter input.": {
    zh: "内置筛选输入框用于搜索的行字段列表。",
    "zh-tw": "內建篩選輸入框用於搜尋的欄位清單。",
  },
  "Placeholder text for the built-in search field.": {
    zh: "内置搜索输入框的占位文案。",
    "zh-tw": "內建搜尋輸入框的佔位文案。",
  },
  "Number of rows displayed per page.": {
    zh: "每页显示的数据行数。",
    "zh-tw": "每頁顯示的資料列數。",
  },
  "Primary heading shown when no items match.": {
    zh: "无匹配数据时显示的主标题。",
    "zh-tw": "無符合資料時顯示的主標題。",
  },
  "Total record count for server-side pagination.": {
    zh: "服务端分页场景下的总记录数。",
    "zh-tw": "伺服器端分頁情境下的總筆數。",
  },
  "Controlled 1-based current page index.": {
    zh: "受控模式下的当前页码（从 1 开始）。",
    "zh-tw": "受控模式下的目前頁碼（從 1 開始）。",
  },
  "Callback invoked when navigating to another page.": {
    zh: "切换页码时触发的回调。",
    "zh-tw": "切換頁碼時觸發的回呼。",
  },
  "Displays width-locked loading indicator and prevents duplicate triggers.": {
    zh: "显示锁定宽度的加载态并防止重复触发。",
    "zh-tw": "顯示鎖定寬度的載入態並防止重複觸發。",
  },
  "Prevents editing while keeping the value selectable and focusable.": {
    zh: "禁止编辑，但保留内容可选中与可聚焦。",
    "zh-tw": "禁止編輯，但保留內容可選取與可聚焦。",
  },
  "Collection of structured items rendered by the component.": {
    zh: "组件渲染的结构化条目集合。",
    "zh-tw": "元件渲染的結構化項目集合。",
  },
  'Layout axis ("horizontal" | "vertical").': {
    zh: '布局方向（`"horizontal" | "vertical"`）。',
    "zh-tw": '版面配置方向（`"horizontal" | "vertical"`）。',
  },
  "Visual surface or emphasis variant constrained by Tone UI charter.": {
    zh: "符合 Tone UI 规范的视觉表面或强调变体。",
    "zh-tw": "符合 Tone UI 規範的視覺表面或強調變體。",
  },
  "Callback invoked when the overlay is dismissed.": {
    zh: "浮层关闭时触发的回调。",
    "zh-tw": "浮層關閉時觸發的回呼。",
  },
  "Selectable option descriptors.": {
    zh: "可选项数据描述符列表。",
    "zh-tw": "可選項資料描述清單。",
  },
  "Shows an inline clear button when the field has a value.": {
    zh: "输入有值时在行内显示清除按钮。",
    "zh-tw": "輸入有值時在行內顯示清除按鈕。",
  },
  "Callback invoked when an item is selected.": {
    zh: "选中某一项时触发的回调。",
    "zh-tw": "選取某個項目時觸發的回呼。",
  },
  "Optional 1.5px optical linear icon element.": {
    zh: "可选的 1.5px 线性光学图标元素。",
    "zh-tw": "可選的 1.5px 線性光學圖示元素。",
  },
  "Current lifecycle or semantic state.": {
    zh: "当前生命周期或语义状态。",
    "zh-tw": "目前生命週期或語意狀態。",
  },
  "Delay in milliseconds before opening.": {
    zh: "展开前的延迟毫秒数。",
    "zh-tw": "開啟前的延遲毫秒數。",
  },
  "Allows selecting multiple values or files.": {
    zh: "允许同时选择多个值或文件。",
    "zh-tw": "允許同時選取多個值或檔案。",
  },
  "Optional concise secondary heading.": {
    zh: "可选的简明副标题。",
    "zh-tw": "可選的簡明副標題。",
  },
  "Custom label shown next to non-required fields.": {
    zh: "非必填字段旁显示的自定义标签。",
    "zh-tw": "非必填欄位旁顯示的自訂標籤。",
  },
  "Column definitions for header, sorting, and cell rendering.": {
    zh: "表头、排序与单元格渲染的列定义。",
    "zh-tw": "表頭、排序與儲存格渲染的欄定義。",
  },
  "Label for the cancel button.": {
    zh: "取消按钮的文案。",
    "zh-tw": "取消按鈕的文案。",
  },
  "Marks the control as aria-invalid with error styling.": {
    zh: "标记控件为 `aria-invalid` 并应用错误态样式。",
    "zh-tw": "標記控制項為 `aria-invalid` 並套用錯誤態樣式。",
  },
  "Text or symbol prepended before the formatted value.": {
    zh: "格式化数值前附加的文本或符号前缀。",
    "zh-tw": "格式化數值前附加的文字或符號前綴。",
  },
  "Text or unit appended after the formatted value.": {
    zh: "格式化数值后附加的文本或单位后缀。",
    "zh-tw": "格式化數值後附加的文字或單位後綴。",
  },
};

export function resolveManifestPropDescription(
  locale: Locale,
  rawEnglish: string | undefined
): string | undefined {
  if (!rawEnglish) return undefined;
  if (locale === "zh") {
    return MANIFEST_PROP_DESCRIPTIONS[rawEnglish]?.zh ?? rawEnglish;
  }
  if (locale === "zh-tw") {
    return MANIFEST_PROP_DESCRIPTIONS[rawEnglish]?.["zh-tw"] ?? rawEnglish;
  }
  return rawEnglish;
}
