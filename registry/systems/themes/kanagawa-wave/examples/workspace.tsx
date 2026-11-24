import { Check, Copy, Layers, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  KnwBadge,
  KnwButton,
  KnwHankoSeal,
  KnwIcon,
  KnwInput,
  KnwKentoCard,
  KnwLuaWindow,
  KnwTabs,
  type KnwBadgeTone,
  type KnwEdition,
  type KnwLocale,
  type KnwLuaLine,
} from "../primitives";

type PigmentGroup = "all" | "indigo" | "mineral" | "sumi" | "flora";

interface PigmentRule {
  id: string;
  code: string;
  group: Exclude<PigmentGroup, "all">;
  kanji: string;
  name: { zh: string; en: string };
  capture: string;
  waveHex: string;
  lotusHex: string;
  mineral: string;
  tone: KnwBadgeTone;
  role: { zh: string; en: string };
  luaLines: KnwLuaLine[];
}

const PIGMENT_RULES: PigmentRule[] = [
  {
    id: "p1",
    code: "KNW-01",
    group: "indigo",
    kanji: "浪藍",
    name: { zh: "波蓝 · Crystal Blue", en: "Crystal Blue" },
    capture: "@function.call",
    waveHex: "#7e9cd8",
    lotusHex: "#355387",
    mineral: "Prussian",
    tone: "wave",
    role: {
      zh: "主导航焦点、函数调用高亮与浪峰主线框色。",
      en: "Primary navigation focus, Lua/Rust function calls, and cresting wave outlines.",
    },
    luaLines: [
      { tokens: [{ text: "-- Crystal Blue highlight group (Wave / Lotus)", tone: "muted" }] },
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
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["Function"]       = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: '"#7e9cd8"', tone: "green" },
          { text: ", ", tone: "muted" },
          { text: "bold", tone: "violet" },
          { text: " = ", tone: "muted" },
          { text: "false", tone: "surimi" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "p2",
    code: "KNW-02",
    group: "mineral",
    kanji: "錦金",
    name: { zh: "锦鲤金 · Carp Yellow", en: "Carp Yellow" },
    capture: "@constant.builtin",
    waveHex: "#e6c384",
    lotusHex: "#73560d",
    mineral: "Orpiment",
    tone: "carp",
    role: {
      zh: "江户月色暖金、常量标识与和纸书签重点标记。",
      en: "Edo harvest-moon ochre highlighting built-in constants and daylight identifiers.",
    },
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
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["Identifier"]        = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: '"#e6c384"', tone: "carp" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "p3",
    code: "KNW-03",
    group: "mineral",
    kanji: "秋朱",
    name: { zh: "秋朱红 · Autumn Red", en: "Autumn Red" },
    capture: "DiagnosticError",
    waveHex: "#c34043",
    lotusHex: "#a82d3e",
    mineral: "Cinnabar",
    tone: "red",
    role: {
      zh: "落款朱印、Git 删除行与诊断错误边界（文本态校至 #f28e99）。",
      en: "Hanko vermilion stamp, Git removals, and crisp error diagnostics.",
    },
    luaLines: [
      { tokens: [{ text: "-- Autumn Red diagnostic seal", tone: "muted" }] },
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["DiagnosticError"] = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: "palette.samuraiRed", tone: "red" },
          { text: " }", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["GitSignsDelete"]  = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: '"#c34043"', tone: "red" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "p4",
    code: "KNW-04",
    group: "indigo",
    kanji: "春青",
    name: { zh: "春泉青 · Spring Blue", en: "Spring Blue" },
    capture: "@property",
    waveHex: "#7fb4ca",
    lotusHex: "#275469",
    mineral: "Azurite",
    tone: "spring",
    role: {
      zh: "海沫次级青蓝、对象字段名与结构体属性标记。",
      en: "Sea-spray cyan clarifying struct fields, member properties, and metadata tags.",
    },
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
    kanji: "鬼菫",
    name: { zh: "鬼堇紫 · Oni Violet", en: "Oni Violet" },
    capture: "@keyword.return",
    waveHex: "#957fb8",
    lotusHex: "#5d437d",
    mineral: "Iris Ash",
    tone: "violet",
    role: {
      zh: "松烟夜影堇紫、控制流关键字与声明语句头。",
      en: "Sumi twilight iris anchoring return statements and language control keywords.",
    },
    luaLines: [
      { tokens: [{ text: "-- Oni Violet keyword group", tone: "muted" }] },
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["@keyword.return"] = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: "palette.oniViolet", tone: "violet" },
          { text: ", ", tone: "muted" },
          { text: "italic", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: "true", tone: "surimi" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "p6",
    code: "KNW-06",
    group: "flora",
    kanji: "新緑",
    name: { zh: "新绿 · Spring Green", en: "Spring Green" },
    capture: "@string",
    waveHex: "#98bb6c",
    lotusHex: "#3f5920",
    mineral: "Malachite",
    tone: "green",
    role: {
      zh: "石绿矿物新芽色，承载字符串字面量与测试通过状态。",
      en: "Malachite spring green styling string literals, Git additions, and pass badges.",
    },
    luaLines: [
      { tokens: [{ text: "-- Spring Green string literals", tone: "muted" }] },
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["@string"] = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: "palette.springGreen", tone: "green" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "p7",
    code: "KNW-07",
    group: "flora",
    kanji: "桜桃",
    name: { zh: "樱粉 · Sakura Pink", en: "Sakura Pink" },
    capture: "@number",
    waveHex: "#d27e99",
    lotusHex: "#8c3756",
    mineral: "Sakura",
    tone: "sakura",
    role: {
      zh: "克制樱花粉色，用于数值字面量、浮点常量与版本号。",
      en: "Muted blossom pink marking integer/float literals and version indices.",
    },
    luaLines: [
      { tokens: [{ text: "-- Sakura Pink numeric literals", tone: "muted" }] },
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["@number"] = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: "palette.sakuraPink", tone: "sakura" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "p8",
    code: "KNW-08",
    group: "mineral",
    kanji: "摺橙",
    name: { zh: "暖橙 · Surimi Orange", en: "Surimi Orange" },
    capture: "@boolean",
    waveHex: "#ffa066",
    lotusHex: "#8c4800",
    mineral: "Ochre",
    tone: "surimi",
    role: {
      zh: "柔和珊瑚暖橙，标示布尔值、开关标识与参数常量。",
      en: "Warm coral-orange highlighting booleans, compiler flags, and enum values.",
    },
    luaLines: [
      { tokens: [{ text: "-- Surimi Orange boolean tokens", tone: "muted" }] },
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["@boolean"] = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: "palette.surimiOrange", tone: "surimi" },
          { text: ", ", tone: "muted" },
          { text: "bold", tone: "violet" },
          { text: " = ", tone: "muted" },
          { text: "true", tone: "surimi" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "p9",
    code: "KNW-09",
    group: "sumi",
    kanji: "松煙",
    name: { zh: "松烟墨 · Sumi Ink 3", en: "Sumi Ink 3" },
    capture: "Normal.bg",
    waveHex: "#1f1f28",
    lotusHex: "#f2ecbc",
    mineral: "Pine Soot",
    tone: "neutral",
    role: {
      zh: "Wave 主编辑画布松烟墨 #1f1f28，与 Lotus 莲纸 #f2ecbc 构成昼夜画幅。",
      en: "Primary editor canvas (#1f1f28 Wave / #f2ecbc Lotus) anchoring zero-glare sessions.",
    },
    luaLines: [
      { tokens: [{ text: "-- Primary Sumi / Washi canvas", tone: "muted" }] },
      {
        tokens: [
          { text: "hl", tone: "wave" },
          { text: '["Normal"] = { ', tone: "plain" },
          { text: "fg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: '"#dcd7ba"', tone: "carp" },
          { text: ", ", tone: "muted" },
          { text: "bg", tone: "spring" },
          { text: " = ", tone: "muted" },
          { text: '"#1f1f28"', tone: "wave" },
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
  const [previewEdition, setPreviewEdition] = React.useState<KnwEdition>("wave");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return PIGMENT_RULES.filter((r) => {
      if (group !== "all" && r.group !== group) return false;
      if (!q) return true;
      return (
        r.code.toLowerCase().includes(q) ||
        r.capture.toLowerCase().includes(q) ||
        r.waveHex.toLowerCase().includes(q) ||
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

  const handleCopyHex = (rule: PigmentRule) => {
    const hex = previewEdition === "lotus" ? rule.lotusHex : rule.waveHex;
    setCopiedId(rule.id);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(hex);
    }
    window.setTimeout(() => setCopiedId(null), 1400);
  };

  const previewSurface =
    previewEdition === "lotus"
      ? { bg: "#f2ecbc", ink: "#1f1f28", border: "#b8ae7a" }
      : previewEdition === "dragon"
        ? { bg: "#181616", ink: "#c5c9c5", border: "#393836" }
        : { bg: "#1f1f28", ink: "#dcd7ba", border: "#54546d" };

  return (
    <div className="knw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
        {/* Top Workbench Header */}
        <header className="knw-kento-frame flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <KnwHankoSeal label="色帳" size="sm" />
              <h1 className="knw-display text-xl font-semibold text-[var(--knw-ink)]">
                {isZh ? "浮世绘矿物颜料与 Treesitter 台账" : "Mineral Pigment & Treesitter Ledger"}
              </h1>
              <KnwBadge tone="carp">
                {filtered.length} / {PIGMENT_RULES.length}
              </KnwBadge>
            </div>
            <p className="mt-1 text-xs text-[var(--knw-ink-sub)]">
              {isZh
                ? "按蓝靛、金朱、花木、松烟四族检索神奈川矿物色值与 Neovim 语义捕获组，实时对照 Wave / Dragon / Lotus 画幅表现。"
                : "Filter Kanagawa mineral pigments and Neovim Treesitter captures across Indigo, Mineral, Flora, and Sumi families with live edition proofing."}
            </p>
          </div>
          <KnwTabs
            value={group}
            onChange={setGroup}
            items={[
              { id: "all", label: isZh ? "全部" : "All", count: PIGMENT_RULES.length },
              { id: "indigo", label: isZh ? "蓝靛" : "Indigo", count: 2 },
              { id: "mineral", label: isZh ? "金朱" : "Mineral", count: 3 },
              { id: "flora", label: isZh ? "花木" : "Flora", count: 2 },
              { id: "sumi", label: isZh ? "松烟" : "Sumi", count: 2 },
            ]}
          />
        </header>

        {/* Search & Live Polarity Proof Bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1">
            <KnwInput
              aria-label={isZh ? "检索颜料、色值或高亮组" : "Search pigments or hex"}
              placeholder={
                isZh
                  ? "搜索编号、颜料名、色值或 Treesitter 节点（如 #7e9cd8、Carp、@string）..."
                  : "Search code, pigment, hex, or capture (e.g. #7e9cd8, Carp, @string)..."
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(["wave", "dragon", "lotus"] as const).map((ed) => (
              <KnwButton
                key={ed}
                size="sm"
                variant={previewEdition === ed ? "wave" : "outline"}
                onClick={() => setPreviewEdition(ed)}
              >
                <KnwIcon icon={Layers} size="xs" />
                {ed.toUpperCase()}
              </KnwButton>
            ))}
            {query || group !== "all" ? (
              <KnwButton size="sm" variant="surface" onClick={resetAll}>
                <KnwIcon icon={RotateCcw} size="xs" />
                {isZh ? "重置筛选" : "Reset"}
              </KnwButton>
            ) : null}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="knw-kento-frame flex flex-col items-center justify-center space-y-3 p-10 text-center">
            <KnwIcon icon={Search} size="lg" className="text-[var(--knw-wave-text)]" />
            <h2 className="knw-display text-base font-semibold text-[var(--knw-ink)]">
              {isZh ? "未检出匹配的矿物颜料规则" : "No Matching Pigment Rules"}
            </h2>
            <p className="max-w-md text-xs text-[var(--knw-ink-muted)]">
              {isZh
                ? "当前筛选条件下没有记录，点击下方按钮一键恢复完整九色浮世绘色表。"
                : "No pigment entries match your query. Restore the full 9-pigment Kanagawa ledger below."}
            </p>
            <KnwButton variant="wave" onClick={resetAll}>
              <KnwIcon icon={RotateCcw} size="xs" />
              {isZh ? "恢复全部颜料" : "Reset Filters"}
            </KnwButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Mineral & Treesitter Ledger Table */}
            <section className="knw-card min-w-0 overflow-hidden lg:col-span-7">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--knw-rule)] bg-[var(--knw-bg-elevated)] text-[10.5px] tracking-[0.08em] text-[var(--knw-ink-muted)] uppercase">
                      <th className="knw-mono px-4 py-3 font-semibold">{isZh ? "印号" : "Code"}</th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "矿物颜料" : "Pigment"}</th>
                      <th className="knw-mono px-4 py-3 font-semibold">
                        {isZh ? "语法捕获" : "Capture"}
                      </th>
                      <th className="knw-mono px-4 py-3 font-semibold">
                        {isZh ? "暗/浅色值" : "Wave / Lotus"}
                      </th>
                      <th className="knw-mono px-4 py-3 text-right font-semibold">MINERAL</th>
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
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span
                                style={{ backgroundColor: rule.waveHex }}
                                className="h-3.5 w-3.5 shrink-0 rounded-[2px] border border-[var(--knw-rule-strong)]"
                              />
                              <span className="font-medium text-[var(--knw-ink)]">
                                {isZh ? rule.name.zh : rule.name.en}
                              </span>
                            </div>
                          </td>
                          <td className="knw-mono px-4 py-3 text-[var(--knw-ink-sub)]">
                            {rule.capture}
                          </td>
                          <td className="knw-mono px-4 py-3 text-[11px] text-[var(--knw-ink-muted)]">
                            {rule.waveHex} / {rule.lotusHex}
                          </td>
                          <td className="knw-mono px-4 py-3 text-right font-semibold text-[var(--knw-green-text)]">
                            {rule.mineral}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Right Live Proofing & Lua Highlight Inspector */}
            {active ? (
              <aside className="min-w-0 space-y-4 lg:col-span-5">
                <KnwKentoCard
                  title={isZh ? active.name.zh : active.name.en}
                  meta={`${active.code} · ${active.capture}`}
                  hanko={active.kanji}
                >
                  <div className="space-y-4">
                    <p className="text-xs leading-relaxed text-[var(--knw-ink-sub)]">
                      {isZh ? active.role.zh : active.role.en}
                    </p>

                    {/* Live Specimen Card rendered on actual Wave / Dragon / Lotus ground */}
                    <div
                      style={{
                        backgroundColor: previewSurface.bg,
                        color: previewSurface.ink,
                        borderColor: previewSurface.border,
                        borderRadius: "var(--knw-radius-ctrl)",
                      }}
                      className="space-y-2 border p-3.5"
                    >
                      <div className="knw-mono flex items-center justify-between text-[10px] opacity-75">
                        <span>PROOF ON {previewEdition.toUpperCase()}</span>
                        <span>MINERAL · {active.mineral.toUpperCase()}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            style={{
                              backgroundColor:
                                previewEdition === "lotus" ? active.lotusHex : active.waveHex,
                            }}
                            className="h-6 w-6 rounded-[3px] border border-white/25"
                          />
                          <div className="knw-mono text-xs font-semibold">
                            <span
                              style={{
                                color:
                                  previewEdition === "lotus" ? active.lotusHex : active.waveHex,
                              }}
                            >
                              {active.capture}
                            </span>
                          </div>
                        </div>
                        <KnwButton
                          size="sm"
                          variant="surface"
                          onClick={() => handleCopyHex(active)}
                        >
                          <KnwIcon icon={copiedId === active.id ? Check : Copy} size="xs" />
                          {copiedId === active.id
                            ? isZh
                              ? "已复制"
                              : "Copied"
                            : previewEdition === "lotus"
                              ? active.lotusHex
                              : active.waveHex}
                        </KnwButton>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <KnwBadge tone={active.tone}>{active.group}</KnwBadge>
                      <KnwBadge tone="neutral">Wave {active.waveHex}</KnwBadge>
                      <KnwBadge tone="carp">Lotus {active.lotusHex}</KnwBadge>
                    </div>
                  </div>
                </KnwKentoCard>

                <KnwLuaWindow
                  filename={`${active.code.toLowerCase()}.lua`}
                  tag="TREESITTER"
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
