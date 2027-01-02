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
  "Destination URL when rendered as a link.": {
    zh: "渲染为链接时的目标 URL。",
    "zh-tw": "渲染為連結時的目標 URL。",
  },
  "Label for the confirmation action button.": {
    zh: "确认操作按钮的标签。",
    "zh-tw": "確認操作按鈕的標籤。",
  },
  "Toggles the hairline border separator.": {
    zh: "切换细线边框分隔符。",
    "zh-tw": "切換細線邊框分隔符。",
  },
  "Callback invoked when the user confirms the action.": {
    zh: "用户确认操作时调用的回调。",
    "zh-tw": "使用者確認操作時調用的回呼。",
  },
  "Primary call-to-action element.": {
    zh: "主要行动号召元素。",
    "zh-tw": "主要行動呼籲元素。",
  },
  "Optional short formatting or field hint.": {
    zh: "可选的简短格式或字段提示。",
    "zh-tw": "可選的簡短格式或欄位提示。",
  },
  "Controlled checked state.": {
    zh: "受控的选中状态。",
    "zh-tw": "受控的選取狀態。",
  },
  "Enables hover/press tactile elevation response.": {
    zh: "启用悬停/按压时的触觉浮起响应。",
    "zh-tw": "啟用懸停/按壓時的觸覺浮起回應。",
  },
  "Pins the bar or header to the viewport edge while scrolling.": {
    zh: "滚动时将栏或头部固定在视口边缘。",
    "zh-tw": "捲動時將列或標頭固定在視窗邊緣。",
  },
  "Surface rendering mode.": {
    zh: "表面渲染模式。",
    "zh-tw": "表面渲染模式。",
  },
  "Icon rendered before the primary label or input value.": {
    zh: "在主标签或输入值之前渲染的图标。",
    "zh-tw": "在主標籤或輸入值之前渲染的圖示。",
  },
  "Fallback initials or element shown when media is unavailable.": {
    zh: "媒体不可用时显示的备用首字母或元素。",
    "zh-tw": "媒體不可用時顯示的備用首字母或元素。",
  },
  "Displays a close button to dismiss the notice.": {
    zh: "显示关闭按钮以关闭提示。",
    "zh-tw": "顯示關閉按鈕以關閉提示。",
  },
  "Callback invoked when the notice or banner is dismissed.": {
    zh: "提示或横幅被关闭时调用的回调。",
    "zh-tw": "提示或橫幅被關閉時調用的回呼。",
  },
  "Number of decimal places formatted with tabular numerals.": {
    zh: "以等宽数字格式化的小数位数。",
    "zh-tw": "以等寬數字格式化的小數位數。",
  },
  "Controlled text value.": {
    zh: "受控文本值。",
    "zh-tw": "受控文字值。",
  },
  "Uncontrolled initial text value.": {
    zh: "非受控初始文本值。",
    "zh-tw": "非受控初始文字值。",
  },
  "Uncontrolled initial slide index (default `0`).": {
    zh: "非受控初始幻灯片索引（默认 `0`）。",
    "zh-tw": "非受控初始投影片索引（預設 `0`）。",
  },
  "One or more picker columns (multi-column cascading supported via controlled `value` + `onChange`).":
    {
      zh: "一个或多个选择器列（通过受控 `value` + `onChange` 支持多列级联）。",
      "zh-tw": "一個或多個選擇器欄（透過受控 `value` + `onChange` 支援多欄級聯）。",
    },
  "Selected option values aligned by column index.": {
    zh: "按列索引对齐的已选选项值。",
    "zh-tw": "按欄索引對齊的已選選項值。",
  },
  "Row height in px (default `44`).": {
    zh: "行高，单位 px（默认 `44`）。",
    "zh-tw": "列高，單位 px（預設 `44`）。",
  },
  "Odd number of visible rows (default `5`).": {
    zh: "可见行数为奇数（默认 `5`）。",
    "zh-tw": "可見列數為奇數（預設 `5`）。",
  },
  "Fire tactile selection feedback when crossing wheel detents (default `true`).": {
    zh: "滚动滚轮挡位时触发触觉选择反馈（默认 `true`）。",
    "zh-tw": "捲動滾輪檔位時觸發觸覺選擇回饋（預設 `true`）。",
  },
  "Fire optional Web Audio micro-tick when crossing detents (default `false`).": {
    zh: "滚动挡位时触发可选的 Web Audio 微滴答声（默认 `false`）。",
    "zh-tw": "捲動檔位時觸發可選的 Web Audio 微滴答聲（預設 `false`）。",
  },
  "Action controls rendered in the header or toolbar slot.": {
    zh: "在头部或工具栏插槽中渲染的操作控件。",
    "zh-tw": "在標頭或工具列插槽中渲染的操作控制項。",
  },
  "ID of the currently active navigation item.": {
    zh: "当前活动导航项的 ID。",
    "zh-tw": "目前作用中導覽項目的 ID。",
  },
  "Associates the label with a specific control id.": {
    zh: "将标签与特定控件 id 关联。",
    "zh-tw": "將標籤與特定控制項 id 關聯。",
  },
  "Explicit id passed to the nested form control.": {
    zh: "传递给嵌套表单控件的显式 id。",
    "zh-tw": "傳遞給巢狀表單控制項的顯式 id。",
  },
  "Formatted trend delta string (e.g. +12.4%).": {
    zh: "格式化的趋势变化字符串（例如 +12.4%）。",
    "zh-tw": "格式化的趨勢變化字串（例如 +12.4%）。",
  },
  "Semantic tone for the trend delta indicator.": {
    zh: "趋势变化指示器的语义色调。",
    "zh-tw": "趨勢變化指示器的語意色調。",
  },
  "Row records rendered by the table or chart.": {
    zh: "表格或图表渲染的行记录。",
    "zh-tw": "表格或圖表渲染的列記錄。",
  },
  "Inline metadata slot rendered beside the title.": {
    zh: "在标题旁渲染的内联元数据插槽。",
    "zh-tw": "在標題旁渲染的內嵌中繼資料插槽。",
  },
  "Optional compact metadata badge or counter.": {
    zh: "可选的紧凑元数据徽标或计数器。",
    "zh-tw": "可選的緊湊中繼資料徽章或計數器。",
  },
  "Explicit error text; falls back to the nearest `ToneField` or `ToneForm` error for this field name.":
    {
      zh: "显式错误文本；否则回退到最近的 `ToneField` 或 `ToneForm` 针对该字段名的错误。",
      "zh-tw": "顯式錯誤文字；否則回退到最近的 `ToneField` 或 `ToneForm` 針對該欄位名的錯誤。",
    },
  "Semantic tone: monochrome by default (`neutral`, `info`, `success`, `ai`, `accent`), exception-only hue on `warning` & `destructive`.":
    {
      zh: "语义色调：默认单色（`neutral`、`info`、`success`、`ai`、`accent`），仅 `warning` 和 `destructive` 使用例外色相。",
      "zh-tw":
        "語意色調：預設單色（`neutral`、`info`、`success`、`ai`、`accent`），僅 `warning` 和 `destructive` 使用例外色相。",
    },
  "Optical `1.5px` linear micro-icon replacing legacy status dots: - Omit (`undefined`): semantic tones auto-render their canonical `1.5px` linear icon chromelessly; bare `neutral` re":
    {
      zh: "光学 `1.5px` 线性微图标，替代旧版状态圆点：- 省略（`undefined`）：语义色调自动无装饰地渲染其标准 `1.5px` 线性图标；纯 `neutral` 重",
      "zh-tw":
        "光學 `1.5px` 線性微圖示，取代舊版狀態圓點：- 省略（`undefined`）：語意色調自動無裝飾地渲染其標準 `1.5px` 線性圖示；純 `neutral` 重",
    },
  'Concentric outer radius step (`"lg"` 16px default, `"md"` 10px for compact cards).': {
    zh: '同心外圆角步进（`"lg"` 默认 16px，紧凑卡片用 `"md"` 10px）。',
    "zh-tw": '同心外圓角步進（`"lg"` 預設 16px，緊湊卡片用 `"md"` 10px）。',
  },
  "Adds a show/hide visibility toggle for password inputs.": {
    zh: "为密码输入添加显示/隐藏可见性切换。",
    "zh-tw": "為密碼輸入新增顯示/隱藏可見性切換。",
  },
  "Displays a live tabular character counter.": {
    zh: "显示实时等宽字符计数器。",
    "zh-tw": "顯示即時等寬字元計數器。",
  },
  'Accessible status text announced when skeleton is visible. Pass `""` to omit.': {
    zh: '骨架屏可见时播报的无障碍状态文本。传入 `""` 可省略。',
    "zh-tw": '骨架螢幕可見時播報的無障礙狀態文字。傳入 `""` 可省略。',
  },
  'Semantic tone aligned 1:1 with `ToneAlert` (default `"neutral"`).': {
    zh: '与 `ToneAlert` 1:1 对齐的语义色调（默认 `"neutral"`）。',
    "zh-tw": '與 `ToneAlert` 1:1 對齊的語意色調（預設 `"neutral"`）。',
  },
  "Alias for `tone` accepting the same 6 canonical semantics.": {
    zh: "`tone` 的别名，接受相同的 6 种规范语义。",
    "zh-tw": "`tone` 的別名，接受相同的 6 種規範語意。",
  },
  "Optional heading; defaults to localized tone label. Pass `null` to hide heading row.": {
    zh: "可选标题；默认为本地化的色调标签。传入 `null` 可隐藏标题行。",
    "zh-tw": "可選標題；預設為在地化的色調標籤。傳入 `null` 可隱藏標題列。",
  },
  "Custom leading icon (defaults to optical 1.5px `ToneIcon` per semantic tone).": {
    zh: "自定义前置图标（默认按语义色调使用光学 1.5px `ToneIcon`）。",
    "zh-tw": "自訂前置圖示（預設按語意色調使用光學 1.5px `ToneIcon`）。",
  },
  "Optional trailing action slot on the header row.": {
    zh: "标题行上可选的尾部操作插槽。",
    "zh-tw": "標題列上可選的尾端操作插槽。",
  },
  "Optional citation attribution rendered beneath callout body.": {
    zh: "在标注主体下方渲染的可选引用署名。",
    "zh-tw": "在標註主體下方渲染的可選引用署名。",
  },
  "Enable zero-reflow collapsible disclosure via `ToneCollapse` (default `false`).": {
    zh: "通过 `ToneCollapse` 启用零重排的可折叠展开（默认 `false`）。",
    "zh-tw": "透過 `ToneCollapse` 啟用零重排的可摺疊展開（預設 `false`）。",
  },
  "Controlled open state when `collapsible` is `true`.": {
    zh: "当 `collapsible` 为 `true` 时的受控展开状态。",
    "zh-tw": "當 `collapsible` 為 `true` 時的受控展開狀態。",
  },
  "Uncontrolled initial open state when `collapsible` is `true` (default `true`).": {
    zh: "当 `collapsible` 为 `true` 时的非受控初始展开状态（默认 `true`）。",
    "zh-tw": "當 `collapsible` 為 `true` 時的非受控初始展開狀態（預設 `true`）。",
  },
  'Direction of digit enter/exit motion: "auto" derives from value delta, or force 1 (up) / -1 (down) / 0 (neutral).':
    {
      zh: '数字进入/退出动效方向："auto" 由数值增量推导，或强制 1（上）/ -1（下）/ 0（中性）。',
      "zh-tw":
        '數字進入/退出動效方向："auto" 由數值增量推導，或強制 1（上）/ -1（下）/ 0（中性）。',
    },
  "Renders the mixed/indeterminate checkbox state.": {
    zh: "渲染复选框的混合/不确定状态。",
    "zh-tw": "渲染核取方塊的混合/不確定狀態。",
  },
  "Current progress value (ignored when `indeterminate` is `true`).": {
    zh: "当前进度值（当 `indeterminate` 为 `true` 时忽略）。",
    "zh-tw": "目前進度值（當 `indeterminate` 為 `true` 時忽略）。",
  },
  "Maximum value (default `100`).": {
    zh: "最大值（默认 `100`）。",
    "zh-tw": "最大值（預設 `100`）。",
  },
  "Render a continuous indeterminate orbit spinner aligned with `ToneSpinner` 90° geometry.": {
    zh: "渲染与 `ToneSpinner` 90° 几何对齐的持续不确定轨道加载指示器。",
    "zh-tw": "渲染與 `ToneSpinner` 90° 幾何對齊的持續不確定軌道載入指示器。",
  },
  'Optical size preset (default `"md"`).': {
    zh: '光学尺寸预设（默认 `"md"`）。',
    "zh-tw": '光學尺寸預設（預設 `"md"`）。',
  },
  'Semantic stroke tone (default `"neutral"`). - `"completion"` (higher is healthier): `>= 75%` success, `40%–74%` warning, `< 40%` destructive. - `"usage"` (higher is critical): `>= ':
    {
      zh: '语义描边色调（默认 `"neutral"`）。- `"completion"`（越高越健康）：`>= 75%` 成功，`40%–74%` 警告，`< 40%` 危险。- `"usage"`（越高越关键）：`>=',
      "zh-tw":
        '語意描邊色調（預設 `"neutral"`）。- `"completion"`（越高越健康）：`>= 75%` 成功，`40%–74%` 警告，`< 40%` 危險。- `"usage"`（越高越關鍵）：`>=',
    },
  "Optional custom stroke width in px (defaults to optical 1.5px–proportional preset).": {
    zh: "可选自定义描边宽度，单位 px（默认为光学 1.5px 比例预设）。",
    "zh-tw": "可選自訂描邊寬度，單位 px（預設為光學 1.5px 比例預設）。",
  },
  'Show center percentage readout (best on `"md"` / `"lg"`).': {
    zh: '在中心显示百分比读数（在 `"md"` / `"lg"` 上效果最佳）。',
    "zh-tw": '在中心顯示百分比讀數（在 `"md"` / `"lg"` 上效果最佳）。',
  },
  "Custom formatter for center readout when `showValue` is enabled.": {
    zh: "启用 `showValue` 时中心读数的自定义格式化函数。",
    "zh-tw": "啟用 `showValue` 時中心讀數的自訂格式化函式。",
  },
  "Accessible label for screen readers (also displayed as fallback aria-label).": {
    zh: "供屏幕阅读器使用的无障碍标签（也作为回退 aria-label 显示）。",
    "zh-tw": "供螢幕閱讀器使用的無障礙標籤（也作為回退 aria-label 顯示）。",
  },
  "Optional custom center content (overrides `showValue` percentage readout).": {
    zh: "可选自定义中心内容（覆盖 `showValue` 百分比读数）。",
    "zh-tw": "可選自訂中心內容（覆蓋 `showValue` 百分比讀數）。",
  },
  "Optional discrete segment count (2–24) creating etched hardware-gauge tick slots along the track.":
    {
      zh: "可选离散分段数（2–24），沿轨道创建蚀刻硬件仪表刻度槽。",
      "zh-tw": "可選離散分段數（2–24），沿軌道建立蝕刻硬體儀表刻度槽。",
    },
  "Optional threshold ticks (e.g. warning at 70%, hard quota at 90%) rendered with precision markers.":
    {
      zh: "可选阈值刻度（例如 70% 警告、90% 硬性配额），以精密标记渲染。",
      "zh-tw": "可選閾值刻度（例如 70% 警告、90% 硬性配額），以精密標記渲染。",
    },
  "Controlled rating value (`0..max`, supports `.5` increments when `allowHalf` is `true`).": {
    zh: "受控评分值（`0..max`，当 `allowHalf` 为 `true` 时支持 `.5` 增量）。",
    "zh-tw": "受控評分值（`0..max`，當 `allowHalf` 為 `true` 時支援 `.5` 增量）。",
  },
  "Uncontrolled initial rating value (default `0`).": {
    zh: "非受控初始评分值（默认 `0`）。",
    "zh-tw": "非受控初始評分值（預設 `0`）。",
  },
  "Maximum rating count (default `5`).": {
    zh: "最大评分数量（默认 `5`）。",
    "zh-tw": "最大評分數量（預設 `5`）。",
  },
  "Allow half-step increments (`0.5`) via left/right pointer split & keyboard arrows (default `false`).":
    {
      zh: "允许通过左右指针分区和键盘方向键进行半步增量（`0.5`）（默认 `false`）。",
      "zh-tw": "允許透過左右指標分區和鍵盤方向鍵進行半步增量（`0.5`）（預設 `false`）。",
    },
  "Clicking the currently selected score resets rating to `0` (default `false`).": {
    zh: "点击当前已选分数可将评分重置为 `0`（默认 `false`）。",
    "zh-tw": "點擊目前已選分數可將評分重設為 `0`（預設 `false`）。",
  },
  'Geometric glyph shape: 1.5px `"star"` or `"circle"` (default `"star"`).': {
    zh: '几何字形：1.5px `"star"` 或 `"circle"`（默认 `"star"`）。',
    "zh-tw": '幾何字形：1.5px `"star"` 或 `"circle"`（預設 `"star"`）。',
  },
  'Color tone: defaults to restrained monochrome obsidian ink (`"default"`).': {
    zh: '色调：默认为克制的单色黑曜石墨色（`"default"`）。',
    "zh-tw": '色調：預設為克制的單色黑曜石墨色（`"default"`）。',
  },
  "Show tabular numeric readout beside the rating glyphs (e.g. `4.5 / 5`).": {
    zh: "在评分字形旁显示等宽数字读数（例如 `4.5 / 5`）。",
    "zh-tw": "在評分字形旁顯示等寬數字讀數（例如 `4.5 / 5`）。",
  },
  "Optional descriptive label per integer tier (index `0` = score `1`, etc.).": {
    zh: "每个整数档位的可选描述标签（索引 `0` = 分数 `1`，依此类推）。",
    "zh-tw": "每個整數檔位的可選描述標籤（索引 `0` = 分數 `1`，依此類推）。",
  },
  "Single scalar or `[min, max]` dual-thumb range value.": {
    zh: "单个标量或 `[min, max]` 双滑块范围值。",
    "zh-tw": "單個純量或 `[min, max]` 雙滑桿範圍值。",
  },
  'Slider axis orientation (default `"horizontal"`).': {
    zh: '滑块轴方向（默认 `"horizontal"`）。',
    "zh-tw": '滑桿軸方向（預設 `"horizontal"`）。',
  },
  'Continuous spectrum gradient on track (`"kelvin"`, `"daylight"`, or CSS gradient).': {
    zh: '轨道上的连续光谱渐变（`"kelvin"`、`"daylight"` 或 CSS 渐变）。',
    "zh-tw": '軌道上的連續光譜漸層（`"kelvin"`、`"daylight"` 或 CSS 漸層）。',
  },
  "Controlled numeric value.": {
    zh: "受控数值。",
    "zh-tw": "受控數值。",
  },
  "Uncontrolled initial value (default `min`).": {
    zh: "非受控初始值（默认 `min`）。",
    "zh-tw": "非受控初始值（預設 `min`）。",
  },
  "Fired continuously as the pointer drags or keyboard steps along the arc.": {
    zh: "指针沿弧线拖动或键盘步进时持续触发。",
    "zh-tw": "指標沿弧線拖曳或鍵盤步進時持續觸發。",
  },
  'Arc orientation: `"bottom"` smile curve (default) or `"top"` horizon arch.': {
    zh: '弧线方向：`"bottom"` 微笑曲线（默认）或 `"top"` 地平线拱形。',
    "zh-tw": '弧線方向：`"bottom"` 微笑曲線（預設）或 `"top"` 地平線拱形。',
  },
  'Active arc stroke tone: monochrome `"primary"`, functional `"accent"`, or physical lighting `"warm"`.':
    {
      zh: '活动弧线描边色调：单色 `"primary"`、功能 `"accent"` 或物理灯光 `"warm"`。',
      "zh-tw": '作用中弧線描邊色調：單色 `"primary"`、功能 `"accent"` 或物理燈光 `"warm"`。',
    },
  "Number of outer radial precision tick marks (default `21`; pass `0` to hide).": {
    zh: "外圈径向精密刻度线数量（默认 `21`；传入 `0` 隐藏）。",
    "zh-tw": "外圈徑向精密刻度線數量（預設 `21`；傳入 `0` 隱藏）。",
  },
  "Icon rendered beside the low (`min`) arc endpoint (left).": {
    zh: "在低端（`min`）弧线端点（左侧）旁渲染的图标。",
    "zh-tw": "在低端（`min`）弧線端點（左側）旁渲染的圖示。",
  },
  "Icon rendered beside the high (`max`) arc endpoint (right).": {
    zh: "在高端（`max`）弧线端点（右侧）旁渲染的图标。",
    "zh-tw": "在高端（`max`）弧線端點（右側）旁渲染的圖示。",
  },
  "Rendered width in px (viewBox scales proportionally, default `240`).": {
    zh: "渲染宽度，单位 px（viewBox 按比例缩放，默认 `240`）。",
    "zh-tw": "渲染寬度，單位 px（viewBox 按比例縮放，預設 `240`）。",
  },
  "Track stroke thickness in SVG units (default `5.5`).": {
    zh: "轨道描边粗细，SVG 单位（默认 `5.5`）。",
    "zh-tw": "軌道描邊粗細，SVG 單位（預設 `5.5`）。",
  },
  "Formatter used for `aria-valuetext` and optional live drag tooltip.": {
    zh: "用于 `aria-valuetext` 和可选实时拖动提示框的格式化函数。",
    "zh-tw": "用於 `aria-valuetext` 和可選即時拖曳提示框的格式化函式。",
  },
  "Show a subtle floating value bubble while dragging (default `false`).": {
    zh: "拖动时显示细微的浮动数值气泡（默认 `false`）。",
    "zh-tw": "拖曳時顯示細微的浮動數值氣泡（預設 `false`）。",
  },
  "Compact visual icon displayed above the label.": {
    zh: "显示在标签上方的紧凑视觉图标。",
    "zh-tw": "顯示在標籤上方的緊湊視覺圖示。",
  },
  "Concise single-word or short preset label.": {
    zh: "简洁的单词或短预设标签。",
    "zh-tw": "簡潔的單字或短預設標籤。",
  },
  "Optional subtle metadata line beneath the label.": {
    zh: "标签下方可选的低调元数据行。",
    "zh-tw": "標籤下方可選的低調中繼資料列。",
  },
  "Active/selected state with elevated paper surface and soft ambient depth.": {
    zh: "活动/选中状态，带抬升纸质表面和柔和环境深度。",
    "zh-tw": "作用中/選取狀態，帶抬升紙質表面和柔和環境深度。",
  },
  'Accent hint applied strictly to the active icon (`"neutral"` default, `"accent"`, or `"warm"`).':
    {
      zh: '仅应用于活动图标的点缀提示（默认 `"neutral"`，或 `"accent"`、`"warm"`）。',
      "zh-tw": '僅應用於作用中圖示的點綴提示（預設 `"neutral"`，或 `"accent"`、`"warm"`）。',
    },
  "Browsing context target for links (e.g. _blank).": {
    zh: "链接的浏览上下文目标（例如 _blank）。",
    "zh-tw": "連結的瀏覽內容目標（例如 _blank）。",
  },
  "Link relationship attribute (e.g. noopener noreferrer).": {
    zh: "链接关系属性（例如 noopener noreferrer）。",
    "zh-tw": "連結關係屬性（例如 noopener noreferrer）。",
  },
  "Keeps hidden tab or disclosure content mounted in the DOM.": {
    zh: "保持隐藏选项卡或展开内容挂载在 DOM 中。",
    "zh-tw": "保持隱藏分頁或展開內容掛載在 DOM 中。",
  },
  "Render inside the nearest `relative` container instead of portaling to `document.body`.": {
    zh: "渲染在最近的 `relative` 容器内，而不是传送到 `document.body`。",
    "zh-tw": "渲染在最近的 `relative` 容器內，而不是傳送到 `document.body`。",
  },
  'Semantic dialog action variant delegated directly to `ToneButton` (default `"secondary"`).': {
    zh: '语义对话框操作变体，直接委托给 `ToneButton`（默认 `"secondary"`）。',
    "zh-tw": '語意對話框操作變體，直接委派給 `ToneButton`（預設 `"secondary"`）。',
  },
  "Explicit `ToneButton` variant alias (takes precedence over `tone`).": {
    zh: "显式 `ToneButton` 变体别名（优先于 `tone`）。",
    "zh-tw": "顯式 `ToneButton` 變體別名（優先於 `tone`）。",
  },
  "Primary body message explaining the prompt or impact.": {
    zh: "说明提示或影响的主要正文消息。",
    "zh-tw": "說明提示或影響的主要內文訊息。",
  },
  "Applies destructive semantic styling for irreversible actions.": {
    zh: "为不可逆操作应用破坏性语义样式。",
    "zh-tw": "為不可逆操作套用破壞性語意樣式。",
  },
  "Async / remote search state indicator inside search header.": {
    zh: "搜索头部内的异步/远程搜索状态指示器。",
    "zh-tw": "搜尋標頭內的 非同步/遠端 搜尋狀態指示器。",
  },
  "Invoked whenever the user types in the search box (enables remote async filtering).": {
    zh: "用户每次在搜索框输入时调用（启用远程异步过滤）。",
    "zh-tw": "使用者每次在搜尋框輸入時調用（啟用遠端非同步篩選）。",
  },
  "Whether to filter `options` locally by query (defaults to `true` unless `onSearch` is provided).":
    {
      zh: "是否按查询在本地过滤 `options`（除非提供 `onSearch`，否则默认为 `true`）。",
      "zh-tw": "是否按查詢在本機篩選 `options`（除非提供 `onSearch`，否則預設為 `true`）。",
    },
  "Allow creating a new option when query does not match any existing option.": {
    zh: "当查询不匹配任何现有选项时允许创建新选项。",
    "zh-tw": "當查詢不符合任何現有選項時允許建立新選項。",
  },
  "Handler called when user creates a new option in `creatable` mode.": {
    zh: "用户在 `creatable` 模式下创建新选项时调用的处理函数。",
    "zh-tw": "使用者在 `creatable` 模式下建立新選項時調用的處理函式。",
  },
  "Maximum selected chips shown inline before collapsing into a `+N` counter badge (default `3`).":
    {
      zh: "折叠为 `+N` 计数徽标前内联显示的最大已选标签数（默认 `3`）。",
      "zh-tw": "摺疊為 `+N` 計數徽章前內嵌顯示的最大已選標籤數（預設 `3`）。",
    },
  "Match floating menu width to the trigger width (default `true`).": {
    zh: "使浮动菜单宽度与触发器宽度一致（默认 `true`）。",
    "zh-tw": "使浮動選單寬度與觸發器寬度一致（預設 `true`）。",
  },
  "Locale options to display. Defaults to `TONE_COMMON_LOCALES`.": {
    zh: "要显示的语言选项。默认为 `TONE_COMMON_LOCALES`。",
    "zh-tw": "要顯示的語言選項。預設為 `TONE_COMMON_LOCALES`。",
  },
  "Controlled active locale value.": {
    zh: "受控的当前语言环境值。",
    "zh-tw": "受控的目前語言環境值。",
  },
  "Initial uncontrolled locale value.": {
    zh: "非受控初始语言环境值。",
    "zh-tw": "非受控初始語言環境值。",
  },
  "Callback fired when the user picks a locale.": {
    zh: "用户选择语言环境时触发的回调。",
    "zh-tw": "使用者選擇語言環境時觸發的回呼。",
  },
  'Overlay surface when clicked: - `"dialog"`: centered floating glass modal (default) - `"popover"`: anchored non-modal dropdown card right next to the trigger (zero scrim) - `"menu"':
    {
      zh: '点击时的覆盖表面：- `"dialog"`：居中的浮动玻璃模态框（默认）- `"popover"`：紧邻触发器的锚定非模态下拉卡片（零遮罩）- `"menu"',
      "zh-tw":
        '點擊時的覆蓋表面：- `"dialog"`：置中的浮動玻璃模態框（預設）- `"popover"`：緊鄰觸發器的錨定非模態下拉卡片（零遮罩）- `"menu"',
    },
  'Grid column count for `"dialog"`, `"popover"`, and `"inline"` surfaces (`"auto"` picks 2 cols up to 10 items, 3 cols above 10).':
    {
      zh: '`"dialog"`、`"popover"` 和 `"inline"` 表面的网格列数（`"auto"` 在 10 项以内选 2 列，超过 10 项选 3 列）。',
      "zh-tw":
        '`"dialog"`、`"popover"` 和 `"inline"` 表面的網格欄數（`"auto"` 在 10 項以內選 2 欄，超過 10 項選 3 欄）。',
    },
  'Trigger label display (`"auto"` adapts to `variant`).': {
    zh: '触发器标签显示（`"auto"` 自适应 `variant`）。',
    "zh-tw": '觸發器標籤顯示（`"auto"` 自適應 `variant`）。',
  },
  "Show leading monochrome native script glyph keycaps (`简`, `Aa`, `あ`, `한`, `ع`). Defaults to `true`.":
    {
      zh: "显示前置单色本地文字字形键帽（`简`、`Aa`、`あ`、`한`、`ع`）。默认为 `true`。",
      "zh-tw": "顯示前置單色本地文字字形鍵帽（`简`、`Aa`、`あ`、`한`、`ع`）。預設為 `true`。",
    },
  "Show optional secondary subtitle under native endonym when provided on `ToneLocaleOption.subtitle`. Defaults to `false`.":
    {
      zh: "当 `ToneLocaleOption.subtitle` 提供时，在本地自称下方显示可选的副标题。默认为 `false`。",
      "zh-tw":
        "當 `ToneLocaleOption.subtitle` 提供時，在本地自稱下方顯示可選的副標題。預設為 `false`。",
    },
  'Trigger size (`"sm"` = 32px, `"md"` = 36px).': {
    zh: '触发器尺寸（`"sm"` = 32px，`"md"` = 36px）。',
    "zh-tw": '觸發器尺寸（`"sm"` = 32px，`"md"` = 36px）。',
  },
  'Show trailing chevron on trigger (defaults to `true` for `"outline"` in popover/menu mode).': {
    zh: '在触发器上显示尾部箭头（在 popover/menu 模式下 `"outline"` 默认为 `true`）。',
    "zh-tw": '在觸發器上顯示尾端箭頭（在 popover/menu 模式下 `"outline"` 預設為 `true`）。',
  },
  "Custom leading icon or `false` to hide it. Defaults to `Globe`.": {
    zh: "自定义前置图标，或传 `false` 隐藏。默认为 `Globe`。",
    "zh-tw": "自訂前置圖示，或傳 `false` 隱藏。預設為 `Globe`。",
  },
  'Dialog heading when `presentation="dialog"`. Defaults to `"语言"` / `"Language"`.': {
    zh: '`presentation="dialog"` 时的对话框标题。默认为 `"语言"` / `"Language"`。',
    "zh-tw": '`presentation="dialog"` 時的對話框標題。預設為 `"语言"` / `"Language"`。',
  },
  'Preferred anchored overlay side (used when `presentation="popover" | "menu"` or segmented overflow).':
    {
      zh: '首选锚定覆盖层侧边（用于 `presentation="popover" | "menu"` 或分段溢出时）。',
      "zh-tw": '首選錨定覆蓋層側邊（用於 `presentation="popover" | "menu"` 或分段溢出時）。',
    },
  "Preferred anchored overlay alignment.": {
    zh: "首选锚定覆盖层对齐方式。",
    "zh-tw": "首選錨定覆蓋層對齊方式。",
  },
  "Distance in px between trigger and anchored overlay.": {
    zh: "触发器与锚定覆盖层之间的距离，单位 px。",
    "zh-tw": "觸發器與錨定覆蓋層之間的距離，單位 px。",
  },
  "Opt-in search filter for large 15+ locale catalogs (off by default).": {
    zh: "针对 15 种以上大型语言目录的可选搜索过滤（默认关闭）。",
    "zh-tw": "針對 15 種以上大型語言目錄的可選搜尋篩選（預設關閉）。",
  },
  "Custom search placeholder when `searchable` is enabled.": {
    zh: "启用 `searchable` 时的自定义搜索占位符。",
    "zh-tw": "啟用 `searchable` 時的自訂搜尋預留位置。",
  },
  "Empty-search message when `searchable` is enabled.": {
    zh: "启用 `searchable` 时的空搜索消息。",
    "zh-tw": "啟用 `searchable` 時的空搜尋訊息。",
  },
  "Morph dialog into a bottom `ToneSheet` on mobile `< 768px` viewports.": {
    zh: "在移动端 `< 768px` 视口上将对话框变形为底部 `ToneSheet`。",
    "zh-tw": "在行動裝置 `< 768px` 視窗上將對話框變形為底部 `ToneSheet`。",
  },
  'Max visible pills before overflowing into a popover when `variant="segmented"` (default `2`).': {
    zh: '`variant="segmented"` 时溢出到 popover 前可见的最大胶囊数（默认 `2`）。',
    "zh-tw": '`variant="segmented"` 時溢出到 popover 前可見的最大膠囊數（預設 `2`）。',
  },
  "Open-state change callback.": {
    zh: "打开状态变化回调。",
    "zh-tw": "開啟狀態變化回呼。",
  },
  "Disable interaction.": {
    zh: "禁用交互。",
    "zh-tw": "停用互動。",
  },
  "Accessible label for trigger & radiogroup.": {
    zh: "触发器和 radiogroup 的无障碍标签。",
    "zh-tw": "觸發器和 radiogroup 的無障礙標籤。",
  },
  "UI chrome locale for default aria/dialog copy.": {
    zh: "默认 aria/对话框文案的 UI chrome 语言环境。",
    "zh-tw": "預設 aria/對話框文案的 UI chrome 語言環境。",
  },
  'Extra classes for the trigger button (or root container when `variant="inline" | "segmented"`).':
    {
      zh: '触发器按钮的额外类（当 `variant="inline" | "segmented"` 时为根容器）。',
      "zh-tw": '觸發器按鈕的額外類別（當 `variant="inline" | "segmented"` 時為根容器）。',
    },
  "Extra classes for the modal, popover, or menu surface.": {
    zh: "模态框、popover 或菜单表面的额外类。",
    "zh-tw": "模態框、popover 或選單表面的額外類別。",
  },
  "Optional `data-lang-switcher-trigger` attribute value for testing/analytics hooks.": {
    zh: "用于测试/分析钩子的可选 `data-lang-switcher-trigger` 属性值。",
    "zh-tw": "用於測試/分析鉤子的可選 `data-lang-switcher-trigger` 屬性值。",
  },
  "Optional `data-lang-switcher-panel` attribute value for testing/analytics hooks.": {
    zh: "用于测试/分析钩子的可选 `data-lang-switcher-panel` 属性值。",
    "zh-tw": "用於測試/分析鉤子的可選 `data-lang-switcher-panel` 屬性值。",
  },
  "Bind global `⌘K` / `Ctrl+K` shortcut to toggle the palette when `onOpenChange` is provided (default `false`).":
    {
      zh: "提供 `onOpenChange` 时绑定全局 `⌘K` / `Ctrl+K` 快捷键切换面板（默认 `false`）。",
      "zh-tw": "提供 `onOpenChange` 時綁定全域 `⌘K` / `Ctrl+K` 快速鍵切換面板（預設 `false`）。",
    },
  "Key identifying the active page/route segment (e.g. pathname or view id).": {
    zh: "标识当前活动页面/路由片段的键（例如 pathname 或 view id）。",
    "zh-tw": "識別目前作用中頁面/路由片段的鍵（例如 pathname 或 view id）。",
  },
  'Spatial navigation relationship: `"sibling"` (default), `"forward"`, `"back"`, `"fade"`, or `"none"`.':
    {
      zh: '空间导航关系：`"sibling"`（默认）、`"forward"`、`"back"`、`"fade"` 或 `"none"`。',
      "zh-tw": '空間導覽關係：`"sibling"`（預設）、`"forward"`、`"back"`、`"fade"` 或 `"none"`。',
    },
  '`"enter"` (default) animates newly mounted views without delaying unmounts; `"presence"` runs full exit + enter via AnimatePresence.':
    {
      zh: '`"enter"`（默认）为新挂载视图添加动画而不延迟卸载；`"presence"` 通过 AnimatePresence 执行完整退出 + 进入。',
      "zh-tw":
        '`"enter"`（預設）為新掛載檢視加入動畫而不延遲卸載；`"presence"` 透過 AnimatePresence 執行完整退出 + 進入。',
    },
  "Optional shared-element or page view-transition-name applied to the container.": {
    zh: "应用于容器的可选共享元素或页面 view-transition-name。",
    "zh-tw": "應用於容器的可選共享元素或頁面 view-transition-name。",
  },
  'Optional concise comparison subtitle (e.g. `"vs last 30d"`).': {
    zh: '可选简洁对比副标题（例如 `"vs last 30d"`）。',
    "zh-tw": '可選簡潔對比副標題（例如 `"vs last 30d"`）。',
  },
  "Optional mini trend values rendered as a precision SVG sparkline.": {
    zh: "以精密 SVG 迷你折线图渲染的可选迷你趋势值。",
    "zh-tw": "以精密 SVG 迷你折線圖渲染的可選迷你趨勢值。",
  },
  "Optional opt-in <= 220ms draw animation for the KPI sparkline (default `false` so dense grids stay calm).":
    {
      zh: "KPI 迷你折线图的可选 <= 220ms 绘制动画（默认 `false`，让密集网格保持平静）。",
      "zh-tw": "KPI 迷你折線圖的可選 <= 220ms 繪製動畫（預設 `false`，讓密集網格保持平靜）。",
    },
  "Optional status slot rendered in the top-right header (e.g. a `ToneBadge`).": {
    zh: "渲染在右上角头部的可选状态插槽（例如 `ToneBadge`）。",
    "zh-tw": "渲染在右上角標頭的可選狀態插槽（例如 `ToneBadge`）。",
  },
  "Optional goal progress bar (4px precision track + tabular target readout).": {
    zh: "可选目标进度条（4px 精密轨道 + 等宽目标读数）。",
    "zh-tw": "可選目標進度條（4px 精密軌道 + 等寬目標讀數）。",
  },
  "Optional secondary comparison metric row rendered beneath the primary KPI.": {
    zh: "渲染在主 KPI 下方的可选次要对比指标行。",
    "zh-tw": "渲染在主 KPI 下方的可選次要對比指標列。",
  },
  "Optional footer slot rendered beneath a hairline divider.": {
    zh: "渲染在细线分隔符下方的可选页脚插槽。",
    "zh-tw": "渲染在細線分隔符下方的可選頁尾插槽。",
  },
  "Optional click drill-down handler (enables interactive card affordance & keyboard activation).":
    {
      zh: "可选的点击下钻处理函数（启用交互式卡片提示和键盘激活）。",
      "zh-tw": "可選的點擊下鑽處理函式（啟用互動式卡片提示和鍵盤啟用）。",
    },
  "Optional navigation drill-down link (renders the card as an accessible anchor).": {
    zh: "可选导航下钻链接（将卡片渲染为无障碍锚点）。",
    "zh-tw": "可選導覽下鑽連結（將卡片渲染為無障礙錨點）。",
  },
  'Visual emphasis: `"default"` dashboard card or `"hero"` architectural light-weight telemetry readout.':
    {
      zh: '视觉强调：`"default"` 仪表盘卡片或 `"hero"` 建筑感轻量遥测读数。',
      "zh-tw": '視覺強調：`"default"` 儀表板卡片或 `"hero"` 建築感輕量遙測讀數。',
    },
  'Optional card surface variant (`"default"` paper card or `"subtle"` nested fill).': {
    zh: '可选卡片表面变体（`"default"` 纸质卡片或 `"subtle"` 嵌套填充）。',
    "zh-tw": '可選卡片表面變體（`"default"` 紙質卡片或 `"subtle"` 巢狀填充）。',
  },
  'Character set allowed: `"numeric"` (default 0–9) or `"alphanumeric"` (A–Z, 0–9).': {
    zh: '允许的字符集：`"numeric"`（默认 0–9）或 `"alphanumeric"`（A–Z、0–9）。',
    "zh-tw": '允許的字元集：`"numeric"`（預設 0–9）或 `"alphanumeric"`（A–Z、0–9）。',
  },
  "Mask entered characters as solid dots (useful for PIN / passcode entry).": {
    zh: "将输入的字符掩码为实心圆点（适用于 PIN / 密码输入）。",
    "zh-tw": "將輸入的字元遮罩為實心圓點（適用於 PIN / 密碼輸入）。",
  },
  "Visual group separator after specified 1-based slot positions (`true` splits even lengths in half).":
    {
      zh: "在指定的从 1 开始的槽位位置后显示视觉分组分隔符（`true` 将偶数长度对半拆分）。",
      "zh-tw": "在指定的從 1 開始的槽位位置後顯示視覺分組分隔符（`true` 將偶數長度對半拆分）。",
    },
  'Stepper button layout: `"split"` (− left / + right) or `"stacked"` (right ↑/↓ chevrons).': {
    zh: '步进器按钮布局：`"split"`（− 在左 / + 在右）或 `"stacked"`（右侧 ↑/↓ 箭头）。',
    "zh-tw": '步進器按鈕版面：`"split"`（− 在左 / + 在右）或 `"stacked"`（右側 ↑/↓ 箭頭）。',
  },
  'Text alignment inside the numeric input (defaults to `"center"` for `split`, `"left"` for `stacked`).':
    {
      zh: '数字输入框内文本对齐方式（`split` 默认为 `"center"`，`stacked` 默认为 `"left"`）。',
      "zh-tw": '數字輸入框內文字對齊方式（`split` 預設為 `"center"`，`stacked` 預設為 `"left"`）。',
    },
  "Enable horizontal pointer-drag scrubbing on the field label (default `true` when `label` is set).":
    {
      zh: "启用字段标签上的水平指针拖动微调（设置 `label` 时默认 `true`）。",
      "zh-tw": "啟用欄位標籤上的水平指標拖曳微調（設定 `label` 時預設 `true`）。",
    },
  "Primary action button label/content.": {
    zh: "主要操作按钮的标签/内容。",
    "zh-tw": "主要操作按鈕的標籤/內容。",
  },
  "Secondary dropdown menu actions.": {
    zh: "次要下拉菜单操作。",
    "zh-tw": "次要下拉選單操作。",
  },
  "Handler invoked when clicking the primary action half.": {
    zh: "点击主要操作部分时调用的处理函数。",
    "zh-tw": "點擊主要操作部分時調用的處理函式。",
  },
  "Automatically fall back to a bottom sheet action list on mobile viewports (default `true`).": {
    zh: "在移动端视口上自动回退到底部面板操作列表（默认 `true`）。",
    "zh-tw": "在行動裝置視窗上自動回退到底部面板操作清單（預設 `true`）。",
  },
  "Invoked on every draft change while editing.": {
    zh: "编辑期间每次草稿变化时调用。",
    "zh-tw": "編輯期間每次草稿變更時調用。",
  },
  "Invoked when the user commits an edit (supports async save with spinner lock).": {
    zh: "用户提交编辑时调用（支持带加载锁定的异步保存）。",
    "zh-tw": "使用者提交編輯時呼叫（支援帶載入鎖定的非同步儲存）。",
  },
  "Invoked when the user cancels editing via Escape or Cancel button.": {
    zh: "用户通过 Escape 或取消按钮取消编辑时调用。",
    "zh-tw": "使用者透過 Escape 或取消按鈕取消編輯時呼叫。",
  },
  "Invoked whenever editing mode toggles.": {
    zh: "编辑模式切换时调用。",
    "zh-tw": "編輯模式切換時呼叫。",
  },
  "Optional validator returning an inline error message to block commit.": {
    zh: "可选校验函数，返回内联错误信息以阻止提交。",
    "zh-tw": "可選驗證函式，回傳內嵌錯誤訊息以阻止提交。",
  },
  "Enable multi-line textarea editing (default `false`).": {
    zh: "启用多行文本域编辑（默认 `false`）。",
    "zh-tw": "啟用多行文字區域編輯（預設 `false`）。",
  },
  "Optional initial minimum rows when `multiline` is `true` (default auto-grows from content with zero height jump).":
    {
      zh: "当 `multiline` 为 `true` 时可选的初始最小行数（默认根据内容自动增长，无高度跳动）。",
      "zh-tw": "當 `multiline` 為 `true` 時可選的初始最小列數（預設依內容自動成長，無高度跳動）。",
    },
  "In multiline mode, commit on plain Enter instead of Cmd/Ctrl+Enter (default `false`).": {
    zh: "多行模式下，使用 Enter 直接提交而非 Cmd/Ctrl+Enter（默认 `false`）。",
    "zh-tw": "多行模式下，使用 Enter 直接提交而非 Cmd/Ctrl+Enter（預設 `false`）。",
  },
  "Commit edits when focus leaves the input (default `true`).": {
    zh: "输入框失去焦点时提交编辑（默认 `true`）。",
    "zh-tw": "輸入框失去焦點時提交編輯（預設 `true`）。",
  },
  "Show inline confirm & cancel icon buttons while editing (default `true`).": {
    zh: "编辑时显示内联确认与取消图标按钮（默认 `true`）。",
    "zh-tw": "編輯時顯示內嵌確認與取消圖示按鈕（預設 `true`）。",
  },
  "Show subtle 1.5px pencil affordance on hover/focus (default `true`).": {
    zh: "悬停/聚焦时显示 1.5px 细线铅笔提示（默认 `true`）。",
    "zh-tw": "懸停/聚焦時顯示 1.5px 細線鉛筆提示（預設 `true`）。",
  },
  "Trim leading/trailing whitespace on commit (default `true`).": {
    zh: "提交时去除首尾空白（默认 `true`）。",
    "zh-tw": "提交時去除首尾空白（預設 `true`）。",
  },
  "Allow committing an empty string (default `true`).": {
    zh: "允许提交空字符串（默认 `true`）。",
    "zh-tw": "允許提交空字串（預設 `true`）。",
  },
  "Select all input text when entering edit mode (default `false`).": {
    zh: "进入编辑模式时全选输入文本（默认 `false`）。",
    "zh-tw": "進入編輯模式時全選輸入文字（預設 `false`）。",
  },
  'Single-date or range selection mode (default `"single"`).': {
    zh: '单日期或范围选择模式（默认 `"single"`）。',
    "zh-tw": '單日期或範圍選擇模式（預設 `"single"`）。',
  },
  "Controlled ISO date string (`YYYY-MM-DD`) in single mode.": {
    zh: "单日期模式下的受控 ISO 日期字符串（`YYYY-MM-DD`）。",
    "zh-tw": "單日期模式下的受控 ISO 日期字串（`YYYY-MM-DD`）。",
  },
  "Initial uncontrolled ISO date string (`YYYY-MM-DD`) in single mode.": {
    zh: "单日期模式下的初始非受控 ISO 日期字符串（`YYYY-MM-DD`）。",
    "zh-tw": "單日期模式下的初始非受控 ISO 日期字串（`YYYY-MM-DD`）。",
  },
  "Controlled ISO date range in range mode.": {
    zh: "范围模式下的受控 ISO 日期范围。",
    "zh-tw": "範圍模式下的受控 ISO 日期範圍。",
  },
  "Initial uncontrolled range in range mode.": {
    zh: "范围模式下的初始非受控范围。",
    "zh-tw": "範圍模式下的初始非受控範圍。",
  },
  "First day of week: `0` = Sunday, `1` = Monday (defaults to `1` for `zh`, `0` for `en`).": {
    zh: "每周第一天：`0` = 周日，`1` = 周一（`zh` 默认 `1`，`en` 默认 `0`）。",
    "zh-tw": "每週第一天：`0` = 週日，`1` = 週一（`zh` 預設 `1`，`en` 預設 `0`）。",
  },
  "Render borderless without outer card chrome (for embedding inside popovers or sheets).": {
    zh: "无边框渲染，不显示外层卡片外框（用于嵌入弹层或面板内）。",
    "zh-tw": "無邊框渲染，不顯示外層卡片外框（用於嵌入彈層或面板內）。",
  },
  "Enlarged touch targets for bottom sheets and mobile surfaces.": {
    zh: "为底部面板和移动端界面放大触控目标。",
    "zh-tw": "為底部面板與行動裝置介面放大觸控目標。",
  },
  "YYYY-MM-DD": {
    zh: "YYYY-MM-DD",
    "zh-tw": "YYYY-MM-DD",
  },
  "Controlled 24h time string (`HH:mm` or `HH:mm:ss` when `showSeconds` is true).": {
    zh: "受控 24 小时制时间字符串（`HH:mm`，当 `showSeconds` 为 true 时为 `HH:mm:ss`）。",
    "zh-tw": "受控 24 小時制時間字串（`HH:mm`，當 `showSeconds` 為 true 時為 `HH:mm:ss`）。",
  },
  "Uncontrolled initial time string.": {
    zh: "非受控的初始时间字符串。",
    "zh-tw": "非受控的初始時間字串。",
  },
  "Controlled date-time string (`YYYY-MM-DDTHH:mm` or `YYYY-MM-DDTHH:mm:ss`).": {
    zh: "受控日期时间字符串（`YYYY-MM-DDTHH:mm` 或 `YYYY-MM-DDTHH:mm:ss`）。",
    "zh-tw": "受控日期時間字串（`YYYY-MM-DDTHH:mm` 或 `YYYY-MM-DDTHH:mm:ss`）。",
  },
  "Uncontrolled initial date-time string.": {
    zh: "非受控的初始日期时间字符串。",
    "zh-tw": "非受控的初始日期時間字串。",
  },
  "Collapse middle crumbs into an interactive ellipsis menu when `items.length > maxItems`.": {
    zh: "当 `items.length > maxItems` 时，将中间面包屑折叠为可交互的省略号菜单。",
    "zh-tw": "當 `items.length > maxItems` 時，將中間麵包屑折疊為可互動的省略號選單。",
  },
  "Custom separator node between crumbs (defaults to `ChevronRight`).": {
    zh: "面包屑之间的自定义分隔节点（默认 `ChevronRight`）。",
    "zh-tw": "麵包屑之間的自訂分隔節點（預設 `ChevronRight`）。",
  },
  "Render numbered page buttons with smart ellipsis (default `true`).": {
    zh: "渲染带智能省略号的数字页码按钮（默认 `true`）。",
    "zh-tw": "渲染帶智慧省略號的數字頁碼按鈕（預設 `true`）。",
  },
  "Number of sibling pages on each side of the current page (default `1`).": {
    zh: "当前页两侧的相邻页码数量（默认 `1`）。",
    "zh-tw": "目前頁面兩側的相鄰頁碼數量（預設 `1`）。",
  },
  "Controlled open item IDs.": {
    zh: "受控的展开项 ID 列表。",
    "zh-tw": "受控的展開項 ID 列表。",
  },
  "Initial uncontrolled open item IDs.": {
    zh: "初始非受控的展开项 ID 列表。",
    "zh-tw": "初始非受控的展開項 ID 列表。",
  },
  "Opt-in bounded stagger entrance on initial mount (<= 150ms cap; default `false` for calm first paint).":
    {
      zh: "首次挂载时可选的有界交错入场动画（上限 <= 150ms；默认 `false`，保持平静的首次绘制）。",
      "zh-tw":
        "首次掛載時可選的有界交錯入場動畫（上限 <= 150ms；預設 `false`，保持平穩的首次繪製）。",
    },
  "Accepted MIME types or file extensions.": {
    zh: "接受的 MIME 类型或文件扩展名。",
    "zh-tw": "接受的 MIME 類型或檔案副檔名。",
  },
  "Maximum number of files allowed.": {
    zh: "允许的最大文件数量。",
    "zh-tw": "允許的最大檔案數量。",
  },
  'Visual variant: `"files"` (monospace IDE file tree) or `"default"` (sans-serif org/taxonomy tree).':
    {
      zh: '视觉变体：`"files"`（等宽 IDE 文件树）或 `"default"`（无衬线组织/分类树）。',
      "zh-tw": '視覺變體：`"files"`（等寬 IDE 檔案樹）或 `"default"`（無襯線組織/分類樹）。',
    },
  "Controlled expanded node IDs.": {
    zh: "受控的展开节点 ID 列表。",
    "zh-tw": "受控的展開節點 ID 列表。",
  },
  "Enable multi-select checkboxes with parent/child cascade.": {
    zh: "启用带父子级联的多选复选框。",
    "zh-tw": "啟用帶父子級聯的多選核取方塊。",
  },
  "Optional custom icon renderer for nodes (overridden by `node.icon` when provided).": {
    zh: "可选的节点自定义图标渲染函数（提供 `node.icon` 时会被覆盖）。",
    "zh-tw": "可選的節點自訂圖示渲染函式（提供 `node.icon` 時會被覆蓋）。",
  },
  "Enable `@tanstack/react-virtual` row virtualization (defaults to auto when > 120 visible nodes).":
    {
      zh: "启用 `@tanstack/react-virtual` 行虚拟化（可见节点 > 120 时默认自动启用）。",
      "zh-tw": "啟用 `@tanstack/react-virtual` 列虛擬化（可見節點 > 120 時預設自動啟用）。",
    },
  "Scroll viewport max height when virtualized (default `360`).": {
    zh: "虚拟化时的滚动视口最大高度（默认 `360`）。",
    "zh-tw": "虛擬化時的捲動視區最大高度（預設 `360`）。",
  },
  "Display full ancestor path (`Parent / Child`) for single selection.": {
    zh: "单选时显示完整祖先路径（`Parent / Child`）。",
    "zh-tw": "單選時顯示完整祖先路徑（`Parent / Child`）。",
  },
  "Maximum visible tag chips in multi-select trigger before collapsing into `+N`.": {
    zh: "多选触发器在折叠为 `+N` 前最多显示的标签芯片数。",
    "zh-tw": "多選觸發器在折疊為 `+N` 前最多顯示的標籤晶片數。",
  },
  'Controlled selected path values (`["region", "city", "district"]`).': {
    zh: '受控的已选路径值（`["region", "city", "district"]`）。',
    "zh-tw": '受控的已選路徑值（`["region", "city", "district"]`）。',
  },
  'Expand child column on click or hover (default `"click"`).': {
    zh: '点击或悬停时展开子列（默认 `"click"`）。',
    "zh-tw": '點擊或懸停時展開子欄（預設 `"click"`）。',
  },
  "Allow committing intermediate non-leaf levels on click (default `false`).": {
    zh: "允许点击时提交中间的非叶子层级（默认 `false`）。",
    "zh-tw": "允許點擊時提交中間的非葉節點層級（預設 `false`）。",
  },
  "Multi-tab mode: array of code tabs.": {
    zh: "多标签模式：代码标签数组。",
    "zh-tw": "多分頁模式：程式碼分頁陣列。",
  },
  "Single-snippet shorthand when `tabs` is omitted.": {
    zh: "省略 `tabs` 时的单代码片段简写。",
    "zh-tw": "省略 `tabs` 時的單一程式碼片段簡寫。",
  },
  "Optional header label for single-snippet mode.": {
    zh: "单代码片段模式下可选的标题标签。",
    "zh-tw": "單一程式碼片段模式下可選的標題標籤。",
  },
  "Syntax language for single-snippet mode (inferred from tab label if omitted).": {
    zh: "单代码片段模式的语法语言（省略时根据标签名推断）。",
    "zh-tw": "單一程式碼片段模式的語法語言（省略時依標籤名稱推斷）。",
  },
  "1-based line numbers to highlight with a soft accent gutter bar.": {
    zh: "以柔和强调色行号条高亮的从 1 开始的行号。",
    "zh-tw": "以柔和強調色行號條高亮的從 1 開始的行號。",
  },
  "1-based line numbers highlighted as inline diff additions (`+`).": {
    zh: "以内联 diff 新增（`+`）高亮的从 1 开始的行号。",
    "zh-tw": "以內嵌 diff 新增（`+`）高亮的從 1 開始的行號。",
  },
  "1-based line numbers highlighted as inline diff removals (`−`).": {
    zh: "以内联 diff 删除（`−`）高亮的从 1 开始的行号。",
    "zh-tw": "以內嵌 diff 刪除（`−`）高亮的從 1 開始的行號。",
  },
  "Enable/disable soft line wrapping toggle (default `false`).": {
    zh: "启用/禁用软换行开关（默认 `false`）。",
    "zh-tw": "啟用/停用軟換行開關（預設 `false`）。",
  },
  "Show wrap toggle control in header (default `true`).": {
    zh: "在头部显示换行开关控件（默认 `true`）。",
    "zh-tw": "在標頭顯示換行開關控制項（預設 `true`）。",
  },
  "Collapse long blocks behind an expand/collapse bar (defaults to `16` visible lines when `true`).":
    {
      zh: "将长代码块折叠到展开/折叠条后（为 `true` 时默认显示 `16` 行）。",
      "zh-tw": "將長程式碼區塊折疊到展開/折疊列後（為 `true` 時預設顯示 `16` 行）。",
    },
  "Maximum lines visible before collapsing (automatically enables collapse bar when exceeded).": {
    zh: "折叠前最多可见行数（超出时自动启用折叠条）。",
    "zh-tw": "折疊前最多可見行數（超出時自動啟用折疊列）。",
  },
  "Enable Shiki TextMate syntax highlighting (default `true`).": {
    zh: "启用 Shiki TextMate 语法高亮（默认 `true`）。",
    "zh-tw": "啟用 Shiki TextMate 語法高亮（預設 `true`）。",
  },
  "Override the architectural SVG illustration, or pass `false` to show the compact icon glyph box.":
    {
      zh: "覆盖架构风格 SVG 插画，或传 `false` 显示紧凑图标框。",
      "zh-tw": "覆寫架構風格 SVG 插畫，或傳 `false` 顯示精簡圖示框。",
    },
  "Number of table columns spanned by the cell.": {
    zh: "单元格跨越的表格列数。",
    "zh-tw": "儲存格跨越的表格欄數。",
  },
  "Number of table rows spanned by the cell.": {
    zh: "单元格跨越的表格行数。",
    "zh-tw": "儲存格跨越的表格列數。",
  },
  "Feather top & bottom viewport edges dynamically while overflowing vertically (default `true`).":
    {
      zh: "纵向溢出时动态羽化视口上下边缘（默认 `true`）。",
      "zh-tw": "垂直溢出時動態羽化視區上下邊緣（預設 `true`）。",
    },
  "Width divided by height (e.g. `16 / 9`, `4 / 3`, `1`).": {
    zh: "宽度除以高度（例如 `16 / 9`、`4 / 3`、`1`）。",
    "zh-tw": "寬度除以高度（例如 `16 / 9`、`4 / 3`、`1`）。",
  },
  "Controlled active slide index.": {
    zh: "受控的当前幻灯片索引。",
    "zh-tw": "受控的目前投影片索引。",
  },
  "Wrap around from last item to first and vice versa (default `true`).": {
    zh: "从最后一项循环到第一项，反之亦然（默认 `true`）。",
    "zh-tw": "從最後一項循環到第一項，反之亦然（預設 `true`）。",
  },
  "Show bottom thumbnail strip when `items.length > 1` (default `true`).": {
    zh: "当 `items.length > 1` 时显示底部缩略图条（默认 `true`）。",
    "zh-tw": "當 `items.length > 1` 時顯示底部縮圖列（預設 `true`）。",
  },
  "Show download button in the floating overlay glass capsule (default `true`).": {
    zh: "在浮动玻璃浮层胶囊中显示下载按钮（默认 `true`）。",
    "zh-tw": "在浮動玻璃浮層膠囊中顯示下載按鈕（預設 `true`）。",
  },
  "Controlled split percentage (`0` to `100`).": {
    zh: "受控的分割百分比（`0` 到 `100`）。",
    "zh-tw": "受控的分割百分比（`0` 到 `100`）。",
  },
  "Uncontrolled initial split percentage (default `50`).": {
    zh: "非受控的初始分割百分比（默认 `50`）。",
    "zh-tw": "非受控的初始分割百分比（預設 `50`）。",
  },
  "Keyboard arrow increment step in percent (default `5`; hold Shift for `1`).": {
    zh: "键盘方向键的百分比步进（默认 `5`；按住 Shift 为 `1`）。",
    "zh-tw": "鍵盤方向鍵的百分比步進（預設 `5`；按住 Shift 為 `1`）。",
  },
  'CSS aspect-ratio value (default `"16 / 10"`).': {
    zh: 'CSS aspect-ratio 值（默认 `"16 / 10"`）。',
    "zh-tw": 'CSS aspect-ratio 值（預設 `"16 / 10"`）。',
  },
  "Static mention suggestion pool (filtered by active trigger & query).": {
    zh: "静态提及建议池（按当前触发符与查询过滤）。",
    "zh-tw": "靜態提及建議池（依目前觸發符與查詢篩選）。",
  },
  "Dynamic suggestion provider (takes precedence over `items` when supplied).": {
    zh: "动态建议提供函数（提供时优先于 `items`）。",
    "zh-tw": "動態建議提供函式（提供時優先於 `items`）。",
  },
  'Active trigger characters (default `["@", "#", "/"]`).': {
    zh: '启用的触发字符（默认 `["@", "#", "/"]`）。',
    "zh-tw": '啟用的觸發字元（預設 `["@", "#", "/"]`）。',
  },
  "Custom formatter for inserted text (default `` `${trigger}${item.value ?? item.label} ` ``).": {
    zh: "插入文本的自定义格式化函数（默认 `` `${trigger}${item.value ?? item.label} ` ``）。",
    "zh-tw": "插入文字的自訂格式化函式（預設 `` `${trigger}${item.value ?? item.label} ` ``）。",
  },
  "Invoked whenever the user picks a mention item from the overlay glass popup.": {
    zh: "用户从玻璃浮层弹窗中选择提及项时调用。",
    "zh-tw": "使用者從玻璃浮層彈窗中選擇提及項時呼叫。",
  },
  "Invoked on Enter (single-line) or Cmd/Ctrl+Enter (multiline) when popup is closed.": {
    zh: "弹窗关闭时，按 Enter（单行）或 Cmd/Ctrl+Enter（多行）时调用。",
    "zh-tw": "彈窗關閉時，按 Enter（單行）或 Cmd/Ctrl+Enter（多行）時呼叫。",
  },
  "Switch between multi-line textarea (default `true`) and single-line input (`false`).": {
    zh: "在多行文本域（默认 `true`）与单行输入（`false`）之间切换。",
    "zh-tw": "在多行文字區域（預設 `true`）與單行輸入（`false`）之間切換。",
  },
  "Controlled HTML content.": {
    zh: "受控的 HTML 内容。",
    "zh-tw": "受控的 HTML 內容。",
  },
  "Uncontrolled initial HTML content.": {
    zh: "非受控的初始 HTML 内容。",
    "zh-tw": "非受控的初始 HTML 內容。",
  },
  "Fired whenever editor content changes with `(html, plainText)`.": {
    zh: "编辑器内容变化时触发，参数为 `(html, plainText)`。",
    "zh-tw": "編輯器內容變化時觸發，參數為 `(html, plainText)`。",
  },
  "Show formatting toolbar above the editor surface. Defaults to `true`.": {
    zh: "在编辑区域上方显示格式工具栏。默认 `true`。",
    "zh-tw": "在編輯區上方顯示格式工具列。預設 `true`。",
  },
  "Show live character & word count in footer. Defaults to `false`.": {
    zh: "在底部显示实时字符与词数统计。默认 `false`。",
    "zh-tw": "在底部顯示即時字元與詞數統計。預設 `false`。",
  },
  "Minimum height of the editable well in CSS length or px number. Defaults to `140`.": {
    zh: "可编辑区域的最小高度，支持 CSS 长度或 px 数值。默认 `140`。",
    "zh-tw": "可編輯區域的最小高度，支援 CSS 長度或 px 數值。預設 `140`。",
  },
  "Controlled color string (accepts HEX, RGB/RGBA, or OKLCH).": {
    zh: "受控颜色字符串（接受 HEX、RGB/RGBA 或 OKLCH）。",
    "zh-tw": "受控色彩字串（接受 HEX、RGB/RGBA 或 OKLCH）。",
  },
  "Uncontrolled initial color value (default Accent Blue).": {
    zh: "非受控的初始颜色值（默认 Accent Blue）。",
    "zh-tw": "非受控的初始色彩值（預設 Accent Blue）。",
  },
  "Invoked whenever the user picks or commits a color, formatted in the active format (or `outputFormat`).":
    {
      zh: "用户选取或提交颜色时调用，按当前格式（或 `outputFormat`）格式化。",
      "zh-tw": "使用者選取或提交色彩時呼叫，依目前格式（或 `outputFormat`）格式化。",
    },
  'Controlled color format tab (`"hex" | "rgb" | "oklch"`). Pair with `onFormatChange`.': {
    zh: '受控的颜色格式标签页（`"hex" | "rgb" | "oklch"`）。需配合 `onFormatChange`。',
    "zh-tw": '受控的色彩格式分頁（`"hex" | "rgb" | "oklch"`）。需搭配 `onFormatChange`。',
  },
  'Restrict available color format tabs (default `["hex", "rgb", "oklch"]`; single-item hides the switcher).':
    {
      zh: '限制可用的颜色格式标签页（默认 `["hex", "rgb", "oklch"]`；仅一项时隐藏切换器）。',
      "zh-tw": '限制可用的色彩格式分頁（預設 `["hex", "rgb", "oklch"]`；僅一項時隱藏切換器）。',
    },
  "Enable alpha/opacity rail & alpha output (default `true`).": {
    zh: "启用透明度/不透明度滑轨与 alpha 输出（默认 `true`）。",
    "zh-tw": "啟用透明度/不透明度滑軌與 alpha 輸出（預設 `true`）。",
  },
  "Preset swatch palette (pass `[]` to hide swatches).": {
    zh: "预设色板（传 `[]` 可隐藏色板）。",
    "zh-tw": "預設色票盤（傳 `[]` 可隱藏色票）。",
  },
  "Show copy value button inside the picker (default `true`).": {
    zh: "在取色器内显示复制值按钮（默认 `true`）。",
    "zh-tw": "在取色器內顯示複製值按鈕（預設 `true`）。",
  },
  "Explicit outline items; when omitted, headings are auto-scanned from `containerRef` or `document`.":
    {
      zh: "显式目录项；省略时将从 `containerRef` 或 `document` 自动扫描标题。",
      "zh-tw": "明確目錄項目；省略時將從 `containerRef` 或 `document` 自動掃描標題。",
    },
  "Controlled active heading ID.": {
    zh: "受控的当前标题 ID。",
    "zh-tw": "受控的目前標題 ID。",
  },
  "Optional section header title (pass `null` to hide).": {
    zh: "可选的区块标题（传 `null` 隐藏）。",
    "zh-tw": "可選的區塊標題（傳 `null` 隱藏）。",
  },
  "Optional root element to scan headings from when `items` is omitted.": {
    zh: "省略 `items` 时用于扫描标题的可选根元素。",
    "zh-tw": "省略 `items` 時用於掃描標題的可選根元素。",
  },
  'CSS selector used when auto-scanning headings (default `"h2, h3, h4"`).': {
    zh: '自动扫描标题时使用的 CSS 选择器（默认 `"h2, h3, h4"`）。',
    "zh-tw": '自動掃描標題時使用的 CSS 選擇器（預設 `"h2, h3, h4"`）。',
  },
  "Sticky header scroll offset in px when clicking a TOC item (default `80`).": {
    zh: "点击目录项时的粘性头部滚动偏移量（px，默认 `80`）。",
    "zh-tw": "點擊目錄項目時的黏性標頭捲動偏移量（px，預設 `80`）。",
  },
  'IntersectionObserver rootMargin for ScrollSpy activation (default `"-12% 0px -70% 0px"`).': {
    zh: 'ScrollSpy 激活用的 IntersectionObserver rootMargin（默认 `"-12% 0px -70% 0px"`）。',
    "zh-tw": 'ScrollSpy 啟用用的 IntersectionObserver rootMargin（預設 `"-12% 0px -70% 0px"`）。',
  },
  "Render a sticky overlay glass mobile outline trigger + bottom `ToneSheet` on mobile (default `true`).":
    {
      zh: "在移动端渲染粘性玻璃浮层目录触发器 + 底部 `ToneSheet`（默认 `true`）。",
      "zh-tw": "在行動裝置渲染黏性玻璃浮層目錄觸發器 + 底部 `ToneSheet`（預設 `true`）。",
    },
  "Force mobile sticky trigger layout regardless of viewport width.": {
    zh: "无论视口宽度如何，强制使用移动端粘性触发器布局。",
    "zh-tw": "無論視區寬度如何，強制使用行動裝置黏性觸發器版面。",
  },
  "Optional audio source URL. When omitted, runs a deterministic preview clock for waveform demos and TTS placeholders.":
    {
      zh: "可选的音频源 URL。省略时运行确定性预览时钟，用于波形演示和 TTS 占位。",
      "zh-tw": "可選的音訊來源 URL。省略時執行確定性預覽時鐘，用於波形示範與 TTS 佔位。",
    },
  "Track title shown in standard (`md`) mode.": {
    zh: "标准（`md`）模式下显示的曲目标题。",
    "zh-tw": "標準（`md`）模式下顯示的曲目標題。",
  },
  "Secondary metadata (e.g. speaker or recording date).": {
    zh: "次要元数据（例如讲者或录制日期）。",
    "zh-tw": "次要中繼資料（例如講者或錄製日期）。",
  },
  "Duration in seconds (used when `src` is omitted or before audio metadata loads).": {
    zh: "时长（秒）（`src` 省略时或音频元数据加载前使用）。",
    "zh-tw": "時長（秒）（`src` 省略時或音訊中繼資料載入前使用）。",
  },
  "Normalized waveform bar amplitudes in `[0.12, 1]`.": {
    zh: "归一化的波形条振幅，范围 `[0.12, 1]`。",
    "zh-tw": "正規化的波形條振幅，範圍 `[0.12, 1]`。",
  },
  "Playback rates cycled by the speed button.": {
    zh: "速度按钮循环切换的播放速率。",
    "zh-tw": "速度按鈕循環切換的播放速率。",
  },
  "Compact inline pill (`sm`) or full architectural card (`md`).": {
    zh: "紧凑行内胶囊（`sm`）或完整架构卡片（`md`）。",
    "zh-tw": "精簡行內膠囊（`sm`）或完整架構卡片（`md`）。",
  },
  "Active waveform & play button tint.": {
    zh: "激活波形与播放按钮的着色。",
    "zh-tw": "啟用波形與播放按鈕的著色。",
  },
  "Show mute toggle in `md` mode.": {
    zh: "在 `md` 模式下显示静音开关。",
    "zh-tw": "在 `md` 模式下顯示靜音開關。",
  },
  "Text or URL encoded into the QR matrix.": {
    zh: "编码进二维码矩阵的文本或 URL。",
    "zh-tw": "編碼進 QR 矩陣的文字或 URL。",
  },
  "Visual size in pixels.": {
    zh: "视觉尺寸（像素）。",
    "zh-tw": "視覺尺寸（像素）。",
  },
  "Module geometry style.": {
    zh: "模块几何样式。",
    "zh-tw": "模組幾何樣式。",
  },
  "Optional center emblem rendered inside a quiet-zone badge.": {
    zh: "在静区徽章内渲染的可选中心徽标。",
    "zh-tw": "在靜區徽章內渲染的可選中心徽標。",
  },
  "Optional caption shown beneath the QR code.": {
    zh: "二维码下方显示的可选说明文字。",
    "zh-tw": "QR 碼下方顯示的可選說明文字。",
  },
  "Show an action button to download the crisp SVG file.": {
    zh: "显示一个操作按钮以下载清晰的 SVG 文件。",
    "zh-tw": "顯示一個操作按鈕以下載清晰的 SVG 檔案。",
  },
  "Filename used when downloading SVG.": {
    zh: "下载 SVG 时使用的文件名。",
    "zh-tw": "下載 SVG 時使用的檔案名稱。",
  },
  "Canvas height in pixels.": {
    zh: "画布高度（像素）。",
    "zh-tw": "畫布高度（像素）。",
  },
  "Base stroke width in CSS pixels.": {
    zh: "基础笔画宽度（CSS 像素）。",
    "zh-tw": "基礎筆畫寬度（CSS 像素）。",
  },
  "Placeholder guide text shown before the first stroke.": {
    zh: "第一笔之前显示的占位引导文字。",
    "zh-tw": "第一筆之前顯示的佔位引導文字。",
  },
  "Show subtle baseline rule.": {
    zh: "显示细微的基线。",
    "zh-tw": "顯示細微的基準線。",
  },
  "Disable drawing & controls.": {
    zh: "禁用绘制与控件。",
    "zh-tw": "停用繪製與控制項。",
  },
  "Called with a PNG data URL (or `null` when cleared) after each stroke commit.": {
    zh: "每次笔画提交后调用，参数为 PNG data URL（清空时为 `null`）。",
    "zh-tw": "每次筆畫提交後呼叫，參數為 PNG data URL（清空時為 `null`）。",
  },
  "All items available to move between source and target panes.": {
    zh: "可在源面板与目标面板之间移动的所有项目。",
    "zh-tw": "可在來源面板與目標面板之間移動的所有項目。",
  },
  "Controlled list of item IDs currently in the target (right) pane.": {
    zh: "受控的当前位于目标（右侧）面板的项目 ID 列表。",
    "zh-tw": "受控的目前位於目標（右側）面板的項目 ID 列表。",
  },
  "Initial target item IDs for uncontrolled usage.": {
    zh: "非受控用法下的初始目标项目 ID 列表。",
    "zh-tw": "非受控用法下的初始目標項目 ID 列表。",
  },
  "Called whenever target IDs change.": {
    zh: "目标 ID 变化时调用。",
    "zh-tw": "目標 ID 變化時呼叫。",
  },
  "Pane titles (`[sourceTitle, targetTitle]`).": {
    zh: "面板标题（`[sourceTitle, targetTitle]`）。",
    "zh-tw": "面板標題（`[sourceTitle, targetTitle]`）。",
  },
  "Enable inline search filtering inside both panes.": {
    zh: "在两个面板内启用内联搜索过滤。",
    "zh-tw": "在兩個面板內啟用內嵌搜尋篩選。",
  },
  "Maximum scrollable height of each list body in pixels.": {
    zh: "每个列表主体的最大可滚动高度（像素）。",
    "zh-tw": "每個列表主體的最大可捲動高度（像素）。",
  },
  "Controlled step index (0-based).": {
    zh: "受控的步骤索引（从 0 开始）。",
    "zh-tw": "受控的步驟索引（從 0 開始）。",
  },
  "Initial step index for uncontrolled usage.": {
    zh: "非受控用法下的初始步骤索引。",
    "zh-tw": "非受控用法下的初始步驟索引。",
  },
  "Padding around highlighted target cutout in pixels.": {
    zh: "高亮目标挖空区域周围的留白（像素）。",
    "zh-tw": "高亮目標挖空區域周圍的留白（像素）。",
  },
  "Controlled active slide index (`0`-based).": {
    zh: "受控的当前幻灯片索引（从 `0` 开始）。",
    "zh-tw": "受控的目前投影片索引（從 `0` 開始）。",
  },
  "Wrap around from last slide to first and vice versa (default `false`).": {
    zh: "从最后一张幻灯片循环到第一张，反之亦然（默认 `false`）。",
    "zh-tw": "從最後一張投影片循環到第一張，反之亦然（預設 `false`）。",
  },
  "Automatically advance slides; automatically paused on hover, focus, or reduced-motion (default `false`).":
    {
      zh: "自动切换幻灯片；在悬停、聚焦或 reduced-motion 下自动暂停（默认 `false`）。",
      "zh-tw": "自動切換投影片；在懸停、聚焦或 reduced-motion 下自動暫停（預設 `false`）。",
    },
  "Autoplay interval in milliseconds (default `4500`).": {
    zh: "自动播放间隔（毫秒，默认 `4500`）。",
    "zh-tw": "自動播放間隔（毫秒，預設 `4500`）。",
  },
  "Visible slides per viewport width (default `1`).": {
    zh: "每个视口宽度可见的幻灯片数（默认 `1`）。",
    "zh-tw": "每個視區寬度可見的投影片數（預設 `1`）。",
  },
  "Gap between slides in pixels (default `12`).": {
    zh: "幻灯片之间的间距（像素，默认 `12`）。",
    "zh-tw": "投影片之間的間距（像素，預設 `12`）。",
  },
  'Snap alignment (`"start"` or `"center"`, default `"start"`).': {
    zh: '吸附对齐方式（`"start"` 或 `"center"`，默认 `"start"`）。',
    "zh-tw": '吸附對齊方式（`"start"` 或 `"center"`，預設 `"start"`）。',
  },
  "Show floating overlay glass prev/next arrows (default `true`).": {
    zh: "显示浮动玻璃浮层上/下一页箭头（默认 `true`）。",
    "zh-tw": "顯示浮動玻璃浮層上/下一張箭頭（預設 `true`）。",
  },
  "Show bottom indicator dots (default `true`).": {
    zh: "显示底部指示点（默认 `true`）。",
    "zh-tw": "顯示底部指示點（預設 `true`）。",
  },
  'Place indicators `"below"` the track or as an `"overlay"` glass capsule inside the bottom edge (default `"below"`).':
    {
      zh: '将指示器放在轨道 `"below"`，或作为 `"overlay"` 玻璃胶囊放在底部边缘内（默认 `"below"`）。',
      "zh-tw":
        '將指示器放在軌道 `"below"`，或作為 `"overlay"` 玻璃膠囊放在底部邊緣內（預設 `"below"`）。',
    },
  "Navigation stack ordered bottom-to-top; last item is the active foreground screen.": {
    zh: "导航栈按从底到顶排序；最后一项为当前前台屏幕。",
    "zh-tw": "導覽堆疊按從底到頂排序；最後一項為目前前景畫面。",
  },
  "Invoked when the user completes an edge-swipe back gesture or triggers pop.": {
    zh: "用户完成边缘滑动返回手势或触发 pop 时调用。",
    "zh-tw": "使用者完成邊緣滑動返回手勢或觸發 pop 時呼叫。",
  },
  "Enable iOS-style left-edge swipe-back gesture when stack depth > 1 (default `true`).": {
    zh: "当栈深度 > 1 时启用 iOS 风格左边缘滑动返回手势（默认 `true`）。",
    "zh-tw": "當堆疊深度 > 1 時啟用 iOS 風格左邊緣滑動返回手勢（預設 `true`）。",
  },
  "Left-edge activation zone width in px (default `28`).": {
    zh: "左边缘激活区宽度（px，默认 `28`）。",
    "zh-tw": "左邊緣啟用區寬度（px，預設 `28`）。",
  },
  "Fraction of container width required to commit pop on release (default `0.35`).": {
    zh: "释放时提交 pop 所需的容器宽度比例（默认 `0.35`）。",
    "zh-tw": "放開時提交 pop 所需的容器寬度比例（預設 `0.35`）。",
  },
  "Render inside a bounded container instead of `min-h-dvh` (ideal for previews/split views).": {
    zh: "在有界容器内渲染而非 `min-h-dvh`（适合预览/分屏视图）。",
    "zh-tw": "在有界容器內渲染而非 `min-h-dvh`（適合預覽/分割視圖）。",
  },
  "Callback invoked when the user cancels.": {
    zh: "用户取消时调用的回调。",
    "zh-tw": "使用者取消時呼叫的回呼。",
  },
  'When to reveal the trailing cancel button (default `"focus"`).': {
    zh: '何时显示尾部的取消按钮（默认 `"focus"`）。',
    "zh-tw": '何時顯示尾部的取消按鈕（預設 `"focus"`）。',
  },
  "Optional recent search queries shown when focused with empty query.": {
    zh: "聚焦且查询为空时显示的可选最近搜索词。",
    "zh-tw": "聚焦且查詢為空時顯示的可選最近搜尋詞。",
  },
  "Optional hot/trending search pills shown when focused with empty query.": {
    zh: "聚焦且查询为空时显示的可选热门/趋势搜索胶囊。",
    "zh-tw": "聚焦且查詢為空時顯示的可選熱門/趨勢搜尋膠囊。",
  },
  "Optional live suggestions shown while typing.": {
    zh: "输入时显示的可选实时建议。",
    "zh-tw": "輸入時顯示的可選即時建議。",
  },
  'Scroll container height (default `360`). Pass `"100%"` to fill parent flex height.': {
    zh: '滚动容器高度（默认 `360`）。传 `"100%"` 以填满父级 flex 高度。',
    "zh-tw": '捲動容器高度（預設 `360`）。傳 `"100%"` 以填滿父層 flex 高度。',
  },
  "Keep section headings sticky at the top while scrolling (default `true`).": {
    zh: "滚动时保持区块标题吸顶（默认 `true`）。",
    "zh-tw": "捲動時保持區塊標題吸頂（預設 `true`）。",
  },
  "Optional item click handler (used by default item renderer).": {
    zh: "可选的项点击处理函数（供默认项渲染器使用）。",
    "zh-tw": "可選的項目點擊處理函式（供預設項目渲染器使用）。",
  },
  "Optional custom item renderer.": {
    zh: "可选的自定义项渲染函数。",
    "zh-tw": "可選的自訂項目渲染函式。",
  },
  "Fired whenever the active index letter changes via scroll or rail scrub.": {
    zh: "通过滚动或字母轨道拖动改变当前索引字母时触发。",
    "zh-tw": "透過捲動或字母軌道拖曳改變目前索引字母時觸發。",
  },
  "Whether additional pages can still be fetched.": {
    zh: "是否仍可拉取更多页面。",
    "zh-tw": "是否仍可載入更多頁面。",
  },
  "Async or sync loader invoked when the sentinel enters the trigger threshold.": {
    zh: "哨兵进入触发阈值时调用的异步或同步加载函数。",
    "zh-tw": "哨兵進入觸發閾值時呼叫的非同步或同步載入函式。",
  },
  "Optional controlled loading state (falls back to internal promise tracking).": {
    zh: "可选的受控加载状态（未提供时回退到内部 Promise 跟踪）。",
    "zh-tw": "可選的受控載入狀態（未提供時回退至內部 Promise 追蹤）。",
  },
  "Error state or message that displays an inline retry control.": {
    zh: "显示内联重试控件的错误状态或消息。",
    "zh-tw": "顯示內嵌重試控制項的錯誤狀態或訊息。",
  },
  "Distance in px before the bottom edge at which loading pre-triggers (default `180`).": {
    zh: "距离底部边缘多少 px 时预触发加载（默认 `180`）。",
    "zh-tw": "距離底部邊緣多少 px 時預觸發載入（預設 `180`）。",
  },
  "Optional scroll container ref when scrolling inside a bounded overflow box.": {
    zh: "在固定溢出框内滚动时可选的滚动容器 ref。",
    "zh-tw": "在有界溢出框內捲動時可選的捲動容器 ref。",
  },
  "Pause automatic observer triggers (e.g. while a modal or parent refresh is active).": {
    zh: "暂停自动 observer 触发（例如在弹窗或父级刷新进行中时）。",
    "zh-tw": "暫停自動 observer 觸發（例如在彈窗或父層重新整理進行中時）。",
  },
  "Controls visibility when rendered as a bottom sheet overlay (default `true`).": {
    zh: "以底部抽屉浮层渲染时控制可见性（默认 `true`）。",
    "zh-tw": "以底部抽屜浮層渲染時控制可見性（預設 `true`）。",
  },
  "Fired whenever a digit or extra key is pressed.": {
    zh: "按下任意数字键或额外键时触发。",
    "zh-tw": "按下任意數字鍵或額外鍵時觸發。",
  },
  "Fired on backspace tap or repeated long-press hold.": {
    zh: "点击退格键或长按连续触发时调用。",
    "zh-tw": "點擊退格鍵或長按連續觸發時呼叫。",
  },
  'Fired on confirm/submit key press (primarily in `mode="sidebar"`).': {
    zh: '按下确认/提交键时触发（主要用于 `mode="sidebar"`）。',
    "zh-tw": '按下確認/提交鍵時觸發（主要用於 `mode="sidebar"`）。',
  },
  '`"default"` renders a 3-column pad; `"sidebar"` adds a right-hand Delete + Confirm column.': {
    zh: '`"default"` 渲染 3 列按键区；`"sidebar"` 增加右侧删除 + 确认列。',
    "zh-tw": '`"default"` 渲染 3 欄按鍵區；`"sidebar"` 增加右側刪除 + 確認欄。',
  },
  'Optional bottom-left extra key (e.g. `"."` for currency or `"X"` for ID). Pass `null` to hide.':
    {
      zh: '可选的左下角额外键（例如货币用 `"."`、ID 用 `"X"`）。传 `null` 隐藏。',
      "zh-tw": '可選的左下角額外鍵（例如貨幣用 `"."`、ID 用 `"X"`）。傳 `null` 隱藏。',
    },
  "Randomize 0–9 key positions when mounted/opened (useful for payment PINs).": {
    zh: "挂载/打开时随机打乱 0–9 按键位置（适用于支付 PIN 码）。",
    "zh-tw": "掛載/開啟時隨機打亂 0–9 按鍵位置（適用於支付 PIN 碼）。",
  },
  "Optional header title bar (with dismiss chevron).": {
    zh: "可选的顶部标题栏（含关闭箭头）。",
    "zh-tw": "可選的頂部標題列（含關閉箭頭）。",
  },
  "Render inline inside a card/container instead of fixed to the bottom viewport edge.": {
    zh: "内联渲染在卡片/容器内，而非固定在视口底部。",
    "zh-tw": "內嵌渲染在卡片/容器內，而非固定在視窗底部。",
  },
  "Optional concise group header label.": {
    zh: "可选的简洁分组标题标签。",
    "zh-tw": "可選的簡潔群組標題標籤。",
  },
  "Optional concise group footnote beneath the card.": {
    zh: "可选的卡片下方简洁分组脚注。",
    "zh-tw": "可選的卡片下方簡潔群組腳註。",
  },
  '`"inset"` renders an iOS Inset Grouped rounded card; `"plain"` renders edge-to-edge rails.': {
    zh: '`"inset"` 渲染 iOS 内嵌分组圆角卡片；`"plain"` 渲染通栏列表行。',
    "zh-tw": '`"inset"` 渲染 iOS 內嵌分組圓角卡片；`"plain"` 渲染滿版列表列。',
  },
  "Render a trailing disclosure chevron (defaults to `true` when `onClick` or `href` is set).": {
    zh: "渲染右侧展开箭头（设置 `onClick` 或 `href` 时默认 `true`）。",
    "zh-tw": "渲染右側展開箭頭（設定 `onClick` 或 `href` 時預設 `true`）。",
  },
  "Destructive red text styling (e.g. Sign out / Delete account).": {
    zh: "破坏性红色文字样式（例如退出登录 / 删除账号）。",
    "zh-tw": "破壞性紅色文字樣式（例如登出 / 刪除帳號）。",
  },
  "Compact icon actions on the leading side (e.g. Favorite, Support, Cart).": {
    zh: "左侧紧凑图标操作（例如收藏、客服、购物车）。",
    "zh-tw": "左側精簡圖示操作（例如收藏、客服、購物車）。",
  },
  "Optional leading price / summary block (alternative or complement to icon actions).": {
    zh: "可选的左侧价格 / 摘要块（可替代或补充图标操作）。",
    "zh-tw": "可選的左側價格 / 摘要區塊（可替代或補充圖示操作）。",
  },
  "Primary right-aligned CTA button.": {
    zh: "右侧对齐的主 CTA 按钮。",
    "zh-tw": "右側對齊的主 CTA 按鈕。",
  },
  "Optional secondary right-aligned CTA button paired beside primaryAction.": {
    zh: "可选的右侧次要 CTA 按钮，与 primaryAction 并排显示。",
    "zh-tw": "可選的右側次要 CTA 按鈕，與 primaryAction 並排顯示。",
  },
  'Positioning mode (default `"fixed"`). Use `"static"` or `"sticky"` inside embedded previews.': {
    zh: '定位模式（默认 `"fixed"`）。在嵌入式预览中使用 `"static"` 或 `"sticky"`。',
    "zh-tw": '定位模式（預設 `"fixed"`）。在內嵌預覽中使用 `"static"` 或 `"sticky"`。',
  },
  "Controlled collapsed state.": {
    zh: "受控折叠状态。",
    "zh-tw": "受控收合狀態。",
  },
  "Shared channel ID for synchronized crosshairs inside `ToneChartSyncProvider`.": {
    zh: "用于在 `ToneChartSyncProvider` 内同步准星的共享通道 ID。",
    "zh-tw": "用於在 `ToneChartSyncProvider` 內同步準星的共享通道 ID。",
  },
  'Solid neutral paper card (default `"solid"`) or overlay glass surface when floated': {
    zh: '实体中性纸感卡片（默认 `"solid"`），悬浮时也可使用覆盖层玻璃表面',
    "zh-tw": '實體中性紙感卡片（預設 `"solid"`），懸浮時也可使用覆蓋層玻璃表面',
  },
  'Overlay glass tier ("bar" | "floating").': {
    zh: '覆盖层玻璃层级（"bar" | "floating"）。',
    "zh-tw": '覆蓋層玻璃層級（"bar" | "floating"）。',
  },
  "When true (e.g. route `<Link>` bars), updates visual preview during drag and calls `onSelect` once on release.":
    {
      zh: "为 true 时（例如路由 `<Link>` 栏），拖动过程中更新视觉预览，并在松手时调用一次 `onSelect`。",
      "zh-tw":
        "為 true 時（例如路由 `<Link>` 列），拖曳過程中更新視覺預覽，並在放開時呼叫一次 `onSelect`。",
    },
  "Key that triggers a crisp cross-fade swap transition when changed.": {
    zh: "值变化时触发清晰交叉淡入淡出切换过渡的 key。",
    "zh-tw": "值變更時觸發清晰交叉淡入淡出切換過渡的 key。",
  },
  'Render host HTML element (default `"div"`).': {
    zh: '渲染的宿主 HTML 元素（默认 `"div"`）。',
    "zh-tw": '渲染的宿主 HTML 元素（預設 `"div"`）。',
  },
  'Optional button type when `as="button"`.': {
    zh: '`as="button"` 时可选的按钮 type。',
    "zh-tw": '`as="button"` 時可選的按鈕 type。',
  },
  'Strict overlay-only tier: sticky chrome bar (`"bar"`) or floating overlay (`"floating"`, default).':
    {
      zh: '严格仅覆盖层层级：粘性导航条（`"bar"`）或浮动覆盖层（`"floating"`，默认）。',
      "zh-tw": '嚴格僅覆蓋層層級：黏性導覽列（`"bar"`）或浮動覆蓋層（`"floating"`，預設）。',
    },
  "Opt in to translucent frosted glass strictly when placed directly over photography, maps, or video.":
    {
      zh: "已弃用兼容属性：ToneGlass 现默认统一呈现纯 CSS 液态玻璃，保留此属性仅为向后兼容。",
      "zh-tw": "已棄用相容屬性：ToneGlass 現預設統一呈現純 CSS 液態玻璃，保留此屬性僅為向後相容。",
    },
  "Alias for `scrollTarget`.": {
    zh: "`scrollTarget` 的别名。",
    "zh-tw": "`scrollTarget` 的別名。",
  },
  "Keep a subtle bottom divider visible before the user scrolls (e.g. inside `ToneAppShell`).": {
    zh: "在用户滚动前保留细微底部分隔线（例如在 `ToneAppShell` 内）。",
    "zh-tw": "在使用者捲動前保留細微底部分隔線（例如在 `ToneAppShell` 內）。",
  },
  "Optional custom 1.5px optical linear icon (defaults to `Crosshair`; pass `null` to omit).": {
    zh: "可选的自定义 1.5px 光学线性图标（默认 `Crosshair`；传 `null` 省略）。",
    "zh-tw": "可選的自訂 1.5px 光學線性圖示（預設 `Crosshair`；傳 `null` 省略）。",
  },
  "File name or path (e.g. `button.tsx`, `tokens.css`, `archive.zip`).": {
    zh: "文件名或路径（例如 `button.tsx`、`tokens.css`、`archive.zip`）。",
    "zh-tw": "檔案名稱或路徑（例如 `button.tsx`、`tokens.css`、`archive.zip`）。",
  },
  "Kept for drop-in parity with legacy file-icon APIs; ToneFileIcon always maps by filename/extension.":
    {
      zh: "为与旧版文件图标 API 直接兼容而保留；ToneFileIcon 始终按文件名/扩展名映射。",
      "zh-tw": "為與舊版檔案圖示 API 直接相容而保留；ToneFileIcon 始終依檔案名稱/副檔名對應。",
    },
  "Image or media source URL.": {
    zh: "图片或媒体源 URL。",
    "zh-tw": "圖片或媒體來源 URL。",
  },
  "Accessible screen-reader text for the status indicator": {
    zh: "状态指示器的无障碍屏幕阅读器文本",
    "zh-tw": "狀態指示器的無障礙螢幕閱讀器文字",
  },
  "Controls expanded/collapsed state via interruptible zero-reflow CSS `grid-template-rows: 0fr -> 1fr`.":
    {
      zh: "通过可中断、零重排的 CSS `grid-template-rows: 0fr -> 1fr` 控制展开/折叠状态。",
      "zh-tw": "透過可中斷、零重排的 CSS `grid-template-rows: 0fr -> 1fr` 控制展開/收合狀態。",
    },
  "Optional class applied to the inner clipping container (`min-height: 0; overflow: hidden`).": {
    zh: "可选的类名，应用于内部裁剪容器（`min-height: 0; overflow: hidden`）。",
    "zh-tw": "可選的類別，套用於內部裁剪容器（`min-height: 0; overflow: hidden`）。",
  },
  "When `true`, unmounts children after the collapse transition settles (default `false`).": {
    zh: "为 `true` 时，在折叠过渡结束后卸载子元素（默认 `false`）。",
    "zh-tw": "為 `true` 時，在收合過渡結束後卸載子元素（預設 `false`）。",
  },
  "Fired once the expand or collapse transition settles.": {
    zh: "展开或折叠过渡结束时触发一次。",
    "zh-tw": "展開或收合過渡結束時觸發一次。",
  },
  "Field API object passed by `<form.Field>` from `@tanstack/react-form` (`useToneForm`).": {
    zh: "由 `@tanstack/react-form` 的 `<form.Field>` 传入的字段 API 对象（`useToneForm`）。",
    "zh-tw": "由 `@tanstack/react-form` 的 `<form.Field>` 傳入的欄位 API 物件（`useToneForm`）。",
  },
  "Show validation error even before the field has been blurred/touched (default `false`).": {
    zh: "即使字段尚未失焦/触碰也显示校验错误（默认 `false`）。",
    "zh-tw": "即使欄位尚未失焦/觸碰也顯示驗證錯誤（預設 `false`）。",
  },
  "Numeric count displayed by the indicator.": {
    zh: "指示器显示的数字计数。",
    "zh-tw": "指示器顯示的數字計數。",
  },
  "Enables row or item selection.": {
    zh: "启用行或项选择。",
    "zh-tw": "啟用列或項目選取。",
  },
  "Grouped navigation or option sections.": {
    zh: "分组的导航或选项区段。",
    "zh-tw": "分組的導覽或選項區段。",
  },
  "Optional third pane enabling a 3-column workbench layout": {
    zh: "可选的第三窗格，启用 3 列工作台布局",
    "zh-tw": "可選的第三窗格，啟用 3 欄工作台版面",
  },
  "Automatically stack vertically when container width falls below this threshold (px)": {
    zh: "容器宽度低于此阈值（px）时自动垂直堆叠",
    "zh-tw": "容器寬度低於此閾值（px）時自動垂直堆疊",
  },
  "Ratio of first pane (0.1..0.9, default 0.42 for 2-pane or 0.24 for 3-pane)": {
    zh: "第一窗格比例（0.1..0.9，双窗格默认 0.42，三窗格默认 0.24）",
    "zh-tw": "第一窗格比例（0.1..0.9，雙窗格預設 0.42，三窗格預設 0.24）",
  },
  "Aspect ratio (width / height, e.g. 16 / 9).": {
    zh: "宽高比（width / height，例如 16 / 9）。",
    "zh-tw": "寬高比（width / height，例如 16 / 9）。",
  },
  "Ratio of third pane when `third` is provided (0.1..0.5, default 0.26)": {
    zh: "提供 `third` 时第三窗格的比例（0.1..0.5，默认 0.26）",
    "zh-tw": "提供 `third` 時第三窗格的比例（0.1..0.5，預設 0.26）",
  },
  "Persist pane ratios across reloads via localStorage": {
    zh: "通过 localStorage 跨刷新持久化窗格比例",
    "zh-tw": "透過 localStorage 跨重新整理持久化窗格比例",
  },
  'Allow collapsing first pane (`true`/`"first"`), second (`"second"`), or both edges (`"both"`)': {
    zh: '允许折叠第一窗格（`true`/`"first"`）、第二窗格（`"second"`）或两侧边缘（`"both"`）',
    "zh-tw": '允許收合第一窗格（`true`/`"first"`）、第二窗格（`"second"`）或兩側邊緣（`"both"`）',
  },
  "Labels shown on the floating overlay glass restore pill": {
    zh: "浮动覆盖层玻璃恢复胶囊上显示的标签",
    "zh-tw": "浮動覆蓋層玻璃恢復膠囊上顯示的標籤",
  },
  "Earliest selectable ISO date (`YYYY-MM-DD`)": {
    zh: "最早可选 ISO 日期（`YYYY-MM-DD`）",
    "zh-tw": "最早可選 ISO 日期（`YYYY-MM-DD`）",
  },
  "Latest selectable ISO date (`YYYY-MM-DD`)": {
    zh: "最晚可选 ISO 日期（`YYYY-MM-DD`）",
    "zh-tw": "最晚可選 ISO 日期（`YYYY-MM-DD`）",
  },
  "Explicit disabled ISO dates or predicate `(iso) => boolean`": {
    zh: "显式禁用的 ISO 日期或判定函数 `(iso) => boolean`",
    "zh-tw": "明確停用的 ISO 日期或判定函式 `(iso) => boolean`",
  },
  "Custom preset ranges replacing built-in 7d/30d/90d/MTD": {
    zh: "替换内置 7d/30d/90d/MTD 的自定义预设范围",
    "zh-tw": "替換內建 7d/30d/90d/MTD 的自訂預設範圍",
  },
  "Optional deterministic anchor date (`YYYY-MM-DD`) for SSR-safe default range & presets": {
    zh: "可选的确定性锚点日期（`YYYY-MM-DD`），用于 SSR 安全的默认范围与预设",
    "zh-tw": "可選的確定性錨點日期（`YYYY-MM-DD`），用於 SSR 安全的預設範圍與預設集",
  },
  "Automatically render inside a bottom ToneSheet on mobile viewports (default true)": {
    zh: "在移动端视口自动渲染于底部 ToneSheet 内（默认 true）",
    "zh-tw": "在行動裝置視窗自動渲染於底部 ToneSheet 內（預設 true）",
  },
  "Force mobile bottom-sheet rendering regardless of viewport width": {
    zh: "无论视口宽度如何，强制使用移动端底部抽屉渲染",
    "zh-tw": "無論視窗寬度如何，強制使用行動裝置底部抽屜渲染",
  },
  "Optional AND / OR combiner for multi-rule filtering": {
    zh: "多规则过滤时可选的 AND / OR 组合方式",
    "zh-tw": "多規則篩選時可選的 AND / OR 組合方式",
  },
  "Enable creating new saved views from active rules": {
    zh: "启用从当前规则创建新保存视图",
    "zh-tw": "啟用從目前規則建立新儲存檢視",
  },
  "Enable built-in `?` / `mod+/` toggle for ToneShortcutSheet (default true)": {
    zh: "启用 ToneShortcutSheet 的内置 `?` / `mod+/` 开关（默认 true）",
    "zh-tw": "啟用 ToneShortcutSheet 的內建 `?` / `mod+/` 開關（預設 true）",
  },
  'e.g. "mod+k", "shift+?", "g i", "t"': {
    zh: '例如 "mod+k"、"shift+?"、"g i"、"t"',
    "zh-tw": '例如 "mod+k"、"shift+?"、"g i"、"t"',
  },
  'Controlled shortcut string, e.g. `"mod+k"` or `"mod+shift+p"`': {
    zh: '受控快捷键字符串，例如 `"mod+k"` 或 `"mod+shift+p"`',
    "zh-tw": '受控快捷鍵字串，例如 `"mod+k"` 或 `"mod+shift+p"`',
  },
  "Existing bindings to detect collisions against": {
    zh: "用于检测冲突的现有绑定",
    "zh-tw": "用於偵測衝突的現有綁定",
  },
  "Master list pane": {
    zh: "主列表面板",
    "zh-tw": "主清單面板",
  },
  "Detail view pane (render `null` when nothing is selected)": {
    zh: "详情视图面板（未选中任何项时渲染 `null`）",
    "zh-tw": "詳情檢視面板（未選取任何項目時渲染 `null`）",
  },
  "Optional third inspector rail on wide desktops": {
    zh: "宽屏桌面端可选的第三检查器侧栏",
    "zh-tw": "寬螢幕桌面端可選的第三檢查器側欄",
  },
  "Ordered item IDs for `j` / `k` keyboard navigation": {
    zh: "用于 `j` / `k` 键盘导航的有序项 ID",
    "zh-tw": "用於 `j` / `k` 鍵盤導覽的有序項目 ID",
  },
  "Title displayed in mobile detail sheet": {
    zh: "移动端详情抽屉中显示的标题",
    "zh-tw": "行動裝置詳情抽屜中顯示的標題",
  },
  "Placeholder rendered when `detail` is null/undefined": {
    zh: "`detail` 为 null/undefined 时渲染的占位内容",
    "zh-tw": "`detail` 為 null/undefined 時渲染的佔位內容",
  },
  "Inherited locks: `roleId -> resourceId -> true` (cannot be toggled locally)": {
    zh: "继承的锁定：`roleId -> resourceId -> true`（无法在本地切换）",
    "zh-tw": "繼承的鎖定：`roleId -> resourceId -> true`（無法在本機切換）",
  },
  "When supplied, tracks dirty delta and reveals an overlay glass ToneFloatingBar": {
    zh: "提供时，追踪未保存变更并在出现时显示覆盖层玻璃 ToneFloatingBar",
    "zh-tw": "提供時，追蹤未儲存變更並在出現時顯示覆蓋層玻璃 ToneFloatingBar",
  },
  'Curve interpolation mode (`"smooth" | "linear" | "step"`); overrides `smooth` when set.': {
    zh: '曲线插值模式（`"smooth" | "linear" | "step"`）；设置后覆盖 `smooth`。',
    "zh-tw": '曲線插值模式（`"smooth" | "linear" | "step"`）；設定後覆寫 `smooth`。',
  },
  "Stack series cumulatively as a stacked area/line chart.": {
    zh: "将系列累加堆叠为堆叠面积图/折线图。",
    "zh-tw": "將系列累加堆疊為堆疊區域圖/折線圖。",
  },
  "Enable pointer/keyboard hover crosshair with floating tabular value readout (default `false`).":
    {
      zh: "启用指针/键盘悬停准星及浮动表格数值读数（默认 `false`）。",
      "zh-tw": "啟用指標/鍵盤懸停準星及浮動表格數值讀數（預設 `false`）。",
    },
  "Optional x-axis labels paired with `data` for interactive readout.": {
    zh: "与 `data` 配对用于交互读数的可选 x 轴标签。",
    "zh-tw": "與 `data` 配對用於互動讀數的可選 x 軸標籤。",
  },
  "Custom formatter for interactive readout values.": {
    zh: "交互读数数值的自定义格式化函数。",
    "zh-tw": "互動讀數數值的自訂格式化函式。",
  },
  "Optional horizontal baseline / reference value drawn as a subtle dashed hairline.": {
    zh: "可选的水平基线 / 参考值，以细微虚线发丝线绘制。",
    "zh-tw": "可選的水平基準線 / 參考值，以細微虛線髮絲線繪製。",
  },
  "Enable entrance draw/grow animation (default `true`; set `false` inside dense KPI grids).": {
    zh: "启用入场绘制/生长动画（默认 `true`；在密集 KPI 网格中设为 `false`）。",
    "zh-tw": "啟用入場繪製/成長動畫（預設 `true`；在密集 KPI 網格中設為 `false`）。",
  },
  "Automatically adapt SVG viewBox width to parent container via ResizeObserver so curves, dots, and tooltips never clip or distort. Also enabled when `className` includes `w-full`.":
    {
      zh: "通过 ResizeObserver 自动适配 SVG viewBox 宽度到父容器，确保曲线、圆点和提示框不被裁剪或变形。当 `className` 包含 `w-full` 时也会启用。",
      "zh-tw":
        "透過 ResizeObserver 自動適配 SVG viewBox 寬度到父容器，確保曲線、圓點與提示框不被裁剪或變形。當 `className` 包含 `w-full` 時也會啟用。",
    },
  "Stack bars vertically/horizontally per category.": {
    zh: "按类别垂直/水平堆叠柱条。",
    "zh-tw": "依類別垂直/水平堆疊柱條。",
  },
  "Render 100% normalized stacked bars (implies `stacked`).": {
    zh: "渲染 100% 归一化堆叠柱条（隐含 `stacked`）。",
    "zh-tw": "渲染 100% 正規化堆疊柱條（隱含 `stacked`）。",
  },
  "Render direct tabular value labels above/beside bars.": {
    zh: "在柱条上方/旁直接渲染表格数值标签。",
    "zh-tw": "在柱條上方/旁直接渲染表格數值標籤。",
  },
  "Optional target total for milestone progress (defaults to sum of positive segment values)": {
    zh: "里程碑进度的可选目标总量（默认为各分段正值之和）",
    "zh-tw": "里程碑進度的可選目標總量（預設為各分段正值之和）",
  },
  "Optional header title rendered above the segmented track": {
    zh: "分段轨道上方渲染的可选标题",
    "zh-tw": "分段軌道上方渲染的可選標題",
  },
  "Display formatted total (or `sum / total` in milestone mode) at top-right (default `true`)": {
    zh: "在右上角显示格式化总量（里程碑模式下为 `sum / total`）（默认 `true`）",
    "zh-tw": "在右上角顯示格式化總量（里程碑模式下為 `sum / total`）（預設 `true`）",
  },
  "Bar track height in px (default `10`)": {
    zh: "柱条轨道高度（px，默认 `10`）",
    "zh-tw": "柱條軌道高度（px，預設 `10`）",
  },
  "Display compact interactive dot-legend below the bar (default `true`)": {
    zh: "在柱条下方显示紧凑交互圆点图例（默认 `true`）",
    "zh-tw": "在柱條下方顯示精簡互動圓點圖例（預設 `true`）",
  },
  "Display percentage share beside each legend item (default `true`)": {
    zh: "在每个图例项旁显示百分比份额（默认 `true`）",
    "zh-tw": "在每個圖例項目旁顯示百分比份額（預設 `true`）",
  },
  "Controlled active/selected segment id": {
    zh: "受控的激活/选中分段 id",
    "zh-tw": "受控的啟用/選取分段 id",
  },
  "Concise factual line shown in the empty state.": {
    zh: "空状态下显示的简洁事实说明。",
    "zh-tw": "空狀態下顯示的簡潔事實說明。",
  },
  "Optional tabular dataset enabling one-click Chart ↔ Data Table toggle.": {
    zh: "可选表格数据集，启用一键图表 ↔ 数据表切换。",
    "zh-tw": "可選表格資料集，啟用一鍵圖表 ↔ 資料表切換。",
  },
  "Optional CSV export handler (renders a precision export icon button in the header).": {
    zh: "可选 CSV 导出处理函数（在标题栏渲染精确导出图标按钮）。",
    "zh-tw": "可選 CSV 匯出處理函式（在標題列渲染精確匯出圖示按鈕）。",
  },
  "Single-file filename (optional when `files` is provided)": {
    zh: "单文件文件名（提供 `files` 时可选）",
    "zh-tw": "單一檔案名稱（提供 `files` 時可選）",
  },
  "Single-file hunks (optional when `files` is provided)": {
    zh: "单文件差异块（提供 `files` 时可选）",
    "zh-tw": "單一檔案差異區塊（提供 `files` 時可選）",
  },
  "Multi-file diff tabs; when provided, overrides single-file `filename`/`hunks`": {
    zh: "多文件差异标签页；提供时覆盖单文件的 `filename`/`hunks`",
    "zh-tw": "多檔案差異分頁；提供時覆寫單一檔案的 `filename`/`hunks`",
  },
  "Controlled active file id in multi-file mode": {
    zh: "多文件模式下受控的当前文件 id",
    "zh-tw": "多檔案模式下受控的目前檔案 id",
  },
  "Called when the user switches files in multi-file mode": {
    zh: "用户在多文件模式下切换文件时调用",
    "zh-tw": "使用者多檔案模式下切換檔案時呼叫",
  },
  "Consecutive context line threshold before folding middle rows (default `6`, `0` disables folding)":
    {
      zh: "折叠中间行前的连续上下文行阈值（默认 `6`，`0` 禁用折叠）",
      "zh-tw": "摺疊中間列前的連續上下文列閾值（預設 `6`，`0` 停用摺疊）",
    },
  "Optional raw before/after text to auto-generate Myers diff hunks via `diff` (`structuredPatch`).":
    {
      zh: "可选的原始前后文本，通过 `diff`（`structuredPatch`）自动生成 Myers 差异块。",
      "zh-tw": "可選的原始前後文字，透過 `diff`（`structuredPatch`）自動產生 Myers 差異區塊。",
    },
  "Optional trigger inside the popover to open a full `ToneContextTray`": {
    zh: "弹出层内可选触发器，用于打开完整 `ToneContextTray`",
    "zh-tw": "彈出層內可選觸發器，用於開啟完整 `ToneContextTray`",
  },
  "Optional handler to stop/abort an active streaming generation": {
    zh: "用于停止/中止进行中流式生成的可选处理函数",
    "zh-tw": "用於停止/中止進行中串流生成的可選處理函式",
  },
  "Custom label for the stop button": {
    zh: "停止按钮的自定义标签",
    "zh-tw": "停止按鈕的自訂標籤",
  },
  "Distance from bottom (px) before auto-stick pauses (default `64`)": {
    zh: "自动吸底暂停前距底部的距离（px，默认 `64`）",
    "zh-tw": "自動吸底暫停前距底部的距離（px，預設 `64`）",
  },
  'Optional approval prompt message rendered when `status === "awaiting_approval"`': {
    zh: '`status === "awaiting_approval"` 时渲染的可选审批提示消息',
    "zh-tw": '`status === "awaiting_approval"` 時渲染的可選審批提示訊息',
  },
  'Approve execution when `status === "awaiting_approval"`': {
    zh: '`status === "awaiting_approval"` 时批准执行',
    "zh-tw": '`status === "awaiting_approval"` 時核准執行',
  },
  'Reject execution when `status === "awaiting_approval"`': {
    zh: '`status === "awaiting_approval"` 时拒绝执行',
    "zh-tw": '`status === "awaiting_approval"` 時拒絕執行',
  },
  'Cancel/abort an active tool execution when `status === "running"` or `"queued"`': {
    zh: '当 `status === "running"` 或 `"queued"` 时取消/中止活动工具执行',
    "zh-tw": '當 `status === "running"` 或 `"queued"` 時取消/中止作用中工具執行',
  },
  "Retry a failed or cancelled tool execution": {
    zh: "重试失败或已取消的工具执行",
    "zh-tw": "重試失敗或已取消的工具執行",
  },
  "Optional canvas height in px (auto-derived from DAG layout when omitted).": {
    zh: "可选画布高度（px，省略时由 DAG 布局自动推导）。",
    "zh-tw": "可選畫布高度（px，省略時由 DAG 版面自動推導）。",
  },
  "Allow dragging agent nodes interactively across the canvas (default `true`).": {
    zh: "允许在画布上交互拖动智能体节点（默认 `true`）。",
    "zh-tw": "允許在畫布上互動拖曳代理節點（預設 `true`）。",
  },
  "Show an opt-in Tone-themed React Flow minimap in the corner (default `false`).": {
    zh: "在角落显示需主动开启的 Tone 主题 React Flow 小地图（默认 `false`）。",
    "zh-tw": "在角落顯示需主動開啟的 Tone 主題 React Flow 小地圖（預設 `false`）。",
  },
  "Renders a touch-friendly back button when `left` is omitted": {
    zh: "省略 `left` 时渲染适合触摸的返回按钮",
    "zh-tw": "省略 `left` 時渲染適合觸控的返回按鈕",
  },
  "Makes the header title interactive (e.g. room/workspace switcher)": {
    zh: "使标题栏标题可交互（例如房间/工作区切换器）",
    "zh-tw": "使標題列標題可互動（例如房間/工作區切換器）",
  },
  "Anchor this header during View Transitions via `.tone-vt-persist-header`": {
    zh: "在视图过渡期间通过 `.tone-vt-persist-header` 锚定此标题栏",
    "zh-tw": "在檢視過渡期間透過 `.tone-vt-persist-header` 錨定此標題列",
  },
  "Anchor bottom navigation bar during View Transitions": {
    zh: "在视图过渡期间锚定底部导航栏",
    "zh-tw": "在檢視過渡期間錨定底部導覽列",
  },
  "Render inside the nearest `relative` ancestor instead of portaling to `document.body`.": {
    zh: "渲染在最近的 `relative` 祖先内，而非传送到 `document.body`。",
    "zh-tw": "渲染在最近的 `relative` 祖先內，而非傳送到 `document.body`。",
  },
  "Trailing (right-side) actions revealed when swiping left.": {
    zh: "左滑时显示的尾部（右侧）操作。",
    "zh-tw": "左滑時顯示的尾端（右側）操作。",
  },
  "Optional leading (left-side) actions revealed when swiping right (e.g. pin / mark read).": {
    zh: "右滑时显示的可选前导（左侧）操作（例如置顶 / 标为已读）。",
    "zh-tw": "右滑時顯示的可選前置（左側）操作（例如置頂 / 標為已讀）。",
  },
  'Optional controlled opened drawer side (`"left" | "right" | null`).': {
    zh: '可选受控的抽屉打开方向（`"left" | "right" | null`）。',
    "zh-tw": '可選受控的抽屜開啟方向（`"left" | "right" | null`）。',
  },
  "Called when the opened drawer side changes via drag, keyboard, or tap-outside.": {
    zh: "通过拖动、键盘或点击外部导致抽屉打开方向变化时调用。",
    "zh-tw": "透過拖曳、鍵盤或點擊外部導致抽屜開啟方向變更時呼叫。",
  },
  "Also respond to desktop mouse drag (default `false` so mouse text selection is never hijacked)":
    {
      zh: "同时响应桌面鼠标拖动（默认 `false`，避免劫持鼠标文本选择）",
      "zh-tw": "同時回應桌面滑鼠拖曳（預設 `false`，避免劫持滑鼠文字選取）",
    },
  "Render a permanently visible refresh button in addition to keyboard focus-revealed fallback.": {
    zh: "除键盘聚焦时显示的备用按钮外，渲染一个始终可见的刷新按钮。",
    "zh-tw": "除鍵盤聚焦時顯示的備用按鈕外，渲染一個始終可見的重新整理按鈕。",
  },
  "On macOS, reserve a clean native spacer (true, default) for Electron/Tauri traffic lights instead of painting simulated dots (false).":
    {
      zh: "在 macOS 上为 Electron/Tauri 红绿灯按钮保留干净的原始占位（true，默认），而非绘制模拟圆点（false）。",
      "zh-tw":
        "在 macOS 上為 Electron/Tauri 交通燈按鈕保留乾淨的原生佔位（true，預設），而非繪製模擬圓點（false）。",
    },
  "Optional controlled open state for the morphing search capsule.": {
    zh: "变形搜索胶囊的可选受控打开状态。",
    "zh-tw": "變形搜尋膠囊的可選受控開啟狀態。",
  },
  "Called when the user opens or closes the search capsule.": {
    zh: "用户打开或关闭搜索胶囊时调用。",
    "zh-tw": "使用者開啟或關閉搜尋膠囊時呼叫。",
  },
  "Optional desktop sidebar slot (e.g. `<ToneSidebarNav />`). On `< 768px`, automatically degrades to a left `ToneSheet` drawer unless `mobileSidebarDrawer={false}`.":
    {
      zh: "可选桌面侧栏插槽（例如 `<ToneSidebarNav />`）。在 `< 768px` 时自动降级为左侧 `ToneSheet` 抽屉，除非 `mobileSidebarDrawer={false}`。",
      "zh-tw":
        "可選桌面側欄插槽（例如 `<ToneSidebarNav />`）。在 `< 768px` 時自動降級為左側 `ToneSheet` 抽屜，除非 `mobileSidebarDrawer={false}`。",
    },
  "Optional desktop sidebar header slot": {
    zh: "可选桌面侧栏头部插槽",
    "zh-tw": "可選桌面側欄頂部插槽",
  },
  "Optional desktop sidebar footer slot": {
    zh: "可选桌面侧栏底部插槽",
    "zh-tw": "可選桌面側欄底部插槽",
  },
  "Desktop sidebar width in px (default 240; 64 when `sidebarCollapsed`)": {
    zh: "桌面侧栏宽度（px，默认 240；`sidebarCollapsed` 时为 64）",
    "zh-tw": "桌面側欄寬度（px，預設 240；`sidebarCollapsed` 時為 64）",
  },
  "Render desktop sidebar in compact icon-rail width": {
    zh: "以紧凑图标轨宽度渲染桌面侧栏",
    "zh-tw": "以精簡圖示軌寬度渲染桌面側欄",
  },
  "Automatically expose a mobile left drawer (`ToneSheet`) for the sidebar on `< 768px` (default `true`).":
    {
      zh: "在 `< 768px` 时自动为侧栏提供移动端左侧抽屉（`ToneSheet`）（默认 `true`）。",
      "zh-tw": "在 `< 768px` 時自動為側欄提供行動裝置左側抽屜（`ToneSheet`）（預設 `true`）。",
    },
  "Optional controlled open state for the mobile sidebar drawer": {
    zh: "移动端侧栏抽屉的可选受控打开状态",
    "zh-tw": "行動裝置側欄抽屜的可選受控開啟狀態",
  },
  "Optional change handler for the mobile sidebar drawer": {
    zh: "移动端侧栏抽屉的可选变更处理函数",
    "zh-tw": "行動裝置側欄抽屜的可選變更處理函式",
  },
  "Optional title for the mobile sidebar drawer sheet": {
    zh: "移动端侧栏抽屉面板的可选标题",
    "zh-tw": "行動裝置側欄抽屜面板的可選標題",
  },
  "Optional right-hand inspector / detail panel slot (desktop `lg:flex`, mobile right `ToneSheet`)":
    {
      zh: "可选的右侧检查器 / 详情面板插槽（桌面 `lg:flex`，移动端右侧 `ToneSheet`）",
      "zh-tw": "可選的右側檢查器 / 詳情面板插槽（桌面 `lg:flex`，行動裝置右側 `ToneSheet`）",
    },
  "Optional heading rendered inside the inspector header": {
    zh: "在检查器头部内渲染的可选标题",
    "zh-tw": "在檢查器頂部內渲染的可選標題",
  },
  "Desktop inspector width in px (default `300`)": {
    zh: "桌面检查器宽度（px，默认 `300`）",
    "zh-tw": "桌面檢查器寬度（px，預設 `300`）",
  },
  "Optional controlled open state for the inspector panel (defaults to `true` on desktop, toggleable on mobile)":
    {
      zh: "检查器面板的可选受控打开状态（桌面默认 `true`，移动端可切换）",
      "zh-tw": "檢查器面板的可選受控開啟狀態（桌面預設 `true`，行動裝置可切換）",
    },
  "Optional close handler for the inspector panel": {
    zh: "检查器面板的可选关闭处理函数",
    "zh-tw": "檢查器面板的可選關閉處理函式",
  },
  "Desktop header content wrapped inside sticky `ToneScrollHeader`": {
    zh: "包裹在粘性 `ToneScrollHeader` 内的桌面头部内容",
    "zh-tw": "包裹在黏性 `ToneScrollHeader` 內的桌面頂部內容",
  },
  "Mobile `< 768px` title rendered via `ToneMobileHeader` (falls back to `header` if omitted)": {
    zh: "通过 `ToneMobileHeader` 渲染的移动端 `< 768px` 标题（省略时回退到 `header`）",
    "zh-tw": "透過 `ToneMobileHeader` 渲染的行動裝置 `< 768px` 標題（省略時回退到 `header`）",
  },
  "Mobile `< 768px` subtitle rendered via `ToneMobileHeader`": {
    zh: "通过 `ToneMobileHeader` 渲染的移动端 `< 768px` 副标题",
    "zh-tw": "透過 `ToneMobileHeader` 渲染的行動裝置 `< 768px` 副標題",
  },
  "Mobile `< 768px` header left slot": {
    zh: "移动端 `< 768px` 头部左侧插槽",
    "zh-tw": "行動裝置 `< 768px` 頂部左側插槽",
  },
  "Mobile `< 768px` header right slot": {
    zh: "移动端 `< 768px` 头部右侧插槽",
    "zh-tw": "行動裝置 `< 768px` 頂部右側插槽",
  },
  "Mobile `< 768px` header back button handler": {
    zh: "移动端 `< 768px` 头部返回按钮处理函数",
    "zh-tw": "行動裝置 `< 768px` 頂部返回按鈕處理函式",
  },
  "Optional mobile `< 768px` bottom tab bar items": {
    zh: "可选移动端 `< 768px` 底部标签栏项",
    "zh-tw": "可選行動裝置 `< 768px` 底部分頁列項目",
  },
  "Active mobile tab id": {
    zh: "当前激活的移动端标签 id",
    "zh-tw": "目前啟用的行動裝置分頁 id",
  },
  "Mobile tab selection handler": {
    zh: "移动端标签选择处理函数",
    "zh-tw": "行動裝置分頁選取處理函式",
  },
  "Optional explicit id for `<main>` landmark (used by built-in Skip-to-Content link)": {
    zh: "`<main>` 地标的可选显式 id（供内置跳转到内容链接使用）",
    "zh-tw": "`<main>` 地標的可選明確 id（供內建跳至內容連結使用）",
  },
  'Semantic element rendered for the main content well (default `"main"`; pass `"div"` in embedded previews)':
    {
      zh: '主内容区渲染的语义元素（默认 `"main"`；在嵌入式预览中传 `"div"`）',
      "zh-tw": '主內容區渲染的語意元素（預設 `"main"`；在內嵌預覽中傳 `"div"`）',
    },
  'Main content container max-width constraint (default `"xl"` via `--tone-container-xl`)': {
    zh: '主内容容器最大宽度约束（默认通过 `--tone-container-xl` 取 `"xl"`）',
    "zh-tw": '主內容容器最大寬度約束（預設透過 `--tone-container-xl` 取 `"xl"`）',
  },
  "Apply default page padding tokens to the main content well (default `true`)": {
    zh: "为主内容区应用默认页面内边距 token（默认 `true`）",
    "zh-tw": "為主內容區套用預設頁面內距 token（預設 `true`）",
  },
  "Force mobile or desktop viewport mode (useful for embedded previews)": {
    zh: "强制移动端或桌面端视口模式（适用于嵌入式预览）",
    "zh-tw": "強制行動裝置或桌面端視窗模式（適用於內嵌預覽）",
  },
  "Use an internal scrollable flex container instead of full-page `min-h-dvh`": {
    zh: "使用内部可滚动 flex 容器，而非整页 `min-h-dvh`",
    "zh-tw": "使用內部可捲動 flex 容器，而非整頁 `min-h-dvh`",
  },
  "Attach Spatial Navigation View Transition anchor classes (`.tone-vt-persist-header`, `.tone-vt-persist-sidebar`, `.tone-vt-main`); defaults to `!contained`":
    {
      zh: "附加空间导航视图过渡锚点类（`.tone-vt-persist-header`、`.tone-vt-persist-sidebar`、`.tone-vt-main`）；默认 `!contained`",
      "zh-tw":
        "附加空間導覽檢視過渡錨點類別（`.tone-vt-persist-header`、`.tone-vt-persist-sidebar`、`.tone-vt-main`）；預設 `!contained`",
    },
  "Optional breadcrumb navigation (e.g. `<ToneBreadcrumb items={...} />`)": {
    zh: "可选面包屑导航（例如 `<ToneBreadcrumb items={...} />`）",
    "zh-tw": "可選麵包屑導覽（例如 `<ToneBreadcrumb items={...} />`）",
  },
  "Primary page heading styled with `.tone-display-heading`": {
    zh: "使用 `.tone-display-heading` 样式的主页面标题",
    "zh-tw": "使用 `.tone-display-heading` 樣式的主頁面標題",
  },
  'Semantic heading level for the title (default `"h1"`; pass `"h2"` or `"h3"` in embedded previews)':
    {
      zh: '标题的语义标题级别（默认 `"h1"`；在嵌入式预览中传 `"h2"` 或 `"h3"`）',
      "zh-tw": '標題的語意標題層級（預設 `"h1"`；在內嵌預覽中傳 `"h2"` 或 `"h3"`）',
    },
  "Optional concise status indicator or badge rendered next to the title": {
    zh: "标题旁渲染的可选简洁状态指示器或徽章",
    "zh-tw": "標題旁渲染的可選簡潔狀態指示器或徽章",
  },
  "Optional concise business metadata (counts, environment, timestamps)": {
    zh: "可选的简洁业务元数据（计数、环境、时间戳）",
    "zh-tw": "可選的簡潔業務中繼資料（計數、環境、時間戳）",
  },
  "Responsive action bar aligned right on desktop and wrapped cleanly on mobile": {
    zh: "桌面端右对齐、移动端整洁换行的响应式操作栏",
    "zh-tw": "桌面端右對齊、行動裝置整潔換行的響應式操作列",
  },
  "Render a hairline bottom border below the header (default `true`)": {
    zh: "在标题栏下方渲染一条细线底边框（默认 `true`）",
    "zh-tw": "在標題列下方渲染一條細線底邊框（預設 `true`）",
  },
  "Group heading rendered on the left column (desktop) or top (mobile)": {
    zh: "分组标题渲染在左栏（桌面端）或顶部（移动端）",
    "zh-tw": "群組標題渲染在左欄（桌面端）或頂部（行動端）",
  },
  "Optional concise operational hint or policy summary": {
    zh: "可选的简洁操作提示或策略摘要",
    "zh-tw": "可選的簡潔操作提示或策略摘要",
  },
  "Optional status pill or metadata next to the section title": {
    zh: "可选的显示在分区标题旁的状态胶囊或元数据",
    "zh-tw": "可選的顯示於區段標題旁的狀態膠囊或中繼資料",
  },
  "Optional footer bar inside the card surface (e.g. save action + updated time)": {
    zh: "卡片表面内可选页脚栏（例如保存操作 + 更新时间）",
    "zh-tw": "卡片表面內可選頁尾列（例如儲存操作 + 更新時間）",
  },
  "Wrap children in the default `.tone-card` surface (default `true`)": {
    zh: "将子元素包裹在默认 `.tone-card` 表面内（默认 `true`）",
    "zh-tw": "將子元素包裹在預設 `.tone-card` 表面內（預設 `true`）",
  },
  "Render a top hairline divider above the section (default `false`)": {
    zh: "在分区上方渲染一条顶部细线分隔线（默认 `false`）",
    "zh-tw": "在區段上方渲染一條頂部細線分隔線（預設 `false`）",
  },
  "Controls visibility of the tray": {
    zh: "控制托盘可见性",
    "zh-tw": "控制托盤可見性",
  },
  "Called when the user dismisses via Escape, close button, or backdrop": {
    zh: "当用户通过 Escape、关闭按钮或背景遮罩关闭时调用",
    "zh-tw": "當使用者透過 Escape、關閉按鈕或背景遮罩關閉時呼叫",
  },
  "Active view identifier; changing it smoothly morphs container height & cross-slides content": {
    zh: "当前活动视图标识；更改时会平滑变形容器高度并交叉滑动切换内容",
    "zh-tw": "目前作用中檢視識別碼；變更時會平滑變形容器高度並交叉滑動切換內容",
  },
  "Optional header title rendered alongside back/close controls": {
    zh: "与返回/关闭控件一起渲染的可选标题栏标题",
    "zh-tw": "與返回/關閉控制項一起渲染的可選標題列標題",
  },
  "Optional concise subtitle below the title": {
    zh: "标题下方可选的简洁副标题",
    "zh-tw": "標題下方可選的簡潔副標題",
  },
  "When provided, displays a precision back button in the header": {
    zh: "提供时，在标题栏中显示精密返回按钮",
    "zh-tw": "提供時，在標題列中顯示精密返回按鈕",
  },
  "Accessible label for the back button": {
    zh: "返回按钮的无障碍标签",
    "zh-tw": "返回按鈕的無障礙標籤",
  },
  'Pure CSS overlay glass floating chrome or pure neutral solid card (default `"glass"` for floating, opaque card for `"inline"`)':
    {
      zh: '纯 CSS 叠加玻璃浮动外观或纯中性实体卡片（浮动模式默认 `"glass"`，`"inline"` 模式为不透明卡片）',
      "zh-tw":
        '純 CSS 疊層玻璃浮動外觀或純中性實體卡片（浮動模式預設 `"glass"`，`"inline"` 模式為不透明卡片）',
    },
  "Floating bottom tray (default), centered modal tray, or in-flow inline morphing surface": {
    zh: "浮动底部托盘（默认）、居中模态托盘或文档流内联变形表面",
    "zh-tw": "浮動底部托盤（預設）、置中模態托盤或文件流內聯變形表面",
  },
  "Maximum tray width in px (default 420 for floating placements)": {
    zh: "托盘最大宽度，单位为 px（浮动位置默认 420）",
    "zh-tw": "托盤最大寬度，單位為 px（浮動位置預設 420）",
  },
  "Show top-right close button when `onOpenChange` is supplied (default `true` for floating)": {
    zh: "提供 `onOpenChange` 时显示右上角关闭按钮（浮动模式默认 `true`）",
    "zh-tw": "提供 `onOpenChange` 時顯示右上角關閉按鈕（浮動模式預設 `true`）",
  },
  "Close when clicking backdrop in floating placements (default `true`)": {
    zh: "浮动位置中点击背景遮罩时关闭（默认 `true`）",
    "zh-tw": "浮動位置中點擊背景遮罩時關閉（預設 `true`）",
  },
  "Allow dismissing floating tray via swipe-down, Escape, backdrop, or close button (default `true`)":
    {
      zh: "允许通过下滑、Escape、背景遮罩或关闭按钮关闭浮动托盘（默认 `true`）",
      "zh-tw": "允許透過下滑、Escape、背景遮罩或關閉按鈕關閉浮動托盤（預設 `true`）",
    },
  "Operational state reflected by the leading glyph and micro-acoustic cue": {
    zh: "由前置字形和微声学提示反映的运行状态",
    "zh-tw": "由前置字形與微聲學提示反映的運作狀態",
  },
  "Compact primary label shown in the capsule bar": {
    zh: "显示在胶囊栏中的紧凑主标签",
    "zh-tw": "顯示於膠囊列中的緊湊主標籤",
  },
  "Optional concise secondary metadata or metric shown inline or in expanded view": {
    zh: "可选的简洁次级元数据或指标，行内或展开视图中显示",
    "zh-tw": "可選的簡潔次要中繼資料或指標，行內或展開檢視中顯示",
  },
  "Optional custom icon for `idle` status": {
    zh: "`idle` 状态的可选自定义图标",
    "zh-tw": "`idle` 狀態的可選自訂圖示",
  },
  "Optional multi-task queue; displays task counter, prev/next switchers, and full list when expanded":
    {
      zh: "可选的多任务队列；展开时显示任务计数器、上一个/下一个切换器和完整列表",
      "zh-tw": "可選的多任務佇列；展開時顯示任務計數器、上一個/下一個切換器與完整清單",
    },
  "Controlled active queue item id": {
    zh: "受控的当前活动队列项 id",
    "zh-tw": "受控的目前作用中佇列項目 id",
  },
  "Called when the user switches the active item in `queue`": {
    zh: "当用户切换 `queue` 中的活动项时调用",
    "zh-tw": "當使用者切換 `queue` 中的作用中項目時呼叫",
  },
  "Optional progress percentage (0–100) rendered as a 2px hairline indicator": {
    zh: "可选的进度百分比（0–100），渲染为 2px 细线指示器",
    "zh-tw": "可選的進度百分比（0–100），渲染為 2px 細線指示器",
  },
  'Auto-dismiss delay in ms when `status` is `"success"` or `"idle"` and neither expanded nor hovered':
    {
      zh: '当 `status` 为 `"success"` 或 `"idle"` 且未展开、未悬停时的自动关闭延迟，单位为 ms',
      "zh-tw": '當 `status` 為 `"success"` 或 `"idle"` 且未展開、未懸停時的自動關閉延遲，單位為 ms',
    },
  "Called when auto-dismiss triggers": {
    zh: "自动关闭触发时调用",
    "zh-tw": "自動關閉觸發時呼叫",
  },
  "Controlled expanded state": {
    zh: "受控的展开状态",
    "zh-tw": "受控的展開狀態",
  },
  "Uncontrolled initial expanded state": {
    zh: "非受控的初始展开状态",
    "zh-tw": "非受控的初始展開狀態",
  },
  "Called when the user toggles expanded detail panel": {
    zh: "当用户切换展开详情面板时调用",
    "zh-tw": "當使用者切換展開詳情面板時呼叫",
  },
  "Rich detail surface revealed seamlessly when expanded": {
    zh: "展开时无缝显示的丰富详情表面",
    "zh-tw": "展開時無縫顯示的豐富詳情表面",
  },
  "Optional compact trailing action inside the capsule": {
    zh: "胶囊内可选的紧凑尾部操作",
    "zh-tw": "膠囊內可選的緊湊尾端操作",
  },
  'Anchoring mode: `"inline"` (default), viewport `"top"`, or viewport `"bottom"`': {
    zh: '锚定模式：`"inline"`（默认）、视口 `"top"` 或视口 `"bottom"`',
    "zh-tw": '錨定模式：`"inline"`（預設）、視埠 `"top"` 或視埠 `"bottom"`',
  },
  "Optional external container ref to monitor; if omitted, wrap selectable content as `children`": {
    zh: "可选的外部容器 ref 用于监听；省略时，将可选内容作为 `children` 包裹",
    "zh-tw": "可選的外部容器 ref 用於監聽；省略時，將可選內容作為 `children` 包裹",
  },
  "Action buttons rendered inside the floating overlay glass capsule": {
    zh: "渲染在浮动叠加玻璃胶囊内的操作按钮",
    "zh-tw": "渲染於浮動疊層玻璃膠囊內的操作按鈕",
  },
  "Unified action callback receiving `(actionId, selectedText)`": {
    zh: "接收 `(actionId, selectedText)` 的统一操作回调",
    "zh-tw": "接收 `(actionId, selectedText)` 的統一操作回呼",
  },
  "Minimum trimmed character length before revealing the toolbar (default 1)": {
    zh: "显示工具栏前的最小修剪字符长度（默认 1）",
    "zh-tw": "顯示工具列前的最小修剪字元長度（預設 1）",
  },
  "Vertical gap in px between selection rect and toolbar (default 10)": {
    zh: "选区矩形与工具栏之间的垂直间距，单位为 px（默认 10）",
    "zh-tw": "選取矩形與工具列之間的垂直間距，單位為 px（預設 10）",
  },
  "Disable selection tracking": {
    zh: "禁用选区跟踪",
    "zh-tw": "停用選取追蹤",
  },
  "Clear DOM text selection after clicking an action (default `false`)": {
    zh: "点击操作后清除 DOM 文本选区（默认 `false`）",
    "zh-tw": "點擊操作後清除 DOM 文字選取（預設 `false`）",
  },
  "Compact architectural eyebrow label rendered above the display title": {
    zh: "渲染在展示标题上方的紧凑建筑感眉标",
    "zh-tw": "渲染於展示標題上方的緊湊建築感眉標",
  },
  "Primary display headline rendered with fluid `--tone-text-display-*` scale": {
    zh: "使用流体 `--tone-text-display-*` 比例渲染的主展示标题",
    "zh-tw": "使用流體 `--tone-text-display-*` 比例渲染的主展示標題",
  },
  'Semantic heading level for the display headline (default `"h1"`; pass `"h2"` or `"h3"` in embedded previews)':
    {
      zh: '展示标题的语义标题级别（默认 `"h1"`；在嵌入预览中传入 `"h2"` 或 `"h3"`）',
      "zh-tw": '展示標題的語意標題層級（預設 `"h1"`；在嵌入預覽中傳入 `"h2"` 或 `"h3"`）',
    },
  "Concise single-paragraph lead copy below the title": {
    zh: "标题下方简洁的单段引导文案",
    "zh-tw": "標題下方簡潔的單段引導文案",
  },
  "Action controls row (e.g. primary CTA + secondary/glass trigger)": {
    zh: "操作控件行（例如主 CTA + 次要/玻璃触发器）",
    "zh-tw": "操作控制項列（例如主 CTA + 次要/玻璃觸發器）",
  },
  "Optional metadata strip rendered below actions": {
    zh: "渲染在操作下方的可选元数据条",
    "zh-tw": "渲染於操作下方的可選中繼資料列",
  },
  "Optional media or live stage slot placed beside (split) or below (stacked) the copy": {
    zh: "可选媒体或实时舞台插槽，放在文案旁（分栏）或下方（堆叠）",
    "zh-tw": "可選媒體或即時舞台插槽，放在文案旁（分欄）或下方（堆疊）",
  },
  'Horizontal alignment for stacked hero layouts (default `"left"`)': {
    zh: '堆叠主视觉布局的水平对齐方式（默认 `"left"`）',
    "zh-tw": '堆疊主視覺布局的水平對齊方式（預設 `"left"`）',
  },
  'Hero composition: `"stacked"` full-width or `"split"` 12-column pairing (default `"stacked"`)': {
    zh: '主视觉构成：`"stacked"` 全宽或 `"split"` 12 列配对（默认 `"stacked"`）',
    "zh-tw": '主視覺構成：`"stacked"` 全寬或 `"split"` 12 欄配對（預設 `"stacked"`）',
  },
  'Fluid display scale token size (default `"lg"`)': {
    zh: '流体展示比例令牌尺寸（默认 `"lg"`）',
    "zh-tw": '流體展示比例權杖尺寸（預設 `"lg"`）',
  },
  "Render crisp 1px bottom hairline divider (default `true`)": {
    zh: "渲染清晰的 1px 底部细线分隔线（默认 `true`）",
    "zh-tw": "渲染清晰的 1px 底部細線分隔線（預設 `true`）",
  },
  "Subtle architectural 24px neutral grid backing via `.tone-precision-grid` (default `false`)": {
    zh: "通过 `.tone-precision-grid` 提供微妙的 24px 中性建筑感网格背景（默认 `false`）",
    "zh-tw": "透過 `.tone-precision-grid` 提供微妙的 24px 中性建築感網格背景（預設 `false`）",
  },
  'Container width ceiling (`"editorial"` 1440px default, or `"xl"` 1280px)': {
    zh: '容器宽度上限（默认 `"editorial"` 1440px，或 `"xl"` 1280px）',
    "zh-tw": '容器寬度上限（預設 `"editorial"` 1440px，或 `"xl"` 1280px）',
  },
  'Optional ordinal index stamp (e.g. `"01"` or `1`) rendered with `.tone-index-no`': {
    zh: '使用 `.tone-index-no` 渲染的可选序数索引标记（例如 `"01"` 或 `1`）',
    "zh-tw": '使用 `.tone-index-no` 渲染的可選序數索引標記（例如 `"01"` 或 `1`）',
  },
  "Compact eyebrow label paired with the index stamp": {
    zh: "与索引标记配对的紧凑眉标",
    "zh-tw": "與索引標記配對的緊湊眉標",
  },
  "Section heading rendered with `.tone-display-heading`": {
    zh: "使用 `.tone-display-heading` 渲染的分区标题",
    "zh-tw": "使用 `.tone-display-heading` 渲染的區段標題",
  },
  "Concise description below the section title": {
    zh: "分区标题下方的简洁描述",
    "zh-tw": "區段標題下方的簡潔描述",
  },
  "Optional extra rail content (metadata, quick link, or status readout)": {
    zh: "可选的额外侧栏内容（元数据、快捷链接或状态读数）",
    "zh-tw": "可選的額外側欄內容（中繼資料、快速連結或狀態讀數）",
  },
  "Optional right-aligned header control (e.g. tabs, action button)": {
    zh: "可选的右对齐标题栏控件（例如标签页、操作按钮）",
    "zh-tw": "可選的靠右對齊標題列控制項（例如分頁、操作按鈕）",
  },
  'Two-track desktop rail (`"rail"`) or stacked full-width header (`"stacked"`, default `"rail"`)':
    {
      zh: '双轨桌面侧栏（`"rail"`）或堆叠全宽标题栏（`"stacked"`，默认 `"rail"`）',
      "zh-tw": '雙軌桌面側欄（`"rail"`）或堆疊全寬標題列（`"stacked"`，預設 `"rail"`）',
    },
  'Section vertical rhythm using `--tone-section-py*` tokens (default `"default"`)': {
    zh: '使用 `--tone-section-py*` 令牌的分区垂直节奏（默认 `"default"`）',
    "zh-tw": '使用 `--tone-section-py*` 權杖的區段垂直節奏（預設 `"default"`）',
  },
  "Crisp 1px top hairline rule via `--tone-border` (default `true`)": {
    zh: "通过 `--tone-border` 渲染清晰的 1px 顶部细线规则（默认 `true`）",
    "zh-tw": "透過 `--tone-border` 渲染清晰的 1px 頂部細線規則（預設 `true`）",
  },
  'Container width ceiling (`"editorial"` 1440px default, `"xl"` 1280px, or `"full"`)': {
    zh: '容器宽度上限（默认 `"editorial"` 1440px、`"xl"` 1280px 或 `"full"`）',
    "zh-tw": '容器寬度上限（預設 `"editorial"` 1440px、`"xl"` 1280px 或 `"full"`）',
  },
  "Pin left metadata rail on tall desktop sections (default `false`)": {
    zh: "在高桌面分区中将左侧元数据栏固定（默认 `false`）",
    "zh-tw": "在高桌面區段中將左側中繼資料欄固定（預設 `false`）",
  },
  "Starting index for auto-numbered rows (default `1`)": {
    zh: "自动编号行的起始索引（默认 `1`）",
    "zh-tw": "自動編號列的起始索引（預設 `1`）",
  },
  'Outer framing: `"flush"` hairline top/bottom rules or `"bordered"` card box (default `"flush"`)':
    {
      zh: '外框样式：`"flush"` 顶部/底部细线规则或 `"bordered"` 卡片盒（默认 `"flush"`）',
      "zh-tw": '外框樣式：`"flush"` 頂部/底部細線規則或 `"bordered"` 卡片盒（預設 `"flush"`）',
    },
  'Row vertical density (default `"default"`)': {
    zh: '行垂直密度（默认 `"default"`）',
    "zh-tw": '列垂直密度（預設 `"default"`）',
  },
  "Optional shared row selection handler": {
    zh: "可选的共享行选择处理程序",
    "zh-tw": "可選的共享列選取處理常式",
  },
  'Position of the numbered index rail on desktop (`"left"` default or `"right"`)': {
    zh: '桌面端编号索引栏的位置（默认 `"left"` 或 `"right"`）',
    "zh-tw": '桌面端編號索引欄的位置（預設 `"left"` 或 `"right"`）',
  },
  "Optional header strip above the stage canvas": {
    zh: "舞台画布上方的可选标题栏条带",
    "zh-tw": "舞台畫布上方的可選標題列列",
  },
  "Stacked community/maintainer avatars rendered via `ToneAvatarGroup`": {
    zh: "通过 `ToneAvatarGroup` 渲染的堆叠社区/维护者头像",
    "zh-tw": "透過 `ToneAvatarGroup` 渲染的堆疊社群/維護者頭像",
  },
  "Large sans tabular-nums portal metrics": {
    zh: "大号无衬线等宽数字门户指标",
    "zh-tw": "大號無襯線等寬數字入口指標",
  },
  "Optional live count of matching entries shown beside trailing actions": {
    zh: "显示在尾部操作旁的可选实时匹配条目计数",
    "zh-tw": "顯示於尾端操作旁的可選即時符合項目計數",
  },
  'Optional ordinal stamp (e.g. `"01"`)': {
    zh: '可选的序数标记（例如 `"01"`）',
    "zh-tw": '可選的序數標記（例如 `"01"`）',
  },
  "Optional framed media or visual preview placed at the top of the card": {
    zh: "放置在卡片顶部的可选带框媒体或视觉预览",
    "zh-tw": "放置於卡片頂部的可選帶框媒體或視覺預覽",
  },
  "Optional trailing badge rendered in the card meta row": {
    zh: "渲染在卡片元数据行中的可选尾部徽章",
    "zh-tw": "渲染於卡片中繼資料列中的可選尾端徽章",
  },
  "Optional bottom metadata line (timestamp, author, count)": {
    zh: "可选的底部元数据行（时间戳、作者、计数）",
    "zh-tw": "可選的底部中繼資料列（時間戳、作者、計數）",
  },
  'High-contrast monochrome `"primary"` (`--tone-primary`) or opaque `"surface"` / `"subtle"`': {
    zh: '高对比度单色 `"primary"`（`--tone-primary`）或不透明的 `"surface"` / `"subtle"`',
    "zh-tw": '高對比單色 `"primary"`（`--tone-primary`）或不透明的 `"surface"` / `"subtle"`',
  },
  "Full loop duration in seconds (default `34`)": {
    zh: "完整循环持续时间，单位为秒（默认 `34`）",
    "zh-tw": "完整循環持續時間，單位為秒（預設 `34`）",
  },
  "Pause rail motion on pointer hover or keyboard focus (default `true`)": {
    zh: "指针悬停或键盘聚焦时暂停栏运动（默认 `true`）",
    "zh-tw": "指標懸停或鍵盤聚焦時暫停欄運動（預設 `true`）",
  },
  "Travel in reverse horizontal direction (default `false`)": {
    zh: "沿水平反方向移动（默认 `false`）",
    "zh-tw": "沿水平反方向移動（預設 `false`）",
  },
  "Feather left/right overflow edges via CSS alpha mask (default `true`)": {
    zh: "通过 CSS alpha 遮罩羽化左右溢出边缘（默认 `true`）",
    "zh-tw": "透過 CSS alpha 遮罩羽化左右溢出邊緣（預設 `true`）",
  },
  "Force static wrapped grid even when motion is enabled (default `false`)": {
    zh: "即使启用运动也强制使用静态换行网格（默认 `false`）",
    "zh-tw": "即使啟用運動也強制使用靜態換行網格（預設 `false`）",
  },
  "Controlled search query (when omitted, renders built-in slash search bar)": {
    zh: "受控搜索查询（省略时，渲染内置斜杠搜索栏）",
    "zh-tw": "受控搜尋查詢（省略時，渲染內建斜線搜尋列）",
  },
  'Render inside elevated overlay glass chrome or solid card (default `"solid"`)': {
    zh: '渲染在抬升的叠加玻璃外观或实体卡片内（默认 `"solid"`）',
    "zh-tw": '渲染於抬升的疊層玻璃外觀或實體卡片內（預設 `"solid"`）',
  },
  "Show built-in `/ ...` filter header (default `true`)": {
    zh: "显示内置 `/ ...` 筛选标题栏（默认 `true`）",
    "zh-tw": "顯示內建 `/ ...` 篩選標題列（預設 `true`）",
  },
  "Optional preview pane beside command list on desktop": {
    zh: "桌面端命令列表旁的可选预览窗格",
    "zh-tw": "桌面端命令清單旁的可選預覽窗格",
  },
  'Semantic heading level for the document title (default `"h1"`; pass `"h2"` or `"h3"` in embedded previews)':
    {
      zh: '文档标题的语义标题级别（默认 `"h1"`；在嵌入预览中传入 `"h2"` 或 `"h3"`）',
      "zh-tw": '文件標題的語意標題層級（預設 `"h1"`；在嵌入預覽中傳入 `"h2"` 或 `"h3"`）',
    },
  "Optional subtle architectural cover banner rendered above the header": {
    zh: "渲染在标题栏上方的可选微妙建筑感封面横幅",
    "zh-tw": "渲染於標題列上方的可選微妙建築感封面橫幅",
  },
  "Markdown content string": {
    zh: "Markdown 内容字符串",
    "zh-tw": "Markdown 內容字串",
  },
  "Alternative prop alias for markdown string content": {
    zh: "Markdown 字符串内容的备用 prop 别名",
    "zh-tw": "Markdown 字串內容的備用 prop 別名",
  },
  'Typography scale: `"sm"` for chat & side panels (default), `"base"` for longform': {
    zh: '排版比例：聊天和侧面板用 `"sm"`（默认），长文用 `"base"`',
    "zh-tw": '排版比例：聊天與側面板用 `"sm"`（預設），長文用 `"base"`',
  },
  "Optional inline citation sources; renders `[1]` / `[^1]` markers as interactive hover-card badges":
    {
      zh: "可选的行内引用来源；将 `[1]` / `[^1]` 标记渲染为交互式悬停卡片徽章",
      "zh-tw": "可選的行內引用來源；將 `[1]` / `[^1]` 標記渲染為互動式懸停卡片徽章",
    },
  "Called when the user clicks an inline citation chip": {
    zh: "当用户点击行内引用芯片时调用",
    "zh-tw": "當使用者點擊行內引用晶片時呼叫",
  },
  "Original baseline text": {
    zh: "原始基线文本",
    "zh-tw": "原始基線文字",
  },
  "AI-proposed replacement text": {
    zh: "AI 建议的替换文本",
    "zh-tw": "AI 建議的替換文字",
  },
  "Confidence score (0..1 or 0..100) rendered as a subtle tabular micro-badge": {
    zh: "置信度分数（0..1 或 0..100），渲染为微妙的等宽微徽章",
    "zh-tw": "信心分數（0..1 或 0..100），渲染為微妙的等寬微徽章",
  },
  "Optional citation / provenance source chip": {
    zh: "可选的引用/来源出处芯片",
    "zh-tw": "可選的引用/來源出處晶片",
  },
  "Controlled review status": {
    zh: "受控的审查状态",
    "zh-tw": "受控的審查狀態",
  },
  'Uncontrolled initial status (default `"pending"`)': {
    zh: '非受控的初始状态（默认 `"pending"`）',
    "zh-tw": '非受控的初始狀態（預設 `"pending"`）',
  },
  "Called whenever status changes": {
    zh: "状态变化时调用",
    "zh-tw": "狀態變更時呼叫",
  },
  "Called when the user accepts the proposed change": {
    zh: "当用户接受建议的更改时调用",
    "zh-tw": "當使用者接受建議的變更時呼叫",
  },
  "Called when the user reverts / undoes back to original": {
    zh: "当用户还原/撤销回原始内容时调用",
    "zh-tw": "當使用者還原/復原回原始內容時呼叫",
  },
  "Optional concise 1-line rationale": {
    zh: "可选的简洁单行理由",
    "zh-tw": "可選的簡潔單行理由",
  },
  "Compact inline strip density": {
    zh: "紧凑的行内条带密度",
    "zh-tw": "緊湊的行內列密度",
  },
  "Dataset rows (tested with 2,000+ rows at 60fps)": {
    zh: "数据集行（已测试 2,000+ 行在 60fps 下运行）",
    "zh-tw": "資料集列（已測試 2,000+ 列在 60fps 下執行）",
  },
  "Column schema definitions": {
    zh: "列模式定义",
    "zh-tw": "欄結構定義",
  },
  "Optional stable row id resolver": {
    zh: "可选的稳定行 id 解析器",
    "zh-tw": "可選的穩定列 id 解析器",
  },
  "Viewport height of the virtualized scroll container in px (default 440)": {
    zh: "虚拟化滚动容器的视口高度，单位为 px（默认 440）",
    "zh-tw": "虛擬化捲動容器的視埠高度，單位為 px（預設 440）",
  },
  "Estimated row height in px on desktop (default 40)": {
    zh: "桌面端预估行高，单位为 px（默认 40）",
    "zh-tw": "桌面端預估列高，單位為 px（預設 40）",
  },
  "Estimated expanded sub-row height in px for virtualizer estimation (default 120)": {
    zh: "供虚拟化器预估的展开子行高度估值，单位为 px（默认 120）",
    "zh-tw": "供虛擬化器預估的展開子列高度估值，單位為 px（預設 120）",
  },
  "Estimated card height in px on mobile `< 768px` (default 118)": {
    zh: "移动端 `< 768px` 的预估卡片高度，单位为 px（默认 118）",
    "zh-tw": "行動端 `< 768px` 的預估卡片高度，單位為 px（預設 118）",
  },
  "Overscan rows rendered beyond viewport bounds (default 10)": {
    zh: "在视口边界外渲染的预扫描行数（默认 10）",
    "zh-tw": "在視埠邊界外渲染的預掃描列數（預設 10）",
  },
  "Enable global search input bar (default `true`)": {
    zh: "启用全局搜索输入栏（默认 `true`）",
    "zh-tw": "啟用全域搜尋輸入列（預設 `true`）",
  },
  "Enable per-column filter popovers wired to TanStack `columnFilters`": {
    zh: "启用每列筛选浮层并连接到 TanStack `columnFilters`",
    "zh-tw": "啟用每欄篩選浮層並連接到 TanStack `columnFilters`",
  },
  "Enable column sorting (default `true`)": {
    zh: "启用列排序（默认 `true`）",
    "zh-tw": "啟用欄排序（預設 `true`）",
  },
  "Enable interactive drag column resizing (default `true`)": {
    zh: "启用交互式拖动列宽调整（默认 `true`）",
    "zh-tw": "啟用互動式拖曳欄寬調整（預設 `true`）",
  },
  "Enable sticky left/right column pinning controls (default `true`)": {
    zh: "启用粘性左/右列固定控件（默认 `true`）",
    "zh-tw": "啟用黏性左/右欄固定控制項（預設 `true`）",
  },
  "Enable toolbar Columns visibility popover (default `false`)": {
    zh: "启用工具栏列可见性浮层（默认 `false`）",
    "zh-tw": "啟用工具列欄可見性浮層（預設 `false`）",
  },
  "Initial column visibility map (`{ [columnId]: false }` hides a column)": {
    zh: "初始列可见性映射（`{ [columnId]: false }` 隐藏某列）",
    "zh-tw": "初始欄可見性對應（`{ [columnId]: false }` 隱藏某欄）",
  },
  "Initial sorting state": {
    zh: "初始排序状态",
    "zh-tw": "初始排序狀態",
  },
  "Initial sticky pinned column ids (supports `left`/`right` or logical `start`/`end`)": {
    zh: "初始粘性固定列 id（支持 `left`/`right` 或逻辑 `start`/`end`）",
    "zh-tw": "初始黏性固定欄 id（支援 `left`/`right` 或邏輯 `start`/`end`）",
  },
  "Enable multi-row checkbox selection with sticky left checkbox column and `ToneFloatingBar`": {
    zh: "启用多行复选框选择，带粘性左侧复选框列和 `ToneFloatingBar`",
    "zh-tw": "啟用多列核取方塊選取，帶黏性左側核取方塊欄和 `ToneFloatingBar`",
  },
  "Controlled selected row IDs": {
    zh: "受控的已选行 ID",
    "zh-tw": "受控的已選列 ID",
  },
  "Uncontrolled initial selected row IDs": {
    zh: "非受控的初始已选行 ID",
    "zh-tw": "非受控的初始已選列 ID",
  },
  "Called whenever row selection changes": {
    zh: "行选择变化时调用",
    "zh-tw": "列選取變更時呼叫",
  },
  "Action buttons rendered inside `ToneFloatingBar` when rows are selected": {
    zh: "选择行时渲染在 `ToneFloatingBar` 内的操作按钮",
    "zh-tw": "選取列時渲染於 `ToneFloatingBar` 內的操作按鈕",
  },
  "Render an expandable detail panel beneath a row": {
    zh: "在行下方渲染可展开的详情面板",
    "zh-tw": "在列下方渲染可展開的詳情面板",
  },
  "Initially expanded row IDs": {
    zh: "初始展开的行 ID",
    "zh-tw": "初始展開的列 ID",
  },
  "Show sticky summary footer row (also auto-enabled when any column provides `footer`)": {
    zh: "显示粘性汇总页脚行（当任意列提供 `footer` 时也会自动启用）",
    "zh-tw": "顯示黏性彙總頁尾列（當任意欄提供 `footer` 時也會自動啟用）",
  },
  "Render column-aligned skeleton rows (or mobile skeleton cards) while loading": {
    zh: "加载时渲染按列对齐的骨架行（或移动端骨架卡片）",
    "zh-tw": "載入時渲染按欄對齊的骨架列（或行動端骨架卡片）",
  },
  "Number of skeleton placeholder rows/cards when `loading` is `true` (default `8`)": {
    zh: "当 `loading` 为 `true` 时的骨架占位行/卡片数量（默认 `8`）",
    "zh-tw": "當 `loading` 為 `true` 時的骨架佔位列/卡片數量（預設 `8`）",
  },
  "Optional external filter placeholder": {
    zh: "可选的外部筛选占位符",
    "zh-tw": "可選的外部篩選預留位置",
  },
  "Optional row click handler": {
    zh: "可选的点击行处理程序",
    "zh-tw": "可選的點擊列處理常式",
  },
  "Custom mobile card renderer for `< 768px` viewports": {
    zh: "用于 `< 768px` 视口的自定义移动端卡片渲染器",
    "zh-tw": "用於 `< 768px` 視埠的自訂行動端卡片渲染器",
  },
  "Force desktop or mobile card view (useful in previews)": {
    zh: "强制桌面端或移动端卡片视图（在预览中很有用）",
    "zh-tw": "強制桌面端或行動端卡片檢視（在預覽中很有用）",
  },
  "Optional toolbar right slot": {
    zh: "可选的工具栏右侧插槽",
    "zh-tw": "可選的工具列右側插槽",
  },
  "Brand header slot (defaults to ToneMark + ToneNote)": {
    zh: "品牌标题栏插槽（默认为 ToneMark + ToneNote）",
    "zh-tw": "品牌標題列插槽（預設為 ToneMark + ToneNote）",
  },
  "Initial email address": {
    zh: "初始电子邮件地址",
    "zh-tw": "初始電子郵件地址",
  },
  "Show hardware passkey sign-in option (default `true`)": {
    zh: "显示硬件通行密钥登录选项（默认 `true`）",
    "zh-tw": "顯示硬體通行金鑰登入選項（預設 `true`）",
  },
  "Optional custom async/sync code dispatch callback": {
    zh: "可选的自定义异步/同步代码发送回调",
    "zh-tw": "可選的自訂非同步/同步代碼派送回呼",
  },
  "Fired once OTP verification or passkey login succeeds": {
    zh: "在 OTP 验证或通行密钥登录成功后触发",
    "zh-tw": "在 OTP 驗證或通行金鑰登入成功後觸發",
  },
  "Render inside a bounded container height (default `true`)": {
    zh: "渲染在有限高度的容器内（默认 `true`）",
    "zh-tw": "渲染於有限高度的容器內（預設 `true`）",
  },
  "Initial workspace name": {
    zh: "初始工作区名称",
    "zh-tw": "初始工作區名稱",
  },
  "Initial active navigation tab": {
    zh: "初始活动导航标签页",
    "zh-tw": "初始作用中導覽分頁",
  },
  "Fired when user saves workspace preferences": {
    zh: "用户保存工作区偏好设置时触发",
    "zh-tw": "使用者儲存工作區偏好設定時觸發",
  },
  "Optional custom conversation threads; falls back to curated diagnostics threads": {
    zh: "可选的自定义对话线程；回退到精选诊断线程",
    "zh-tw": "可選的自訂對話串；退回精選診斷對話串",
  },
  "Optional dashboard heading": {
    zh: "可选的仪表板标题",
    "zh-tw": "可選的儀表板標題",
  },
  "Optional custom telemetry rows overriding generated sample data": {
    zh: "覆盖生成示例数据的可选自定义遥测行",
    "zh-tw": "覆寫產生範例資料的可選自訂遙測列",
  },
  "Number of virtualized telemetry rows to generate when `rows` is omitted (default 1000)": {
    zh: "省略 `rows` 时生成的虚拟化遥测行数量（默认 1000）",
    "zh-tw": "省略 `rows` 時產生的虛擬化遙測列數量（預設 1000）",
  },
  'Portal brand mark title (default `"Tone Open"`)': {
    zh: '门户品牌标记标题（默认 `"Tone Open"`）',
    "zh-tw": '入口品牌標記標題（預設 `"Tone Open"`）',
  },
  "Optional custom hero title": {
    zh: "可选的自定义主视觉标题",
    "zh-tw": "可選的自訂主視覺標題",
  },
  "Optional custom directory entries overriding defaults": {
    zh: "覆盖默认值的可选自定义目录条目",
    "zh-tw": "覆寫預設值的可選自訂目錄項目",
  },
  "Optional custom maintainer list": {
    zh: "可选的自定义维护者列表",
    "zh-tw": "可選的自訂維護者清單",
  },
  'Heading level for the hero title (default `"h1"`)': {
    zh: '主视觉标题的标题级别（默认 `"h1"`）',
    "zh-tw": '主視覺標題的標題層級（預設 `"h1"`）',
  },
  "Optional studio title": {
    zh: "可选的工作室标题",
    "zh-tw": "可選的工作室標題",
  },
  "Initial active right-pane canvas view": {
    zh: "初始活动的右侧窗格画布视图",
    "zh-tw": "初始作用中的右側窗格畫布檢視",
  },
  'Heading level for the document title (default `"h1"`)': {
    zh: '文档标题的标题级别（默认 `"h1"`）',
    "zh-tw": '文件標題的標題層級（預設 `"h1"`）',
  },
  "Optional custom issue list overriding curated defaults": {
    zh: "覆盖精选默认值的可选自定义议题列表",
    "zh-tw": "覆寫精選預設值的可選自訂議題清單",
  },
  "Controlled visibility when `dismissible` is enabled.": {
    zh: "启用 `dismissible` 时的受控可见状态。",
    "zh-tw": "啟用 `dismissible` 時的受控可見狀態。",
  },
  "Disable interaction across all wheel columns.": {
    zh: "禁用所有滚轮列的交互。",
    "zh-tw": "停用所有滾輪欄位的互動。",
  },
  'Surface style: `"card"` uses opaque surface background, `"transparent"` integrates directly inside sheets.':
    {
      zh: '表面风格：`"card"` 使用不透明卡片底色，`"transparent"` 直接融入抽屉背景。',
      "zh-tw": '表面風格：`"card"` 使用不透明卡片底色，`"transparent"` 直接融入抽屜背景。',
    },
  'Semantic tone (`"destructive"` canonical; `"danger"` kept as backward-compatible alias).': {
    zh: '语义色调（规范值为 `"destructive"`，`"danger"` 仅作向后兼容别名）。',
    "zh-tw": '語意色調（規範值為 `"destructive"`，`"danger"` 僅作向後相容別名）。',
  },
  'Semantic fill tone (default `"neutral"`). - `"usage"` (higher is critical): `>= 90%` destructive, `>= 70%` warning, `< 70%` success. - `"completion"` (higher is healthier): `>= 75%':
    {
      zh: '语义填充色调（默认 `"neutral"`）。`"usage"` 越高越临界；`"completion"` 越高越健康。',
      "zh-tw":
        '語意填充色調（預設 `"neutral"`）。`"usage"` 越高越臨界；`"completion"` 越高越健康。',
    },
  'Trigger / surface form: - `"outline"`: bordered button with native name - `"ghost"`: quiet toolbar button with compact short code - `"icon"`: compact 32px Globe icon button - `"gly':
    {
      zh: "触发器表面形态：`outline` 描边按钮、`ghost` 极简短码、`icon` 紧凑地球图标或字形按钮。",
      "zh-tw":
        "觸發器表面形態：`outline` 描邊按鈕、`ghost` 極簡短碼、`icon` 緊湊地球圖示或字形按鈕。",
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
