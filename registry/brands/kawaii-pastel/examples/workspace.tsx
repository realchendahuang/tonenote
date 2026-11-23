import { BookHeart, Check, Plus, RotateCcw, Search, Sparkles, Sticker } from "lucide-react";
import * as React from "react";
import {
  KWP_STICKERS,
  KwpBadge,
  KwpButton,
  KwpCard,
  KwpIcon,
  KwpInput,
  KwpSparkleSvg,
  KwpStickerArt,
  KwpTabs,
  type KwpFlavor,
  type KwpLocale,
  type KwpStickerId,
} from "../primitives";

type MoodFilter = "all" | "strawberry" | "lavender" | "mint" | "lemon";

interface JournalEntry {
  id: string;
  date: string;
  flavor: Exclude<KwpFlavor, "cream">;
  moodLabel: { zh: string; en: string };
  title: { zh: string; en: string };
  note: { zh: string; en: string };
  stickers: KwpStickerId[];
}

const INITIAL_ENTRIES: JournalEntry[] = [
  {
    id: "j1",
    date: "NOV 23 · 15:20",
    flavor: "strawberry",
    moodLabel: { zh: "草莓元气", en: "Strawberry Happy" },
    title: { zh: "买到了限定草莓奶油铜锣烧！", en: "Found Limited Strawberry Cream Dorayaki!" },
    note: {
      zh: "街角甜品屋刚出炉还热乎乎的，顺路在文具店挑了两张烫金星星贴纸，今天甜度 100%。",
      en: "Fresh off the griddle at the corner bakery, plus two foil star sticker sheets from the stationery shop.",
    },
    stickers: ["strawberry", "star"],
  },
  {
    id: "j2",
    date: "NOV 22 · 22:10",
    flavor: "lavender",
    moodLabel: { zh: "薰衣草松弛", en: "Lavender Cozy" },
    title: { zh: "泡完洋甘菊茶画完三页手账", en: "Chamomile Tea & Three Journal Spreads" },
    note: {
      zh: "窗外下着细雨，放着轻柔 Lo-Fi 歌单慢慢给下周计划贴上小云朵和弯月贴纸。",
      en: "Soft rain outside with cozy lo-fi playlists while decorating next week's planner with clouds and moons.",
    },
    stickers: ["cloud", "moon"],
  },
  {
    id: "j3",
    date: "NOV 21 · 11:05",
    flavor: "mint",
    moodLabel: { zh: "薄荷清爽", en: "Mint Chill" },
    title: { zh: "上午一口气清完所有待办清单", en: "Cleared Every Morning Task Early" },
    note: {
      zh: "把桌面整理成薄荷绿和奶白配色后专注力翻倍，奖励自己一杯少冰青提薄荷苏打。",
      en: "Tidied the desk into mint and marshmallow white — focus doubled and rewarded myself with mint soda.",
    },
    stickers: ["melon", "mochi"],
  },
  {
    id: "j4",
    date: "NOV 20 · 16:45",
    flavor: "lemon",
    moodLabel: { zh: "柠檬晴朗", en: "Lemon Sunny" },
    title: { zh: "公园长椅写生与珍珠奶茶散步", en: "Park Bench Sketching & Boba Walk" },
    note: {
      zh: "午后三点的暖阳洒在草坪上，和好友交换了各自收藏的蝴蝶结和奶茶贴纸。",
      en: "Golden 3 PM sun across the park lawn while swapping candy ribbon and boba stickers with friends.",
    },
    stickers: ["boba", "ribbon"],
  },
];

interface HabitItem {
  id: string;
  label: { zh: string; en: string };
  done: boolean;
}

const INITIAL_HABITS: HabitItem[] = [
  { id: "h1", label: { zh: "喝够 6 杯温水", en: "Drink 6 glasses of water" }, done: true },
  { id: "h2", label: { zh: "贴 1 枚心情贴纸", en: "Stamp 1 daily mood sticker" }, done: true },
  { id: "h3", label: { zh: "散步 20 分钟吹晚风", en: "20-min evening breeze walk" }, done: false },
  { id: "h4", label: { zh: "睡前写 3 件开心小事", en: "Write 3 tiny happy moments" }, done: false },
];

export default function KawaiiPastelWorkspace({ locale = "zh" }: { locale?: KwpLocale }) {
  const isZh = locale === "zh";
  const [entries, setEntries] = React.useState<JournalEntry[]>(INITIAL_ENTRIES);
  const [selectedId, setSelectedId] = React.useState<string>("j1");
  const [moodFilter, setMoodFilter] = React.useState<MoodFilter>("all");
  const [query, setQuery] = React.useState("");
  const [habits, setHabits] = React.useState<HabitItem[]>(INITIAL_HABITS);

  const filteredEntries = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (moodFilter !== "all" && entry.flavor !== moodFilter) return false;
      if (!q) return true;
      return (
        entry.title.zh.toLowerCase().includes(q) ||
        entry.title.en.toLowerCase().includes(q) ||
        entry.note.zh.toLowerCase().includes(q) ||
        entry.note.en.toLowerCase().includes(q)
      );
    });
  }, [entries, moodFilter, query]);

  const activeEntry = entries.find((e) => e.id === selectedId) ?? entries[0];
  const completedHabits = habits.filter((h) => h.done).length;

  const stampStickerOnActive = (stickerId: KwpStickerId) => {
    if (!activeEntry) return;
    setEntries((prev) =>
      prev.map((entry) => {
        if (entry.id !== activeEntry.id) return entry;
        const exists = entry.stickers.includes(stickerId);
        const nextStickers = exists
          ? entry.stickers.length > 1
            ? entry.stickers.filter((s) => s !== stickerId)
            : entry.stickers
          : [...entry.stickers.slice(-3), stickerId];
        return { ...entry, stickers: nextStickers };
      })
    );
  };

  const addQuickEntry = () => {
    const newId = `j-${Date.now()}`;
    const newItem: JournalEntry = {
      id: newId,
      date: "TODAY · NOW",
      flavor: "strawberry",
      moodLabel: { zh: "草莓元气", en: "Strawberry Happy" },
      title: { zh: "新添一页闪闪发光的心情手账", en: "Fresh Sparkling Mood Entry" },
      note: {
        zh: "刚记录下的小灵感：今天也别忘了夸夸认真生活的自己呀！",
        en: "Fresh tiny note: remember to celebrate the sweet little wins from today!",
      },
      stickers: ["mochi", "star"],
    };
    setEntries((prev) => [newItem, ...prev]);
    setSelectedId(newId);
    setMoodFilter("all");
    setQuery("");
  };

  const toggleHabit = (id: string) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, done: !h.done } : h)));
  };

  const resetSearchAndFilter = () => {
    setQuery("");
    setMoodFilter("all");
  };

  return (
    <div className="kwp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] space-y-6 px-4 py-6 sm:px-8 sm:py-10">
        {/* Top Journal Toolbar */}
        <KwpCard flavor="cream" className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div
              style={{
                backgroundColor: "var(--kwp-strawberry)",
                borderColor: "var(--kwp-border)",
                borderWidth: "2.5px",
                boxShadow: "0 3px 0 var(--kwp-shadow-color)",
              }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
            >
              <KwpIcon icon={BookHeart} size="md" />
            </div>
            <div className="min-w-0">
              <h1 className="kwp-display text-xl font-bold sm:text-2xl">
                {isZh ? "麻薯手账贴纸与心情工坊" : "MochiPop Mood & Sticker Journal"}
              </h1>
              <p className="text-xs font-semibold text-[var(--kwp-ink-muted)]">
                {isZh
                  ? "按粉彩口味筛选手账，或点击右侧贴纸盒为选中卡片盖章"
                  : "Filter journal cards by mood flavor or tap stickers to stamp the selected spread"}
              </p>
            </div>
          </div>

          <KwpButton variant="pink" size="sm" onClick={addQuickEntry}>
            <KwpIcon icon={Plus} size="xs" />
            <span>{isZh ? "新建心情卡片" : "New Mood Card"}</span>
          </KwpButton>
        </KwpCard>

        {/* Search + Mood Flavor Tabs */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 md:w-80">
            <KwpInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isZh ? "搜索手账关键词，如 奶茶 / 星星..." : "Search notes like boba or rain..."
              }
              aria-label={isZh ? "搜索心情手账" : "Search mood journal"}
            />
          </div>

          <KwpTabs<MoodFilter>
            value={moodFilter}
            onChange={setMoodFilter}
            items={[
              {
                id: "all",
                label: isZh ? "全部口味" : "All Moods",
                flavor: "cream",
                count: entries.length,
              },
              { id: "strawberry", label: isZh ? "草莓元气" : "Strawberry", flavor: "strawberry" },
              { id: "lavender", label: isZh ? "薰衣草松弛" : "Lavender", flavor: "lavender" },
              { id: "mint", label: isZh ? "薄荷清爽" : "Mint", flavor: "mint" },
              { id: "lemon", label: isZh ? "柠檬晴朗" : "Lemon", flavor: "lemon" },
            ]}
          />
        </div>

        {/* Main Split: Left 7 Journal Grid + Right 5 Sticker Stamp Drawer & Habits */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7: Mood Journal Cards OR Empty Recovery */}
          <div className="min-w-0 lg:col-span-7">
            {filteredEntries.length === 0 ? (
              <KwpCard
                flavor="lavender"
                dotted
                className="flex flex-col items-center justify-center gap-4 py-12 text-center"
              >
                <div
                  style={{
                    backgroundColor: "var(--kwp-bg-surface)",
                    borderColor: "var(--kwp-border)",
                    borderWidth: "2.5px",
                    boxShadow: "var(--kwp-shadow-jelly-sm)",
                  }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl"
                >
                  <KwpIcon icon={Search} size="lg" />
                </div>
                <div className="space-y-1">
                  <h2 className="kwp-display text-lg font-bold">
                    {isZh ? "哎呀，没有找到对应的糖果手账" : "Oops, No Pastel Notes Match That!"}
                  </h2>
                  <p className="max-w-sm text-xs font-semibold text-[var(--kwp-ink-secondary)]">
                    {isZh
                      ? "试试清空搜索关键词或切回「全部口味」，马上找回所有心情贴纸页。"
                      : "Clear your search keyword or switch back to All Moods to bring every sticker card right back."}
                  </p>
                </div>
                <KwpButton variant="pink" size="sm" onClick={resetSearchAndFilter}>
                  <KwpIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重置筛选并恢复手账" : "Reset Search & Show All"}</span>
                </KwpButton>
              </KwpCard>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filteredEntries.map((entry) => {
                  const isFocused = entry.id === activeEntry?.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setSelectedId(entry.id)}
                      className="min-w-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kwp-pink)]"
                    >
                      <KwpCard
                        flavor={entry.flavor}
                        className={`h-full transition-transform ${isFocused ? "-translate-y-0.5" : ""}`}
                      >
                        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                          <KwpBadge flavor="cream" sparkle={isFocused}>
                            {isZh ? entry.moodLabel.zh : entry.moodLabel.en}
                          </KwpBadge>
                          <span className="kwp-mono text-[10px] font-bold text-[var(--kwp-ink-muted)]">
                            {entry.date}
                          </span>
                        </div>

                        <h3 className="kwp-display text-base font-bold text-[var(--kwp-ink)]">
                          {isZh ? entry.title.zh : entry.title.en}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed font-semibold text-[var(--kwp-ink-secondary)]">
                          {isZh ? entry.note.zh : entry.note.en}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          {entry.stickers.map((s) => (
                            <span
                              key={s}
                              style={{
                                backgroundColor: "var(--kwp-bg-surface)",
                                borderColor: "var(--kwp-border)",
                                borderWidth: "2px",
                              }}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
                            >
                              <KwpStickerArt kind={s} className="h-7 w-7" />
                            </span>
                          ))}
                        </div>
                      </KwpCard>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right 5: Live Sticker Stamp Drawer & Daily Habit Pills */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <KwpCard flavor="cream" dotted>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <KwpIcon icon={Sticker} size="sm" />
                  <h2 className="kwp-display text-base font-bold">
                    {isZh ? "贴纸盖章盒" : "Sticker Stamp Drawer"}
                  </h2>
                </div>
                <KwpSparkleSvg className="h-5 w-5" twinkle />
              </div>

              {activeEntry ? (
                <p className="mb-3 text-xs font-semibold text-[var(--kwp-ink-muted)]">
                  {isZh ? "当前选中：" : "Stamping onto: "}
                  <strong className="text-[var(--kwp-ink)]">
                    {isZh ? activeEntry.title.zh : activeEntry.title.en}
                  </strong>
                </p>
              ) : null}

              <div className="grid grid-cols-4 gap-2">
                {KWP_STICKERS.map((sticker) => {
                  const applied = activeEntry?.stickers.includes(sticker.id);
                  return (
                    <button
                      key={sticker.id}
                      type="button"
                      onClick={() => stampStickerOnActive(sticker.id)}
                      style={{
                        backgroundColor: applied ? "var(--kwp-lemon)" : "var(--kwp-bg-elevated)",
                        borderColor: "var(--kwp-border)",
                        borderWidth: "2px",
                        boxShadow: applied
                          ? "var(--kwp-shadow-jelly-press)"
                          : "0 2.5px 0 var(--kwp-shadow-color)",
                      }}
                      className="kwp-transition flex cursor-pointer flex-col items-center gap-1 rounded-2xl p-2 text-center focus-visible:outline-2 focus-visible:outline-[var(--kwp-pink)]"
                    >
                      <KwpStickerArt kind={sticker.id} className="h-9 w-9" />
                      <span className="kwp-display text-[10px] font-bold">
                        {isZh ? sticker.label.zh : sticker.label.en}
                      </span>
                    </button>
                  );
                })}
              </div>
            </KwpCard>

            <KwpCard flavor="mint">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <KwpIcon icon={Sparkles} size="sm" />
                  <h2 className="kwp-display text-base font-bold">
                    {isZh ? "今日元气小习惯" : "Daily Pastel Habits"}
                  </h2>
                </div>
                <KwpBadge flavor="cream">
                  {completedHabits}/{habits.length}
                </KwpBadge>
              </div>

              <div className="space-y-2">
                {habits.map((habit) => (
                  <button
                    key={habit.id}
                    type="button"
                    onClick={() => toggleHabit(habit.id)}
                    style={{
                      backgroundColor: habit.done ? "var(--kwp-lemon)" : "var(--kwp-bg-surface)",
                      borderColor: "var(--kwp-border)",
                      borderWidth: "2px",
                      boxShadow: habit.done
                        ? "var(--kwp-shadow-jelly-press)"
                        : "0 2.5px 0 var(--kwp-shadow-color)",
                    }}
                    className="kwp-transition flex w-full cursor-pointer items-center gap-2.5 rounded-full px-3.5 py-2 text-left text-xs font-bold focus-visible:outline-2 focus-visible:outline-[var(--kwp-pink)]"
                  >
                    <span
                      style={{
                        backgroundColor: habit.done ? "var(--kwp-pink)" : "var(--kwp-bg-elevated)",
                        borderColor: "var(--kwp-border)",
                        borderWidth: "2px",
                      }}
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                    >
                      {habit.done ? <KwpIcon icon={Check} size="xs" /> : null}
                    </span>
                    <span className={habit.done ? "line-through opacity-80" : ""}>
                      {isZh ? habit.label.zh : habit.label.en}
                    </span>
                  </button>
                ))}
              </div>
            </KwpCard>
          </div>
        </div>
      </div>
    </div>
  );
}
