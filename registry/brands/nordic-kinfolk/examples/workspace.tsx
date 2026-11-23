import {
  BookOpen,
  Check,
  Clock,
  Coffee,
  Feather,
  Leaf,
  Plus,
  RotateCcw,
  Search,
  Sun,
} from "lucide-react";
import * as React from "react";
import {
  NrdBadge,
  NrdButton,
  NrdEditorialPlate,
  NrdEmblem,
  NrdIcon,
  NrdInput,
  NrdTabs,
  type NrdLocale,
  type NrdPlateVariant,
} from "../primitives";

type RitualCategory = "all" | "morning" | "tea" | "atelier" | "evening";

interface RitualEntry {
  id: string;
  code: string;
  category: Exclude<RitualCategory, "all">;
  timeSlot: string;
  duration: string;
  plate: NrdPlateVariant;
  materialTag: { zh: string; en: string };
  title: { zh: string; en: string };
  notes: { zh: string; en: string };
  completed: boolean;
}

const INITIAL_RITUALS: RitualEntry[] = [
  {
    id: "rit-1",
    code: "07:30",
    category: "morning",
    timeSlot: "AM · 07:30",
    duration: "15 min",
    plate: "window",
    materialTag: { zh: "北向晨光", en: "North Light" },
    title: { zh: "推开桦木窗通风并整理亚麻桌布", en: "Air the Birch Room & Smooth Table Linen" },
    notes: {
      zh: "让清冷空气流动五分钟，拂去昨日灰尘，在桌角摆好当季陶瓶。",
      en: "Let crisp air circulate for five minutes before laying out the unbleached oat cloth.",
    },
    completed: true,
  },
  {
    id: "rit-2",
    code: "09:15",
    category: "tea",
    timeSlot: "AM · 09:15",
    duration: "10 min",
    plate: "vessel",
    materialTag: { zh: "粗陶茶壶", en: "Raw Stoneware" },
    title: { zh: "80°C 温杯手冲焙茶与静默三分钟", en: "Steep Roasted Hojicha at 80°C in Silence" },
    notes: {
      zh: "不看消息通知，观察水汽沿陶壁缓慢升起，记录今晨天气温度。",
      en: "Keep screens closed while steam rises from the kiln vessel; note the morning sky.",
    },
    completed: false,
  },
  {
    id: "rit-3",
    code: "14:00",
    category: "atelier",
    timeSlot: "PM · 14:00",
    duration: "45 min",
    plate: "loom",
    materialTag: { zh: "样册编校", en: "Folio Proof" },
    title: { zh: "校对第十四期秋季陶坊胶片样张", en: "Review Issue 14 Coastal Kiln Layout Proofs" },
    notes: {
      zh: "重点核对正文栏宽、留白比例与图注等宽编号，保持舒缓翻页节奏。",
      en: "Check generous margin ratios, 1px hairline spacing, and tabular caption alignment.",
    },
    completed: false,
  },
  {
    id: "rit-4",
    code: "19:30",
    category: "evening",
    timeSlot: "PM · 19:30",
    duration: "25 min",
    plate: "fjord",
    materialTag: { zh: "黄昏阅读", en: "Dusk Reading" },
    title: { zh: "暖光台灯下慢读建筑随笔两章", en: "Read Two Chapters Under Warm Linen Lamp" },
    notes: {
      zh: "使用铅笔在页边写下两句批注，准备进入无蓝光夜间休息时段。",
      en: "Mark two quiet margin notes in graphite before dimming the apartment for rest.",
    },
    completed: false,
  },
];

export default function NordicKinfolkWorkspace({ locale = "zh" }: { locale?: NrdLocale }) {
  const isZh = locale === "zh";
  const [rituals, setRituals] = React.useState<RitualEntry[]>(INITIAL_RITUALS);
  const [category, setCategory] = React.useState<RitualCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("rit-2");
  const [newTitle, setNewTitle] = React.useState("");

  const filtered = rituals.filter((item) => {
    const matchesCat = category === "all" || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQ =
      q.length === 0 ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.materialTag.zh.toLowerCase().includes(q) ||
      item.materialTag.en.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  const activeEntry = filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? null;

  const doneCount = rituals.filter((r) => r.completed).length;

  const toggleDone = (id: string) => {
    setRituals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleAddRitual = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newTitle.trim();
    if (!clean) return;
    const created: RitualEntry = {
      id: `rit-${Date.now()}`,
      code: "16:30",
      category: category === "all" ? "atelier" : category,
      timeSlot: "PM · 16:30",
      duration: "20 min",
      plate: "window",
      materialTag: { zh: "新添仪式", en: "Custom Ritual" },
      title: { zh: clean, en: clean },
      notes: {
        zh: "以从容的节奏完成此项日常片刻，不追赶进度条。",
        en: "Move through this domestic ritual unhurriedly without rushing the clock.",
      },
      completed: false,
    };
    setRituals((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setNewTitle("");
  };

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
  };

  return (
    <div className="nrd-root nrd-linen-weave min-h-full w-full overflow-x-hidden px-5 py-8 sm:px-10 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Top Studio Bar */}
        <header
          style={{ borderColor: "var(--nrd-rule)" }}
          className="flex flex-col gap-5 border-b pb-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-2.5">
              <NrdEmblem className="h-6 w-6 text-[var(--nrd-ink)]" />
              <span className="nrd-mono text-[11px] tracking-[0.18em] text-[var(--nrd-sage-text)] uppercase">
                {isZh ? "峡湾素舍 · 慢生活工作台" : "FJORD & LINEN · CALM RITUAL PLANNER"}
              </span>
            </div>
            <h1 className="nrd-serif text-3xl leading-tight font-normal text-[var(--nrd-ink)] sm:text-4xl">
              {isZh ? "秋日节律与看册陈列规划" : "Autumn Day Rhythm & Lookbook Curation"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <NrdBadge tone="sage">
              <NrdIcon icon={Sun} size="xs" />
              <span>
                {isZh
                  ? `已完成 ${doneCount} / ${rituals.length}`
                  : `${doneCount} OF ${rituals.length} SETTLED`}
              </span>
            </NrdBadge>
            <NrdBadge tone="neutral">
              <NrdIcon icon={Clock} size="xs" />
              <span>{isZh ? "11 月 23 日 · 微霜" : "NOV 23 · CLEAR FROST"}</span>
            </NrdBadge>
          </div>
        </header>

        {/* Tabs & Search Row */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <NrdTabs
            value={category}
            onChange={(id) => setCategory(id as RitualCategory)}
            items={[
              { id: "all", label: isZh ? "全部时刻" : "All Hours", count: rituals.length },
              {
                id: "morning",
                label: isZh ? "晨光" : "Morning",
                count: rituals.filter((r) => r.category === "morning").length,
              },
              {
                id: "tea",
                label: isZh ? "茶器" : "Tea",
                count: rituals.filter((r) => r.category === "tea").length,
              },
              {
                id: "atelier",
                label: isZh ? "编校" : "Atelier",
                count: rituals.filter((r) => r.category === "atelier").length,
              },
              {
                id: "evening",
                label: isZh ? "晚读" : "Evening",
                count: rituals.filter((r) => r.category === "evening").length,
              },
            ]}
          />

          <div className="relative w-full min-w-0 lg:w-72">
            <NrdInput
              aria-label={isZh ? "筛选仪式或材质" : "Filter rituals or materials"}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isZh ? "检索晨光、素陶、亚麻..." : "Search clay, linen, tea..."}
              className="pl-9"
            />
            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--nrd-ink-muted)]">
              <NrdIcon icon={Search} size="xs" />
            </span>
          </div>
        </div>

        {/* Main Two-Column Board */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Ritual Ledger + Quick Add */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <form
              onSubmit={handleAddRitual}
              style={{
                backgroundColor: "var(--nrd-bg-elevated)",
                borderColor: "var(--nrd-rule)",
                borderRadius: "var(--nrd-radius-sm)",
              }}
              className="flex flex-col gap-3 border p-4 sm:flex-row sm:items-end"
            >
              <div className="min-w-0 flex-1">
                <NrdInput
                  label={isZh ? "记录新的静谧片刻" : "Add a Quiet Ritual"}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={
                    isZh ? "例如：修剪枯枝并更换陶瓶清水" : "e.g. Trim autumn stems & refresh water"
                  }
                />
              </div>
              <NrdButton type="submit" variant="primary" className="shrink-0">
                <NrdIcon icon={Plus} size="xs" />
                <span>{isZh ? "写入日程" : "Add Note"}</span>
              </NrdButton>
            </form>

            {filtered.length === 0 ? (
              /* Graceful Empty-State Recovery */
              <div
                style={{
                  backgroundColor: "var(--nrd-bg-elevated)",
                  borderColor: "var(--nrd-rule)",
                  borderRadius: "var(--nrd-radius-sm)",
                }}
                className="flex flex-col items-center justify-center gap-4 border px-6 py-14 text-center"
              >
                <div
                  style={{
                    backgroundColor: "var(--nrd-bg-surface)",
                    borderColor: "var(--nrd-rule)",
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-full border text-[var(--nrd-clay-text)]"
                >
                  <NrdIcon icon={Leaf} size="md" />
                </div>
                <div className="max-w-sm space-y-1.5">
                  <h2 className="nrd-serif text-2xl font-normal text-[var(--nrd-ink)]">
                    {isZh ? "此刻暂无匹配的日常仪式" : "No rituals match this quiet filter"}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--nrd-ink-muted)]">
                    {isZh
                      ? "当前检索词或时段分类下没有记录。您可以一键恢复全部秋日节律，或直接写下新的安排。"
                      : "Your current search or hour filter returned an empty linen sheet. Reset filters to view your full seasonal schedule."}
                  </p>
                </div>
                <NrdButton variant="outline" size="sm" onClick={resetFilters}>
                  <NrdIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "恢复全部日程" : "Reset All Filters"}</span>
                </NrdButton>
              </div>
            ) : (
              <div
                style={{
                  borderColor: "var(--nrd-rule)",
                  backgroundColor: "var(--nrd-bg-elevated)",
                  borderRadius: "var(--nrd-radius-sm)",
                }}
                className="divide-y border"
              >
                {filtered.map((item) => {
                  const isSelected = activeEntry?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      style={{
                        borderColor: "var(--nrd-rule-faint)",
                        backgroundColor: isSelected ? "var(--nrd-bg-surface)" : "transparent",
                      }}
                      className="nrd-transition flex min-w-0 items-start gap-4 p-4 sm:p-5"
                    >
                      <button
                        type="button"
                        onClick={() => toggleDone(item.id)}
                        aria-label={
                          isZh ? `标记完成：${item.title.zh}` : `Toggle complete: ${item.title.en}`
                        }
                        style={{
                          backgroundColor: item.completed ? "var(--nrd-sage)" : "transparent",
                          borderColor: item.completed
                            ? "var(--nrd-sage)"
                            : "var(--nrd-rule-strong)",
                          color: "var(--nrd-on-sage)",
                        }}
                        className="nrd-transition mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrd-focus)]"
                      >
                        {item.completed ? <NrdIcon icon={Check} size="xs" /> : null}
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className="min-w-0 flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrd-focus)]"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="nrd-mono text-[11px] text-[var(--nrd-clay-text)]">
                            {item.timeSlot}
                          </span>
                          <span className="nrd-mono text-[10px] text-[var(--nrd-ink-muted)]">
                            · {item.duration}
                          </span>
                          <NrdBadge tone="neutral">{item.materialTag[locale]}</NrdBadge>
                        </div>
                        <div
                          className={`nrd-serif mt-1.5 text-xl leading-snug ${
                            item.completed
                              ? "text-[var(--nrd-ink-muted)] line-through"
                              : "text-[var(--nrd-ink)]"
                          }`}
                        >
                          {item.title[locale]}
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--nrd-ink-secondary)]">
                          {item.notes[locale]}
                        </p>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Editorial Detail Sheet */}
          <aside className="min-w-0 lg:col-span-5">
            {activeEntry ? (
              <div
                style={{
                  backgroundColor: "var(--nrd-bg-elevated)",
                  borderColor: "var(--nrd-rule)",
                  borderRadius: "var(--nrd-radius-sm)",
                }}
                className="space-y-5 border p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="nrd-mono text-[11px] tracking-[0.16em] text-[var(--nrd-slate-text)] uppercase">
                    {isZh ? "仪式手记检视" : "RITUAL STUDY NOTE"}
                  </span>
                  <NrdBadge tone={activeEntry.completed ? "sage" : "clay"}>
                    {activeEntry.completed
                      ? isZh
                        ? "已落定"
                        : "SETTLED"
                      : isZh
                        ? "待开启"
                        : "UNHURRIED"}
                  </NrdBadge>
                </div>

                <NrdEditorialPlate
                  variant={activeEntry.plate}
                  caption={activeEntry.materialTag[locale]}
                  indexCode={activeEntry.timeSlot}
                />

                <div className="space-y-2">
                  <h2 className="nrd-serif text-2xl leading-snug font-normal text-[var(--nrd-ink)]">
                    {activeEntry.title[locale]}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--nrd-ink-secondary)]">
                    {activeEntry.notes[locale]}
                  </p>
                </div>

                <div
                  style={{ borderColor: "var(--nrd-rule-faint)" }}
                  className="grid grid-cols-2 gap-3 border-t pt-4 text-xs"
                >
                  <div>
                    <div className="nrd-mono text-[10px] text-[var(--nrd-ink-muted)] uppercase">
                      {isZh ? "建议时长" : "PACE"}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-[var(--nrd-ink)]">
                      <NrdIcon icon={Coffee} size="xs" />
                      <span>{activeEntry.duration}</span>
                    </div>
                  </div>
                  <div>
                    <div className="nrd-mono text-[10px] text-[var(--nrd-ink-muted)] uppercase">
                      {isZh ? "对应刊页" : "FOLIO REF"}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-[var(--nrd-ink)]">
                      <NrdIcon icon={BookOpen} size="xs" />
                      <span>{isZh ? "第 14 期 · 卷二" : "Issue 14 · Ch. II"}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <NrdButton
                    variant={activeEntry.completed ? "outline" : "sage"}
                    className="flex-1"
                    onClick={() => toggleDone(activeEntry.id)}
                  >
                    <NrdIcon icon={activeEntry.completed ? RotateCcw : Check} size="xs" />
                    <span>
                      {activeEntry.completed
                        ? isZh
                          ? "重新设为待开启"
                          : "Reopen Ritual"
                        : isZh
                          ? "标记此时刻完成"
                          : "Mark as Settled"}
                    </span>
                  </NrdButton>
                </div>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "var(--nrd-bg-surface)",
                  borderColor: "var(--nrd-rule)",
                  borderRadius: "var(--nrd-radius-sm)",
                }}
                className="flex flex-col items-center justify-center gap-3 border p-8 text-center"
              >
                <NrdIcon icon={Feather} size="md" className="text-[var(--nrd-ink-muted)]" />
                <p className="text-xs text-[var(--nrd-ink-muted)]">
                  {isZh
                    ? "重置筛选项后即可预览手记详情。"
                    : "Reset filters to inspect a ritual study."}
                </p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
