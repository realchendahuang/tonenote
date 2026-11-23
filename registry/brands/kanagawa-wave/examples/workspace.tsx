import { RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  KnwBadge,
  KnwButton,
  KnwIcon,
  KnwInput,
  KnwLuaWindow,
  KnwTabs,
  type KnwBadgeTone,
  type KnwLocale,
  type KnwLuaLine,
} from "../primitives";

type PigmentGroup = "all" | "indigo" | "mineral" | "sumi";

interface PigmentRule {
  id: string;
  code: string;
  group: "indigo" | "mineral" | "sumi";
  name: { zh: string; en: string };
  capture: string;
  tone: KnwBadgeTone;
  role: { zh: string; en: string };
  luaLines: KnwLuaLine[];
}

const PIGMENT_RULES: PigmentRule[] = [
  {
    id: "p1",
    code: "KNW-01",
    group: "indigo",
    name: { zh: "波蓝 · Crystal Blue", en: "Crystal Blue" },
    capture: "@function.call",
    tone: "wave",
    role: { zh: "主导航焦点与函数调用高亮", en: "Primary focus & Lua functions" },
    luaLines: [
      { tokens: [{ text: "-- Crystal Blue highlight group", tone: "muted" }] },
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["@function.call"] = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: "palette.crystalBlue", tone: "wave" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "p2",
    code: "KNW-02",
    group: "mineral",
    name: { zh: "锦鲤金 · Carp Yellow", en: "Carp Yellow" },
    capture: "@constant.builtin",
    tone: "carp",
    role: { zh: "江户月色与常量/标识符点缀", en: "Edo moon highlights & constants" },
    luaLines: [
      { tokens: [{ text: "-- Carp Yellow mineral highlight", tone: "muted" }] },
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["@constant.builtin"] = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: "palette.carpYellow", tone: "carp" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "p3",
    code: "KNW-03",
    group: "mineral",
    name: { zh: "秋朱红 · Autumn Red", en: "Autumn Red" },
    capture: "DiagnosticError",
    tone: "red",
    role: { zh: "落款朱印与诊断错误边界", en: "Hanko stamp & error diagnostics" },
    luaLines: [
      { tokens: [{ text: "-- Autumn Red diagnostic seal", tone: "muted" }] },
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["DiagnosticError"] = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: "palette.autumnRed", tone: "red" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "p4",
    code: "KNW-04",
    group: "indigo",
    name: { zh: "春泉青 · Spring Blue", en: "Spring Blue" },
    capture: "@property",
    tone: "spring",
    role: { zh: "海沫次级蓝与对象属性名", en: "Sea spray accent & fields" },
    luaLines: [
      { tokens: [{ text: "-- Spring Blue field capture", tone: "muted" }] },
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["@property"] = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: "palette.springBlue", tone: "spring" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "p5",
    code: "KNW-05",
    group: "sumi",
    name: { zh: "鬼堇紫 · Oni Violet", en: "Oni Violet" },
    capture: "@keyword.return",
    tone: "violet",
    role: { zh: "松烟夜影与控制流关键字", en: "Sumi shadow & Lua keywords" },
    luaLines: [
      { tokens: [{ text: "-- Oni Violet keyword group", tone: "muted" }] },
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["@keyword.return"] = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: "palette.oniViolet", tone: "violet" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
];

export default function KanagawaWaveWorkspace({ locale = "zh" }: { locale?: KnwLocale }) {
  const isZh = locale === "zh";
  const [group, setGroup] = React.useState<PigmentGroup>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("p1");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return PIGMENT_RULES.filter((r) => {
      if (group !== "all" && r.group !== group) return false;
      if (!q) return true;
      return (
        r.code.toLowerCase().includes(q) ||
        r.capture.toLowerCase().includes(q) ||
        r.name.zh.toLowerCase().includes(q) ||
        r.name.en.toLowerCase().includes(q)
      );
    });
  }, [group, query]);

  const active = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  const resetAll = () => {
    setGroup("all");
    setQuery("");
  };

  return (
    <div className="knw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
        <header className="knw-card flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="knw-display text-xl font-semibold text-[var(--knw-ink)]">
                {isZh ? "矿物颜料与着色器工作台" : "Pigment & Treesitter Ledger"}
              </h1>
              <KnwBadge tone="carp">
                {filtered.length} / {PIGMENT_RULES.length}
              </KnwBadge>
            </div>
            <p className="mt-1 text-xs text-[var(--knw-ink-sub)]">
              {isZh
                ? "筛选浮世绘矿物色系与 Neovim 语义捕获组，实时预览 Lua 映射代码。"
                : "Filter Ukiyo-e mineral pigments and Treesitter captures with live Lua output."}
            </p>
          </div>
          <KnwTabs
            value={group}
            onChange={setGroup}
            items={[
              { id: "all", label: isZh ? "全部" : "All", count: PIGMENT_RULES.length },
              { id: "indigo", label: isZh ? "蓝靛系" : "Indigo", count: 2 },
              { id: "mineral", label: isZh ? "金朱矿彩" : "Mineral", count: 2 },
              { id: "sumi", label: isZh ? "松烟堇紫" : "Sumi", count: 1 },
            ]}
          />
        </header>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="min-w-0 flex-1">
            <KnwInput
              aria-label={isZh ? "检索颜料或高亮组" : "Search pigments"}
              placeholder={
                isZh
                  ? "搜索编号、颜料名或 Treesitter 节点（如 Carp、@function）..."
                  : "Search code, pigment, or capture (e.g. Carp, @function)..."
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {query || group !== "all" ? (
            <KnwButton variant="outline" onClick={resetAll}>
              <KnwIcon icon={RotateCcw} size="xs" />
              {isZh ? "重置筛选" : "Reset"}
            </KnwButton>
          ) : null}
        </div>

        {filtered.length === 0 ? (
          <div className="knw-card flex flex-col items-center justify-center space-y-3 p-10 text-center">
            <KnwIcon icon={Search} size="lg" className="text-[var(--knw-wave-text)]" />
            <h2 className="knw-display text-base font-semibold text-[var(--knw-ink)]">
              {isZh ? "未检出匹配的矿物颜料规则" : "No Matching Pigment Rules"}
            </h2>
            <p className="max-w-md text-xs text-[var(--knw-ink-muted)]">
              {isZh
                ? "当前筛选条件下没有记录，点击下方按钮一键恢复完整浮世绘色表。"
                : "No pigment entries match your query. Restore the full Kanagawa table below."}
            </p>
            <KnwButton variant="wave" onClick={resetAll}>
              <KnwIcon icon={RotateCcw} size="xs" />
              {isZh ? "恢复全部颜料" : "Reset Filters"}
            </KnwButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="knw-card min-w-0 overflow-hidden lg:col-span-7">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--knw-rule)] bg-[var(--knw-bg-elevated)] text-[11px] uppercase tracking-[0.08em] text-[var(--knw-ink-muted)]">
                      <th className="knw-mono px-4 py-3 font-semibold">{isZh ? "编号" : "Code"}</th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "矿物颜料" : "Pigment"}</th>
                      <th className="knw-mono px-4 py-3 font-semibold">
                        {isZh ? "语法节点" : "Capture"}
                      </th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "色标" : "Tag"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--knw-rule-faint)]">
                    {filtered.map((rule) => {
                      const isSel = active?.id === rule.id;
                      return (
                        <tr
                          key={rule.id}
                          onClick={() => setSelectedId(rule.id)}
                          className={[
                            "knw-transition cursor-pointer",
                            isSel
                              ? "bg-[var(--knw-wave-soft)]"
                              : "hover:bg-[var(--knw-bg-elevated)]/65",
                          ].join(" ")}
                        >
                          <td className="knw-mono px-4 py-3 font-semibold text-[var(--knw-wave-text)]">
                            {rule.code}
                          </td>
                          <td className="px-4 py-3 font-medium text-[var(--knw-ink)]">
                            {isZh ? rule.name.zh : rule.name.en}
                          </td>
                          <td className="knw-mono px-4 py-3 text-[var(--knw-ink-sub)]">
                            {rule.capture}
                          </td>
                          <td className="px-4 py-3">
                            <KnwBadge tone={rule.tone}>{rule.group}</KnwBadge>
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
                <div className="knw-card space-y-2 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <KnwBadge tone={active.tone}>{active.code}</KnwBadge>
                    <span className="knw-mono text-xs text-[var(--knw-ink-muted)]">
                      {active.capture}
                    </span>
                  </div>
                  <h2 className="knw-display text-base font-semibold text-[var(--knw-ink)]">
                    {isZh ? active.name.zh : active.name.en}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--knw-ink-sub)]">
                    {isZh ? active.role.zh : active.role.en}
                  </p>
                </div>
                <KnwLuaWindow
                  filename={`${active.code.toLowerCase()}.lua`}
                  tag="HIGHLIGHT"
                  lines={active.luaLines}
                />
              </aside>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
