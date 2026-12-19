<div align="center">

<a href="https://tonenote.chendahuang.com/ja">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="60" height="60" alt="Tone UI" />
  </picture>
</a>

# Tone UI

**紫のグラデーションはいらない。飾りだけの副題も。**

_人とコーディングエージェントのための、静かなデザインシステム。_

<p>
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <strong>日本語</strong> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.de.md">Deutsch</a> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.pt.md">Português</a> ·
  <a href="./README.ar.md">العربية</a>
</p>

<p>
  <a href="https://tonenote.chendahuang.com/ja">公式サイト →</a> ·
  <a href="https://tonenote.chendahuang.com/ja/components">コンポーネント</a> ·
  <a href="https://tonenote.chendahuang.com/ja/system/principles">11 の原則</a> ·
  <a href="https://tonenote.chendahuang.com/ja/ai">AI 向け</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="https://github.com/realchendahuang/tonenote/releases">
    <img src="https://img.shields.io/github/v/release/realchendahuang/tonenote?style=flat-square&color=09090b&label=release" alt="Latest Release" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=09090b" alt="MIT License" />
  </a>
</p>

<br />

<a href="https://tonenote.chendahuang.com/ja">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-overview-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-overview-light.png" />
    <img src="./docs/assets/preview-overview-light.png" alt="Tone UI — 紫のグラデーションはいらない。飾りだけの副題も。" width="100%" />
  </picture>
</a>

</div>

---

毎日ひらくソフトウェアの多くは、騒がしすぎます。

点滅する赤い点、箱の中にまた箱を重ねた枠線、注意を引こうとするグラデーション、そしてすぐ上の見出しを言い換えただけの副題。AI がインターフェースをつくるときも、ウェブに溢れるその賑やかな「平均」を学び、あらゆる画面へそのまま写し取ってしまいます。

**良い道具は、人を疲れさせないはずです。**

抑制とは、冷たさでも素っ気なさでもありません。深夜に画面をひらいたとき、目がふっとゆるむこと。バッジや説明の海をかき分けなくても、やりたかった一つのことにすぐ手が届くこと。余白が思考のゆとりを残し、細部の手仕事が自己主張する代わりに、静かに支えてくれていること。

**そして、良い美意識は、もろいものであってはなりません。**

一人でじっくり向き合えば、一枚のページを心地よく整えることはできます。難しいのは、締め切りが迫ったとき、チームが大きくなったとき、あるいはコーディングエージェントが半日で十枚もの画面を書き換えたときにも、その静けさを保ち続けることです。

そのために **Tone UI (v1.3)** をつくりました。不要なものを削ぎ落としたあとに残った判断を、11 の素直な原則、澄んだ無彩色のキャンバス、そして実ブラウザでの検証にまとめました。速さを選ぶことで、丁寧さを手放さなくて済むように。

---

## 11 のデザイン原則

> _シンプルであっても、安易にはしない。控えめに、そして静かに。_

| #    | 原則                 | 心に留めていること                                                                                                                             |
| :--- | :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------- |
| `01` | **オッカムの剃刀**   | 外しても意味が澄んだままで、操作も滞らないなら、迷わず手放す。                                                                                 |
| `02` | **関心の分離**       | 目の前の一つのことに集中してもらう。バナーや告知の騒がしさは、部屋の外に置く。                                                                 |
| `03` | **段階的開示**       | 大切なものだけをそっと手の届く場所に。自動で決まる既定値は静かに処理し、高度な設定は求められたときだけひらく。                                 |
| `04` | **余白で示す階層**   | 箱の中に箱を重ねるのではなく、余白と揃えと呼吸で奥行きをつくる。ガラスの質感は、本当に浮かんでいる層だけに使う。                               |
| `05` | **単一の焦点**       | 一つの画面に、主役はひとつだけ。九割の静かな背景、九分の確かな墨色、そして本当に大切な箇所にだけ、多くても一分の色を。                         |
| `06` | **直感を先に**       | 形や見慣れたアイコンだけで伝わるなら、言葉を添えない。良いデザインは説明書を必要としない。                                                     |
| `07` | **明瞭な言葉**       | 記憶に頼らせず、選択肢をそのまま目に見せる。数合わせの副題も `Acme` のような仮の文言も置かず、どのボタンも自分がすることを正直に語る。         |
| `08` | **慣習と一貫性**     | すでに馴染んだ手つき（`⌘K`、`Esc`）を敬う。ひとつの画面で覚えれば、次の画面も自然と手になじむ。                                                |
| `09` | **即座の応答**       | どの操作にも、軽やかで静かな、いつでも遮れる返事を（`≤ 250ms`）。読み込み中もボタンの形は揺らがず、数値も左右に踊らない。                      |
| `10` | **寛容さと可逆性**   | 人は誰でも押し間違える。戻せる操作はまず実行して「元に戻す」を残し、戻せない操作は先に結果を伝える。エラーや空白の先にも、次へ進める道を残す。 |
| `11` | **誰もが使えること** | 真昼でも深夜でも、キーボードでも親指でも、CJK の入力方式でも同じように澄んでいて、使う人と争わない画面を。                                     |

[良い例・避けたい例のカードをめくってみる →](https://tonenote.chendahuang.com/ja/system/principles)

---

## たたずまい

|                                ライト                                |                               ダーク                                |
| :------------------------------------------------------------------: | :-----------------------------------------------------------------: |
| ![コンポーネント ライト](./docs/assets/preview-components-light.png) | ![コンポーネント ダーク](./docs/assets/preview-components-dark.png) |
|                _実際に触れる 194 のコンポーネント例_                 |              _まぶしさを抑えた、静かなダークの奥行き_               |
|  ![デザイン原則 ライト](./docs/assets/preview-principles-light.png)  |  ![デザイン原則 ダーク](./docs/assets/preview-principles-dark.png)  |
|                 _めくって確かめる良い例・避けたい例_                 |               _5 つのグループにわたる 27 の設計仕様_                |
|       ![Tokens ライト](./docs/assets/preview-system-light.png)       |       ![Tokens ダーク](./docs/assets/preview-system-dark.png)       |
|            _既定のモノクローム · AAA 19.9:1 コントラスト_            |           _ダークモード · AAA 18.9:1 とライブ OKLCH 配色_           |
|        ![AI 向け ライト](./docs/assets/preview-ai-light.png)         |        ![AI 向け ダーク](./docs/assets/preview-ai-dark.png)         |
|              _その作業に本当に必要なものだけを読み込む_              |             _オフライン検証とそのまま使えるプロンプト_              |

---

## 静かに効き続ける細部

- **昼の光にも、深夜の画面にも馴染む。** 既定は澄んだ純白（`#ffffff`）とまぶしさを抑えた黒（`#0a0a0b`）。暖かな砂、涼やかな石、紙の質感といったキャンバスへ切り替えられ、調整済みの 5 つのアクセント配色も選べます。
- **欧文と中国語の組版を、最初から丁寧に。** セルフホストの Instrument Sans、Inter、IBM Plex Mono に加え、選べる中国語書体（MiSans、HarmonyOS Sans、OPPO Sans）を備え、字間・ウェイト・行のリズムまで心地よく整えています。
- **届ける前に、崩れに気づいてくれる。** 52 項目の自動チェックが、コントラスト、二重三重の枠線、落ち着いた動きに反するアニメーション、モバイルのタップ領域、ありがちな決まり文句を見張ります。急いでいるときも、コーディングエージェントが書き換えるときも、静けさを静かに守り抜きます。
- **ひとつの佇まいを、あらゆる画面へ。** React 19 と Vue 3 の本格的なライブラリ、ビルド不要の HTML やドキュメントサイト向け CSS、制約付きの Generative UI、そして iOS・Android・Flutter・React Native・HarmonyOS・WeChat ミニプログラム向けの同じ基準のトークン出力まで揃えています。

---

## 30 秒ではじめる

### AI コーディングエージェントと使う

Claude Code、Cursor、Codex、Antigravity、Windsurf、Cline、Roo Code、OpenCode、DeepSeek Harness に対応しています。

```bash
npx skills add realchendahuang/tonenote
```

あとは、つくりたいものをいつもの言葉で伝えるだけです。

```text
Tone UI を使って、ライトとダークの両モードに対応した請求・チーム設定ページをつくってください。
11 のデザイン原則に従い、仕上げにページを検証してください。
```

### React + Tailwind CSS で使う

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

---

## 正直にお伝えすること

Tone UI は、すべてのプロジェクトに合おうとしているわけではありません。強い視覚的個性や最大のプラグインエコシステムを求める場合、あるいはゼロからまったく異なる十通りのアートディレクションを広げたい場合は、別の道具のほうがよく応えてくれます。他のツールが優れている点と、Tone UI を**選ばないほうがよい場面**を、飾らずに書いた二つの比較文書にまとめました。

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md)**（[Web で読む ↗](https://tonenote.chendahuang.com/ja/comparisons)）
- **[Tone UI vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md)**

---

<details>
<summary><strong>もう少し詳しく：オフライン CLI、Vue 3、Vanilla、ネイティブ、GenUI、プライバシー、ローカル開発</strong></summary>

### オフライン Skill CLI（`tone.mjs`）

npm 依存ゼロでローカル実行できます（`Node.js 18+`。ブラウザ検証には `Node.js 22+` とローカルの Chrome/Chromium/Edge が必要）。ソースコードを外部へアップロードすることは一切ありません。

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

`check-update` が参照するのは `/.well-known/skills/index.json` のみです（10 分間隔のスロットル、2 秒タイムアウト、`.git` 配下では無音）。`--update` を明示しない限りファイルを上書きしません（SHA-256 検証付き）。無効化するには `TONE_NO_UPDATE_CHECK=1` を指定してください。

### その他のインストール方法

```bash
npx skills add https://tonenote.chendahuang.com
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
npx @tonenote/cli skill install --global
```

### 対応スタックと提供形態

| スタック                                          | 主な内容                                                                                                                                                                                          |
| :------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **React 19 + Tailwind CSS v4**                    | **234** 項目（**116** のアトミック UI、**14** のモジュールスライス、**10** の Block）、`@tone-ui/sdk`、**59 コンポーネント**の `@tone-ui/json-render`（`@base-ui/react` + `motion/react` ベース） |
| **Vue 3 / Nuxt**                                  | **38** 個の公式 SFC（`/r/tone-vue/registry.json` は計 **43** 項目）、Tailwind v4 ブリッジ、OKLCH コンポーザブル、GenUI、Takumi OG                                                                 |
| **Vanilla / HTMX / ドキュメントサイト / SolidJS** | `tone.min.css`、`tone-vanilla.js`、`tone-sdk.js`、`tone-inspector.js`、VitePress / Starlight / Fumadocs 向けブリッジ                                                                              |
| **ネイティブ・ミニプログラム**                    | SwiftUI、Jetpack Compose、Flutter、React Native、HarmonyOS ArkUI、WeChat WXSS（`/r/tone/native/*`）                                                                                               |

```bash
# Vue 3
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# ネイティブ向けトークン
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

`components.json` に `@tone` を追加すると、短い指定でインストールできます。

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

主なエンドポイント（`https://tonenote.chendahuang.com`）：`/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/catalog.json` · `/packs/tone/tokens.json`（W3C DTCG）· `/packs/tone/figma-variables.json` · [OpenUI × AG-UI サンプル](./examples/openui-tone-ui/README.md)。

### ローカル開発

`Node.js >= 22` と `pnpm >= 10` が必要です。

```bash
pnpm install
pnpm run dev                            # Registry をビルドし、ローカルワークベンチを起動
pnpm run build:registry                 # Token・CSS・Registry・tone.mjs・AI ドキュメントをコンパイル
pnpm run validate:registry -- --strict  # ドリフトゼロ検証
pnpm run check                          # 型チェック + oxlint + oxfmt + Vitest
pnpm run build                          # 本番ビルド + 10 言語 SSG プリレンダリング
pnpm run test:e2e                       # Playwright E2E スイート
pnpm run verify:gate                    # 実ブラウザの視覚（16）・モーション（12）ゲート
pnpm run deploy                         # フルビルド、検証、Cloudflare デプロイ
```

### ドキュメント

- [設計憲章（`DESIGN.md`）](./registry/systems/brands/tone/DESIGN.md) · [原則のソース（`principles.ts`）](./packages/core/src/principles.ts) · [変更履歴](./CHANGELOG.md) · [コントリビュートガイド](./CONTRIBUTING.md)

</details>

---

## 謝辞

[Oil UI](https://github.com/oil-oil/oil-ui)、[Base UI](https://base-ui.com)、[shadcn/ui](https://ui.shadcn.com)、[shadcn-vue](https://www.shadcn-vue.com)、[components.build](https://www.components.build)、[Radix Colors](https://www.radix-ui.com/colors)、[Apple HIG](https://developer.apple.com/design/human-interface-guidelines)、[Emil Kowalski](https://emilkowal.ski)、[Rauno Freiberg](https://rauno.me)、[Vercel `json-render`](https://github.com/vercel-labs/json-render)、[`skills.sh`](https://skills.sh)、[Impeccable](https://github.com/pbakaus/impeccable)、[Tailwind CSS v4](https://tailwindcss.com)、[Motion](https://motion.dev)、[Lucide](https://lucide.dev)、そして **Instrument Sans**、**Inter**、**IBM Plex Mono**、**MiSans VF**、**HarmonyOS Sans**、**OPPO Sans 4.0** の静かな支えの上に成り立っています。（[すべての謝辞 ↗](https://tonenote.chendahuang.com/ja/about#acknowledgments)）

---

## Star History

<a href="https://www.star-history.com/#realchendahuang/tonenote&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date" />
  </picture>
</a>

---

<div align="center">

_私たちの届けるソフトウェアの一つひとつが、ほんの少し静かになり、画面の向こうにいる人をもう一歩だけ丁寧に扱えますように。_

[MIT](./LICENSE)

</div>
