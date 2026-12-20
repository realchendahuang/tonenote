import type { ContentDictionary } from "../../../content-engine";

const dict: ContentDictionary = {
  "s.none": "なし",
  "s.noneBuiltIn": "標準機能なし",
  "u.docGenui": "OpenUI vs Google A2UI vs AG-UI vs Vercel json-render — 生成UIの比較 | Tone UI",
  "u.docDs": "Base UI vs Radix UI & shadcn/ui — React 19デザインシステム比較 | Tone UI",
  "u.tabDs": "デザインシステム",
  "u.tabGenui": "生成UI",
  "u.h1Genui": "OpenUI vs. Google A2UI、AG-UI、json-render & Tone UI",
  "u.h1Ds": "Base UI vs. Radix UI、shadcn/ui & Tone UI",
  "u.switchTrack": "比較トラックを切り替え",
  "u.layers": "アーキテクチャの階層",
  "u.matrix": "11 項目 能力比較マトリクス",
  "u.dim": "比較項目",
  "u.stronger": "優位な点",
  "u.choose": "Tone UIを選ぶべき場合",
  "u.avoid": "他のツールを選ぶべき場合",
  "u.footer":
    "{VERIFIED_DATE}に検証済み · Tone UIメンテナーが各プロジェクトの公開リポジトリに基づいて執筆。サードパーティのリンクは照合目的のみ。",
  "d.l0.r": "スタイルレスのインタラクティブプリミティブ",
  "d.l0.p":
    "MUI が提供するスタイルレスでアクセシブルな React 19 プリミティブ（`@base-ui/react`、`render` プロパティ）。Tone UI の React 19 レイヤーはこれを直接ベースに構築。",
  "d.l1.r": "従来のスタイルレスプリミティブ",
  "d.l1.p":
    "広く既存採用のあるスタイルレス React プリミティブ（`@radix-ui/*`、`asChild` スロットパターン）。Tone UI は `@radix-ui/*` への依存がゼロ。",
  "d.l2.r": "ソースコピーと Registry",
  "d.l2.p":
    "React 最大のソースコピーコンポーネントエコシステムとオープンな Registry プロトコル（Radix & Base UI 対応）。Tone UI は shadcn v3 / shadcn-vue 経由で配布。",
  "d.l3.r": "アートディレクションと研磨 Skill",
  "d.l3.p":
    "`Oil UI` は 0→1 の発散的なアートディレクション（3 案比較）を探索し、`Impeccable` は 24 のスタイル非依存な研磨コマンドと CI SARIF を提供。固定ブランドシステムと補完関係。",
  "d.l4.r": "ブランドシステム + AI Skill",
  "d.l4.p":
    "単一憲章の純静的ブランドハウス（純粋な建築ニュートラル #ffffff/#0a0a0b、OKLCH、Apple G² superellipse(1.75)/(1.06)、11 のデザイン原則）を 1 つの TS スキーマから React 19、Vue 3、Vanilla、6 ネイティブブリッジ、GenUI、オフライン監査器へコンパイル。",
  "d.m0.d": "アーキテクチャ上の位置付け",
  "d.m0.t": "完全なブランドハウス + マルチスタック UI + AI Skill と監査",
  "d.m0.p": "スタイルレスでアクセシブルな React 振る舞いプリミティブのみ",
  "d.m0.s": "コピー＆ペースト型 Tailwind コンポーネント + Registry プロトコル",
  "d.m0.k": "フレームワーク非依存のアートディレクション（`Oil UI`）と研磨（`Impeccable`）",
  "d.m0.w": "異なるレイヤー",
  "d.m1.d": "プリミティブと React 19",
  "d.m1.t": "`@base-ui/react` ベースの React 19（`render` プロパティ、`@radix-ui/*` ゼロ）",
  "d.m1.p": "Base UI：モダンな `render` プロパティ · Radix：成熟した `asChild` エコシステム",
  "d.m1.s": "Registry 経由で Radix UI と Base UI に対応",
  "d.m1.k": "該当なし（ガイドとプロンプトのみ、ランタイムプリミティブなし）",
  "d.m1.w": "**Base UI**（新アーキテクチャ）/ **Radix**（既存）",
  "d.m2.d": "ブランド非依存の自由度",
  "d.m2.t":
    "低 — ピュアニュートラル 90/9/1、`400/500/600` のウェイト、オーバーレイ限定のガラスを強制",
  "d.m2.p": "最高 — スタイル内蔵ゼロの純粋な白紙基盤",
  "d.m2.s": "高 — Tailwind による任意のテーマ設定",
  "d.m2.k": "最高（`Oil UI` は独自の美学を生成、`Impeccable` はあらゆるパレットに適応）",
  "d.m3.d": "エコシステムとブロック",
  "d.m3.t":
    "成長中（React `223` 項目、UI プリミティブ `116`、Vue UI SFC `38` / 全 `43` 項目、ブロック `10`）",
  "d.m3.p": "MUI が支える Base UI、既存の Radix エコシステムは大規模",
  "d.m3.s": "React 最大のサードパーティ Registry とブロックマーケットプレイス",
  "d.m3.k": "Oil UI ギャラリー `141` 例、Impeccable `24` コマンド",
  "d.m4.d": "0→1 の発散と汎用研磨",
  "d.m4.t": "単一の落ち着いた憲章。`tone.mjs compare` でプリセット比較とビフォー/アフター対照",
  "d.m4.s": "テーマプリセットのプレビュー",
  "d.m4.k": "`Oil UI` の 3 方向発散アートページ · `Impeccable` の任意アプリへの `detect --sarif`",
  "d.m5.d": "マルチスタックとネイティブ単一ソース",
  "d.m5.t": "単一 TS スキーマ → React 19、Vue 3、Vanilla、Svelte 5、SwiftUI、Compose、WXSS",
  "d.m5.p": "React のみ",
  "d.m5.s": "React 中心（Vue / Svelte は独立したコミュニティ移植版）",
  "d.m5.k": "フレームワーク非依存の Markdown & CLI",
  "d.m6.d": "静的検証と実ブラウザ受入ゲート",
  "d.m6.t":
    "静的・視覚・モーションの三層監査ゲート、Playwright 不要の CDP `tone.mjs` と `tone-inspector.js`",
  "d.m6.k":
    "`Oil UI` の CDP `shoot.mjs` + ブラインドレビュー · `Impeccable` のレンダリング後 `detect`",
  "d.m6.w": "**Tone UI / Oil UI**（領域別）",
  "d.m7.d": "AI 段階的開示と GenUI",
  "d.m7.t":
    "L0–L3 段階ドキュメント（`start.md`、`retrieval-map.json`）、3 ファイルブラインドレビュー、`tone.mjs handoff`、`@tone-ui/sdk`、`59` コンポーネントの `@tone-ui/json-render`",
  "d.m7.p": "ドキュメント / `llms.txt`",
  "d.m7.s": "`llms.txt` と MCP Registry",
  "d.m7.k": "オンデマンドの Markdown リファレンスとコマンド",
  "d.c0.t": "長期運用の SaaS ワークベンチ、ドキュメント連携、AI Studio",
  "d.c0.d":
    "単一のドリフトなし TS スキーマから React 19、Vue 3、Vanilla HTML、ネイティブモバイルまで、数ヶ月にわたり落ち着いた一貫したビジュアル品質を維持。",
  "d.c1.t": "AI に任せきりにしない全リポジトリ整合と実機クローズドループ検証",
  "d.c1.d":
    "`tone.mjs scan/fix/audit/verify` と 3 ファイルブラインドレビュー分離（`review-dispatch` → `critic`）を連携し、コーディングエージェントが自己採点できないようにする。",
  "d.c2.t": "同一のビジュアルシステムで制約された生成 UI",
  "d.c2.d":
    "`59` の許可リスト済み実コンポーネント、高リスク承認、WebMCP、8 経路の IM/メールコンパイラを再利用し、二つ目の UI キットを維持しない。",
  "d.c3.t": "バイリンガル EN + CJK 製品を標準対応",
  "d.c3.d":
    "セルフホストの MiSans VF / HarmonyOS Sans / OPPO Sans を Instrument Sans、Inter `opsz`、調整済み CJK トラッキングと組み合わせ。",
  "d.a0.t": "ページごとに異なるアートスタイルを求めるキャンペーン LP やクリエイティブ展示",
  "d.a0.d":
    "Tone UI はピュアニュートラル `90/9/1` を固定し、装飾的なカードガラスを禁止。多様な美学を求める場合は **Oil UI** または自由な Tailwind を選択。",
  "d.a1.t": "成熟した独自ブランド体系があり、スタイルレスプリミティブのみを必要とする",
  "d.a1.d":
    "Tone UI のトークン憲章と格闘する代わりに、`@base-ui/react` を直接インストール（または `@radix-ui/*` を継続使用）。",
  "d.a2.t": "最優先は大量のサードパーティコミュニティブロックとテンプレート",
  "d.a2.d":
    "**shadcn/ui** は最も広いコミュニティブロックのエコシステムと無制限の Tailwind テーマ設定を備える。",
  "d.a3.t": "デザインシステムを変えずに既存プロジェクトを研磨、または汎用 SARIF CI ゲート",
  "d.a3.d":
    "Tone UI の静的ルールは `--tone-*` のセマンティック契約に結び付く。任意の既存スタイル体系の研磨や SARIF 出力には **Impeccable** を選択。",
  "g.l0.r": "位置引数 DSL ランタイム",
  "g.l0.p":
    "Thesys の位置引数 `OpenUI Lang` は生の出力トークンを約 20–35% 削減。Tone UI は 4 層のハード依存なし OpenUI ブリッジを搭載。",
  "g.l1.r": "クロストラストのマルチエージェントプロトコル",
  "g.l1.p":
    "信頼境界をまたぐマルチエージェント向けの宣言的ワイヤプロトコル仕様（`createSurface`、`updateComponents`、`userAction`）。Tone UI は A2UI に双方向対応。",
  "g.l2.r": "エージェントイベント伝送層",
  "g.l2.p":
    "UI ペイロードと直交する SSE イベント伝送標準。LangGraph / Mastra / CrewAI / ADK を広くカバーし、Tone UI は依存ゼロで直接消費。",
  "g.l3.r": "最小限のスタイルレスレンダラーシェル",
  "g.l3.p":
    "JSON レンダリング分野で npm ダウンロード数最大の軽量レンダラーシェル。共通の Flat Map + JSONL モデルを採用しつつ、あえてデザインシステムとコンポーネントを内蔵しない。",
  "g.l4.r": "ブランド GenUI + プロトコルハブ",
  "g.l4.p":
    "`@tone-ui/json-render` は `59` の実ブランドコンポーネントを、上書き防止、ストリーミング自己修復、WebMCP、オフライン DevTools、複数プロトコルブリッジ、`8` 経路の IM/メールコンパイルと統合。",
  "g.m0.d": "アーキテクチャ階層",
  "g.m0.t": "ブランドデザインシステム + GenUI ランタイム + プロトコル/チャネルハブ",
  "g.m0.o": "位置引数 DSL + React/Vue ランタイム",
  "g.m0.v": "コンポーネント持参式の JSON ストリーミングレンダラーシェル",
  "g.m0.a": "信頼境界を越えるマルチエージェント通信仕様",
  "g.m0.u": "エージェント→UIのSSEトランスポートバス",
  "g.m0.w": "直交レイヤー（役割分担）",
  "g.m1.d": "通信フォーマットとデコード",
  "g.m1.t": "Flat Map + RFC 6902 JSONL + Zod JSON Schema + コンパクトなTSプロンプト",
  "g.m1.o": "独自の位置引数DSL（`OpenUI Lang`）",
  "g.m1.a": "A2UI v1.0 JSONL + Draft 2020-12スキーマ",
  "g.m1.u": "型付きSSEイベント（任意のペイロードを伝送）",
  "g.m1.w": "**Tone / Vercel / A2UI**（JSON Schema）",
  "g.m2.d": "生の出力トークン",
  "g.m2.t": "コンパクトなTSプロンプト（入力 -68%）、出力は標準の最小化JSONL",
  "g.m2.o": "重複キーを省略し、出力トークンは約20〜35%削減",
  "g.m2.v": "標準の最小化JSONLパッチ",
  "g.m2.a": "構造化されたJSONLエンベロープ（キーを明示）",
  "g.m2.u": "SSEイベントのフレーム化オーバーヘッドのみ",
  "g.m2.w": "**OpenUI**（出力 -20〜35%）",
  "g.m3.d": "エコシステムの採用状況",
  "g.m3.t": "新しい `{TONE_UI_DISPLAY_VERSION}` のモジュール型静的 shadcn レジストリ",
  "g.m3.o": "急成長するOSS + Thesysのツール群",
  "g.m3.v": "JSONレンダリング分野で最大のnpmダウンロード数",
  "g.m3.a": "Google A2A / ADKワーキンググループ",
  "g.m3.u": "エージェントフレームワークでの採用が最も広い",
  "g.m3.w": "**Vercel**（レンダリング）· **AG-UI**（トランスポート）",
  "g.m4.d": "組み込みUIシステム",
  "g.m4.t": "`59` の React 19 + `38` の Vue UI SFC + ピュアニュートラル AA トークン",
  "g.m4.o": "プリセットの`openui-ui`キット、または自前のコンポーネント",
  "g.m4.v": "組み込みなし（自前のデザインシステム）",
  "g.m4.a": "参照用ウィジェットのみ",
  "g.m4.u": "なし（トランスポートのみ）",
  "g.m5.d": "ストリーミングと安全性",
  "g.m5.t":
    "`lastValidChildren`、`dirtyPaths`、修復ストリーム、URL/ReDoSガード、fail-closedの`destructive` HITL",
  "g.m5.o": "インクリメンタルパーサー + `pristine`フォーム状態",
  "g.m5.v": "インクリメンタルJSONL + Zod検証",
  "g.m5.a": "信頼境界を越える許可リスト + サーフェス分離",
  "g.m5.u": "堅牢なSSE + RFC 6902 `STATE_DELTA`",
  "g.m5.w": "**Tone UI**（ランタイム）· **A2UI**（仕様）",
  "g.m6.d": "相互運用性とDevTools",
  "g.m6.t": "OpenUI 4レイヤー + AG-UI + A2UI + WebMCP + 100%オフライン・ゼロテレメトリのDevTools",
  "g.m6.o": "OpenUI Lang + ホステッドプレイグラウンド / AG-UI",
  "g.m6.v": "AI SDK統合。同梱のインスペクターなし",
  "g.m6.a": "A2A / ADK / AG-UI相互運用、ゼロテレメトリ",
  "g.m6.u": "汎用トランスポート + オプションのCopilotKit Cloud",
  "g.m6.w": "**Tone UI**（オフライン拠点）· **AG-UI**（バス）",
  "g.m7.d": "IM / メールとネイティブ",
  "g.m7.t":
    "`8`系統のIM/メールコンパイラ（Feishu、Slack、Email…）+ `59`コンポーネントのSwiftUI / Compose / WXSS",
  "g.m7.o": "WebのReactとVue",
  "g.m7.v": "Web React とカスタムレンダラー",
  "g.m7.a": "Web / Angular / Flutterのリファレンス",
  "g.m7.u": "多言語トランスポートSDK（UIなし）",
  "g.c0.t": "実運用のAIワークスペースで、本物の59コンポーネントUIが必要な場合",
  "g.c0.d":
    "チャート、KPI、フォーム、Diff、承認カードが単一のゼロドリフトなトークン基盤を共有。ライト/ダーク両モードのWCAG AAコントラストと`dirtyPaths`による入力保護を標準装備。",
  "g.c1.t": "エアギャップ環境、厳格なプライバシー、または企業監査下のGenUI",
  "g.c1.d":
    "100%オフラインの`ToneGenUIDevtools`（CDNなし、`postinstall`なし、テレメトリなし）、プロトタイプ/URL/ReDoS対策、fail-closedの`destructive` HITL。",
  "g.c2.t": "1つの宣言的仕様でWeb、8つのIM/メールチャネル、ネイティブを一括カバー",
  "g.c2.d":
    "同じ`ToneSpec`をFeishu、DingTalk、WeCom、Slack、Discord、Teams、Telegram、Email、さらにSwiftUI、Jetpack Compose、ミニプログラムへコンパイル。",
  "g.c3.t": "マルチプロトコル相互運用、ソースの所有権を保持しロックインなし",
  "g.c3.d":
    "必要な静的レジストリのスライス（`core`、`openui`、`protocols`、`channels`、`devtools`）だけをインストールし、OpenUI、AG-UI、A2UIを橋渡し。",
  "g.a0.t": "生の出力トークン数が最大の制約である場合",
  "g.a0.d":
    "**OpenUI**の位置引数DSLはJSONL比で出力トークンを約20〜35%削減。OpenUIを直接使うか（`createToneOpenUILibrary`でToneの59コンポーネントを注入）。",
  "g.a1.t":
    "成熟した非Toneのデザインシステムがあり、最小限のJSONレンダリングシェルだけが必要な場合",
  "g.a1.d":
    "**Vercel json-render** を直接選び、Tone UI のピュアニュートラルなビジュアル規約を採り入れずに自前のコンポーネントキットを接続。",
  "g.a2.t": "エージェントからUIへのイベントトランスポートバスだけが必要な場合",
  "g.a2.d":
    "LangGraph、Mastra、CrewAI、ADKのストリームには**AG-UI**を直接採用。制約付きレンダリングも必要ならTone UIを追加。",
  "g.a3.t": "相互に信頼しないマルチエージェントホスト向けの中立な通信仕様",
  "g.a3.d":
    "外部境界は**Google A2UI v1.0**で標準化（ホスト側でToneのビジュアルレンダリングが必要なら`createToneA2UIAdapter`を併用）。",
};

export default dict;
