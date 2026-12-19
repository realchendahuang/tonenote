<div align="center">

<a href="https://tonenote.chendahuang.com/zh-tw">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="56" height="56" alt="Tone UI" />
  </picture>
</a>

# Tone UI

**不要紫色漸層，不要湊數副標題。**

_給人與 AI 的一套安靜設計系統。_

<p>
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <strong>繁體中文</strong> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.de.md">Deutsch</a> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.pt.md">Português</a> ·
  <a href="./README.ar.md">العربية</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/releases">
    <img src="https://img.shields.io/github/v/release/realchendahuang/tonenote?style=flat-square&color=09090b&label=release" alt="Latest Release" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=09090b" alt="MIT License" />
  </a>
</p>

<br />

<a href="https://tonenote.chendahuang.com/zh-tw">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/hero-before-after-zh-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/hero-before-after-zh-light.webp" />
    <img src="./docs/assets/hero-before-after-zh-light.webp" alt="改前：常見 AI 紫色漸層帳單卡片，檢出 7 條 MUST 違規。改後：安靜克制的 Tone UI 帳單介面，0 錯誤且 AAA 19.9:1 對比度。" width="100%" />
  </picture>
</a>

</div>

```bash
npx skills add realchendahuang/tonenote
```

<p align="center">
  <a href="https://tonenote.chendahuang.com/zh-tw">線上官網 →</a> ·
  <a href="https://tonenote.chendahuang.com/zh-tw/components">194 項元件</a> ·
  <a href="https://tonenote.chendahuang.com/zh-tw/system/principles">11 條原則</a> ·
  <a href="https://tonenote.chendahuang.com/zh-tw/ai">給 AI 用</a>
</p>

---

我們每天打開的軟體，太吵了。

閃爍的紅點、框裡套框的卡片、深怕沒人看見的漸層色，還有把上面標題再說一遍的副標題——每一處都在爭搶你的注意力。輪到 AI 幫忙寫介面時，它學到的是網路上最喧鬧的平均審美，再把它複製到每一個角落。

**好工具不該讓人覺得累。**

真正的克制，不是冷漠，也不是簡陋。它是深夜打開一個頁面時，雙眼終於能鬆一口氣；是想做的事就放在手邊，不必在一堆徽章與說明之間翻找；是留白替你騰出思考的空間，細節默默承接住你，而不是急著跳出來證明自己的存在。

**好品味也不該如此脆弱。**

一個人靜下心來慢慢打磨，要讓一頁看起來乾淨從容並不難。難的是趕進度的時候、團隊越擴越大的時候、AI 一個下午幫你重寫十個頁面的時候——那份安靜感，是否還留在那裡。

這就是我們打造 **Tone UI（v1.3）** 的原因。我們把反覆刪減後留下的判斷，寫成 11 條直白的設計原則，放進一張乾淨的中性畫布與一套能實際在瀏覽器裡驗證的工具中。它替你守住這條底線，讓速度與用心不必二選一。

---

## 11 條設計原則

> _簡約不簡陋，克制不喧嘩。_

| 編號 | 原則           | 我們放在心上的事                                                                                                       |
| :--- | :------------- | :--------------------------------------------------------------------------------------------------------------------- |
| `01` | **奧卡姆剃刀** | 拿掉它，依然清楚明瞭、操作依然順手，那就安心放下。                                                                     |
| `02` | **關注點分離** | 讓人專心面對眼前這一件事。促銷、公告與不相干的雜訊，請留在門外。                                                       |
| `03` | **漸進揭露**   | 最常用的輕輕遞到眼前，系統能自動判斷的便默默處理妥當；進階選項先收好，等你開口再展開。                                 |
| `04` | **層次分明**   | 用留白、對齊與呼吸感拉出遠近，而非一層又一層疊加框線；通透的毛玻璃，只留給真正浮在上層的元素。                         |
| `05` | **單一焦點**   | 一個畫面只留一位主角。九成安靜底色，九分清晰墨階，最多留一分色彩給真正值得留意的重點。                                 |
| `06` | **直覺優先**   | 當形狀與熟悉的圖示一眼就能會意，就不必再多費唇舌。好設計讓人一看就會，不必先讀說明書。                                 |
| `07` | **清晰可辨**   | 把選項攤在眼前，別考驗記憶力。不寫湊數的副標題，不放冰冷的假資料 `Acme`；每個按鈕，都誠實說明自己會做什麼。            |
| `08` | **習慣一致**   | 尊重人們早已養成的操作直覺（`⌘K`、`Esc`）。熟悉這一頁，下一頁也自然順手。                                              |
| `09` | **即時回饋**   | 每一次操作都值得一個輕快、安靜、隨時可中斷的回應（`≤ 250ms`）。載入與切換時按鈕穩住不動，數字不左右跳動。              |
| `10` | **容錯可逆**   | 人都會點錯。能挽回的，先執行再留一個「復原」；無法復原的，先說清楚後果；遇上錯誤或空白狀態，永遠留一條能繼續前進的路。 |
| `11` | **人人可用**   | 無論正午或深夜，用鍵盤、觸控還是中文輸入法，介面都該同樣清晰、溫和、不刁難使用者。                                     |

[翻閱正反例互動卡片 →](https://tonenote.chendahuang.com/zh-tw/system/principles)

---

## 它看起來是這樣

_以下截圖會自動跟隨你目前的 GitHub 亮色或暗色主題切換。_

<a href="https://tonenote.chendahuang.com/zh-tw/showcase">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-zh-showcase-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-zh-showcase-light.webp" />
    <img src="./docs/assets/preview-zh-showcase-light.webp" alt="用 Tone UI 打造的真實作品與網站" width="100%" />
  </picture>
</a>

<p align="center"><sub>使用或借鑑 Tone 風格的真實作品 · <a href="https://tonenote.chendahuang.com/zh-tw/showcase">瀏覽作品展 →</a><br />如果你也用 Tone UI 做出了作品，歡迎<a href="https://github.com/realchendahuang/tonenote/issues/new?template=submit-showcase.yml">提交你的 Showcase →</a> · <a href="https://tonenote.chendahuang.com/zh-tw/showcase#submit">查看投稿方式</a></sub></p>

<table>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-zh-components-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-zh-components-light.webp" />
        <img src="./docs/assets/preview-zh-components-light.webp" alt="194 項互動元件展示" width="100%" />
      </picture>
      <br /><sub>194 項互動元件展示</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-zh-principles-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-zh-principles-light.webp" />
        <img src="./docs/assets/preview-zh-principles-light.webp" alt="正反例互動翻轉卡與 27 項設計規範" width="100%" />
      </picture>
      <br /><sub>正反例翻轉卡 · 5 大分組、27 項規範</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-zh-system-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-zh-system-light.webp" />
        <img src="./docs/assets/preview-zh-system-light.webp" alt="預設純墨單色與即時 OKLCH 配色" width="100%" />
      </picture>
      <br /><sub>亮色 AAA 19.9:1 / 暗色 18.9:1 · 即時 OKLCH</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-zh-ai-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-zh-ai-light.webp" />
        <img src="./docs/assets/preview-zh-ai-light.webp" alt="只載入任務真正需要的脈絡與離線檢驗" width="100%" />
      </picture>
      <br /><sub>只載入任務真正需要的脈絡 · 離線檢驗</sub>
    </td>
  </tr>
</table>

---

## 交件之前，先替自己檢查一遍

52 項自動化檢測會替你留意對比度、層層嵌套的框線、生硬卡頓的動效、手機端觸控熱區與制式套話文案。以下是對上方那張**「改前」**範例實際執行離線稽核的結果，以及清理完成後的樣子：

```text
$ node ~/.agents/skills/tone-ui/scripts/tone.mjs audit BillingBad.tsx
[tone-ui audit] FAIL · 1 file(s) · Clean: 0 · Remaining: 1 · MUST: 7 · SHOULD: 0
  [MUST] TONE-001:3  transition-all
  [MUST] TONE-003:5  font-bold (weights locked to 400 / 500 / 600)
  [MUST] TONE-004:7  outline-none without :focus-visible recovery
  [MUST] TONE-009:5  text-[11px], text-[10px] (12px floor)
  [MUST] TONE-011:3  from-purple-600, to-indigo-600, bg-white
  [MUST] TONE-013:6  "Manage your settings here", "john@acme.com"
  [MUST] TONE-015:8  bg-[#6d28d9]

$ node ~/.agents/skills/tone-ui/scripts/tone.mjs audit BillingClean.tsx
[tone-ui audit] PASS · 1 file(s) · Clean: 1 · Remaining: 0 · MUST: 0 · SHOULD: 0
```

- **白晝與深夜，都剛剛好。** 預設純白（`#ffffff`）與不刺眼的曜石黑（`#0a0a0b`），也可以隨手切換為暖沙、冷石或紙張質感，搭配純墨單色或 5 套溫潤校準的強調色。
- **從第一天起，就為中英文雙語排印而生。** 內建自託管 Instrument Sans、Inter、IBM Plex Mono，以及可自由切換的 MiSans、HarmonyOS Sans、OPPO Sans，行距、字重與留白都恰如其分，久看不累。
- **同一份氣質，帶往每一塊螢幕。** 無論是 React 19、Vue 3、零建置 HTML 與文件網站，或是 iOS、Android、Flutter、React Native、HarmonyOS 與微信小程序，都能保持一致的手感與神韻。

---

## 搭配你的技術堆疊使用

在頁首安裝好 Skill 之後（支援 Claude Code、Cursor、Codex、Antigravity、Windsurf、Cline、Roo Code、OpenCode 與 DeepSeek Harness），照平常的語氣說出你想做的介面即可：

```text
請用 Tone UI 幫我打造一個支援淺色與深色雙模式的帳單與團隊成員設定頁。
請遵循 11 條設計原則，完成後一併驗證整個頁面。
```

也可以直接透過 `shadcn` v3 Registry 安裝 React 19 元件：

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

---

## 說句坦白話

Tone UI 並不想贏下所有專案。如果你追求鮮明張揚的視覺個性、最龐大的社群外掛生態系，或是想從零發散十種截然不同的美術風格，其他工具會更適合你。我們寫了兩份坦誠的比較，把其他方案更擅長的地方，以及**不該選擇 Tone UI 的時機**都攤開來說清楚：

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md#中文摘要)**（[線上閱讀 ↗](https://tonenote.chendahuang.com/zh-tw/comparisons)）
- **[Tone UI vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md#中文摘要)**

---

<details>
<summary><strong>展開更多：離線 CLI、Vue 3、Vanilla、原生端、隱私說明與本機開發</strong></summary>

### 離線 Skill CLI（`tone.mjs`）

零 npm 相依套件，本機執行（需 `Node.js 18+`；真實瀏覽器驗證需 `Node.js 22+` 與本機 Chrome/Chromium/Edge），絕不上傳你的原始碼。

```bash
node ~/.agents/skills/tone-ui/scripts/tone.mjs principles [p0|p1|<code|id>]
node ~/.agents/skills/tone-ui/scripts/tone.mjs scan src/ --write-plan
node ~/.agents/skills/tone-ui/scripts/tone.mjs fix src/ --write
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt
node ~/.agents/skills/tone-ui/scripts/tone.mjs verify http://localhost:3000 --review-pack --sheet --motion
node ~/.agents/skills/tone-ui/scripts/tone.mjs compare .tone/verify
node ~/.agents/skills/tone-ui/scripts/tone.mjs init --target auto --gate
node ~/.agents/skills/tone-ui/scripts/tone.mjs check-update
```

`check-update` 僅檢查 `/.well-known/skills/index.json`（10 分鐘節流、2s 逾時、`.git` 儲存庫內靜默），預設只提醒不修改檔案，需明確加上 `--update` 才會經過 SHA-256 校驗後更新。設定 `TONE_NO_UPDATE_CHECK=1` 即可關閉。

### 其他安裝方式

```bash
npx skills add https://tonenote.chendahuang.com
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
npx @tonenote/cli skill install --global
```

### 支援的技術堆疊

| 技術堆疊                                | 內容                                                                                                                                                                   |
| :-------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19 + Tailwind CSS v4**          | **234** 項 Registry（**116** 原子 UI、**14** 模組切片、**10** Blocks）、`@tone-ui/sdk`、**59 元件** `@tone-ui/json-render`（建構於 `@base-ui/react` + `motion/react`） |
| **Vue 3 / Nuxt**                        | **38** 個官方 SFC（`/r/tone-vue/registry.json` 共 **43** 項）、Tailwind v4 橋接、OKLCH Composables、GenUI、Takumi OG                                                   |
| **Vanilla / HTMX / 文件網站 / SolidJS** | `tone.min.css`、`tone-vanilla.js`、`tone-sdk.js`、`tone-inspector.js`、VitePress / Starlight / Fumadocs 主題橋接                                                       |
| **原生端與小程式**                      | SwiftUI、Jetpack Compose、Flutter、React Native、HarmonyOS ArkUI、微信小程序 WXSS（`/r/tone/native/*`）                                                                |

```bash
# Vue 3
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# 原生端 Token
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

在 `components.json` 中註冊 `@tone` 後即可簡寫安裝：

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

常用端點（`https://tonenote.chendahuang.com`）：`/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/catalog.json` · `/packs/tone/tokens.json`（W3C DTCG）· `/packs/tone/figma-variables.json` · [OpenUI × AG-UI 範例](./examples/openui-tone-ui/README.md)。

### 本機開發

需要 `Node.js >= 22` 與 `pnpm >= 10`。

```bash
pnpm install
pnpm run dev                            # 建置 Registry 並啟動本機工作台
pnpm run build:registry                 # 編譯 Token、CSS、Registry、tone.mjs 與 AI 文件
pnpm run validate:registry -- --strict  # 零偏移校驗
pnpm run check                          # 型別檢查 + oxlint + oxfmt + Vitest
pnpm run build                          # 正式環境建置 + 10 語系 SSG 預先渲染
pnpm run test:e2e                       # Playwright E2E 測試
pnpm run verify:gate                    # 真實瀏覽器視覺（16）+ 動效（12）驗證閘門
pnpm run deploy                         # 完整建置、檢驗與 Cloudflare 部署
```

### 相關文件

- [設計憲章（`DESIGN.md`）](./registry/systems/brands/tone/DESIGN.md) · [原則原始碼（`principles.ts`）](./packages/core/src/principles.ts) · [更新日誌](./CHANGELOG.md) · [貢獻指南](./CONTRIBUTING.md)

</details>

---

## 致謝

感謝一路啟發我們的開源專案與創作者：[Oil UI](https://github.com/oil-oil/oil-ui)、[Base UI](https://base-ui.com)、[shadcn/ui](https://ui.shadcn.com)、[shadcn-vue](https://www.shadcn-vue.com)、[components.build](https://www.components.build)、[Radix Colors](https://www.radix-ui.com/colors)、[Apple HIG](https://developer.apple.com/design/human-interface-guidelines)、[Emil Kowalski](https://emilkowal.ski)、[Rauno Freiberg](https://rauno.me)、[Vercel `json-render`](https://github.com/vercel-labs/json-render)、[`skills.sh`](https://skills.sh)、[Impeccable](https://github.com/pbakaus/impeccable)、[Tailwind CSS v4](https://tailwindcss.com)、[Motion](https://motion.dev)、[Lucide](https://lucide.dev)，以及 **Instrument Sans**、**Inter**、**IBM Plex Mono**、**MiSans VF**、**HarmonyOS Sans**、**OPPO Sans 4.0**。（[完整致謝 ↗](https://tonenote.chendahuang.com/zh-tw/about#acknowledgments)）

---

<div align="center">

_願我們交付的每一款軟體，都少一分喧嘩，多一分被尊重的感覺。_

[MIT](./LICENSE)

</div>
