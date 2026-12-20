import type { ContentDictionary } from "../../../content-engine";

const dict: ContentDictionary = {
  "Raw scale": "プリミティブ色階",
  Semantic: "セマンティックトークン",
  Component: "コンポーネント上書き",
  "Solid fill · WCAG {grade} {formatted}": "ソリッド塗り · WCAG {grade} {formatted}",
  "Ink contrast {formatted}": "テキストコントラスト {formatted}",
  "Soft selection & badge tint": "穏やかな選択背景とバッジ色合い",
  "Maps to neutral hover, never accent":
    "ニュートラルなホバー背景へ割り当て（アクセント色は不使用）",
  "Palette family": "パレット系統",
  "Select accent preset": "アクセントプリセットを選択",
  "Seed #09090B (Pure Ink auto-inverts to #FAFAFA in dark mode)":
    "シード色 #09090B（ダークモードではピュアインクが #FAFAFA に自動反転）",
  "Custom brand color (seed)": "カスタムブランドカラー（シード色）",
  Copied: "コピーしました",
  "Copy failed": "コピーに失敗しました",
  "Copy CSS": "CSS をコピー",
  "Reset to graphite": "モノクロームインクに戻す",
  Reset: "リセット",
  "Token chain & live stage": "3 層トークンとライブプレビュー",
  "Workspace name...": "ワークスペース名を入力…",
  "Sync to native apps": "ネイティブアプリに同期",
  "CJK spacing": "和欧混植",
  "Rollout progress": "ロールアウト進捗",
  "Theme URL copied": "テーマ URL をコピーしました",
  "Copy link": "リンクをコピー",
  "Workspace settings saved": "ワークスペース設定を保存しました",
  "Reference Tokens": "参照トークン",
  Compact: "コンパクト",
  Default: "標準",
  Spacious: "ゆったり",
  "Live Preview": "ライブプレビュー",
  "Interactive Light & Dark live stage covering core variants and states.":
    "ライト・ダーク両モードで主要バリアントと状態を体験できるインタラクティブステージです。",
  "Install & Dependencies": "インストールと依存関係",
  "Single-component CLI command with explicit npm and registry dependencies.":
    "npm 依存関係とレジストリ依存関係を明示した単体コンポーネント CLI コマンドです。",
  Anatomy: "構造アナトミー",
  "Compound sub-part hierarchy, semantic data-slot map, and minimal JSX skeleton.":
    "複合サブパーツ階層、セマンティックな data-slot マップ、最小限の JSX 骨格を示します。",
  "Props & Types": "Props と型定義",
  "Auto-extracted from TypeScript AST and JSDoc.":
    "ソースの TypeScript AST と JSDoc からインターフェース定義を自動抽出します。",
  Accessibility: "アクセシビリティ",
  "Documents ARIA roles, keyboard maps, focus recovery, and CJK IME safety.":
    "ARIA ロール、キーボード操作、フォーカス復帰、CJK IME 保護を明記します。",
  "Craft Standards": "クラフト基準",
  "Canonical composition patterns, semantic token boundaries, and cross-platform standards.":
    "標準的な組み合わせパターン、セマンティックトークン境界、クロスプラットフォーム基準を定めます。",
  "Identifies compound sub-parts cleanly": "複合サブパーツを安定したセマンティック ID で識別",
  "Drives state CSS cleanly via data attributes": "データ属性で状態スタイルを明快に制御",
  "Type-safe Base UI polymorphic host swapping":
    "Base UI の render 属性による型安全な多態ホスト置換",
  "Single consumer className passed last": "単一の className を末尾で合成して安全に上書き",
  "Forwards native props; Omit on collisions": "ネイティブ属性を透過転送し、競合は Omit で回避",
  "Blocks premature Enter during IME input": "IME 変換中の Enter による誤送信をブロック",
  "Cross-framework class & data-* contract": "フレームワーク横断のクラス・data-* コントラクト",
  "AST-generated component docs & props":
    "ソース JSDoc からコンポーネント仕様書と Props を自動生成",
  "Composition over Prop Soup": "Prop の肥大化よりコンポジション",
  Badge: "バッジ",
  Action: "アクション",
  Footer: "フッター",
  "Release · v1.0": "リリース · v1.0",
  Ready: "準備完了",
  Edit: "編集",
  "Each sub-part composes independently—adding or removing slots requires zero new boolean props.":
    "各サブパーツは独立して組み合わせられ、スロットの増減に新たな真偽値 Prop は不要です。",
  Publish: "公開",
  Published: "公開済み",
  "Headless behavior & ARIA": "ヘッドレス挙動と ARIA プリミティブ",
  "Styled + data-slot unit": "セマンティックトークン + data-slot 単位",
  "Composed domain pattern": "複数コンポーネントを組み合わせた業務ブロック",
  "Full page layout shell": "ページ全体のレイアウトシェルと骨格",
  "Compound Parts JSX": "複合サブパーツ JSX",
  "Copy\u0000复制": "コピー",
  "Data Attributes Contract": "データ属性コントラクト",
  "Webhook Signature": "Webhook 署名検証",
  Syncing: "同期中",
  Invalid: "検証エラー",
  "Border emphasis, disabled dimming, and chevron rotation are driven purely by data-state and data-invalid.":
    "枠線の強調、無効時の減光、アイコン回転はすべて data-state と data-invalid だけで駆動します。",
  "Live DOM Attributes": "ライブ DOM 属性",
  "Semantic Data Selectors": "セマンティックデータセレクター",
  "Copy\u0000复制代码": "コードをコピー",
  "DOM Contract v1 States": "DOM Contract v1 状態仕様",
  "Semantic part ID": "セマンティック部品 ID",
  "Open / active state": "展開 / アクティブ状態",
  "Async loading lock": "非同期読み込みロック",
  "Validation state": "フォーム検証状態",
  "Polymorphism: Base UI render": "多態レンダリング：Base UI render",
  "Select polymorphic host element": "多態ホスト要素を選択",
  "Open contract": "コントラクトを見る",
  "Polymorphic link host": "リンク要素への多態化",
  "Headless trigger composition": "ヘッドレストリガーの組み合わせ",
  "State & Styling Precedence": "状態制御とスタイル優先順位",
  "Controllable State": "制御・非制御の両対応",
  Uncontrolled: "非制御（コンポーネント自律）",
  "Uncontrolled density picker": "非制御の密度セレクター",
  Controlled: "制御（親コンポーネント管理）",
  "Controlled density picker": "制御された密度セレクター",
  "Force compact": "コンパクトに固定",
  "Force spacious": "ゆったりに固定",
  "4-Layer Styling Precedence": "4 層スタイル優先順位（toneCn）",
  "Toggle variant": "バリアントを切り替え",
  "Select className override": "className 上書きを選択",
  None: "グリッドなし",
  Base: "Base（基底）",
  Variant: "Variant（バリアント）",
  "Types, Forwarding & A11y": "型転送とアクセシビリティ既定値",
  "Native Props & JSDoc AST": "ネイティブ属性転送と JSDoc AST",
  "IME Guard & Focus Defaults": "IME 誤送信防止とフォーカス既定値",
  "Simulate IME": "IME 変換中をシミュレート",
  "Type & press Enter to test": "入力して Enter で isComposing をテスト",
  "IME submission guard test input": "IME 誤送信防止テスト入力欄",
  composing: "変換中",
  Submitted: "送信済み",
  "Blocked Enter during composition: {value}":
    "変換中の Enter をブロックしました（isComposing = true）：{value}",
  "Submitted cleanly: {value}": "正常に送信されました：{value}",
  "Press Enter to verify guard": "Enter を押して誤送信防止を確認",
  "Full keyboard map": "完全なキーボード操作",
  "Double-ring focus": "二重フォーカスリング",
  "Synced with data-*": "data-* と同期",
  "Touch & iOS floor": "タップ領域と iOS ズーム防止",
  "Registry & Docs Anatomy": "レジストリとドキュメント構造",
  "Switch registry manifest": "レジストリ形式を切り替え",
  "Component Docs Anatomy": "コンポーネント仕様書の 6 セクション構成",
  "Component docs sections": "コンポーネント仕様書の構成",
  "Reference Contracts": "リファレンスコントラクト",
  "L1–L4 copy clean source directly into src/components/ui/":
    "L1–L4 をクリーンなソースのまま src/components/ui/ へ直接配置",
  "Static themes/<preset>.json or offline tone.mjs theme derives AA pairs":
    "静的 themes/<preset>.json またはオフライン tone.mjs theme で AA 準拠の明暗ペアを導出",
  "Built on @base-ui/react with keyboard & ARIA semantics":
    "@base-ui/react 基盤でキーボード操作と ARIA セマンティクスを標準装備",
  "Registry Index": "レジストリ一覧",
  "Base Tokens": "基本トークンパッケージ",
  "Theme Preset": "テーマプリセット",
  "Dynamic UIColor/NSColor traits switch light/dark sRGB":
    "UIColor / NSColor の動的 Trait でライト／ダーク sRGB を自動切替",
  "Surfaces use .continuous corners; floating chrome bridges .glassEffect()":
    "サーフェスには .continuous 連続角丸を用い、浮遊クロームは .glassEffect() へ橋渡し",
  "Standalone SwiftPM GenUI package (packages/native-swift) ships 59 SwiftUI components & Flat Element Map renderer":
    "独立 SwiftPM GenUI パッケージ（packages/native-swift）に 59 の SwiftUI コンポーネントと Flat Element Map レンダラーを同梱",
  "Acoustic cues map 1:1 to UIFeedbackGenerator with zero-drift Web token parity":
    "微細サウンド・触覚キューを UIFeedbackGenerator へ 1:1 対応付け、Web トークンとのドリフトをゼロに維持",
  "SwiftUI Tokens": "SwiftUI トークン",
  "SwiftPM GenUI Package": "SwiftPM GenUI パッケージ",
  "Exports M3 light/dark ColorScheme & concentricRadius() helper":
    "Material 3 のライト／ダーク ColorScheme と concentricRadius() ヘルパーを出力",
  "RenderEffect blur on API 31+; solid opaque fallback below":
    "API 31 以上は RenderEffect ブラーを適用し、それ未満では自動でソリッドフォールバック",
  "Standalone Gradle Compose GenUI package (packages/native-kotlin) verified under Light/Dark Skiko rendering":
    "独立 Gradle Compose GenUI パッケージ（packages/native-kotlin）— Skiko のライト／ダーク描画で検証済み",
  "Tactile cues map directly to Compose HapticFeedbackType":
    "触覚キューを Compose HapticFeedbackType へ直接マッピング",
  "Compose Theme": "Compose テーマ",
  "Compose GenUI Package": "Compose GenUI パッケージ",
  "WeChat Mini Program": "WeChat ミニプログラム · WXSS",
  "Declares --tone-* on page with dark-mode media & .tone-dark toggle":
    "page 要素に --tone-* を宣言し、ダークモードメディアクエリと .tone-dark 手動切替の両方に対応",
  "Ships .tone-card, .tone-optical-grid & safe-area tokens via single @import":
    "1 行の @import で .tone-card・.tone-optical-grid・セーフエリアトークンを導入",
  "Standalone Mini Program GenUI package (packages/native-miniprogram) with native components & state binding":
    "独立ミニプログラム GenUI パッケージ（packages/native-miniprogram）— ネイティブコンポーネントと状態バインディングに対応",
  "Zero build plugin required; renders the same declarative ToneSpec JSON":
    "ビルドプラグイン不要で、同一の宣言型 ToneSpec JSON をそのまま描画",
  "WXSS Styles": "WXSS スタイルシート",
  "MiniProgram GenUI Package": "ミニプログラム GenUI パッケージ",
  "Exports W3C DTCG 2025.10 & Light/Dark Figma Variables for Style Dictionary pipelines":
    "W3C DTCG 2025.10 およびライト／ダーク Figma Variables を出力し、Style Dictionary パイプラインに直結",
  "Publishes pure-static OpenUI library (openui-library.json), Google A2UI 1.0 catalog (a2ui-catalog.json) & L2 GenUI guide":
    "純静的な OpenUI ライブラリ（openui-library.json）、Google A2UI 1.0 カタログ（a2ui-catalog.json）、L2 GenUI ガイドを公開",
  "Includes 8-channel Anti-LCD IM/Email compiler engine (Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram, Email)":
    "8 チャネル Anti-LCD IM / メールコンパイラ（Feishu・DingTalk・WeCom・Slack・Discord・Teams・Telegram・Email）を標準搭載",
  "Zero-server llms.txt + static/visual/motion CLI (zero-Playwright CDP) + W3C WebMCP bridge":
    "サーバー不要の llms.txt + 静的／視覚／モーション三層 CLI（Playwright 不要 CDP）+ W3C WebMCP ブリッジ",
  "GenUI Guide": "GenUI ガイド",
  "OpenUI Library": "OpenUI ライブラリ",
  "A2UI 1.0 Catalog": "A2UI 1.0 カタログ",
  "8 IM/Email Channels": "8 種 IM / Email チャネル",
  "W3C DTCG JSON": "W3C DTCG JSON",
  "Figma Variables": "Figma Variables",
  "Audit Rule Catalog": "監査ルールカタログ",
  "packages/native-swift + adaptive sRGB / .continuous / .glassEffect":
    "packages/native-swift + 適応型 sRGB / .continuous / .glassEffect",
  "packages/native-kotlin + M3 ColorScheme + concentricRadius":
    "packages/native-kotlin + M3 ColorScheme + 同心角丸",
  "Single-source Flutter M3, React Native / NativeWind & HarmonyOS ArkTS bridges":
    "Flutter M3、React Native / NativeWind、HarmonyOS ArkTS の単一ソースブリッジ",
  "Zero-hex semantic CSS bridges for VitePress, Starlight & Fumadocs":
    "VitePress・Starlight・Fumadocs 向けのハードコードなしセマンティック CSS ブリッジ",
  "packages/native-miniprogram + page vars & .tone-dark":
    "packages/native-miniprogram + page 変数・.tone-dark",
  "Single-source OpenUI & Google A2UI 1.0 manifests":
    "単一ソースの OpenUI・Google A2UI 1.0 静的マニフェスト",
  "Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram & Email":
    "Feishu / DingTalk / WeCom / Slack / Discord / Teams / Telegram / Email に対応",
  "2025.10 exchange standard + Light/Dark modes & codeSyntax":
    "2025.10 交換標準 + Light / Dark モード・codeSyntax 対応",
  "Select target platform": "対象プラットフォームを選択",
  Delivery: "クロスプラットフォーム導入",
  "Platform notes": "プラットフォーム別ポイント",
  Resources: "リソース一覧",
  Tokens: "トークン",
  "Audit found dark-mode --tone-ai-ink at 4.2:1, slightly below WCAG AA (4.5:1). Proposing a calibrated shift to #b1a9ff while preserving calm indigo restraint.":
    "監査により、ダークモードの --tone-ai-ink が 4.2:1 と WCAG AA（4.5:1）をわずかに下回っていました。落ち着いたインディゴの色相を保ったまま #b1a9ff へ調整する案を提示します。",
  "Thinking…": "思考中…",
  "Checking…": "チェック中…",
  "Writing summary…": "要約を作成中…",
  Approved: "採用済み",
  Rejected: "却下済み",
  "Waiting for your approval": "承認待ちです",
  "Calm semantic indigo for AI": "AI 専用の落ち着いたセマンティックインディゴ",
  "Subtle AI badges & reasoning chrome": "AI バッジと推論ブロック用の控えめな背景",
  "Collapsible thinking trace with duration": "所要時間付きの折りたたみ可能な思考トレース",
  "Structured Diff approval gate": "高リスク変更前の構造化 Diff 承認ゲート",
  "Constrained Flat Element Map + OpenUI / AG-UI / A2UI / 8 channels":
    "制約付き Flat Element Map + OpenUI / AG-UI / A2UI / 8 チャネル",
  "Compact prompt budget, modular registry & guardrails":
    "軽量プロンプト設計、モジュール型レジストリ、安全ガードレール",
  "59-Comp Allowlist · RFC 6902 JSONL": "59 コンポーネント許可リスト · RFC 6902 JSONL",
  "Compact Grouped Prompt": "コンパクトなグループ化プロンプト",
  "59 components across 8 groups from one source; Core-26 prompts take ~2.2K tokens (~68% smaller than full JSON Schema).":
    "8 グループ・59 コンポーネントを単一ソースで定義。Core-26 プロンプトは約 2.2K トークンで、完全な JSON Schema より約 68% 軽量です。",
  "Anti-Flicker & Self-Healing": "ちらつき防止と自己修復",
  "Per-node error boundaries keep last valid children while repair streams patch malformed chunks without blank flashes.":
    "ノード単位のエラー境界が直前の有効なサブツリーを保持し、不正チャンクを白画面なしで段階修復します。",
  "User-Input Preservation": "ユーザー入力の保護",
  "Paths modified by users are tracked in dirtyPaths so incoming stream state patches never clobber in-progress input.":
    "ユーザーが編集したフォームパスを dirtyPaths で追跡し、後続のストリームパッチによる上書きを防ぎます。",
  "Zero-Trust Guardrails": "ゼロトラストガードレール",
  "Blocks __proto__/constructor pollution, javascript:/data: URLs, inline on* handlers, and model-authored ReDoS patterns.":
    "__proto__ / constructor 汚染、javascript:/data: URL、インライン on* ハンドラー、モデル生成の ReDoS 正規表現を遮断します。",
  "Fail-Closed HITL · Offline DevTools": "Fail-Closed HITL 承認 · 100% オフライン DevTools",
  "In-Chat HITL Loop": "チャット内 HITL ループ",
  "present renders cards; prompt collects structured receipts.":
    "present はカードを描画し、prompt はフォームを収集して構造化されたレシートを返します。",
  "Fail-Closed Destructive Gate": "Fail-Closed 破壊的操作ゲート",
  "Destructive actions require a single-use approval ticket bound to action and params — zero silent auto-approval.":
    "破壊的操作には action とパラメーターに紐づく使い捨て承認チケットが必須で、暗黙の自動承認は行いません。",
  "W3C WebMCP Surface Bridge": "W3C WebMCP サーフェスブリッジ",
  "Exposes bound fields, form validation, and declared actions to browser agents on the same state store as humans.":
    "バインド済みフィールド、フォーム検証、宣言アクションを人間と同一の状態ストア上でブラウザエージェントに公開します。",
  "100% Offline DevTools": "100% オフライン DevTools",
  "Inspects live specs, stream patches, state trees, and event bus fully offline with zero CDN or postinstall scripts.":
    "ライブ仕様、ストリームパッチ、状態ツリー、イベントバスを CDN・postinstall なしで完全オフライン検査できます。",
  "Multi-Protocol · 8 Channels · Native":
    "マルチプロトコル · 8 チャネル · 3 プラットフォームネイティブ",
  "OpenUI 4-Layer Compatibility": "OpenUI 4 層互換",
  "Inject 59 React or 38 Vue SFCs into @openuidev/{react,vue}-lang in 3 lines, or migrate ParseResult with zero prompt edits.":
    "59 React または 38 Vue SFC を 3 行で @openuidev/{react,vue}-lang へ組み込み可能。既存の ParseResult もプロンプト変更なしで移行できます。",
  "AG-UI Zero-Dep SSE": "AG-UI ゼロ依存 SSE",
  "Consumes LangGraph, CopilotKit, Mastra, and ADK SSE streams with tool-arg dedup and split-frame recovery.":
    "LangGraph・CopilotKit・Mastra・ADK の SSE ストリームに直接対応し、ツール引数の重複除去と分割フレーム復旧を内蔵します。",
  "Google A2UI 1.0 Bridge": "Google A2UI 1.0 双方向ブリッジ",
  "Multi-surface isolated rendering (createSurface / updateComponents / updateDataModel) with standard userAction output.":
    "マルチサーフェス分離描画（createSurface / updateComponents / updateDataModel）と標準 userAction 返却に対応します。",
  "8 IM/Email Channels & Native": "8 種 IM / Email チャネルとネイティブ出力",
  "Compiles one ToneSpec to 8 IM/Email channels (zero-LLM in-place updates) plus 59-comp SwiftUI, Compose & Mini Program.":
    "単一の ToneSpec から 8 種の IM／メール（LLM 不要のインプレース更新）と 59 コンポーネントの SwiftUI・Compose・ミニプログラムを生成します。",
  Replay: "再生",
  "Generative AI stream & review": "生成 AI ストリーミングと承認レビュー",
  "Ask AI to audit a token, press Enter…": "AI にトークン監査を依頼し、Enter で実行…",
  "AI audit prompt": "AI 監査プロンプト",
  "Run audit": "監査を実行",
  "AI Contrast Audit": "AI コントラスト監査",
  "Checking dark-mode WCAG contrast…": "ダークモードの WCAG コントラストを確認中…",
  "Dark mode · WCAG AA": "ダークモード · WCAG AA",
  "Read dark-mode semantic block in registry/systems/brands/tone/tokens.css":
    "registry/systems/brands/tone/tokens.css のダークモードセマンティック定義を読み込み",
  "Compute --tone-ai-ink contrast over dark canvas and card surfaces":
    "ダークキャンバスとカード表面上の --tone-ai-ink コントラスト比を算出",
  "Lift lightness to 6.4:1 while locking calm indigo hue":
    "落ち着いたインディゴの色相を保ったまま明度を 6.4:1 まで引き上げ",
  "Audit dark-mode semantic contrast": "ダークモードのセマンティックコントラストを監査",
  "Code diff preview": "コード差分プレビュー",
  "Apply dark-mode --tone-ai-ink contrast patch":
    "ダークモードの --tone-ai-ink コントラスト修正パッチを適用",
  "Approve patch": "パッチを承認",
  Reject: "見送り",
  "Constrained GenUI architecture": "制約付き生成 UI アーキテクチャ",
  "Switch constrained GenUI spec view": "制約付き生成 UI 仕様ビューを切り替え",
  "Protocol & Resilience": "プロトコルと耐障害性",
  "HITL & WebMCP": "HITL と WebMCP",
  "OpenUI · AG-UI · A2UI · Channels": "OpenUI · AG-UI · A2UI · チャネル",
  "Save changes\u0000保存更改": "変更を保存",
  "Save changes\u0000保存变更": "変更を保存",
  "base.json installs neutral tokens (#ffffff / #0a0a0b), 3-tier density & G² radii":
    "base.json がニュートラル階調（#ffffff / #0a0a0b）・3 段階密度・G² 角丸を導入",
  "Platform coverage": "各プラットフォームの実装状況",
  Full: "完全",
  "116 atomic primitives + full L3/L4 blocks & 59 GenUI":
    "原子部品 116 点＋L3/L4 ブロック一式・GenUI 59 種",
  Core: "コア",
  "38 SFCs + SDK & GenUI registry": "SFC 38 点＋SDK・GenUI レジストリ",
  "11 core CSS files + tone-vanilla runtime": "純 CSS コア 11 ファイル＋tone-vanilla ランタイム",
  "59 native GenUI components & tokens": "ネイティブ GenUI 部品 59 種とトークン",
  "Token bridges & theme files only": "セマンティックトークンとテーマファイルのみ提供",
  Contract: "契約",
  "CSS & DOM contract blueprint": "CSS と DOM 契約の設計図（公式パッケージなし）",
  "Copy\u0000复制命令": "コピー",
};

export default dict;
