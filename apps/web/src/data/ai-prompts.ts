import type { Locale } from "@tonenote/core";

export type AiPromptGroupId = "start" | "build" | "review" | "theme" | "genui";

export interface AiPromptGroup {
  readonly id: AiPromptGroupId;
  readonly zhTitle: string;
  readonly enTitle: string;
}

export interface AiPromptOption {
  readonly id: string;
  readonly zhLabel: string;
  readonly enLabel: string;
}

export interface AiPromptItem {
  readonly id: string;
  readonly group: AiPromptGroupId;
  readonly zhTitle: string;
  readonly enTitle: string;
  readonly options?: ReadonlyArray<AiPromptOption>;
  readonly defaultOptionId?: string;
  readonly optionControl?: "segmented" | "toggle-group";
  readonly buildPrompt: (locale: Locale, optionId: string) => string;
}

const SITE_ORIGIN = "https://tonenote.chendahuang.com";
const SKILL_CLI = "node ~/.agents/skills/tone-ui/scripts/tone.mjs";

export function resolvePromptLocale(locale: Locale): "zh" | "zh-tw" | "en" {
  if (locale === "zh-tw") return "zh-tw";
  return locale === "zh" ? "zh" : "en";
}

const ZH_TW_OPTION_LABELS: Readonly<Record<string, string>> = {
  custom: "一般",
  settings: "設定頁",
  dashboard: "儀表板",
  "list-detail": "清單詳情",
  "ai-chat": "AI 對話",
  auth: "登入驗證",
  pricing: "定價頁",
  landing: "到達頁",
  "modal-form": "彈出視窗表單",
  obsidian: "曜石",
  terracotta: "陶土",
  cobalt: "鈷藍",
  forest: "松綠",
  indigo: "靛青",
  crimson: "緋紅",
  vitepress: "VitePress",
  starlight: "Starlight",
  fumadocs: "Fumadocs",
  swiftui: "SwiftUI",
  compose: "Compose",
  flutter: "Flutter",
  "react-native": "React Native",
  arkui: "ArkUI",
  miniprogram: "WeChat 小程式",
  figma: "Figma",
  dtcg: "DTCG",
  react: "React",
  vue: "Vue",
  vanilla: "Vanilla",
  channels: "IM 與郵件",
  openui: "OpenUI",
  a2ui: "A2UI 1.0",
  "ag-ui": "AG-UI",
  webmcp: "WebMCP",
};

function getZhTwOptionLabel(option: AiPromptOption): string {
  return ZH_TW_OPTION_LABELS[option.id] ?? option.zhLabel;
}

function pickOption(
  options: ReadonlyArray<AiPromptOption>,
  optionId: string,
  fallbackId: string
): AiPromptOption {
  return (
    options.find((item) => item.id === optionId) ??
    options.find((item) => item.id === fallbackId) ??
    options[0]
  );
}

export const AI_PROMPT_GROUPS: ReadonlyArray<AiPromptGroup> = [
  { id: "start", zhTitle: "起步与同步", enTitle: "Start & Sync" },
  { id: "build", zhTitle: "开发与改写", enTitle: "Build & Align" },
  { id: "review", zhTitle: "审计与协作", enTitle: "Audit & Review" },
  { id: "theme", zhTitle: "主题与多端", enTitle: "Theme & Platforms" },
  { id: "genui", zhTitle: "AI 界面协议", enTitle: "Generative UI" },
];

export const AI_FLAGSHIP_PROMPT: AiPromptItem = {
  id: "setup-tone-ui",
  group: "start",
  zhTitle: "一键接入 Tone UI",
  enTitle: "Set Up Tone UI",
  buildPrompt: (locale) => {
    const promptLocale = resolvePromptLocale(locale);
    if (promptLocale === "zh-tw") {
      return [
        `請協助目前專案導入 Tone UI（${SITE_ORIGIN}）。`,
        "1. 先檢查專案框架、套件管理工具與目錄結構，判斷適用的規範棧（react / vue / svelte / html / docs / desktop / native）。",
        `2. 若本機尚未安裝 tone-ui Skill（~/.agents/skills/tone-ui/scripts/tone.mjs），先告知我確認後執行 curl -fsSL ${SITE_ORIGIN}/skill/install.sh | sh 安裝，再執行 ${SKILL_CLI} init . --target auto --gate 寫入已偵測宿主的規則護欄。`,
        `3. 僅做漸進式讀取：先看 ${SITE_ORIGIN}/r/tone/start.md 與 ${SITE_ORIGIN}/r/tone/stacks/ 下對應的技術棧指南，不要整份讀取 tokens.css、DESIGN.md 或 llms.txt。`,
        `4. 依目前技術棧導入 ${SITE_ORIGIN}/packs/tone/tone.css（Tailwind v4 同時參考 ${SITE_ORIGIN}/packs/tone/tailwind-v4.css）與自架字型方案（${SITE_ORIGIN}/r/tone/fonts.json，禁止直接外連官網字型）。`,
        "5. 完成後簡短回報異動檔案與已完成的護欄設定，再問我下一步要新建或對齊哪個頁面。",
      ].join("\n");
    }
    if (promptLocale === "zh") {
      return [
        `请帮当前项目接入 Tone UI（${SITE_ORIGIN}）。`,
        "1. 先检查项目框架、包管理器和目录结构，判断适用的规范栈（react / vue / svelte / html / docs / desktop / native）。",
        `2. 若本机还没有 tone-ui Skill（~/.agents/skills/tone-ui/scripts/tone.mjs），先告知我确认后执行 curl -fsSL ${SITE_ORIGIN}/skill/install.sh | sh 安装，再运行 ${SKILL_CLI} init . --target auto --gate 写入已检测宿主的规则护栏。`,
        `3. 仅做渐进式读取：先看 ${SITE_ORIGIN}/r/tone/start.md 与 ${SITE_ORIGIN}/r/tone/stacks/ 下对应技术栈指南，不要整文件读取 tokens.css、DESIGN.md 或 llms.txt。`,
        `4. 按当前技术栈接入 ${SITE_ORIGIN}/packs/tone/tone.css（Tailwind v4 同时参考 ${SITE_ORIGIN}/packs/tone/tailwind-v4.css）与自托管字体方案（${SITE_ORIGIN}/r/tone/fonts.json，禁止热链官网字体）。`,
        "5. 完成后简短汇报改动文件与已完成的护栏配置，再问我下一步要新建还是对齐哪个页面。",
      ].join("\n");
    }
    return [
      `Set up Tone UI (${SITE_ORIGIN}) in this project.`,
      "1. Inspect the framework, package manager, and directory layout to pick the matching stack (react / vue / svelte / html / docs / desktop / native).",
      `2. If the tone-ui Skill (~/.agents/skills/tone-ui/scripts/tone.mjs) is missing, confirm with me first, install it via curl -fsSL ${SITE_ORIGIN}/skill/install.sh | sh, then run ${SKILL_CLI} init . --target auto --gate to lock guardrails for detected hosts.`,
      `3. Use progressive disclosure only: start from ${SITE_ORIGIN}/r/tone/start.md and the matching stack guide under ${SITE_ORIGIN}/r/tone/stacks/ — never dump full tokens.css, DESIGN.md, or llms.txt.`,
      `4. Wire ${SITE_ORIGIN}/packs/tone/tone.css (plus ${SITE_ORIGIN}/packs/tone/tailwind-v4.css for Tailwind v4) and self-hosted fonts from ${SITE_ORIGIN}/r/tone/fonts.json (never hotlink fonts from tonenote.chendahuang.com).`,
      "5. Briefly summarize what changed and ask which screen I want to build or align next.",
    ].join("\n");
  },
};

const BUILD_SCREEN_OPTIONS: ReadonlyArray<AiPromptOption> = [
  { id: "custom", zhLabel: "通用", enLabel: "General" },
  { id: "settings", zhLabel: "设置页", enLabel: "Settings" },
  { id: "dashboard", zhLabel: "仪表盘", enLabel: "Dashboard" },
  { id: "list-detail", zhLabel: "列表详情", enLabel: "List-Detail" },
  { id: "ai-chat", zhLabel: "AI 对话", enLabel: "AI Chat" },
  { id: "auth", zhLabel: "登录认证", enLabel: "Auth" },
  { id: "pricing", zhLabel: "定价页", enLabel: "Pricing" },
  { id: "landing", zhLabel: "着陆页", enLabel: "Landing" },
  { id: "modal-form", zhLabel: "弹窗表单", enLabel: "Modal Form" },
];

const BLIND_REVIEW_OPTIONS: ReadonlyArray<AiPromptOption> = [
  { id: "reviewer", zhLabel: "视觉与规范盲审", enLabel: "Blind Critic" },
  { id: "ux", zhLabel: "交互 UX 走查", enLabel: "UX Walkthrough" },
];

const THEME_OPTIONS: ReadonlyArray<AiPromptOption> = [
  { id: "obsidian", zhLabel: "曜石", enLabel: "Obsidian" },
  { id: "terracotta", zhLabel: "陶土", enLabel: "Terracotta" },
  { id: "cobalt", zhLabel: "钴蓝", enLabel: "Cobalt" },
  { id: "forest", zhLabel: "松绿", enLabel: "Forest" },
  { id: "indigo", zhLabel: "靛青", enLabel: "Indigo" },
  { id: "crimson", zhLabel: "绯红", enLabel: "Crimson" },
  { id: "custom", zhLabel: "自定义主色", enLabel: "Custom Hex" },
];

const DOCS_BRIDGE_OPTIONS: ReadonlyArray<AiPromptOption> = [
  { id: "vitepress", zhLabel: "VitePress", enLabel: "VitePress" },
  { id: "starlight", zhLabel: "Starlight", enLabel: "Starlight" },
  { id: "fumadocs", zhLabel: "Fumadocs", enLabel: "Fumadocs" },
];

const EXPORT_TOKEN_OPTIONS: ReadonlyArray<AiPromptOption> = [
  { id: "swiftui", zhLabel: "SwiftUI", enLabel: "SwiftUI" },
  { id: "compose", zhLabel: "Compose", enLabel: "Compose" },
  { id: "flutter", zhLabel: "Flutter", enLabel: "Flutter" },
  { id: "react-native", zhLabel: "React Native", enLabel: "React Native" },
  { id: "arkui", zhLabel: "ArkUI", enLabel: "ArkUI" },
  { id: "miniprogram", zhLabel: "微信小程序", enLabel: "Mini Program" },
  { id: "figma", zhLabel: "Figma", enLabel: "Figma" },
  { id: "dtcg", zhLabel: "DTCG", enLabel: "DTCG" },
];

const EXPORT_TOKEN_SOURCES: Record<string, { zh: string; en: string }> = {
  swiftui: {
    zh: `${SITE_ORIGIN}/r/tone/native/ToneTokens.swift`,
    en: `${SITE_ORIGIN}/r/tone/native/ToneTokens.swift`,
  },
  compose: {
    zh: `${SITE_ORIGIN}/r/tone/native/ToneTheme.kt`,
    en: `${SITE_ORIGIN}/r/tone/native/ToneTheme.kt`,
  },
  flutter: {
    zh: `${SITE_ORIGIN}/r/tone/native/ToneTokens.dart`,
    en: `${SITE_ORIGIN}/r/tone/native/ToneTokens.dart`,
  },
  "react-native": {
    zh: `${SITE_ORIGIN}/r/tone/native/ToneTokens.rn.ts`,
    en: `${SITE_ORIGIN}/r/tone/native/ToneTokens.rn.ts`,
  },
  arkui: {
    zh: `${SITE_ORIGIN}/r/tone/native/ToneTokens.ets`,
    en: `${SITE_ORIGIN}/r/tone/native/ToneTokens.ets`,
  },
  miniprogram: {
    zh: `${SITE_ORIGIN}/r/tone/native/tone.wxss`,
    en: `${SITE_ORIGIN}/r/tone/native/tone.wxss`,
  },
  figma: {
    zh: `${SITE_ORIGIN}/packs/tone/figma-variables.json`,
    en: `${SITE_ORIGIN}/packs/tone/figma-variables.json`,
  },
};

const CONSTRAINED_GENUI_OPTIONS: ReadonlyArray<AiPromptOption> = [
  { id: "react", zhLabel: "React", enLabel: "React" },
  { id: "vue", zhLabel: "Vue", enLabel: "Vue" },
  { id: "vanilla", zhLabel: "Vanilla", enLabel: "Vanilla" },
  { id: "channels", zhLabel: "IM 与邮件", enLabel: "IM & Email" },
];

const CONSTRAINED_GENUI_ENDPOINTS: Record<string, { zh: string; "zh-tw": string; en: string }> = {
  react: {
    zh: `${SITE_ORIGIN}/r/tone/json-render-core.json 与 ${SITE_ORIGIN}/r/tone/catalog.json（可选调试器 json-render-devtools.json）`,
    "zh-tw": `${SITE_ORIGIN}/r/tone/json-render-core.json 與 ${SITE_ORIGIN}/r/tone/catalog.json（選用除錯器 json-render-devtools.json）`,
    en: `${SITE_ORIGIN}/r/tone/json-render-core.json and ${SITE_ORIGIN}/r/tone/catalog.json (optional debugger: json-render-devtools.json)`,
  },
  vue: {
    zh: `${SITE_ORIGIN}/r/tone/sdk.json、${SITE_ORIGIN}/r/tone/catalog.json 与 ${SITE_ORIGIN}/r/tone-vue/genui.json`,
    "zh-tw": `${SITE_ORIGIN}/r/tone/sdk.json、${SITE_ORIGIN}/r/tone/catalog.json 與 ${SITE_ORIGIN}/r/tone-vue/genui.json`,
    en: `${SITE_ORIGIN}/r/tone/sdk.json, ${SITE_ORIGIN}/r/tone/catalog.json, and ${SITE_ORIGIN}/r/tone-vue/genui.json`,
  },
  vanilla: {
    zh: `${SITE_ORIGIN}/packs/tone/tone.css、${SITE_ORIGIN}/packs/tone/tone-sdk.js 与 ${SITE_ORIGIN}/r/tone/catalog.json`,
    "zh-tw": `${SITE_ORIGIN}/packs/tone/tone.css、${SITE_ORIGIN}/packs/tone/tone-sdk.js 與 ${SITE_ORIGIN}/r/tone/catalog.json`,
    en: `${SITE_ORIGIN}/packs/tone/tone.css, ${SITE_ORIGIN}/packs/tone/tone-sdk.js, and ${SITE_ORIGIN}/r/tone/catalog.json`,
  },
  channels: {
    zh: `${SITE_ORIGIN}/r/tone/json-render-channels.json（覆盖飞书、钉钉、企业微信、Slack、Discord、Teams、Telegram 与中性邮件模板）`,
    "zh-tw": `${SITE_ORIGIN}/r/tone/json-render-channels.json（涵蓋飛書、釘釘、企業微信、Slack、Discord、Teams、Telegram 與中性郵件範本）`,
    en: `${SITE_ORIGIN}/r/tone/json-render-channels.json (Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram, and neutral email templates)`,
  },
};

const OPEN_GENUI_PROTOCOL_OPTIONS: ReadonlyArray<AiPromptOption> = [
  { id: "openui", zhLabel: "OpenUI", enLabel: "OpenUI" },
  { id: "a2ui", zhLabel: "A2UI 1.0", enLabel: "A2UI 1.0" },
  { id: "ag-ui", zhLabel: "AG-UI", enLabel: "AG-UI" },
  { id: "webmcp", zhLabel: "WebMCP", enLabel: "WebMCP" },
];

const OPEN_GENUI_ENDPOINTS: Record<string, { zh: string; "zh-tw": string; en: string }> = {
  openui: {
    zh: `${SITE_ORIGIN}/r/tone/json-render-openui.json 与 ${SITE_ORIGIN}/r/tone/openui-library.json`,
    "zh-tw": `${SITE_ORIGIN}/r/tone/json-render-openui.json 與 ${SITE_ORIGIN}/r/tone/openui-library.json`,
    en: `${SITE_ORIGIN}/r/tone/json-render-openui.json and ${SITE_ORIGIN}/r/tone/openui-library.json`,
  },
  a2ui: {
    zh: `${SITE_ORIGIN}/r/tone/json-render-protocols.json 与 ${SITE_ORIGIN}/r/tone/a2ui-catalog.json`,
    "zh-tw": `${SITE_ORIGIN}/r/tone/json-render-protocols.json 與 ${SITE_ORIGIN}/r/tone/a2ui-catalog.json`,
    en: `${SITE_ORIGIN}/r/tone/json-render-protocols.json and ${SITE_ORIGIN}/r/tone/a2ui-catalog.json`,
  },
  "ag-ui": {
    zh: `${SITE_ORIGIN}/r/tone/json-render-protocols.json（SSE 事件与 STATE_DELTA 去重适配器）`,
    "zh-tw": `${SITE_ORIGIN}/r/tone/json-render-protocols.json（SSE 事件與 STATE_DELTA 去重轉接器）`,
    en: `${SITE_ORIGIN}/r/tone/json-render-protocols.json (SSE event stream and STATE_DELTA deduplication adapter)`,
  },
  webmcp: {
    zh: `${SITE_ORIGIN}/r/tone/sdk.json 与 ${SITE_ORIGIN}/r/tone/json-render-core.json（W3C WebMCP 桥接，ToneSpecRenderer + createToneAgent）`,
    "zh-tw": `${SITE_ORIGIN}/r/tone/sdk.json 與 ${SITE_ORIGIN}/r/tone/json-render-core.json（W3C WebMCP 橋接，ToneSpecRenderer + createToneAgent）`,
    en: `${SITE_ORIGIN}/r/tone/sdk.json and ${SITE_ORIGIN}/r/tone/json-render-core.json (W3C WebMCP bridge, ToneSpecRenderer + createToneAgent)`,
  },
};

export const AI_PROMPT_ITEMS: ReadonlyArray<AiPromptItem> = [
  {
    id: "install-skill-guardrails",
    group: "start",
    zhTitle: "安装 Skill 与项目护栏",
    enTitle: "Install Skill & Guardrails",
    buildPrompt: (locale) => {
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        return [
          "請先只協助我安裝 Tone UI Skill 並為目前專案加上規範護欄，暫時不要修改業務頁面程式碼。",
          `1. 若 ~/.agents/skills/tone-ui/scripts/tone.mjs 不存在，先向我確認後執行 curl -fsSL ${SITE_ORIGIN}/skill/install.sh | sh（會依本機已有目錄自動關聯已安裝的 coding agent 宿主）。`,
          `2. 在專案根目錄先執行 ${SKILL_CLI} init . --target auto --gate --dry-run 預覽異動，確認無衝突後去掉 --dry-run 寫入。`,
          "3. 回報安裝位置、更新的規則檔案，以及後續可直接執行的稽核指令。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        return [
          "请只帮我安装 Tone UI Skill 并给当前项目加上规范护栏，先不要修改业务页面代码。",
          `1. 若 ~/.agents/skills/tone-ui/scripts/tone.mjs 不存在，先向我确认后运行 curl -fsSL ${SITE_ORIGIN}/skill/install.sh | sh（它会按本机已有目录自动关联已安装的 coding agent 宿主）。`,
          `2. 在项目根目录先执行 ${SKILL_CLI} init . --target auto --gate --dry-run 预览改动，确认无冲突后去掉 --dry-run 写入。`,
          "3. 汇报安装位置、更新的规则文件，以及后续可直接运行的审计命令。",
        ].join("\n");
      }
      return [
        "Install the Tone UI Skill and add project guardrails only — do not edit any UI source files yet.",
        `1. If ~/.agents/skills/tone-ui/scripts/tone.mjs is missing, confirm with me first and run curl -fsSL ${SITE_ORIGIN}/skill/install.sh | sh (auto-links detected coding-agent hosts on this machine).`,
        `2. Preview changes at the repo root with ${SKILL_CLI} init . --target auto --gate --dry-run; once conflict-free, rerun without --dry-run.`,
        "3. Report the install location, modified rule files, and the audit command ready for use.",
      ].join("\n");
    },
  },
  {
    id: "check-update-sync",
    group: "start",
    zhTitle: "检查更新并同步规范",
    enTitle: "Check Updates & Sync",
    buildPrompt: (locale) => {
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        return [
          "請協助我檢查並同步 Tone UI 至最新版本。",
          `1. 執行 ${SKILL_CLI} status --check 查看本機與遠端版本差異。`,
          "2. 若有更新，先向我確認後執行 check-update --update 與 sync 重新整理快取。",
          "3. 對目前專案的前端原始碼目錄執行唯讀 audit（先不自動修改檔案），列出因規範升級新增的待處理項目。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        return [
          "请帮我检查并同步 Tone UI 到最新版。",
          `1. 运行 ${SKILL_CLI} status --check 查看本地与远端版本差异。`,
          "2. 若有更新，先向我确认后执行 check-update --update 和 sync 刷新缓存。",
          "3. 对当前项目前端源码目录运行只读 audit（先不自动改文件），列出因规范升级新增的待处理项。",
        ].join("\n");
      }
      return [
        "Check for Tone UI updates and sync the local Skill cache.",
        `1. Run ${SKILL_CLI} status --check to compare local vs. remote versions.`,
        "2. If an update is available, confirm with me first, then run check-update --update and sync.",
        "3. Run a read-only audit across the project's frontend source directory and list any new findings introduced by updated rules.",
      ].join("\n");
    },
  },
  {
    id: "build-screen",
    group: "build",
    zhTitle: "新建页面",
    enTitle: "Build a New Screen",
    options: BUILD_SCREEN_OPTIONS,
    defaultOptionId: "custom",
    optionControl: "toggle-group",
    buildPrompt: (locale, optionId) => {
      const option = pickOption(BUILD_SCREEN_OPTIONS, optionId, "custom");
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        const clause =
          option.id === "custom"
            ? "結合我接著說明的頁面目標；如果我還沒說清楚，先簡短問我頁面用途再動手。"
            : `頁面類型：${getZhTwOptionLabel(option)}（archetype: ${option.id}，參考配方 ${SITE_ORIGIN}/r/tone/recipes/${option.id}.md）。`;
        return [
          `請用 Tone UI 在目前專案新建一個頁面。${clause}`,
          `1. 自動偵測技術棧（react / vue / html），先用 ${SKILL_CLI} plan 產生精簡藍圖，再用 scaffold（或上述配方 + 精簡 api 卡片）搭起結構；不要整份讀取 tokens.css、DESIGN.md 或 llms.txt。`,
          "2. 嚴格遵守 Tone UI 設計原則：克制留白、無巢狀邊框、90/9/1 中性底與單一主操作、400/500/600 字重、無假範例文字（如 Acme）。",
          "3. 完成後執行 audit --fix --write --align 清理違規；若有本機服務與瀏覽器，執行 verify --motion 檢查亮暗雙模與桌面／行動裝置。無法實測時請如實標註「未驗證實際視覺」。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        const clause =
          option.id === "custom"
            ? "结合我紧接着说明的页面目标；如果我还没说清，先简短问我页面用途再动手。"
            : `页面类型：${option.zhLabel}（archetype: ${option.id}，参考配方 ${SITE_ORIGIN}/r/tone/recipes/${option.id}.md）。`;
        return [
          `请用 Tone UI 在当前项目新建一个页面。${clause}`,
          `1. 自动识别技术栈（react / vue / html），先用 ${SKILL_CLI} plan 生成精简蓝图，再用 scaffold（或上述配方 + 精简 api 卡片）搭起结构；不要整文件读取 tokens.css、DESIGN.md 或 llms.txt。`,
          "2. 严格遵守 Tone UI 设计原则：克制留白、无套娃边框、90/9/1 中性底与单一主操作、400/500/600 字重、无假占位文案（如 Acme）。",
          "3. 完成后运行 audit --fix --write --align 清理违规；若有本地服务和浏览器，运行 verify --motion 检查亮暗双模与桌面/移动端。无法实测时请如实标注「未验证实际视觉」。",
        ].join("\n");
      }
      const clause =
        option.id === "custom"
          ? "Build the screen I describe next; if I haven't described it yet, briefly ask what the screen should do first."
          : `Screen type: ${option.enLabel} (archetype: ${option.id}, recipe: ${SITE_ORIGIN}/r/tone/recipes/${option.id}.md).`;
      return [
        `Build a new screen in this project with Tone UI. ${clause}`,
        `1. Detect the stack (react / vue / html), run ${SKILL_CLI} plan for a compact blueprint, and start from scaffold (or the recipe above + slim api cards) — never dump full tokens.css, DESIGN.md, or llms.txt.`,
        "2. Follow Tone UI principles strictly: generous spacing, no nested bordered cards, 90/9/1 neutral ground with one primary CTA, 400/500/600 weights, and zero filler/cliché copy (no Acme/Lorem).",
        '3. Run audit --fix --write --align after editing; if a dev server and browser are available, run verify --motion across Light/Dark and Desktop/Mobile. Otherwise honestly note "visual rendering unverified".',
      ].join("\n");
    },
  },
  {
    id: "align-existing",
    group: "build",
    zhTitle: "全量对齐现有项目",
    enTitle: "Align an Existing App",
    buildPrompt: (locale) => {
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        return [
          "請依 Tone UI 分階段對齊指南將目前專案遷至 Tone UI，避免一次大改漏項。",
          `1. 先讀取 ${SITE_ORIGIN}/r/tone/guides/align.md 與 ${SITE_ORIGIN}/r/tone/guides/workdir.md（過程檔案置於 .tone/）。`,
          `2. 自動偵測原始碼目錄：執行 ${SKILL_CLI} scan --write-plan 列出完整檔案清單，再用 fix --write 進行機械性的語意 token 替換。`,
          "3. 先將 1 個核心主頁面完整遷通並驗證亮暗雙模，再依「基礎控制項 → 殼層導覽 → 業務頁面 → 浮層彈出視窗」每輪 1–3 個檔案推進。",
          "4. 收尾刪掉多餘副標題與裝飾徽章，執行 audit --align --receipt 直到 MUST 歸零，並進行真實瀏覽器 verify（無瀏覽器則如實說明「互動未經瀏覽器驗證」）。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        return [
          "请按 Tone UI 分阶段对齐指南把当前项目迁到 Tone UI，避免一次性大改漏项。",
          `1. 先读取 ${SITE_ORIGIN}/r/tone/guides/align.md 和 ${SITE_ORIGIN}/r/tone/guides/workdir.md（过程文件放 .tone/）。`,
          `2. 自动识别源码目录：运行 ${SKILL_CLI} scan --write-plan 列出完整文件清单，再用 fix --write 做机械性的语义 token 替换。`,
          "3. 先把 1 个核心主页面完整迁通并核验亮暗双模，再按「基础控件 → 壳层导航 → 业务页面 → 浮层弹窗」每轮 1–3 个文件推进。",
          "4. 收尾删掉冗余副标题与装饰角标，跑 audit --align --receipt 直到 MUST 归零，并做真实浏览器 verify（无浏览器则如实说明「交互未经浏览器验证」）。",
        ].join("\n");
      }
      return [
        "Align this existing project to Tone UI using the phased migration guide so nothing gets skipped.",
        `1. Read ${SITE_ORIGIN}/r/tone/guides/align.md and ${SITE_ORIGIN}/r/tone/guides/workdir.md (keep scratch artifacts under .tone/).`,
        `2. Detect the UI source directory: run ${SKILL_CLI} scan --write-plan to inventory every file, then fix --write for mechanical token replacements.`,
        "3. Fully migrate one anchor screen first across Light and Dark, then roll out 1–3 files per turn (shared primitives → shell/nav → feature pages → overlays).",
        "4. Strip filler subtitles and decorative badges, run audit --align --receipt until MUST findings hit zero, and verify in a real browser (otherwise state honestly that interactions are unverified).",
      ].join("\n");
    },
  },
  {
    id: "swap-component",
    group: "build",
    zhTitle: "查找并替换组件",
    enTitle: "Find & Swap a Component",
    buildPrompt: (locale) => {
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        return [
          "請協助我用 Tone UI 替換或新增目前頁面中需要對齊的元件（結合我接著說明的位置；若未說明，先檢查目前頁面並提出最值得替換的幾處與我確認）。",
          `1. 透過 ${SKILL_CLI} index intents 或 search 定位最相符的 Tone UI 元件，只擷取對應的精簡 api 卡片。`,
          "2. 維持原有商業邏輯與狀態不變，改用 Tone UI 的語意 token、Base UI render 多型（不用 asChild）與標準鍵盤／焦點／輸入法（IME）行為。",
          "3. 僅對異動檔案執行 audit，回報替換內容以及是否需要額外安裝相依套件。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        return [
          "请帮我用 Tone UI 替换或新增当前页面里需要对齐的组件（结合我紧接着说明的位置；若未说明，先检查当前页面给出最值得替换的几处并确认）。",
          `1. 通过 ${SKILL_CLI} index intents 或 search 定位最匹配的 Tone UI 组件，只拉取对应精简 api 卡片。`,
          "2. 保持原有业务逻辑和状态不变，改用 Tone UI 的语义 token、Base UI render 多态（不用 asChild）和标准键盘/焦点/IME 行为。",
          "3. 仅对改动文件运行 audit，汇报替换了什么以及是否需要额外安装依赖。",
        ].join("\n");
      }
      return [
        "Replace or add a Tone UI component for the target I describe next (if I haven't specified one, inspect the current page and suggest the best candidates first).",
        `1. Locate the right component with ${SKILL_CLI} index intents or search, then fetch only its slim api card.`,
        "2. Preserve existing behavior and state while adopting semantic Tone tokens, Base UI render polymorphism (never asChild), and standard focus/keyboard/IME handling.",
        "3. Run audit on the touched files only and summarize the swap plus any added dependencies.",
      ].join("\n");
    },
  },
  {
    id: "tune-motion",
    group: "build",
    zhTitle: "调优动效与转场",
    enTitle: "Tune Motion & Transitions",
    buildPrompt: (locale) => {
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        return [
          "請依 Tone UI 動效規範檢查並調校目前專案的互動動畫與頁面轉場。",
          `1. 先讀取 ${SITE_ORIGIN}/r/tone/tokens/motion.md 與 ${SITE_ORIGIN}/r/tone/rules/motion.md，需要彈簧參數時呼叫 ${SKILL_CLI} spring。`,
          "2. 清理全屬性轉場、從 0 縮放、非等比拉伸、版面屬性抖動與長時間整螢幕滑入；確保分頁與摺疊切換頂部對齊不跳動，日常轉場不超過 250ms，退場快於進場。",
          "3. 確保頁面轉場錨定常駐頂欄與側邊欄，僅轉場主內容區，並完整支援 reduced 與 instant 降級。",
          "4. 若有本機服務，執行 verify --motion 驗證並回報結果；無瀏覽器則如實標註「動效未經瀏覽器驗證」。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        return [
          "请按 Tone UI 动效规范检查并优化当前项目的交互动画和页面转场。",
          `1. 先读取 ${SITE_ORIGIN}/r/tone/tokens/motion.md 和 ${SITE_ORIGIN}/r/tone/rules/motion.md，需要弹簧参数时调用 ${SKILL_CLI} spring。`,
          "2. 清理全属性过渡、从 0 缩放、非等比拉伸、布局属性抖动和长时间整屏滑入；确保 Tab/折叠切换顶对齐不跳动，日常过渡不超过 250ms，退出快于进入。",
          "3. 确保页面转场锚定常驻顶栏/侧边栏，只过渡主内容区，并完整兼容 reduced 与 instant 降级。",
          "4. 若有本地服务，运行 verify --motion 验证并汇报结果；无浏览器则如实标注「动效未经浏览器验证」。",
        ].join("\n");
      }
      return [
        "Audit and tune this project's interaction motion and route transitions against Tone UI specs.",
        `1. Read ${SITE_ORIGIN}/r/tone/tokens/motion.md and ${SITE_ORIGIN}/r/tone/rules/motion.md; fetch exact spring parameters with ${SKILL_CLI} spring.`,
        "2. Remove all-property transitions, scale-from-zero, non-uniform stretch, layout-prop reflows, and slow full-viewport slides; keep tabs/collapsibles top-anchored, routine transitions <= 250ms, and exits faster than entrances.",
        "3. Anchor persistent headers/sidebars during page transitions, animate only the main content well, and honor reduced/instant motion modes.",
        "4. Run verify --motion against the local dev server when available; otherwise note honestly that motion is unverified in a real browser.",
      ].join("\n");
    },
  },
  {
    id: "audit-fix",
    group: "review",
    zhTitle: "全面审计并自动修复",
    enTitle: "Full Audit & Fix",
    buildPrompt: (locale) => {
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        return [
          "請對目前專案進行一次完整的 Tone UI 合規稽核，並修復所有可安全自動修復的問題。",
          `1. 自動偵測原始碼目錄，執行 ${SKILL_CLI} audit --fix --write --align --receipt（規則參考 ${SITE_ORIGIN}/r/tone/audit-rules.json）。`,
          `2. 找出本機執行網址（或依專案腳本啟動預覽），執行 verify --review-pack --motion 涵蓋亮暗雙模 × 桌面／行動裝置；若無無頭瀏覽器環境，提示我可在頁面注入 ${SITE_ORIGIN}/packs/tone/tone-inspector.js 檢查。`,
          "3. 逐條列出仍需人工拍板的風險項目（附檔案與行號），以及未能實測的面向（如無截圖則標註「未驗證實際視覺」）。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        return [
          "请对当前项目做一次完整的 Tone UI 合规审计，并修复所有可安全自动修复的问题。",
          `1. 自动识别源码目录，运行 ${SKILL_CLI} audit --fix --write --align --receipt（规则参考 ${SITE_ORIGIN}/r/tone/audit-rules.json）。`,
          `2. 找出本地运行地址（或按项目脚本启动预览），运行 verify --review-pack --motion 覆盖亮暗双模 × 桌面/移动端；若无无头浏览器环境，提示我可在页面注入 ${SITE_ORIGIN}/packs/tone/tone-inspector.js 检查。`,
          "3. 逐条列出仍需人工拍板的风险项（附文件与行号），以及未能实测的维度（如无截图则标注「未验证实际视觉」）。",
        ].join("\n");
      }
      return [
        "Run a full Tone UI compliance audit on this project and apply safe automatic fixes.",
        `1. Detect the frontend source directory and run ${SKILL_CLI} audit --fix --write --align --receipt (rules: ${SITE_ORIGIN}/r/tone/audit-rules.json).`,
        `2. Detect or start the local preview server and run verify --review-pack --motion across Light/Dark × Desktop/Mobile; if headless CDP is unavailable, suggest loading ${SITE_ORIGIN}/packs/tone/tone-inspector.js in the page.`,
        '3. Report remaining issues needing my decision (with file and line) and honestly tag anything untested (e.g. "visual rendering unverified").',
      ].join("\n");
    },
  },
  {
    id: "blind-review",
    group: "review",
    zhTitle: "独立盲审 / UX 走查",
    enTitle: "Blind Review / UX Walkthrough",
    options: BLIND_REVIEW_OPTIONS,
    defaultOptionId: "reviewer",
    optionControl: "segmented",
    buildPrompt: (locale, optionId) => {
      const option = pickOption(BLIND_REVIEW_OPTIONS, optionId, "reviewer");
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        if (option.id === "ux") {
          return [
            "請對目前可互動頁面進行一次獨立的真實 UX 走查。",
            `1. 讀取 ${SITE_ORIGIN}/r/tone/guides/review-dispatch.md，用 ${SKILL_CLI} handoff --to ux --write 產生走查交接包（自動附上本機 URL 與視窗尺寸）。`,
            `2. 交給獨立工作階段對照 ${SITE_ORIGIN}/r/tone/guides/ux-walkthrough.md 驗證核心流程、儲存後重載、錯誤重試、Toast 遮擋與行動裝置操作；無瀏覽器則如實標註「靜態 UX 走查」。`,
            "3. 回收 JSON 結論並用 handoff --validate-verdict 驗證後回報給我。",
          ].join("\n");
        }
        return [
          "請以隔離盲審流程協助目前介面進行獨立視覺與規範評審，避免作者自評。",
          `1. 先讀取 ${SITE_ORIGIN}/r/tone/guides/review-dispatch.md（作者端不要預讀 critic.md）。`,
          `2. 擷取稽核回執與審查包後，用 ${SKILL_CLI} handoff --to reviewer --mode unscored --write 產生去識別化交接包，並交給獨立子代理／新工作階段評審。`,
          "3. 回收結果後執行 handoff --validate-verdict 驗證結構，彙整阻斷項目與必須保留的優點；若目前環境無法發起獨立工作階段，請如實標註「未獨立評審」。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        if (option.id === "ux") {
          return [
            "请对当前可交互页面做一次独立的真实 UX 走查。",
            `1. 读取 ${SITE_ORIGIN}/r/tone/guides/review-dispatch.md，用 ${SKILL_CLI} handoff --to ux --write 生成走查交接包（自动附上本地 URL 与视口）。`,
            `2. 交给独立会话对照 ${SITE_ORIGIN}/r/tone/guides/ux-walkthrough.md 验证核心流程、保存重载、错误重试、Toast 遮挡与移动端操作；无浏览器则如实标注「静态 UX 走查」。`,
            "3. 回收 JSON 结论并用 handoff --validate-verdict 校验后汇报给我。",
          ].join("\n");
        }
        return [
          "请以隔离盲审流程帮当前界面做一次独立视觉与规范评审，避免作者自评。",
          `1. 先读取 ${SITE_ORIGIN}/r/tone/guides/review-dispatch.md（作者侧不要预读 critic.md）。`,
          `2. 采集审计回执与审查包后，用 ${SKILL_CLI} handoff --to reviewer --mode unscored --write 生成脱敏交接包，并交给独立子代理/新会话评审。`,
          "3. 回收结果后运行 handoff --validate-verdict 校验结构，汇总阻断项与必须保留的优点；若当前环境无法发起独立会话，请如实标注「未独立评审」。",
        ].join("\n");
      }
      if (option.id === "ux") {
        return [
          "Run an independent interactive UX walkthrough on the current app.",
          `1. Read ${SITE_ORIGIN}/r/tone/guides/review-dispatch.md and generate a sanitized packet with ${SKILL_CLI} handoff --to ux --write (attaching the local URL and viewports).`,
          `2. Dispatch it to a separate session following ${SITE_ORIGIN}/r/tone/guides/ux-walkthrough.md to test core flows, save/reload persistence, error recovery, toast clearance, and mobile ergonomics (or tag "static UX walkthrough" if no browser is available).`,
          "3. Validate the returned JSON verdict with handoff --validate-verdict and present the findings.",
        ].join("\n");
      }
      return [
        "Run an isolated blind design & compliance review for the current UI so the author does not grade its own work.",
        `1. Read ${SITE_ORIGIN}/r/tone/guides/review-dispatch.md first (do not pre-read critic.md on the author side).`,
        `2. After capturing the audit receipt and review pack, generate a sanitized packet with ${SKILL_CLI} handoff --to reviewer --mode unscored --write and dispatch it to a separate subagent or fresh session.`,
        '3. Validate the returned JSON verdict with handoff --validate-verdict and summarize blockers plus items to keep. If no isolated session is available, state honestly "not independently reviewed".',
      ].join("\n");
    },
  },
  {
    id: "multi-agent",
    group: "review",
    zhTitle: "多 Agent 并行改造",
    enTitle: "Multi-Agent Parallel Build",
    buildPrompt: (locale) => {
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        return [
          "請依 Tone UI 多 Agent 協作協議將接下來的 UI 任務拆分並行執行。",
          `1. 先讀取 ${SITE_ORIGIN}/r/tone/guides/multi-agent.md，將目標拆分成互不重疊的檔案切片，確保沒有兩位作者會修改同一檔案。`,
          `2. 為每位執行 Agent 用 ${SKILL_CLI} handoff --to worker 明確寫入範圍、禁改範圍、設計錨點與驗證指令。`,
          "3. 各切片完成後由協調者統一建置一次，再派唯讀驗證者執行 audit 與 verify --review-pack --motion，並依兩輪熔斷規則執行獨立盲審：若兩輪仍未通過，立刻停手將權衡交給我拍板。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        return [
          "请按 Tone UI 多 Agent 协作协议把接下来的 UI 任务拆分并行执行。",
          `1. 先读取 ${SITE_ORIGIN}/r/tone/guides/multi-agent.md，把目标拆成互不重叠的文件切片，确保没有两个作者会改同一文件。`,
          `2. 为每个执行 Agent 用 ${SKILL_CLI} handoff --to worker 明确写入范围、禁改范围、设计锚点和验证命令。`,
          "3. 各切片完成后由协调者统一构建一次，再派只读验证者跑 audit 与 verify --review-pack --motion，并按两轮熔断规则执行独立盲审：若两轮仍未通过，立刻停手把权衡交给我拍板。",
        ].join("\n");
      }
      return [
        "Orchestrate the upcoming UI task in parallel using the Tone UI multi-agent protocol.",
        `1. Read ${SITE_ORIGIN}/r/tone/guides/multi-agent.md and split the work into disjoint file slices so no two authors touch the same file.`,
        `2. Generate worker briefs with ${SKILL_CLI} handoff --to worker specifying owned paths, forbidden paths, design anchor, and verification command.`,
        "3. Once slices land, run one serialized build from the coordinator, dispatch a read-only verifier for audit + verify --review-pack --motion, and run blind review capped at 2 rounds — if still failing after round 2, stop and escalate the trade-off to me.",
      ].join("\n");
    },
  },
  {
    id: "custom-theme",
    group: "theme",
    zhTitle: "定制品牌配色",
    enTitle: "Customize Brand Theme",
    options: THEME_OPTIONS,
    defaultOptionId: "obsidian",
    optionControl: "toggle-group",
    buildPrompt: (locale, optionId) => {
      const option = pickOption(THEME_OPTIONS, optionId, "obsidian");
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        const clause =
          option.id === "custom"
            ? "先問我想要的主色色碼（HEX），再基於 OKLCH 自動衍生。"
            : `主強調色預設：${option.id}（${getZhTwOptionLabel(option)}）。`;
        return [
          `請協助目前專案自訂一套符合 Tone UI 對比度規範的品牌主題。${clause}`,
          "1. 配合專案氣質決定（或向我確認）底色質感（neutral / sand / slate / paper）、中文字型預設（misans / harmony / oppo / system）、密度與圓角檔位。",
          `2. 用 ${SKILL_CLI} theme 產生主題覆寫樣式檔並導入專案（維持 90/9/1 克制比例與 WCAG AA，嚴禁將反相的 --tone-ink-on-primary 用在彩色填滿上）。`,
          "3. 如需直觀比較多組配色，用 tone.mjs compare --themes 產生本機比較頁供我預覽。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        const clause =
          option.id === "custom"
            ? "先问我想要的主色号（HEX），再基于 OKLCH 自动派生。"
            : `主强调色预设：${option.id}（${option.zhLabel}）。`;
        return [
          `请帮当前项目定制一套符合 Tone UI 对比度规范的品牌主题。${clause}`,
          "1. 结合项目气质决定（或向我确认）底色质感（neutral / sand / slate / paper）、中文字体预设（misans / harmony / oppo / system）、密度与圆角档位。",
          `2. 用 ${SKILL_CLI} theme 生成主题覆盖样式文件并接入项目（保持 90/9/1 克制比例与 WCAG AA，严禁把反相的 --tone-ink-on-primary 用在彩色填充上）。`,
          "3. 如需直观对比多个配色，用 tone.mjs compare --themes 生成本地对比页给我预览。",
        ].join("\n");
      }
      const clause =
        option.id === "custom"
          ? "Ask me for my target brand hex color first, then derive via OKLCH."
          : `Accent preset: ${option.id}.`;
      return [
        `Customize a WCAG-safe Tone UI brand theme for this project. ${clause}`,
        "1. Match the project (or ask me) for canvas (neutral / sand / slate / paper), CJK font preset (misans / harmony / oppo / system), density, and radius tier.",
        `2. Generate the override stylesheet via ${SKILL_CLI} theme and wire it in — preserving 90/9/1 restraint, WCAG AA, and polarity isolation (never pair inverting --tone-ink-on-primary with colored fills).`,
        "3. If helpful for deciding, generate a side-by-side preview with tone.mjs compare --themes.",
      ].join("\n");
    },
  },
  {
    id: "docs-bridge",
    group: "theme",
    zhTitle: "接入文档站主题",
    enTitle: "Theme a Docs Site",
    options: DOCS_BRIDGE_OPTIONS,
    defaultOptionId: "vitepress",
    optionControl: "segmented",
    buildPrompt: (locale, optionId) => {
      const option = pickOption(DOCS_BRIDGE_OPTIONS, optionId, "vitepress");
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        return [
          `請將目前 ${getZhTwOptionLabel(option)} 文件站切換為 Tone UI 主題。`,
          `1. 讀取 ${SITE_ORIGIN}/r/tone/stacks/docs.md，下載並引入 ${SITE_ORIGIN}/packs/tone/tone.css 與 ${SITE_ORIGIN}/packs/tone/bridges/${option.id}.css（嚴格依該框架的 CSS 圖層順序掛載）。`,
          "2. 保持亮暗雙模切換同步且無寫死色值或暗色刺眼高光，完成後執行本機建置並驗證頁面樣式。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        return [
          `请将当前 ${option.zhLabel} 文档站切换为 Tone UI 主题。`,
          `1. 读取 ${SITE_ORIGIN}/r/tone/stacks/docs.md，下载并引入 ${SITE_ORIGIN}/packs/tone/tone.css 与 ${SITE_ORIGIN}/packs/tone/bridges/${option.id}.css（严格按该框架的 CSS 图层顺序挂载）。`,
          "2. 保持亮暗双模切换同步且无硬编码色值或暗色刺眼高光，完成后运行本地构建并核验页面样式。",
        ].join("\n");
      }
      return [
        `Apply the Tone UI theme bridge to this ${option.enLabel} documentation site.`,
        `1. Read ${SITE_ORIGIN}/r/tone/stacks/docs.md, fetch and import ${SITE_ORIGIN}/packs/tone/tone.css together with ${SITE_ORIGIN}/packs/tone/bridges/${option.id}.css in the framework's required CSS layer order.`,
        "2. Keep Light/Dark switching atomic with zero hardcoded colors or dark glare, then run the local build and verify styling.",
      ].join("\n");
    },
  },
  {
    id: "export-tokens",
    group: "theme",
    zhTitle: "导出多端 Token",
    enTitle: "Export Platform Tokens",
    options: EXPORT_TOKEN_OPTIONS,
    defaultOptionId: "swiftui",
    optionControl: "toggle-group",
    buildPrompt: (locale, optionId) => {
      const option = pickOption(EXPORT_TOKEN_OPTIONS, optionId, "swiftui");
      const source = EXPORT_TOKEN_SOURCES[option.id] ?? EXPORT_TOKEN_SOURCES.swiftui;
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        if (option.id === "dtcg") {
          return [
            "請為目前專案匯出並導入 Tone UI 的 DTCG Design Tokens。",
            `1. 執行 ${SKILL_CLI} tokens export dtcg 產生標準 DTCG JSON 檔案，並放到符合專案結構的目錄（若無明確目錄先簡短問我）。`,
            "2. 維持亮暗雙模語意色票、G² 連續圓角、最小觸控尺寸與動態字體縮放對應完整，完成後回報產生路徑。",
          ].join("\n");
        }
        return [
          `請為目前專案匯出並導入 Tone UI 的 ${getZhTwOptionLabel(option)} Design Tokens。`,
          `1. 參考 ${SITE_ORIGIN}/r/tone/stacks/native.md（非 Web 平台適用），取得 ${source.zh} 並放到符合專案結構的目錄（若無明確目錄先簡短問我）。`,
          `2. 若本機已有 Tone UI Skill，也可執行 ${SKILL_CLI} tokens export ${option.id} 匯出；維持亮暗雙模色票、G² 連續圓角、最小觸控尺寸與動態字體縮放一致，並回報導入路徑。`,
        ].join("\n");
      }
      if (promptLocale === "zh") {
        if (option.id === "dtcg") {
          return [
            "请为当前项目导出并接入 Tone UI 的 DTCG Design Tokens。",
            `1. 运行 ${SKILL_CLI} tokens export dtcg 生成标准 DTCG JSON 文件，并放到符合项目结构的目录（如无明确目录先简短问我）。`,
            "2. 保持亮暗双模语义色板、G² 连续圆角、最小触控尺寸和动态字体缩放映射完整，完成后汇报生成路径。",
          ].join("\n");
        }
        return [
          `请为当前项目导出并接入 Tone UI 的 ${option.zhLabel} Design Tokens。`,
          `1. 参考 ${SITE_ORIGIN}/r/tone/stacks/native.md（非 Web 平台适用），获取 ${source.zh} 并放到符合项目结构的目录（如无明确目录先简短问我）。`,
          `2. 若已有本地 Tone UI Skill，也可运行 ${SKILL_CLI} tokens export ${option.id} 导出；保持亮暗双模色板、G² 连续圆角、最小触控尺寸和动态字体缩放一致，汇报接入路径。`,
        ].join("\n");
      }
      if (option.id === "dtcg") {
        return [
          "Export and integrate Tone UI's DTCG design tokens into this project.",
          `1. Run ${SKILL_CLI} tokens export dtcg to generate the DTCG JSON file and place it where this project stores theme tokens (ask briefly if ambiguous).`,
          "2. Preserve Light/Dark semantic palettes, continuous squircle corners, touch-target minimums, and dynamic font scaling mappings, then report the generated path.",
        ].join("\n");
      }
      return [
        `Export and integrate Tone UI's ${option.enLabel} design tokens into this project.`,
        `1. Reference ${SITE_ORIGIN}/r/tone/stacks/native.md (for native targets), fetch ${source.en}, and place it where this project stores theme tokens (ask briefly if ambiguous).`,
        `2. You can also export offline via ${SKILL_CLI} tokens export ${option.id}. Preserve Light/Dark palettes, continuous squircle corners, touch-target minimums, and dynamic font scaling, then report the wired path.`,
      ].join("\n");
    },
  },
  {
    id: "constrained-genui",
    group: "genui",
    zhTitle: "接入约束式 GenUI",
    enTitle: "Add Constrained GenUI",
    options: CONSTRAINED_GENUI_OPTIONS,
    defaultOptionId: "react",
    optionControl: "segmented",
    buildPrompt: (locale, optionId) => {
      const option = pickOption(CONSTRAINED_GENUI_OPTIONS, optionId, "react");
      const endpoints = CONSTRAINED_GENUI_ENDPOINTS[option.id] ?? CONSTRAINED_GENUI_ENDPOINTS.react;
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        return [
          `請協助目前專案導入 Tone UI 的受約束 GenUI 執行階段（目標：${getZhTwOptionLabel(option)}）。`,
          `1. 先讀取 ${SITE_ORIGIN}/r/tone/guides/genui.md 與原則清單 ${SITE_ORIGIN}/r/tone/principles.json，按需拉取 ${endpoints["zh-tw"]}。`,
          "2. 嚴格保留安全白名單與容錯機制：禁止算繪原始 HTML、危險 URL 或模型正規表示式，破壞性操作必須經由人工審批（fail-closed），串流場景保留逐節點錯誤邊界與 dirtyPaths 使用者編輯保護。",
          "3. 跑通一個貼合目前業務的最小範例並完成本機驗證後回報異動。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        return [
          `请帮当前项目接入 Tone UI 的约束式 GenUI 运行时（目标：${option.zhLabel}）。`,
          `1. 先读取 ${SITE_ORIGIN}/r/tone/guides/genui.md 和原则清单 ${SITE_ORIGIN}/r/tone/principles.json，按需拉取 ${endpoints.zh}。`,
          "2. 严格保留安全白名单与容错机制：禁止渲染原始 HTML、危险 URL 或模型正则，破坏性操作必须走人工审批（fail-closed），流式场景保留逐节点错误边界与 dirtyPaths 用户编辑保护。",
          "3. 跑通一个贴合当前业务的最小示例并完成本地校验后汇报改动。",
        ].join("\n");
      }
      return [
        `Integrate Tone UI's constrained Generative UI runtime into this project (target: ${option.enLabel}).`,
        `1. Read ${SITE_ORIGIN}/r/tone/guides/genui.md and ${SITE_ORIGIN}/r/tone/principles.json, then pull ${endpoints.en}.`,
        "2. Preserve every security and resilience guard: no raw HTML, unsafe URLs, or model-supplied RegExp; fail-closed human approval for destructive actions; per-node error boundaries and dirtyPaths edit protection during streaming.",
        "3. Wire one minimal domain-relevant demo, run local checks, and summarize what changed.",
      ].join("\n");
    },
  },
  {
    id: "open-genui-protocol",
    group: "genui",
    zhTitle: "对接开放 GenUI 协议",
    enTitle: "Connect Open GenUI Protocols",
    options: OPEN_GENUI_PROTOCOL_OPTIONS,
    defaultOptionId: "openui",
    optionControl: "segmented",
    buildPrompt: (locale, optionId) => {
      const option = pickOption(OPEN_GENUI_PROTOCOL_OPTIONS, optionId, "openui");
      const endpoints = OPEN_GENUI_ENDPOINTS[option.id] ?? OPEN_GENUI_ENDPOINTS.openui;
      const promptLocale = resolvePromptLocale(locale);
      if (promptLocale === "zh-tw") {
        return [
          `請協助目前專案對接 Tone UI 的 ${getZhTwOptionLabel(option)} 協議轉接層。`,
          `1. 先讀取 ${SITE_ORIGIN}/r/tone/guides/genui.md，按需拉取 ${endpoints["zh-tw"]}。`,
          "2. 檢查專案現有的 Agent 訊息串流或狀態結構，導入對應轉接器，保持受限欄位寫入、破壞性動作審批確認與串流容錯。",
          "3. 用一則最小端對端訊息驗證算繪與狀態同步，完成後回報導入檔案與驗證方式。",
        ].join("\n");
      }
      if (promptLocale === "zh") {
        return [
          `请帮当前项目对接 Tone UI 的 ${option.zhLabel} 协议适配层。`,
          `1. 先读取 ${SITE_ORIGIN}/r/tone/guides/genui.md，按需拉取 ${endpoints.zh}。`,
          "2. 检查项目现有的 Agent 消息流或状态结构，接入对应适配器，保持受限字段写入、破坏性动作审批确认和流式容错。",
          "3. 用一条最小端到端消息验证渲染与状态同步，完成后汇报接入文件和验证方式。",
        ].join("\n");
      }
      return [
        `Connect Tone UI's ${option.enLabel} adapter to this project.`,
        `1. Read ${SITE_ORIGIN}/r/tone/guides/genui.md and fetch ${endpoints.en}.`,
        "2. Inspect the project's existing agent message stream or state shape, wire the adapter, and keep bound-field-only updates, destructive action approval, and streaming fault isolation intact.",
        "3. Verify rendering and state sync with one minimal end-to-end payload, then report the files wired and how to test it.",
      ].join("\n");
    },
  },
];

export const AI_MACHINE_LINKS: ReadonlyArray<{
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}> = [
  { id: "skill-md", label: "SKILL.md", href: "/packs/tone/SKILL.md" },
  { id: "start-md", label: "start.md", href: "/r/tone/start.md" },
  { id: "retrieval-map", label: "retrieval-map.json", href: "/r/tone/retrieval-map.json" },
  { id: "llms-txt", label: "llms.txt", href: "/llms.txt" },
  { id: "audit-rules", label: "audit-rules.json", href: "/r/tone/audit-rules.json" },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/realchendahuang/tonenote",
    external: true,
  },
];
