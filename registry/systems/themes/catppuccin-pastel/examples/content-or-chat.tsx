import { BookOpen, Check, Code2, Coffee, Plus, RotateCcw, Sparkles } from "lucide-react";
import * as React from "react";
import {
  CTP_ACCENTS_14,
  CTP_FLAVOURS,
  CtpAccentPicker,
  CtpBadge,
  CtpButton,
  CtpCodeWindow,
  CtpFlavourSwitcher,
  CtpIcon,
  CtpInput,
  CtpTabs,
  CtpToggle,
  ctpAccentClass,
  useCtpFlavourState,
  type CtpAccentId,
  type CtpCodeLine,
  type CtpFlavourId,
  type CtpLocale,
} from "../primitives";

type PlaygroundLang = "lua" | "toml" | "tera";

interface JournalTask {
  id: string;
  done: boolean;
  tag: string;
  text: { zh: string; en: string };
}

function buildSyntaxLines(
  lang: PlaygroundLang,
  flavour: CtpFlavourId,
  accent: CtpAccentId,
  baseHex: string,
  pinkHex: string,
  blueHex: string,
  accentHex: string,
  pillStatus: boolean
): CtpCodeLine[] {
  if (lang === "lua") {
    return [
      { tokens: [{ text: `-- ~/.config/nvim/lua/theme.lua (${flavour})`, tone: "muted" }] },
      {
        tokens: [
          { text: "local ", tone: "mauve" },
          { text: "palette", tone: "plain" },
          { text: " = ", tone: "muted" },
          { text: "require", tone: "blue" },
          { text: "(", tone: "plain" },
          { text: '"catppuccin.palettes"', tone: "green" },
          { text: ").", tone: "plain" },
          { text: "get_palette", tone: "sapphire" },
          { text: "(", tone: "plain" },
          { text: `"${flavour}"`, tone: "green" },
          { text: ")", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "return ", tone: "mauve" },
          { text: "{ base = ", tone: "plain" },
          { text: `"${baseHex}"`, tone: "peach" },
          { text: ", pink = ", tone: "plain" },
          { text: `"${pinkHex}"`, tone: "pink" },
          { text: ", blue = ", tone: "plain" },
          { text: `"${blueHex}"`, tone: "blue" },
          { text: " }", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "-- active highlight -> ", tone: "muted" },
          { text: `${accent} (${accentHex})`, tone: "accent" },
        ],
      },
    ];
  }

  if (lang === "toml") {
    return [
      { tokens: [{ text: "# ~/.config/starship.toml · Cozy Shell Prompt", tone: "muted" }] },
      {
        tokens: [
          { text: "palette", tone: "blue" },
          { text: " = ", tone: "muted" },
          { text: `"catppuccin_${flavour}"`, tone: "green" },
        ],
      },
      {
        tokens: [
          { text: "format", tone: "blue" },
          { text: " = ", tone: "muted" },
          {
            text: pillStatus
              ? '"$directory$git_branch$rust$character"'
              : '"$directory $git_branch $character"',
            tone: "green",
          },
        ],
      },
      { tokens: [{ text: "[character]", tone: "mauve" }] },
      {
        tokens: [
          { text: "success_symbol", tone: "pink" },
          { text: " = ", tone: "muted" },
          { text: `"[❯](bold ${accent})"`, tone: "accent" },
        ],
      },
    ];
  }

  return [
    { tokens: [{ text: "{# whiskers.tera · Catppuccin Port Template #}", tone: "muted" }] },
    {
      tokens: [
        { text: "/* ", tone: "muted" },
        { text: "{{ flavor.name }}", tone: "pink" },
        { text: ` -> ${flavour} (${baseHex}) */`, tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "bg", tone: "blue" },
        { text: ": ", tone: "muted" },
        { text: '"#{{ flavor.colors.base.hex }}"', tone: "green" },
        { text: `  # ${baseHex}`, tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "accent", tone: "mauve" },
        { text: ": ", tone: "muted" },
        { text: `"#{{ flavor.colors.${accent}.hex }}"`, tone: "accent" },
        { text: `  # ${accentHex}`, tone: "muted" },
      ],
    },
  ];
}

export default function CatppuccinPastelJournalPlayground({
  locale = "zh",
}: {
  locale?: CtpLocale;
}) {
  const isZh = locale === "zh";
  const { rootRef, flavour, flavourClass, setFlavour } = useCtpFlavourState();
  const [accent, setAccent] = React.useState<CtpAccentId>("pink");
  const [lang, setLang] = React.useState<PlaygroundLang>("lua");
  const [showLineNumbers, setShowLineNumbers] = React.useState(true);
  const [pillStatus, setPillStatus] = React.useState(true);
  const [draftTask, setDraftTask] = React.useState("");
  const [tasks, setTasks] = React.useState<JournalTask[]>([
    {
      id: "t1",
      done: true,
      tag: "#whiskers",
      text: {
        zh: "将 Ghostty 与 Starship 配置统一迁移至 Whiskers v2.5 模板",
        en: "Migrate Ghostty and Starship configs to Whiskers v2.5 templates",
      },
    },
    {
      id: "t2",
      done: true,
      tag: "#neovim",
      text: {
        zh: "为 Treesitter 注释、函数与关键字配置 Mauve / Blue / Green 映射",
        en: "Map Treesitter keywords, functions, and strings to Mauve, Blue, and Green",
      },
    },
    {
      id: "t3",
      done: false,
      tag: "#latte",
      text: {
        zh: "配置日出自动切换 Latte (#eff1f5) 与夜间渐入 Mocha (#1e1e2e)",
        en: "Schedule sunrise switch to Latte (#eff1f5) and sunset fade to Mocha (#1e1e2e)",
      },
    },
  ]);

  const activeFlavourSpec = CTP_FLAVOURS.find((f) => f.id === flavour) ?? CTP_FLAVOURS[3];
  const activeAccentSpec = CTP_ACCENTS_14.find((a) => a.id === accent) ?? CTP_ACCENTS_14[2];
  const pinkHex = CTP_ACCENTS_14.find((a) => a.id === "pink")!.hexByFlavour[flavour];
  const blueHex = CTP_ACCENTS_14.find((a) => a.id === "blue")!.hexByFlavour[flavour];
  const accentHex = activeAccentSpec.hexByFlavour[flavour];

  const lines = buildSyntaxLines(
    lang,
    flavour,
    accent,
    activeFlavourSpec.base,
    pinkHex,
    blueHex,
    accentHex,
    pillStatus
  );

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftTask.trim();
    if (!cleaned) return;
    setTasks((prev) => [
      ...prev,
      {
        id: `t-${Date.now()}`,
        done: false,
        tag: `#${flavour}`,
        text: { zh: cleaned, en: cleaned },
      },
    ]);
    setDraftTask("");
  };

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <div
      ref={rootRef}
      className={`ctp-root ${flavourClass} ${ctpAccentClass(accent)} min-h-full w-full overflow-x-hidden`}
    >
      <div className="mx-auto max-w-[1260px] space-y-6 px-4 py-8 sm:px-8 sm:py-10">
        {/* Header */}
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--ctp-rule)] pb-5">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <CtpBadge tone="pink">
                <CtpIcon icon={BookOpen} size="xs" />
                <span>{isZh ? "暖彩开发笔记 · MARKDOWN" : "COZY DEV JOURNAL"}</span>
              </CtpBadge>
              <CtpBadge tone="blue">
                <CtpIcon icon={Code2} size="xs" />
                <span>{activeFlavourSpec.name.toUpperCase()} SYNTAX</span>
              </CtpBadge>
            </div>
            <h1 className="ctp-display text-2xl font-bold text-[var(--ctp-ink)] sm:text-3xl">
              {isZh
                ? "开发日记 Markdown 与粉彩语法调色台"
                : "Cozy Dev Journal & Catppuccin Syntax Playground"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <CtpFlavourSwitcher value={flavour} onChange={setFlavour} locale={locale} />
            <CtpAccentPicker value={accent} onChange={setAccent} locale={locale} />
          </div>
        </header>

        {/* Split Journal (6) + Syntax Playground (6) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left 6 Columns: Cozy Markdown Dev Journal with Interactive Checklists & Callouts */}
          <article className="ctp-card min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ctp-rule-faint)] pb-3">
              <div className="ctp-mono text-xs font-semibold text-[var(--ctp-pink-text)]">
                notes/2026-11-roast-log.md
              </div>
              <div className="flex flex-wrap gap-1.5">
                <CtpBadge tone="mauve">#{flavour}</CtpBadge>
                <CtpBadge tone="teal">
                  {completedCount}/{tasks.length} {isZh ? "已完成" : "done"}
                </CtpBadge>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="ctp-display text-xl font-bold text-[var(--ctp-ink)]">
                {isZh
                  ? "深夜编码仪式：从 Latte 到 Mocha 的平滑过渡"
                  : "Late-Night Ritual: From Daylight Latte to Velvet Mocha"}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--ctp-ink-sub)]">
                {isZh
                  ? "比起刺眼的高饱和霓虹配色，把编辑器、终端和笔记软件都统一在同一种粉彩烘焙深度里，能让注意力安静留在文字和代码逻辑本身。"
                  : "Rather than jarring neon contrast, unifying your editor, terminal, and daily Markdown notes inside a single pastel roast depth keeps focus gently on prose and logic."}
              </p>
            </div>

            {/* Pastel Callouts */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div
                style={{
                  borderColor: "var(--ctp-blue)",
                  backgroundColor: "var(--ctp-blue-soft)",
                  borderRadius: "var(--ctp-radius-ctrl)",
                }}
                className="border-l-4 p-3 text-xs"
              >
                <div className="ctp-mono font-bold text-[var(--ctp-blue-text)]">
                  NOTE · {activeFlavourSpec.name.toUpperCase()}
                </div>
                <p className="mt-1 leading-relaxed text-[var(--ctp-ink)]">
                  {isZh
                    ? `当前画布基色 ${activeFlavourSpec.base}，沉降层 ${activeFlavourSpec.mantle}。`
                    : `Base canvas ${activeFlavourSpec.base} paired with Mantle ${activeFlavourSpec.mantle}.`}
                </p>
              </div>
              <div
                style={{
                  borderColor: "var(--ctp-green)",
                  backgroundColor: "var(--ctp-green-soft)",
                  borderRadius: "var(--ctp-radius-ctrl)",
                }}
                className="border-l-4 p-3 text-xs"
              >
                <div className="ctp-mono font-bold text-[var(--ctp-green-text)]">
                  TIP · WHISKERS
                </div>
                <p className="mt-1 leading-relaxed text-[var(--ctp-ink)]">
                  {isZh
                    ? `樱花粉 ${pinkHex} 与矢车菊蓝 ${blueHex} 在代码块与标题中自然区分。`
                    : `Pink ${pinkHex} and Blue ${blueHex} separate callouts and links cleanly.`}
                </p>
              </div>
            </div>

            {/* Interactive Markdown Checklist */}
            <div className="space-y-2.5">
              <div className="ctp-mono text-[11px] font-semibold uppercase text-[var(--ctp-ink-muted)]">
                {isZh ? "今日配置待办清单" : "TODAY'S DOTFILE CHECKLIST"}
              </div>
              <ul className="space-y-2">
                {tasks.map((task) => (
                  <li key={task.id}>
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      style={{
                        borderColor: task.done ? "var(--ctp-green)" : "var(--ctp-rule)",
                        backgroundColor: "var(--ctp-bg-mantle)",
                        borderRadius: "var(--ctp-radius-ctrl)",
                      }}
                      className="ctp-transition flex w-full cursor-pointer items-start gap-2.5 border p-2.5 text-left hover:border-[var(--ctp-accent)]"
                    >
                      <span
                        style={{
                          borderColor: task.done ? "var(--ctp-green)" : "var(--ctp-rule-strong)",
                          backgroundColor: task.done ? "var(--ctp-green-fill)" : "transparent",
                          color: "var(--ctp-on-green)",
                        }}
                        className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border"
                      >
                        {task.done ? <CtpIcon icon={Check} size="xs" /> : null}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span
                          className={`text-xs leading-relaxed ${
                            task.done
                              ? "text-[var(--ctp-ink-muted)] line-through"
                              : "text-[var(--ctp-ink)]"
                          }`}
                        >
                          {isZh ? task.text.zh : task.text.en}
                        </span>
                        <span className="ctp-mono ml-2 text-[10px] text-[var(--ctp-accent-text)]">
                          {task.tag}
                        </span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>

              <form onSubmit={addTask} className="flex items-end gap-2 pt-1">
                <div className="min-w-0 flex-1">
                  <CtpInput
                    value={draftTask}
                    onChange={(e) => setDraftTask(e.target.value)}
                    placeholder={
                      isZh ? "追加一条新的暖彩开发笔记..." : "Append a new dev journal note..."
                    }
                  />
                </div>
                <CtpButton type="submit" size="md" variant="accent">
                  <CtpIcon icon={Plus} size="xs" />
                  <span>{isZh ? "记录" : "Add"}</span>
                </CtpButton>
              </form>
            </div>
          </article>

          {/* Right 6 Columns: Live Catppuccin Syntax Playground & Grammar Map */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CtpTabs
                value={lang}
                onChange={setLang}
                options={[
                  { value: "lua", label: "theme.lua" },
                  { value: "toml", label: "starship.toml" },
                  { value: "tera", label: "whiskers.tera" },
                ]}
              />
              <CtpButton
                size="sm"
                variant="outline"
                onClick={() => {
                  setAccent("mauve");
                  setShowLineNumbers(true);
                  setPillStatus(true);
                }}
              >
                <CtpIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置" : "Reset"}</span>
              </CtpButton>
            </div>

            <CtpCodeWindow
              filename={
                lang === "lua"
                  ? "~/.config/nvim/lua/theme.lua"
                  : lang === "toml"
                    ? "~/.config/starship.toml"
                    : "templates/whiskers.tera"
              }
              badge={`${activeFlavourSpec.name.toUpperCase()} · ${accent.toUpperCase()}`}
              lines={lines}
              showLineNumbers={showLineNumbers}
              footer={
                <div className="ctp-mono flex flex-wrap items-center justify-between gap-2 text-[10px]">
                  <div className="flex items-center gap-1.5">
                    <span
                      style={{
                        backgroundColor: pillStatus
                          ? "var(--ctp-accent-fill)"
                          : "var(--ctp-bg-surface1)",
                        color: pillStatus ? "var(--ctp-on-accent)" : "var(--ctp-accent-text)",
                        borderRadius: pillStatus ? "999px" : "4px",
                      }}
                      className="px-2 py-0.5 font-semibold"
                    >
                      NORMAL
                    </span>
                    <span className="text-[var(--ctp-blue-text)]">{activeFlavourSpec.base}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[var(--ctp-pink-text)]">
                    <CtpIcon icon={Coffee} size="xs" />
                    <span>{accentHex}</span>
                  </span>
                </div>
              }
            />

            {/* Playground Appearance Toggles */}
            <div className="ctp-card divide-y divide-[var(--ctp-rule-faint)] p-4">
              <div className="flex items-center justify-between gap-4 pb-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--ctp-ink)]">
                    {isZh ? "显示等宽行号槽" : "Show Line Number Gutter"}
                  </div>
                  <div className="text-xs text-[var(--ctp-ink-muted)]">
                    {isZh ? "Subtext0 柔和行号辅助阅读长配置文件" : "Tabular Subtext0 line indices"}
                  </div>
                </div>
                <CtpToggle
                  checked={showLineNumbers}
                  onChange={setShowLineNumbers}
                  ariaLabel={isZh ? "显示行号" : "Show line numbers"}
                />
              </div>
              <div className="flex items-center justify-between gap-4 pt-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--ctp-ink)]">
                    {isZh ? "圆角胶囊状态栏" : "Rounded Pill Statusline"}
                  </div>
                  <div className="text-xs text-[var(--ctp-ink-muted)]">
                    {isZh
                      ? "以柔润圆角徽章展示模式与工作目录"
                      : "Soft capsule segments for mode & path"}
                  </div>
                </div>
                <CtpToggle
                  checked={pillStatus}
                  onChange={setPillStatus}
                  ariaLabel={isZh ? "圆角胶囊状态栏" : "Rounded pill statusline"}
                />
              </div>
            </div>

            {/* Semantic Pastel Grammar Legend */}
            <div className="ctp-card space-y-2.5 p-4">
              <div className="ctp-mono inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ctp-accent-text)]">
                <CtpIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "Catppuccin 语法词法配色" : "CATPPUCCIN SYNTAX GRAMMAR"}</span>
              </div>
              <div className="ctp-mono grid grid-cols-2 gap-2 text-[11px] sm:grid-cols-3">
                <span className="text-[var(--ctp-mauve-text)]">● Keywords · Mauve</span>
                <span className="text-[var(--ctp-blue-text)]">● Functions · Blue</span>
                <span className="text-[var(--ctp-green-text)]">● Strings · Green</span>
                <span className="text-[var(--ctp-peach-text)]">● Constants · Peach</span>
                <span className="text-[var(--ctp-pink-text)]">● Macros · Pink</span>
                <span className="text-[var(--ctp-teal-text)]">● Hints · Teal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
