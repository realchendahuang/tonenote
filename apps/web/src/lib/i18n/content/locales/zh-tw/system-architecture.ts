import type { ContentDictionary } from "../../../content-engine";

const dict: ContentDictionary = {
  "Raw scale": "原始色階",
  Semantic: "語意變數",
  Component: "元件覆蓋",
  "Solid fill · WCAG {grade} {formatted}": "實心填色 · WCAG {grade} {formatted}",
  "Ink contrast {formatted}": "文字對比度 {formatted}",
  "Soft selection & badge tint": "柔和選取底色與淺徽章",
  "Maps to neutral hover, never accent": "對應至中性停駐底色，絕不使用強調色",
  "Palette family": "配色來源",
  "Select accent preset": "選擇預設強調色",
  "Seed #09090B (Pure Ink auto-inverts to #FAFAFA in dark mode)":
    "種子色 #09090B（深色模式下純墨自動反轉為 #FAFAFA）",
  "Custom brand color (seed)": "自訂品牌色彩（種子色）",
  Copied: "已複製",
  "Copy failed": "複製失敗",
  "Copy CSS": "複製 CSS",
  "Reset to graphite": "恢復純墨預設",
  Reset: "重設",
  "Token chain & live stage": "三層變數與即時預覽",
  "Workspace name...": "輸入工作區名稱…",
  "Sync to native apps": "同步至原生端",
  "CJK spacing": "中英混排",
  "Rollout progress": "發布進度",
  "Theme URL copied": "已複製主題連結",
  "Copy link": "複製連結",
  "Workspace settings saved": "已儲存工作區設定",
  "Reference Tokens": "參考變數",
  Compact: "緊湊",
  Default: "預設",
  Spacious: "寬鬆",
  "Live Preview": "即時預覽",
  "Interactive Light & Dark live stage covering core variants and states.":
    "明暗雙模式互動實例，涵蓋核心變體與狀態。",
  "Install & Dependencies": "安裝與依賴",
  "Single-component CLI command with explicit npm and registry dependencies.":
    "單一元件 CLI 指令，明確列出 npm dependencies 與 registryDependencies。",
  Anatomy: "結構解剖",
  "Compound sub-part hierarchy, semantic data-slot map, and minimal JSX skeleton.":
    "呈現組合子部件層級、語意 data-slot 與最小可用骨架。",
  "Props & Types": "Props 與型別",
  "Auto-extracted from TypeScript AST and JSDoc.": "從原始碼 AST 與 JSDoc 自動擷取介面定義。",
  Accessibility: "無障礙與鍵盤",
  "Documents ARIA roles, keyboard maps, focus recovery, and CJK IME safety.":
    "詳述 ARIA 角色、快速鍵對應、焦點復原與 CJK IME 防護。",
  "Craft Standards": "品質基準",
  "Canonical composition patterns, semantic token boundaries, and cross-platform standards.":
    "專注於標準組合模式、語意變數邊界與跨平台一致性規範。",
  "Identifies compound sub-parts cleanly": "為複合子部件提供穩定的語意識別",
  "Drives state CSS cleanly via data attributes": "以標準資料屬性驅動狀態樣式，保持 API 簡潔",
  "Type-safe Base UI polymorphic host swapping":
    "透過 Base UI 原生 render 屬性實現型別安全的多型宿主替換",
  "Single consumer className passed last": "單一 className 置於末位傳入覆蓋基線",
  "Forwards native props; Omit on collisions": "直接傳遞原生屬性並以 Omit 避開命名衝突",
  "Blocks premature Enter during IME input": "中文組字期間按 Enter 不誤送出",
  "Cross-framework class & data-* contract": "跨框架統一類別名稱與 data-* 機器契約",
  "AST-generated component docs & props": "自原始碼 JSDoc 自動產生元件清單與文件",
  "Composition over Prop Soup": "組合優先",
  Badge: "徽章",
  Action: "控制項",
  Footer: "頁尾",
  "Release · v1.0": "版本發布 · v1.0",
  Ready: "已就緒",
  Edit: "編輯",
  "Each sub-part composes independently—adding or removing slots requires zero new boolean props.":
    "每個子部件皆獨立組合，增刪插槽無須修改元件原始碼或堆疊布林參數。",
  Publish: "發布",
  Published: "已發布",
  "Headless behavior & ARIA": "無樣式行為與 ARIA 原語",
  "Styled + data-slot unit": "語意 Token + data-slot 部件",
  "Composed domain pattern": "組合多個元件的業務區塊",
  "Full page layout shell": "完整路由殼層與版面骨架",
  "Compound Parts JSX": "複合子部件結構",
  "Copy\u0000复制": "複製",
  "Data Attributes Contract": "資料屬性契約",
  "Webhook Signature": "Webhook 簽章驗證",
  Syncing: "同步中",
  Invalid: "驗證失敗",
  "Border emphasis, disabled dimming, and chevron rotation are driven purely by data-state and data-invalid.":
    "面板邊框、停用透明度與箭頭旋轉完全由 data-state 與 data-invalid 驅動。",
  "Live DOM Attributes": "即時 DOM 屬性",
  "Semantic Data Selectors": "data-slot + data-state 選擇器",
  "Copy\u0000复制代码": "複製程式碼",
  "DOM Contract v1 States": "DOM Contract v1 契約",
  "Semantic part ID": "語意部件定位",
  "Open / active state": "展開／啟用態",
  "Async loading lock": "非同步載入鎖定",
  "Validation state": "表單驗證態",
  "Polymorphism: Base UI render": "多型算繪：Base UI render",
  "Select polymorphic host element": "選擇多型宿主元素",
  "Open contract": "檢視契約",
  "Polymorphic link host": "按鈕多型為連結",
  "Headless trigger composition": "原語觸發器組合",
  "State & Styling Precedence": "雙模狀態與樣式優先順序",
  "Controllable State": "受控與非受控雙模式",
  Uncontrolled: "非受控（元件自治）",
  "Uncontrolled density picker": "非受控密度選擇",
  Controlled: "受控（父層真源）",
  "Controlled density picker": "受控密度選擇",
  "Force compact": "外部設為緊湊",
  "Force spacious": "外部設為寬鬆",
  "4-Layer Styling Precedence": "四層樣式合併（toneCn）",
  "Toggle variant": "切換變體",
  "Select className override": "切換 className 覆蓋",
  None: "無網格",
  Base: "Base 基礎",
  Variant: "Variant 變體",
  "Types, Forwarding & A11y": "型別傳遞與無障礙預設態",
  "Native Props & JSDoc AST": "原生屬性傳遞與 JSDoc",
  "IME Guard & Focus Defaults": "IME 防誤送出與焦點環",
  "Simulate IME": "模擬組字中",
  "Type & press Enter to test": "輸入後按 Enter 測試 isComposing",
  "IME submission guard test input": "IME 送出保護測試輸入框",
  composing: "組字候選",
  Submitted: "已送出",
  "Blocked Enter during composition: {value}":
    "已攔截組字階段的 Enter（isComposing = true）：{value}",
  "Submitted cleanly: {value}": "安全送出：{value}",
  "Press Enter to verify guard": "按 Enter 驗證送出保護",
  "Full keyboard map": "完整鍵盤導覽",
  "Double-ring focus": "雙環鍵盤焦點",
  "Synced with data-*": "與 data-* 同步",
  "Touch & iOS floor": "觸控目標區域與防縮放",
  "Registry & Docs Anatomy": "原始碼歸屬與文件解剖",
  "Switch registry manifest": "切換清單格式",
  "Component Docs Anatomy": "元件文件六段式解剖",
  "Component docs sections": "元件文件結構",
  "Reference Contracts": "參考契約",
  "L1–L4 copy clean source directly into src/components/ui/":
    "L1–L4 按需將乾淨原始碼直接安裝至 src/components/ui/",
  "Static themes/<preset>.json or offline tone.mjs theme derives AA pairs":
    "靜態預設 themes/<preset>.json 與離線 tone.mjs theme 推導明暗 AA 配色",
  "Built on @base-ui/react with keyboard & ARIA semantics":
    "建構於 @base-ui/react 之上，內建完整鍵盤導覽與 ARIA 語意",
  "Registry Index": "Registry 清單",
  "Base Tokens": "基礎 Token 套件",
  "Theme Preset": "預設主題套件",
  "Dynamic UIColor/NSColor traits switch light/dark sRGB":
    "UIColor / NSColor 動態 trait 自動切換明暗 sRGB",
  "Surfaces use .continuous corners; floating chrome bridges .glassEffect()":
    "容器圓角統一採用 .continuous 超橢圓曲率，浮層外框橋接 .glassEffect()",
  "Standalone SwiftPM GenUI package (packages/native-swift) ships 59 SwiftUI components & Flat Element Map renderer":
    "獨立 SwiftPM 原生 GenUI 套件（packages/native-swift）內建 59 個 SwiftUI 元件與 Flat Element Map 算繪器",
  "Acoustic cues map 1:1 to UIFeedbackGenerator with zero-drift Web token parity":
    "微聲回饋 1:1 對應 UIFeedbackGenerator，明暗語意與 Web 零漂移",
  "SwiftUI Tokens": "SwiftUI Token 檔案",
  "SwiftPM GenUI Package": "SwiftPM GenUI 套件",
  "Exports M3 light/dark ColorScheme & concentricRadius() helper":
    "匯出 Material 3 light/dark ColorScheme 與 ToneTokens.Radius.concentricRadius()",
  "RenderEffect blur on API 31+; solid opaque fallback below":
    "API 31+ 啟用 RenderEffect 浮層模糊，低版本自動實色降級",
  "Standalone Gradle Compose GenUI package (packages/native-kotlin) verified under Light/Dark Skiko rendering":
    "獨立 Gradle Compose GenUI 套件（packages/native-kotlin），已通過 Skiko 淺暗算繪測試",
  "Tactile cues map directly to Compose HapticFeedbackType":
    "觸覺回饋直接對應 Compose HapticFeedbackType，與 Web 語意狀態維持一致",
  "Compose Theme": "Compose 主題檔案",
  "Compose GenUI Package": "Compose GenUI 套件",
  "WeChat Mini Program": "微信小程式 · WXSS",
  "Declares --tone-* on page with dark-mode media & .tone-dark toggle":
    "於 page 節點宣告 --tone-*，自動回應深色媒體查詢並內建 .tone-dark 手動切換",
  "Ships .tone-card, .tone-optical-grid & safe-area tokens via single @import":
    "提供 .tone-card、.tone-optical-grid 與安全區變數，app.wxss 首行 @import 即生效",
  "Standalone Mini Program GenUI package (packages/native-miniprogram) with native components & state binding":
    "獨立微信小程式 GenUI 套件（packages/native-miniprogram），支援原生元件與雙向資料繫結",
  "Zero build plugin required; renders the same declarative ToneSpec JSON":
    "零建置外掛依賴，可直接消費同一份宣告式 ToneSpec JSON 驅動動態卡片",
  "WXSS Styles": "小程式樣式表",
  "MiniProgram GenUI Package": "小程式 GenUI 套件",
  "Exports W3C DTCG 2025.10 & Light/Dark Figma Variables for Style Dictionary pipelines":
    "遵循 W3C DTCG 2025.10 與明暗雙模 Figma Variables 匯出，支援 Style Dictionary 流程",
  "Publishes pure-static OpenUI library (openui-library.json), Google A2UI 1.0 catalog (a2ui-catalog.json) & L2 GenUI guide":
    "純靜態發布 OpenUI 元件清單（openui-library.json）、Google A2UI 1.0 目錄（a2ui-catalog.json）與 L2 GenUI 指南",
  "Includes 8-channel Anti-LCD IM/Email compiler engine (Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram, Email)":
    "內建 8 路 Anti-LCD IM／Email 管道編譯引擎（飛書／釘釘／企業微信／Slack／Discord／Teams／Telegram／Email 原地更新）",
  "Zero-server llms.txt + static/visual/motion CLI (zero-Playwright CDP) + W3C WebMCP bridge":
    "零伺服器直讀 llms.txt + 靜態／視覺／動效三層門禁零 Playwright CDP CLI（tone.mjs verify --motion / compare / spring）+ W3C WebMCP 橋接",
  "GenUI Guide": "GenUI L2 指南",
  "OpenUI Library": "OpenUI 清單",
  "A2UI 1.0 Catalog": "A2UI 1.0 目錄",
  "8 IM/Email Channels": "8 管道編譯套件",
  "W3C DTCG JSON": "W3C DTCG 變數",
  "Figma Variables": "Figma 變數檔案",
  "Audit Rule Catalog": "稽核規則目錄",
  "packages/native-swift + adaptive sRGB / .continuous / .glassEffect":
    "packages/native-swift + 自適應 sRGB / .continuous / .glassEffect",
  "packages/native-kotlin + M3 ColorScheme + concentricRadius":
    "packages/native-kotlin + M3 ColorScheme + 同心圓角",
  "Single-source Flutter M3, React Native / NativeWind & HarmonyOS ArkTS bridges":
    "Flutter M3、React Native / NativeWind 與 HarmonyOS ArkTS 同源 Token 橋接",
  "Zero-hex semantic CSS bridges for VitePress, Starlight & Fumadocs":
    "VitePress / Astro Starlight / Fumadocs 零硬編碼語意主題橋接",
  "packages/native-miniprogram + page vars & .tone-dark":
    "packages/native-miniprogram + page 變數與 .tone-dark",
  "Single-source OpenUI & Google A2UI 1.0 manifests": "單一真源靜態清單，零強相依互通",
  "Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram & Email":
    "飛書 / 釘釘 / 企業微信 / Slack / Discord / Teams / Telegram / Email 原地更新",
  "2025.10 exchange standard + Light/Dark modes & codeSyntax":
    "2025.10 交換標準 + Light/Dark Mode 與 codeSyntax",
  "Select target platform": "選擇目標平台",
  Delivery: "跨端接入",
  "Platform notes": "平台調適要點",
  Resources: "直接存取",
  Tokens: "變數",
  "Audit found dark-mode --tone-ai-ink at 4.2:1, slightly below WCAG AA (4.5:1). Proposing a calibrated shift to #b1a9ff while preserving calm indigo restraint.":
    "稽核發現深色模式下 --tone-ai-ink 對比度為 4.2:1，略低於 WCAG AA (4.5:1)。建議僅將深色墨跡校準至 #b1a9ff，維持克制的紫靛色相。",
  "Thinking…": "思考中…",
  "Checking…": "檢查中…",
  "Writing summary…": "正在整理摘要…",
  Approved: "已採納",
  Rejected: "已拒絕",
  "Waiting for your approval": "等待你的核准",
  "Calm semantic indigo for AI": "沉靜克制的 AI 紫靛語意色",
  "Subtle AI badges & reasoning chrome": "低調的 AI 徽章與推理區塊表面",
  "Collapsible thinking trace with duration": "可折疊的思考軌跡與耗時標記",
  "Structured Diff approval gate": "結構化差異審批門",
  "Constrained Flat Element Map + OpenUI / AG-UI / A2UI / 8 channels":
    "約束式 Flat Element Map + OpenUI / AG-UI / A2UI / 8 路通路",
  "Compact prompt budget, modular registry & guardrails":
    "精簡 Prompt 預算、模組化註冊庫與安全護欄速覽",
  "59-Comp Allowlist · RFC 6902 JSONL": "59 個元件允許清單 · RFC 6902 JSONL",
  "Compact Grouped Prompt": "精簡分組 Prompt",
  "59 components across 8 groups from one source; Core-26 prompts take ~2.2K tokens (~68% smaller than full JSON Schema).":
    "單一真源統管 8 大分組共 59 個元件；Core-26 精簡 Prompt 僅佔 ~2.2K tokens，較完整 JSON Schema 精簡約 68%。",
  "Anti-Flicker & Self-Healing": "串流防閃爍與自癒修復",
  "Per-node error boundaries keep last valid children while repair streams patch malformed chunks without blank flashes.":
    "單一節點錯誤邊界會保留最後一次有效子樹，遇斷裂或異常區塊時自動增量修補，杜絕白屏閃爍。",
  "User-Input Preservation": "使用者輸入防覆寫",
  "Paths modified by users are tracked in dirtyPaths so incoming stream state patches never clobber in-progress input.":
    "使用者編輯過的欄位路徑會記錄於 dirtyPaths，後續串流狀態修補會自動略過該分支，絕不覆蓋輸入中的內容。",
  "Zero-Trust Guardrails": "零信任安全護欄",
  "Blocks __proto__/constructor pollution, javascript:/data: URLs, inline on* handlers, and model-authored ReDoS patterns.":
    "全面攔截 __proto__/constructor 原型污染、javascript:/data: URL、行內 on* 事件處理常式，以及模型生成的 ReDoS 正則模式。",
  "Fail-Closed HITL · Offline DevTools": "Fail-Closed 人工審批 · 離線 DevTools",
  "In-Chat HITL Loop": "對話內嵌 HITL 流程",
  "present renders cards; prompt collects structured receipts.":
    "present 展示卡片、prompt 收集表單並回傳結構化回執。",
  "Fail-Closed Destructive Gate": "高危動作強制閉鎖審批門",
  "Destructive actions require a single-use approval ticket bound to action and params — zero silent auto-approval.":
    "所有破壞性動作皆須綁定 action 與參數的單次審批憑證，絕不靜默自動放行。",
  "W3C WebMCP Surface Bridge": "W3C WebMCP 表面橋接",
  "Exposes bound fields, form validation, and declared actions to browser agents on the same state store as humans.":
    "將繫結欄位、表單驗證與宣告動作暴露給瀏覽器代理程式，與人類操作共享同一份狀態儲存。",
  "100% Offline DevTools": "100% 離線零遙測 DevTools",
  "Inspects live specs, stream patches, state trees, and event bus fully offline with zero CDN or postinstall scripts.":
    "完全離線檢視即時規格、串流修補、狀態樹與事件匯流排，零外部 CDN 且無 postinstall 腳本。",
  "Multi-Protocol · 8 Channels · Native": "多協定互通 · 8 路通路 · 原生多端",
  "OpenUI 4-Layer Compatibility": "OpenUI 四層零強制相依相容",
  "Inject 59 React or 38 Vue SFCs into @openuidev/{react,vue}-lang in 3 lines, or migrate ParseResult with zero prompt edits.":
    "僅需 3 行即可將 59 個 React 或 38 個 Vue SFC 注入 @openuidev/{react,vue}-lang，或零修改 Prompt 遷移既有的 OpenUI 應用。",
  "AG-UI Zero-Dep SSE": "AG-UI 零相依 SSE 轉接",
  "Consumes LangGraph, CopilotKit, Mastra, and ADK SSE streams with tool-arg dedup and split-frame recovery.":
    "直接消費 LangGraph、CopilotKit、Mastra 與 ADK 的 SSE 串流，內建工具參數去重與斷幀回復。",
  "Google A2UI 1.0 Bridge": "Google A2UI 1.0 雙向橋接",
  "Multi-surface isolated rendering (createSurface / updateComponents / updateDataModel) with standard userAction output.":
    "支援多 Surface 隔離繪製（createSurface / updateComponents / updateDataModel），並輸出標準 userAction 事件。",
  "8 IM/Email Channels & Native": "8 路 IM／Email 通路與原生元件",
  "Compiles one ToneSpec to 8 IM/Email channels (zero-LLM in-place updates) plus 59-comp SwiftUI, Compose & Mini Program.":
    "將同一份 ToneSpec 編譯至 8 路 IM／電子郵件管道（零 LLM 原地更新卡片），並同步對應 59 個 SwiftUI、Compose 與小程式原生元件。",
  Replay: "演示節奏",
  "Generative AI stream & review": "生成式 AI 串流與審閱",
  "Ask AI to audit a token, press Enter…": "輸入稽核指令，按 Enter 執行（支援中文輸入法）…",
  "AI audit prompt": "AI 稽核指令",
  "Run audit": "執行稽核",
  "AI Contrast Audit": "AI 對比度稽核",
  "Checking dark-mode WCAG contrast…": "正在檢查深色模式 WCAG 對比度…",
  "Dark mode · WCAG AA": "深色模式 · WCAG AA",
  "Read dark-mode semantic block in registry/systems/brands/tone/tokens.css":
    "讀取 registry/systems/brands/tone/tokens.css 中的深色語意區塊",
  "Compute --tone-ai-ink contrast over dark canvas and card surfaces":
    "計算 --tone-ai-ink 於深色畫布與卡片表面的對比度",
  "Lift lightness to 6.4:1 while locking calm indigo hue":
    "將明度提升至 6.4:1，同時鎖定沉靜紫靛色相不變",
  "Audit dark-mode semantic contrast": "稽核深色模式語意對比度",
  "Code diff preview": "程式碼差異預覽",
  "Apply dark-mode --tone-ai-ink contrast patch": "套用深色模式 --tone-ai-ink 對比度修補",
  "Approve patch": "核准套用",
  Reject: "忽略",
  "Constrained GenUI architecture": "約束式生成 UI (Constrained GenUI) 架構",
  "Switch constrained GenUI spec view": "切換約束式生成 UI 規範檢視",
  "Protocol & Resilience": "協定與容錯",
  "HITL & WebMCP": "HITL 與 WebMCP",
  "OpenUI · AG-UI · A2UI · Channels": "OpenUI · AG-UI · A2UI · 通路",
  "Save changes\u0000保存更改": "儲存變更",
  "Save changes\u0000保存变更": "儲存變更",
  "base.json installs neutral tokens (#ffffff / #0a0a0b), 3-tier density & G² radii":
    "base.json 注入中性色階（#ffffff / #0a0a0b）、三檔密度與 G² 圓角",
  "Platform coverage": "各端真實覆蓋度",
  Full: "完整",
  "116 atomic primitives + full L3/L4 blocks & 59 GenUI":
    "116 個原子元件＋全套 L3/L4 區塊與 59 項 GenUI",
  Core: "核心",
  "38 SFCs + SDK & GenUI registry": "38 個 SFC＋SDK 與 GenUI 註冊表",
  "11 core CSS files + tone-vanilla runtime": "11 個純 CSS 核心檔＋tone-vanilla 執行階段",
  "59 native GenUI components & tokens": "59 個原生宣告式 GenUI 元件與權杖",
  "Token bridges & theme files only": "僅匯出語意權杖與主題檔案",
  Contract: "契約",
  "CSS & DOM contract blueprint": "CSS 與 DOM 契約藍圖，無官方元件套件",
  "Copy\u0000复制命令": "複製命令",
};

export default dict;
