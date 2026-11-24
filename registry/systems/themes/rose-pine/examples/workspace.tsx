import {
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  FileCode2,
  Layers,
  RotateCcw,
  ScrollText,
  Search,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  RPN_EDITION_SPECS,
  RpnAtelierMark,
  RpnBadge,
  RpnButton,
  RpnCssWindow,
  RpnEditionRibbon,
  RpnFolioFrame,
  RpnIcon,
  RpnInput,
  RpnMoodPicker,
  RpnTabs,
  rpnMoodClass,
  type RpnBadgeTone,
  type RpnCssLine,
  type RpnEditionId,
  type RpnEditionSpec,
  type RpnLocale,
  type RpnMoodId,
} from "../primitives";

type FolioKind = "all" | "essay" | "stylesheet" | "zine" | "port";

interface FolioEntry {
  id: string;
  code: string;
  kind: "essay" | "stylesheet" | "zine" | "port";
  filename: string;
  title: { zh: string; en: string };
  excerpt: { zh: string; en: string };
  variant: string;
  scale: string;
  status: { zh: string; en: string; tone: RpnBadgeTone };
  initialChecks: [boolean, boolean, boolean, boolean];
  snippet: (ed: RpnEditionSpec, mood: RpnMoodId) => RpnCssLine[];
}

const FOLIOS: FolioEntry[] = [
  {
    id: "f1",
    code: "SOHO-014",
    kind: "stylesheet",
    filename: "soho-core.css",
    title: { zh: "三版暮紫与晨纸核心样式表", en: "Tri-Edition Core Stylesheet" },
    excerpt: {
      zh: "统一 Main、Moon 与 Dawn 的纸面阶梯与五色丝带变量，供全社出版物共用。",
      en: "Unifies Main, Moon, and Dawn surface tiers and five silk-ribbon inks across all press folios.",
    },
    variant: "Main · Moon · Dawn",
    scale: "48 vars",
    status: { zh: "已校样", en: "Proofed", tone: "foam" },
    initialChecks: [true, true, true, true],
    snippet: (ed, mood) => [
      { tokens: [{ text: `/* Rosé Pine ${ed.monogram} · Soho Core */`, tone: "muted" }] },
      {
        tokens: [
          { text: ".galley-sheet", tone: "iris" },
          { text: " {", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  background", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: ed.surface, tone: "gold" },
          { text: ";", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  color", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: ed.text, tone: "rose" },
          { text: ";", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  --ribbon", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: ed[mood], tone: "accent" },
          { text: ";", tone: "muted" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
  {
    id: "f2",
    code: "PORT-NVIM",
    kind: "port",
    filename: "rose-pine.lua",
    title: { zh: "Neovim 诗意语法与 Treesitter 移植", en: "Neovim Treesitter & Telescope Port" },
    excerpt: {
      zh: "为长时写作与代码阅读调校的 Lua 主题包，斜体注释配柔和 Pine 与 Rose 语法。",
      en: "Lua highlight groups tuned for serene long-form coding with italic comments and Pine/Rose syntax.",
    },
    variant: "Lua · 3 Variants",
    scale: "164 groups",
    status: { zh: "已校样", en: "Proofed", tone: "pine" },
    initialChecks: [true, true, true, false],
    snippet: (ed, mood) => [
      { tokens: [{ text: `-- rose-pine/neovim (${ed.monogram.toLowerCase()})`, tone: "muted" }] },
      {
        tokens: [
          { text: "require", tone: "pine" },
          { text: '("rose-pine").', tone: "plain" },
          { text: "setup", tone: "rose" },
          { text: "({", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  variant", tone: "foam" },
          { text: " = ", tone: "muted" },
          { text: `"${ed.id}"`, tone: "gold" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  styles", tone: "foam" },
          { text: " = { ", tone: "plain" },
          { text: "italic", tone: "iris" },
          { text: " = ", tone: "muted" },
          { text: "true", tone: "love" },
          { text: " },", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  highlight", tone: "foam" },
          { text: " = ", tone: "muted" },
          { text: `"${ed[mood]}"`, tone: "accent" },
          { text: ",", tone: "muted" },
        ],
      },
      { tokens: [{ text: "})", tone: "plain" }] },
    ],
  },
  {
    id: "f3",
    code: "PORT-GHOSTTY",
    kind: "port",
    filename: "ghostty.conf",
    title: { zh: "Ghostty 终端 ANSI 16 与光标移植", en: "Ghostty Terminal & ANSI 16 Port" },
    excerpt: {
      zh: "映射官方十六色终端色板与柔润光标色，在暮紫、靛夜与晨纸间零眩光切换。",
      en: "Maps canonical ANSI 16 terminal slots and cursor tint across Main, Moon, and Dawn shells.",
    },
    variant: "ANSI 16",
    scale: "22 keys",
    status: { zh: "待付印", en: "Press Ready", tone: "gold" },
    initialChecks: [true, true, false, false],
    snippet: (ed, mood) => [
      { tokens: [{ text: `# Ghostty · Rosé Pine ${ed.monogram}`, tone: "muted" }] },
      {
        tokens: [
          { text: "background", tone: "foam" },
          { text: " = ", tone: "muted" },
          { text: ed.base, tone: "gold" },
        ],
      },
      {
        tokens: [
          { text: "foreground", tone: "foam" },
          { text: " = ", tone: "muted" },
          { text: ed.text, tone: "rose" },
        ],
      },
      {
        tokens: [
          { text: "cursor-color", tone: "foam" },
          { text: " = ", tone: "muted" },
          { text: ed[mood], tone: "accent" },
        ],
      },
      {
        tokens: [
          { text: "selection-background", tone: "foam" },
          { text: " = ", tone: "muted" },
          { text: ed.overlay, tone: "iris" },
        ],
      },
    ],
  },
  {
    id: "f4",
    code: "SOHO-019",
    kind: "essay",
    filename: "winter-pine.md",
    title: { zh: "论低饱和度界面里的冬夜松香", en: "On Low-Saturation Winter Pine" },
    excerpt: {
      zh: "探讨柔和暮紫与未漂羊皮纸如何让长篇双语写作摆脱荧光疲劳，回归纸本节律。",
      en: "Examines how muted plum velvet and unbleached dawn paper restore print cadence to digital writing.",
    },
    variant: "Bilingual",
    scale: "2,480 w",
    status: { zh: "待付印", en: "Press Ready", tone: "gold" },
    initialChecks: [true, true, true, false],
    snippet: (ed, mood) => [
      { tokens: [{ text: "/* Essay measure & Fraunces rhythm */", tone: "muted" }] },
      {
        tokens: [
          { text: "article.soho-essay", tone: "iris" },
          { text: " { ", tone: "plain" },
          { text: "max-width", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: "64ch", tone: "gold" },
          { text: "; }", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "blockquote", tone: "pine" },
          { text: " { ", tone: "plain" },
          { text: "border-left", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: `2px solid ${ed[mood]}`, tone: "accent" },
          { text: "; }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "f5",
    code: "SOHO-022",
    kind: "zine",
    filename: "dawn-zine-06.css",
    title: { zh: "晨光羊皮纸小志 · 第六期", en: "Dawn Parchment Zine Issue 06" },
    excerpt: {
      zh: "以未漂白米纸与鸢尾灰墨排印的三十六页口袋小志，专录独立书店笔记。",
      en: "A 36-page pocket zine set in warm cream stock and iris-slate ink documenting indie bookshops.",
    },
    variant: "Dawn Print",
    scale: "36 pp",
    status: { zh: "润色中", en: "Editing", tone: "love" },
    initialChecks: [true, false, true, false],
    snippet: (ed, mood) => [
      { tokens: [{ text: `/* Pocket Zine · ${ed.monogram} proof */`, tone: "muted" }] },
      {
        tokens: [
          { text: "@page", tone: "iris" },
          { text: " { ", tone: "plain" },
          { text: "background", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: ed.base, tone: "gold" },
          { text: "; }", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: ".folio-seal", tone: "pine" },
          { text: " { ", tone: "plain" },
          { text: "color", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: ed[mood], tone: "accent" },
          { text: "; }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "f6",
    code: "SOHO-031",
    kind: "essay",
    filename: "silk-ribbons.md",
    title: { zh: "书脊双细线与五色丝带语义考", en: "Bookbinder Margins & Silk-Ribbon Ink" },
    excerpt: {
      zh: "从手工线装书签带谈起，如何用 Love、Pine、Foam、Gold、Iris 区分章节情绪。",
      en: "How hand-bound silk bookmarks inspired Love, Pine, Foam, Gold, and Iris semantic mood ribbons.",
    },
    variant: "Monograph",
    scale: "3,120 w",
    status: { zh: "润色中", en: "Editing", tone: "iris" },
    initialChecks: [false, true, true, false],
    snippet: (ed, mood) => [
      { tokens: [{ text: "/* Silk ribbon bookmark binding */", tone: "muted" }] },
      {
        tokens: [
          { text: ".silk-marker", tone: "iris" },
          { text: " { ", tone: "plain" },
          { text: "background", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: ed[mood], tone: "accent" },
          { text: "; }", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: ".folio-frame", tone: "pine" },
          { text: " { ", tone: "plain" },
          { text: "border-color", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: ed.overlay, tone: "rose" },
          { text: "; }", tone: "plain" },
        ],
      },
    ],
  },
];

const PROOF_CHECK_LABELS: Array<{ zh: string; en: string }> = [
  {
    zh: "三版纸底（Main / Moon / Dawn）视觉核验",
    en: "Tri-edition base proof (Main / Moon / Dawn)",
  },
  { zh: "Fraunces 斜体刊头与双语行距核验", en: "Fraunces italic heading & bilingual rhythm" },
  { zh: "五色丝带主调与语法配色平衡", en: "Five silk-ribbon accents & syntax balance" },
  { zh: "书脊双细线与版权页码落位", en: "Bookbinder hairlines & colophon folio trim" },
];

function kindBadgeMeta(k: FolioEntry["kind"]) {
  switch (k) {
    case "port":
      return { icon: Terminal, tone: "pine" as const, zh: "移植", en: "Port" };
    case "stylesheet":
      return { icon: FileCode2, tone: "foam" as const, zh: "样式表", en: "CSS" };
    case "essay":
      return { icon: BookOpen, tone: "iris" as const, zh: "随笔", en: "Essay" };
    case "zine":
      return { icon: ScrollText, tone: "rose" as const, zh: "小志", en: "Zine" };
  }
}

export default function RosePineWorkspace({ locale = "zh" }: { locale?: RpnLocale }) {
  const isZh = locale === "zh";
  const [edition, setEdition] = React.useState<RpnEditionId>("moon");
  const [mood, setMood] = React.useState<RpnMoodId>("pine");
  const [kind, setKind] = React.useState<FolioKind>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("f2");
  const [checkMap, setCheckMap] = React.useState<Record<string, boolean[]>>(() =>
    Object.fromEntries(FOLIOS.map((f) => [f.id, [...f.initialChecks]]))
  );

  const edSpec = RPN_EDITION_SPECS[edition];

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return FOLIOS.filter((f) => {
      if (kind !== "all" && f.kind !== kind) return false;
      if (!q) return true;
      return (
        f.code.toLowerCase().includes(q) ||
        f.filename.toLowerCase().includes(q) ||
        f.title.zh.toLowerCase().includes(q) ||
        f.title.en.toLowerCase().includes(q)
      );
    });
  }, [kind, query]);

  const active = filtered.find((f) => f.id === selectedId) ?? filtered[0] ?? null;

  const resetAll = () => {
    setKind("all");
    setQuery("");
  };

  const toggleProofItem = (folioId: string, idx: number) => {
    setCheckMap((prev) => {
      const current = prev[folioId] ?? [false, false, false, false];
      const next = current.map((v, i) => (i === idx ? !v : v));
      return { ...prev, [folioId]: next };
    });
  };

  const activeChecks = active ? (checkMap[active.id] ?? [false, false, false, false]) : [];
  const completedCount = activeChecks.filter(Boolean).length;
  const proofPercent = Math.round((completedCount / 4) * 100);

  return (
    <div className={`rpn-root ${rpnMoodClass(mood)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
        {/* Desk Masthead */}
        <header className="rpn-card space-y-4 p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <RpnAtelierMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="rpn-display text-xl font-semibold text-[var(--rpn-ink)] italic">
                    {isZh
                      ? "松风诗社 · 文稿与主题移植排版台"
                      : "Press & Theme Port Typesetting Desk"}
                  </h1>
                  <RpnBadge tone="accent">
                    {filtered.length} / {FOLIOS.length}
                  </RpnBadge>
                </div>
                <p className="mt-1 text-xs text-[var(--rpn-ink-sub)]">
                  {isZh
                    ? "检索书稿、小志与 Neovim / Ghostty 主题移植条目，在右侧实时切换 Main / Moon / Dawn 校样画布并勾选付印清单。"
                    : "Filter manuscripts, zines, and Neovim/Ghostty ports while inspecting live Main/Moon/Dawn galley proofs and signing off proofing checks."}
                </p>
              </div>
            </div>
            <RpnEditionRibbon
              value={edition}
              onChange={setEdition}
              locale={locale}
              showHex={false}
            />
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--rpn-rule)] pt-3.5 lg:flex-row lg:items-center lg:justify-between">
            <RpnTabs
              value={kind}
              onChange={setKind}
              items={[
                { id: "all", label: isZh ? "全部" : "All", count: FOLIOS.length },
                {
                  id: "port",
                  label: isZh ? "主题移植" : "Ports",
                  count: FOLIOS.filter((f) => f.kind === "port").length,
                },
                {
                  id: "essay",
                  label: isZh ? "随笔" : "Essays",
                  count: FOLIOS.filter((f) => f.kind === "essay").length,
                },
                {
                  id: "stylesheet",
                  label: isZh ? "样式表" : "CSS",
                  count: FOLIOS.filter((f) => f.kind === "stylesheet").length,
                },
                {
                  id: "zine",
                  label: isZh ? "小志" : "Zines",
                  count: FOLIOS.filter((f) => f.kind === "zine").length,
                },
              ]}
            />

            <div className="flex min-w-0 flex-wrap items-center gap-2.5">
              <div className="min-w-0 flex-1 sm:w-56 sm:flex-none">
                <RpnInput
                  aria-label={isZh ? "检索文稿或移植" : "Search manuscripts or ports"}
                  placeholder={
                    isZh ? "检索编号、文件名或篇目..." : "Search code, file, or title..."
                  }
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              {query || kind !== "all" ? (
                <RpnButton size="sm" variant="outline" onClick={resetAll}>
                  <RpnIcon icon={RotateCcw} size="xs" />
                  {isZh ? "重置" : "Reset"}
                </RpnButton>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rpn-rule-faint)] pt-3">
            <span className="rpn-mono text-[11px] tracking-[0.12em] text-[var(--rpn-ink-muted)] uppercase">
              {isZh ? "工作台丝带主色" : "Desk Silk Mood"}
            </span>
            <RpnMoodPicker value={mood} onChange={setMood} locale={locale} />
          </div>
        </header>

        {filtered.length === 0 ? (
          <div className="rpn-card flex flex-col items-center justify-center space-y-3 p-10 text-center">
            <RpnIcon icon={Search} size="lg" className="text-[var(--rpn-accent-text)]" />
            <h2 className="rpn-display text-lg font-medium text-[var(--rpn-ink)] italic">
              {isZh ? "书架中未找到匹配的文稿或移植" : "No Matching Manuscripts or Ports"}
            </h2>
            <p className="max-w-md text-xs leading-relaxed text-[var(--rpn-ink-muted)]">
              {isZh
                ? "当前筛选条件下没有记录，一键清空关键词即可恢复松风诗社全部排印条目。"
                : "No records matched this query. Clear the active filter to restore the full Soho Pine catalog."}
            </p>
            <RpnButton variant="accent" onClick={resetAll}>
              <RpnIcon icon={RotateCcw} size="xs" />
              {isZh ? "恢复全部条目" : "Restore Full Catalog"}
            </RpnButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Catalog Ledger */}
            <section className="rpn-card min-w-0 overflow-hidden lg:col-span-7">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--rpn-rule)] bg-[var(--rpn-bg-elevated)] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <RpnIcon icon={Layers} size="xs" className="text-[var(--rpn-accent-text)]" />
                  <span className="rpn-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--rpn-ink-sub)] uppercase">
                    {isZh ? "排印目录册" : "PRESS LEDGER"}
                  </span>
                </div>
                <span className="rpn-mono text-[11px] text-[var(--rpn-ink-muted)]">
                  {isZh ? "点击任意行载入右侧校样" : "Select a row to proof"}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--rpn-rule)] bg-[var(--rpn-bg-deep)] text-[10.5px] tracking-[0.08em] text-[var(--rpn-ink-muted)] uppercase">
                      <th className="rpn-mono px-4 py-2.5 font-semibold">
                        {isZh ? "卷号" : "Code"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold">
                        {isZh ? "篇目与文件" : "Title & File"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "门类" : "Kind"}</th>
                      <th className="rpn-mono px-4 py-2.5 font-semibold">
                        {isZh ? "体量" : "Scale"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "校样" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--rpn-rule-faint)]">
                    {filtered.map((item) => {
                      const isSel = active?.id === item.id;
                      const meta = kindBadgeMeta(item.kind);
                      const checks = checkMap[item.id] ?? item.initialChecks;
                      const doneCount = checks.filter(Boolean).length;
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          className={[
                            "rpn-transition cursor-pointer",
                            isSel
                              ? "bg-[var(--rpn-accent-soft)]"
                              : "hover:bg-[var(--rpn-bg-elevated)]/65",
                          ].join(" ")}
                        >
                          <td className="rpn-mono px-4 py-3 font-semibold text-[var(--rpn-accent-text)]">
                            {item.code}
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-medium text-[var(--rpn-ink)]">
                              {isZh ? item.title.zh : item.title.en}
                            </div>
                            <div className="rpn-mono mt-0.5 text-[10.5px] text-[var(--rpn-ink-muted)]">
                              {item.filename} · {doneCount}/4
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <RpnBadge tone={meta.tone}>
                              <RpnIcon icon={meta.icon} size="xs" />
                              {isZh ? meta.zh : meta.en}
                            </RpnBadge>
                          </td>
                          <td className="rpn-mono px-4 py-3 text-[var(--rpn-ink-sub)]">
                            {item.scale}
                          </td>
                          <td className="px-4 py-3">
                            <RpnBadge tone={doneCount === 4 ? "foam" : item.status.tone}>
                              {doneCount === 4
                                ? isZh
                                  ? "核准付印"
                                  : "Signed Off"
                                : isZh
                                  ? item.status.zh
                                  : item.status.en}
                            </RpnBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Right Live Galley Proof & Proofing Checklist Inspector */}
            {active ? (
              <aside className="min-w-0 space-y-4 lg:col-span-5">
                <RpnFolioFrame
                  edition={edition}
                  folioStamp={`${active.code} · ${edSpec.monogram} PROOF`}
                  colophon={active.variant}
                  ribbonMood={mood}
                >
                  <div className="space-y-4">
                    {/* Live Rendered Miniature Manuscript / Port Galley Preview */}
                    <div
                      style={{
                        backgroundColor: "var(--rpn-ed-surface)",
                        borderColor: "var(--rpn-ed-rule)",
                        borderRadius: "var(--rpn-radius-ctrl)",
                      }}
                      className="space-y-2 border p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          style={{ color: "var(--rpn-ed-iris-text)" }}
                          className="rpn-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
                        >
                          {active.filename}
                        </span>
                        <span
                          style={{ color: "var(--rpn-ed-gold-text)" }}
                          className="rpn-mono text-[10px]"
                        >
                          {edSpec.base} → {edSpec[mood]}
                        </span>
                      </div>
                      <h2
                        style={{ color: "var(--rpn-ed-ink)" }}
                        className="rpn-display text-lg leading-snug font-medium italic"
                      >
                        {isZh ? active.title.zh : active.title.en}
                      </h2>
                      <p
                        style={{ color: "var(--rpn-ed-ink-sub)" }}
                        className="text-xs leading-relaxed"
                      >
                        {isZh ? active.excerpt.zh : active.excerpt.en}
                      </p>
                    </div>

                    {/* Live Edition Code / Spec Window */}
                    <RpnCssWindow
                      filename={active.filename}
                      tag={edSpec.monogram}
                      lines={active.snippet(edSpec, mood)}
                      edition={edition}
                      moodForEdition={mood}
                    />
                  </div>
                </RpnFolioFrame>

                {/* Interactive Press Proofing Checklist */}
                <section className="rpn-card space-y-3.5 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="rpn-display text-sm font-semibold text-[var(--rpn-ink)]">
                        {isZh ? "付印校对清单" : "Press Proofing Checklist"}
                      </h3>
                      <p className="rpn-mono text-[10.5px] text-[var(--rpn-ink-muted)]">
                        {active.code} · {completedCount}/4 ({proofPercent}%)
                      </p>
                    </div>
                    <RpnBadge tone={completedCount === 4 ? "foam" : "gold"}>
                      {completedCount === 4 ? (
                        <>
                          <RpnIcon icon={Check} size="xs" />
                          {isZh ? "全部通过" : "Ready"}
                        </>
                      ) : isZh ? (
                        "校对中"
                      ) : (
                        "In Proof"
                      )}
                    </RpnBadge>
                  </div>

                  {/* Subtle velvet progress rail */}
                  <div
                    style={{ borderRadius: "var(--rpn-radius-pill)" }}
                    className="h-1.5 w-full overflow-hidden bg-[var(--rpn-bg-deep)]"
                  >
                    <div
                      style={{ width: `${proofPercent}%`, borderRadius: "var(--rpn-radius-pill)" }}
                      className="rpn-transition h-full bg-[var(--rpn-accent-fill)]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    {PROOF_CHECK_LABELS.map((item, idx) => {
                      const checked = activeChecks[idx] ?? false;
                      return (
                        <button
                          key={idx}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleProofItem(active.id, idx)}
                          style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
                          className={[
                            "rpn-transition flex w-full cursor-pointer items-center gap-2.5 border px-3 py-2 text-left text-xs",
                            checked
                              ? "border-[var(--rpn-accent)]/40 bg-[var(--rpn-accent-soft)] text-[var(--rpn-ink)]"
                              : "border-[var(--rpn-rule)] bg-[var(--rpn-bg-deep)] text-[var(--rpn-ink-sub)] hover:border-[var(--rpn-rule-strong)]",
                            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]",
                          ].join(" ")}
                        >
                          <RpnIcon
                            icon={checked ? CheckCircle2 : Circle}
                            size="sm"
                            className={
                              checked
                                ? "text-[var(--rpn-accent-text)]"
                                : "text-[var(--rpn-ink-muted)]"
                            }
                          />
                          <span className={checked ? "font-medium" : ""}>
                            {isZh ? item.zh : item.en}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </aside>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
