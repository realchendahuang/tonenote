import { RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  RpnBadge,
  RpnButton,
  RpnCssWindow,
  RpnIcon,
  RpnInput,
  RpnMoodPicker,
  RpnTabs,
  rpnMoodClass,
  type RpnBadgeTone,
  type RpnCssLine,
  type RpnLocale,
  type RpnMoodId,
} from "../primitives";

type FolioKind = "all" | "essay" | "stylesheet" | "zine";

interface FolioEntry {
  id: string;
  code: string;
  kind: "essay" | "stylesheet" | "zine";
  title: { zh: string; en: string };
  variant: string;
  words: string;
  status: { zh: string; en: string; tone: RpnBadgeTone };
  snippet: (mood: RpnMoodId) => RpnCssLine[];
}

const FOLIOS: FolioEntry[] = [
  {
    id: "f1",
    code: "SOHO-014",
    kind: "stylesheet",
    title: { zh: "暮紫编辑器核心变量表", en: "Main Twilight Core CSS" },
    variant: "Main / Dawn",
    words: "42 vars",
    status: { zh: "已校样", en: "Proofed", tone: "foam" },
    snippet: (mood) => [
      { tokens: [{ text: "/* Main twilight prose & editor */", tone: "muted" }] },
      {
        tokens: [
          { text: ".editor-pane", tone: "iris" },
          { text: " { ", tone: "plain" },
          { text: "background", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: "var(--rpn-bg-surface)", tone: "gold" },
          { text: "; }", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: ".cursor-line", tone: "pine" },
          { text: " { ", tone: "plain" },
          { text: "border-color", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: `var(--rpn-${mood})`, tone: "accent" },
          { text: "; }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "f2",
    code: "SOHO-019",
    kind: "essay",
    title: { zh: "论低饱和度界面里的冬夜松香", en: "On Low-Saturation Winter Pine" },
    variant: "Bilingual",
    words: "2,480 w",
    status: { zh: "待付印", en: "Press Ready", tone: "gold" },
    snippet: (mood) => [
      { tokens: [{ text: "/* Essay measure & serif rhythm */", tone: "muted" }] },
      {
        tokens: [
          { text: "article.soho-prose", tone: "iris" },
          { text: " { ", tone: "plain" },
          { text: "max-width", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: "64ch", tone: "rose" },
          { text: "; }", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "blockquote", tone: "pine" },
          { text: " { ", tone: "plain" },
          { text: "border-left", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: `2px solid var(--rpn-${mood})`, tone: "accent" },
          { text: "; }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "f3",
    code: "SOHO-022",
    kind: "zine",
    title: { zh: "晨光羊皮纸小志第 6 期", en: "Dawn Parchment Zine Issue 06" },
    variant: "Dawn Light",
    words: "36 pp",
    status: { zh: "润色中", en: "Editing", tone: "love" },
    snippet: () => [
      { tokens: [{ text: "/* Dawn parchment print emulation */", tone: "muted" }] },
      {
        tokens: [
          { text: ".dawn-sheet", tone: "iris" },
          { text: " { ", tone: "plain" },
          { text: "color", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: "var(--rpn-ink)", tone: "gold" },
          { text: "; }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "f4",
    code: "SOHO-027",
    kind: "stylesheet",
    title: { zh: "Markdown 诗集终端渲染皮肤", en: "Markdown Terminal Folio Skin" },
    variant: "ANSI 16",
    words: "28 vars",
    status: { zh: "已校样", en: "Proofed", tone: "pine" },
    snippet: () => [
      { tokens: [{ text: "/* Muted ANSI mapping for prose CLI */", tone: "muted" }] },
      {
        tokens: [
          { text: ".ansi-heading", tone: "iris" },
          { text: " { ", tone: "plain" },
          { text: "color", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: "var(--rpn-iris-text)", tone: "iris" },
          { text: "; }", tone: "plain" },
        ],
      },
    ],
  },
];

export default function RosePineWorkspace({ locale = "zh" }: { locale?: RpnLocale }) {
  const isZh = locale === "zh";
  const [mood, setMood] = React.useState<RpnMoodId>("pine");
  const [kind, setKind] = React.useState<FolioKind>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("f1");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return FOLIOS.filter((f) => {
      if (kind !== "all" && f.kind !== kind) return false;
      if (!q) return true;
      return (
        f.code.toLowerCase().includes(q) ||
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

  return (
    <div className={`rpn-root ${rpnMoodClass(mood)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
        <header className="rpn-card space-y-4 p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="rpn-display text-xl font-semibold text-[var(--rpn-ink)]">
                  {isZh ? "文稿与样式工作台" : "Manuscript & Stylesheet Desk"}
                </h1>
                <RpnBadge tone="accent">
                  {filtered.length} / {FOLIOS.length}
                </RpnBadge>
              </div>
              <p className="mt-1 text-xs text-[var(--rpn-ink-sub)]">
                {isZh
                  ? "按文稿、样式表与小志筛选松风诗社排印条目，实时预览对应 CSS 片段。"
                  : "Filter essays, CSS stylesheets, and zines while inspecting live Rosé Pine rules."}
              </p>
            </div>
            <RpnMoodPicker value={mood} onChange={setMood} locale={locale} />
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--rpn-rule)] pt-3 sm:flex-row sm:items-center sm:justify-between">
            <RpnTabs
              value={kind}
              onChange={setKind}
              items={[
                { id: "all", label: isZh ? "全部" : "All", count: FOLIOS.length },
                { id: "stylesheet", label: isZh ? "样式表" : "CSS", count: 2 },
                { id: "essay", label: isZh ? "随笔" : "Essay", count: 1 },
                { id: "zine", label: isZh ? "小志" : "Zine", count: 1 },
              ]}
            />
            <div className="flex min-w-0 flex-1 items-center gap-2 sm:max-w-xs">
              <div className="min-w-0 flex-1">
                <RpnInput
                  aria-label={isZh ? "检索文稿" : "Search folios"}
                  placeholder={isZh ? "检索编号或标题..." : "Search code or title..."}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              {query || kind !== "all" ? (
                <RpnButton size="sm" variant="outline" onClick={resetAll}>
                  <RpnIcon icon={RotateCcw} size="xs" />
                </RpnButton>
              ) : null}
            </div>
          </div>
        </header>

        {filtered.length === 0 ? (
          <div className="rpn-card flex flex-col items-center justify-center space-y-3 p-10 text-center">
            <RpnIcon icon={Search} size="lg" className="text-[var(--rpn-accent-text)]" />
            <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
              {isZh ? "未检出匹配的诗社文稿" : "No Matching Folios"}
            </h2>
            <p className="max-w-md text-xs text-[var(--rpn-ink-muted)]">
              {isZh
                ? "当前筛选条件下没有记录，点击下方按钮即可恢复全部文稿与样式表。"
                : "No records matched your filter. Restore the full Soho Pine catalog in one click."}
            </p>
            <RpnButton variant="accent" onClick={resetAll}>
              <RpnIcon icon={RotateCcw} size="xs" />
              {isZh ? "恢复全部条目" : "Reset Filters"}
            </RpnButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="rpn-card min-w-0 overflow-hidden lg:col-span-7">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--rpn-rule)] bg-[var(--rpn-bg-elevated)] text-[11px] uppercase tracking-[0.08em] text-[var(--rpn-ink-muted)]">
                      <th className="rpn-mono px-4 py-3 font-semibold">{isZh ? "卷号" : "Code"}</th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "篇目" : "Title"}</th>
                      <th className="rpn-mono px-4 py-3 font-semibold">
                        {isZh ? "体量" : "Scale"}
                      </th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "进度" : "Status"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--rpn-rule-faint)]">
                    {filtered.map((item) => {
                      const isSel = active?.id === item.id;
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
                          <td className="px-4 py-3 font-medium text-[var(--rpn-ink)]">
                            {isZh ? item.title.zh : item.title.en}
                          </td>
                          <td className="rpn-mono px-4 py-3 text-[var(--rpn-ink-sub)]">
                            {item.words}
                          </td>
                          <td className="px-4 py-3">
                            <RpnBadge tone={item.status.tone}>
                              {isZh ? item.status.zh : item.status.en}
                            </RpnBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {active ? (
              <aside className="min-w-0 space-y-4 lg:col-span-5">
                <div className="rpn-card space-y-2 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <RpnBadge tone="accent">{active.code}</RpnBadge>
                    <span className="rpn-mono text-xs text-[var(--rpn-ink-muted)]">
                      {active.variant}
                    </span>
                  </div>
                  <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                    {isZh ? active.title.zh : active.title.en}
                  </h2>
                </div>
                <RpnCssWindow
                  filename={`${active.code.toLowerCase()}.css`}
                  tag="PREVIEW"
                  lines={active.snippet(mood)}
                />
              </aside>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
