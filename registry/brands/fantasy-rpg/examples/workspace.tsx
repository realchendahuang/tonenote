import {
  Backpack,
  BookOpen,
  Check,
  Coins,
  Compass,
  Crown,
  Flame,
  FlaskConical,
  Gem,
  KeyRound,
  RotateCcw,
  ScrollText,
  Shield,
  Sparkles,
  Sword,
  Swords,
  Wand2,
} from "lucide-react";
import * as React from "react";
import {
  RpgBadge,
  RpgButton,
  RpgFrame,
  RpgIcon,
  RpgMeter,
  RpgSlotTile,
  RpgTabs,
  type RpgLocale,
  type RpgRarity,
} from "../primitives";

type ItemCategory = "all" | "weapon" | "armor" | "potion" | "relic" | "cursed";

interface InventoryItem {
  id: string;
  slotIndex: number;
  code: string;
  name: { zh: string; en: string };
  category: Exclude<ItemCategory, "all">;
  rarity: RpgRarity;
  qty: number;
  equipped: boolean;
  icon: typeof Sword;
  statBonus: { str?: number; dex?: number; int?: number; wis?: number; cha?: number };
  effectLabel: { zh: string; en: string };
  lore: { zh: string; en: string };
  consumable?: { hp?: number; mp?: number };
}

const INITIAL_ITEMS: InventoryItem[] = [
  {
    id: "cinderblade",
    slotIndex: 0,
    code: "CINDER",
    name: { zh: "烬铁守灯剑", en: "Cinderbrand Longsword" },
    category: "weapon",
    rarity: "relic",
    qty: 1,
    equipped: true,
    icon: Sword,
    statBonus: { str: 3, cha: 1 },
    effectLabel: { zh: "力量 +3 · 魅力 +1", en: "STR +3 · CHA +1" },
    lore: {
      zh: "剑脊内嵌灰谷暖炭纹路，在沉钟雾夜中发出微弱金辉。",
      en: "Forged with hearth-iron veins that cast a steady ember sheen through ash fog.",
    },
  },
  {
    id: "oakcrest",
    slotIndex: 1,
    code: "AEGIS",
    name: { zh: "黑曜橡木纹章盾", en: "Obsidian Oakcrest Shield" },
    category: "armor",
    rarity: "rare",
    qty: 1,
    equipped: true,
    icon: Shield,
    statBonus: { str: 1, wis: 2 },
    effectLabel: { zh: "力量 +1 · 感知 +2", en: "STR +1 · WIS +2" },
    lore: {
      zh: "经百年烟熏固化的橡木盾面，边缘以双倒角黄铜箍牢。",
      en: "Smoke-cured oak reinforced with double-bevel tarnished brass rims.",
    },
  },
  {
    id: "astrolabe",
    slotIndex: 2,
    code: "ASTRO",
    name: { zh: "蔚蓝星盘怀表", en: "Sapphire Astrolabe" },
    category: "relic",
    rarity: "relic",
    qty: 1,
    equipped: true,
    icon: Compass,
    statBonus: { int: 3, wis: 1 },
    effectLabel: { zh: "智力 +3 · 感知 +1", en: "INT +3 · WIS +1" },
    lore: {
      zh: "指向烬谷地下盐窟的古代星盘，能提前预警奥术乱流。",
      en: "Ancient brass dial attuned to Ashvale ley lines and subterranean vaults.",
    },
  },
  {
    id: "ruby-flask",
    slotIndex: 3,
    code: "RUBY",
    name: { zh: "红宝石愈合药瓶", en: "Ruby Vitality Flask" },
    category: "potion",
    rarity: "uncommon",
    qty: 3,
    equipped: false,
    icon: FlaskConical,
    statBonus: {},
    effectLabel: { zh: "饮用回复 +24 HP", en: "Drink to restore +24 HP" },
    lore: {
      zh: "翡翠阶谷温室蒸馏的浓缩绯红合剂，温热甘苦。",
      en: "Warm crimson cordial distilled in the Emerald Terraces glasshouses.",
    },
    consumable: { hp: 24 },
  },
  {
    id: "sapphire-phial",
    slotIndex: 4,
    code: "MANA",
    name: { zh: "蓝宝石星露瓶", en: "Sapphire Dew Phial" },
    category: "potion",
    rarity: "uncommon",
    qty: 2,
    equipped: false,
    icon: Sparkles,
    statBonus: {},
    effectLabel: { zh: "饮用回复 +20 MP", en: "Drink to restore +20 MP" },
    lore: {
      zh: "封存着高塔晨露与碎蓝晶粉末，可迅速平复施法枯竭。",
      en: "Captures high-tower morning dew and powdered sapphire for rapid mana recovery.",
    },
    consumable: { mp: 20 },
  },
  {
    id: "twin-daggers",
    slotIndex: 5,
    code: "THORN",
    name: { zh: "荆棘轻刃", en: "Thornwood Twinblades" },
    category: "weapon",
    rarity: "rare",
    qty: 1,
    equipped: false,
    icon: Swords,
    statBonus: { dex: 3 },
    effectLabel: { zh: "敏捷 +3", en: "DEX +3" },
    lore: {
      zh: "灰林游侠偏爱的轻巧短刃，挥击几乎不带破空声。",
      en: "Balanced ranger blades engineered for silent footwork in dense marsh brush.",
    },
  },
  {
    id: "runewand",
    slotIndex: 6,
    code: "QUILL",
    name: { zh: "鎏金符文杖", en: "Gilded Rune Scepter" },
    category: "weapon",
    rarity: "rare",
    qty: 1,
    equipped: false,
    icon: Wand2,
    statBonus: { int: 2, cha: 2 },
    effectLabel: { zh: "智力 +2 · 魅力 +2", en: "INT +2 · CHA +2" },
    lore: {
      zh: "杖首镶嵌可旋转铜环，常用于书写大范围结界铭文。",
      en: "Crowned with rotating brass rings for inscribing rapid battlefield wards.",
    },
  },
  {
    id: "warden-cloak",
    slotIndex: 7,
    code: "CLOAK",
    name: { zh: "灰雾披风", en: "Ashmist Mantle" },
    category: "armor",
    rarity: "uncommon",
    qty: 1,
    equipped: false,
    icon: Crown,
    statBonus: { dex: 2, cha: 1 },
    effectLabel: { zh: "敏捷 +2 · 魅力 +1", en: "DEX +2 · CHA +1" },
    lore: {
      zh: "以防潮羊毛织成，领口别着一枚银质提灯扣针。",
      en: "Weatherproof wool fastened with a silver lantern clasp for marsh scouting.",
    },
  },
  {
    id: "bell-key",
    slotIndex: 8,
    code: "KEY",
    name: { zh: "沉钟塔铜钥", en: "Belltower Bronze Key" },
    category: "relic",
    rarity: "common",
    qty: 1,
    equipped: false,
    icon: KeyRound,
    statBonus: { wis: 1 },
    effectLabel: { zh: "感知 +1 · 开启地窟门", en: "WIS +1 · Unlocks Vault" },
    lore: {
      zh: "钥柄刻有双菱形记号，似乎能开启古塔底层的密室。",
      en: "Stamped with a double-diamond mark matching the sunken crypt lockplate.",
    },
  },
  {
    id: "ember-seal",
    slotIndex: 9,
    code: "SEAL",
    name: { zh: "余烬火漆戒", en: "Ember Signet Ring" },
    category: "relic",
    rarity: "rare",
    qty: 1,
    equipped: false,
    icon: Gem,
    statBonus: { cha: 3 },
    effectLabel: { zh: "魅力 +3 · 酒馆交涉", en: "CHA +3 · Guild Parley" },
    lore: {
      zh: "灰谷长老会颁发的纹章戒，在各大商站均享有担保信用。",
      en: "Issued by the Ashvale elders; commands respect in taverns and merchant halls.",
    },
  },
  {
    id: "tome-notes",
    slotIndex: 10,
    code: "CODEX",
    name: { zh: "湿地古道残页", en: "Marsh Wayfarer Folio" },
    category: "relic",
    rarity: "common",
    qty: 2,
    equipped: false,
    icon: BookOpen,
    statBonus: { int: 1 },
    effectLabel: { zh: "智力 +1 · 地形勘注", en: "INT +1 · Route Lore" },
    lore: {
      zh: "详尽绘有退潮时显露的石板古道与避雾营地坐标。",
      en: "Sketches low-tide causeways and dry stone ledges safe for midnight campfires.",
    },
  },
];

interface QuestRecord {
  id: string;
  chapter: string;
  title: { zh: string; en: string };
  objective: { zh: string; en: string };
  progress: number;
  total: number;
  rewardXp: number;
  rewardGold: number;
  completed: boolean;
}

const INITIAL_QUESTS: QuestRecord[] = [
  {
    id: "q1",
    chapter: "MAIN · I",
    title: { zh: "重燃沉钟古塔守火", en: "Rekindle the Sunken Belltower" },
    objective: {
      zh: "点亮湿地沿途三座铜灯柱并进入塔底石室",
      en: "Light three marsh braziers and unlock the lower crypt chamber",
    },
    progress: 2,
    total: 3,
    rewardXp: 140,
    rewardGold: 65,
    completed: false,
  },
  {
    id: "q2",
    chapter: "GUILD · II",
    title: { zh: "护送翡翠阶谷药草商队", en: "Escort the Emerald Herb Caravan" },
    objective: {
      zh: "将两箱红宝石药材平安送抵余烬提灯酒馆",
      en: "Deliver two crates of ruby cordials safely to the Cinder Lantern",
    },
    progress: 1,
    total: 2,
    rewardXp: 90,
    rewardGold: 45,
    completed: false,
  },
  {
    id: "q3",
    chapter: "LORE · III",
    title: { zh: "抄录蔚蓝星盘铭文", en: "Transcribe the Sapphire Astrolabe" },
    objective: {
      zh: "校对盐晶地窟内的三组星象铭文拓片",
      en: "Verify three star-chart rubbings inside the Salt Caverns",
    },
    progress: 3,
    total: 3,
    rewardXp: 110,
    rewardGold: 50,
    completed: true,
  },
];

const BASE_STATS = { str: 14, dex: 12, int: 13, wis: 12, cha: 11 };

function formatMod(score: number): string {
  const mod = Math.floor((score - 10) / 2);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

export default function FantasyRpgWorkspace({ locale = "zh" }: { locale?: RpgLocale }) {
  const isZh = locale === "zh";

  const [items, setItems] = React.useState<InventoryItem[]>(INITIAL_ITEMS);
  const [category, setCategory] = React.useState<ItemCategory>("all");
  const [selectedItemId, setSelectedItemId] = React.useState<string>("cinderblade");
  const [quests, setQuests] = React.useState<QuestRecord[]>(INITIAL_QUESTS);
  const [trackedQuestId, setTrackedQuestId] = React.useState<string>("q1");
  const [hp, setHp] = React.useState(82);
  const [mp, setMp] = React.useState(44);
  const [xp, setXp] = React.useState(340);
  const [gold, setGold] = React.useState(185);
  const [actionFeed, setActionFeed] = React.useState<string | null>(null);

  const visibleItems = items.filter((item) => {
    if (item.qty <= 0) return false;
    if (category === "all") return true;
    return item.category === category;
  });

  const selectedItem =
    items.find((i) => i.id === selectedItemId && i.qty > 0) ?? visibleItems[0] ?? null;

  // Compute live Character Attribute Sheet from base stats + equipped gear
  const equippedItems = items.filter((i) => i.equipped && i.qty > 0);
  const computedStats = {
    str: BASE_STATS.str + equippedItems.reduce((s, i) => s + (i.statBonus.str ?? 0), 0),
    dex: BASE_STATS.dex + equippedItems.reduce((s, i) => s + (i.statBonus.dex ?? 0), 0),
    int: BASE_STATS.int + equippedItems.reduce((s, i) => s + (i.statBonus.int ?? 0), 0),
    wis: BASE_STATS.wis + equippedItems.reduce((s, i) => s + (i.statBonus.wis ?? 0), 0),
    cha: BASE_STATS.cha + equippedItems.reduce((s, i) => s + (i.statBonus.cha ?? 0), 0),
  };

  const toggleEquip = (item: InventoryItem) => {
    if (item.consumable) return;
    setItems((prev) =>
      prev.map((it) => (it.id === item.id ? { ...it, equipped: !it.equipped } : it))
    );
    setActionFeed(
      item.equipped
        ? isZh
          ? `已卸下「${item.name.zh}」，人物属性已实时重算。`
          : `Unequipped ${item.name.en}; character sheet updated.`
        : isZh
          ? `已装备「${item.name.zh}」（${item.effectLabel.zh}）。`
          : `Equipped ${item.name.en} (${item.effectLabel.en}).`
    );
  };

  const consumeItem = (item: InventoryItem) => {
    if (!item.consumable || item.qty <= 0) return;
    if (item.consumable.hp) setHp((v) => Math.min(120, v + (item.consumable?.hp ?? 0)));
    if (item.consumable.mp) setMp((v) => Math.min(80, v + (item.consumable?.mp ?? 0)));
    setItems((prev) =>
      prev.map((it) => (it.id === item.id ? { ...it, qty: Math.max(0, it.qty - 1) } : it))
    );
    setActionFeed(
      isZh
        ? `已使用「${item.name.zh}」：${item.effectLabel.zh}。`
        : `Used ${item.name.en}: ${item.effectLabel.en}.`
    );
  };

  const advanceQuest = (questId: string) => {
    setQuests((prev) =>
      prev.map((q) => {
        if (q.id !== questId || q.completed) return q;
        const nextProgress = Math.min(q.total, q.progress + 1);
        const nowDone = nextProgress >= q.total;
        if (nowDone) {
          setXp((v) => Math.min(600, v + q.rewardXp));
          setGold((g) => g + q.rewardGold);
          setActionFeed(
            isZh
              ? `任务完成「${q.title.zh}」：获得 +${q.rewardXp} XP 与 ${q.rewardGold} 金币！`
              : `Quest completed: ${q.title.en} (+${q.rewardXp} XP, +${q.rewardGold} gp).`
          );
        } else {
          setActionFeed(
            isZh
              ? `推进任务进度「${q.title.zh}」(${nextProgress}/${q.total})。`
              : `Advanced ${q.title.en} (${nextProgress}/${q.total}).`
          );
        }
        return { ...q, progress: nextProgress, completed: nowDone };
      })
    );
  };

  // Build 16 slots for the 4x4 RPG Inventory Matrix
  const matrixSlots = Array.from({ length: 16 }, (_, idx) => visibleItems[idx] ?? null);

  return (
    <div className="rpg-root rpg-parchment min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1260px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Workspace Header */}
        <header className="mb-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <RpgBadge tone="gold">
                  <RpgIcon icon={Backpack} size="xs" />
                  <span>{isZh ? "行囊矩阵与任务志 · ASHVALE" : "INVENTORY & QUEST JOURNAL"}</span>
                </RpgBadge>
                <RpgBadge tone="plate">
                  <RpgIcon icon={Coins} size="xs" />
                  <span>{gold} GP</span>
                </RpgBadge>
              </div>
              <h1 className="rpg-display mt-2 text-2xl font-bold text-[var(--rpg-ink)] sm:text-3xl">
                {isZh
                  ? "4×4 遗物背包矩阵、任务日志与角色属性表"
                  : "4×4 Relic Inventory Matrix, Quest Log & Character Sheet"}
              </h1>
            </div>

            <RpgButton
              size="sm"
              variant="outline"
              onClick={() => {
                setItems(INITIAL_ITEMS);
                setQuests(INITIAL_QUESTS);
                setCategory("all");
                setSelectedItemId("cinderblade");
                setHp(82);
                setMp(44);
                setXp(340);
                setGold(185);
                setActionFeed(
                  isZh ? "已恢复初始冒险行囊与任务卷轴。" : "Restored initial pack and quest log."
                );
              }}
            >
              <RpgIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置行囊" : "Reset Pack"}</span>
            </RpgButton>
          </div>

          <RpgTabs
            value={category}
            onChange={setCategory}
            options={[
              {
                value: "all",
                label: isZh ? "全部行囊" : "All Pack",
                count: items.filter((i) => i.qty > 0).length,
              },
              {
                value: "weapon",
                label: isZh ? "武器" : "Weapons",
                count: items.filter((i) => i.category === "weapon" && i.qty > 0).length,
              },
              {
                value: "armor",
                label: isZh ? "防具" : "Armor",
                count: items.filter((i) => i.category === "armor" && i.qty > 0).length,
              },
              {
                value: "potion",
                label: isZh ? "药剂" : "Potions",
                count: items.filter((i) => i.category === "potion" && i.qty > 0).length,
              },
              {
                value: "relic",
                label: isZh ? "遗物" : "Relics",
                count: items.filter((i) => i.category === "relic" && i.qty > 0).length,
              },
              { value: "cursed", label: isZh ? "诅咒物" : "Cursed", count: 0 },
            ]}
          />
        </header>

        {actionFeed ? (
          <div
            role="status"
            className="rpg-scroll-unfurl rpg-frame-inset mb-6 flex items-center justify-between gap-3 px-4 py-2.5 text-xs text-[var(--rpg-gold-text)]"
          >
            <span className="inline-flex items-center gap-2">
              <RpgIcon icon={Flame} size="xs" />
              <span>{actionFeed}</span>
            </span>
          </div>
        ) : null}

        {/* Main 12-Col Layout: Left 4x4 Inventory + Quest Log (7) | Right Character Sheet & Inspector (5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column (7): 4x4 Inventory Matrix + Quest Log */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <RpgFrame className="p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="rpg-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                    {isZh ? "01 · 4×4 行囊道具格矩阵" : "01 · 4×4 INVENTORY SLOT MATRIX"}
                  </span>
                  <h2 className="rpg-display mt-0.5 text-lg font-bold text-[var(--rpg-ink)]">
                    {isZh
                      ? "点击任意凹刻槽检视或穿戴装备"
                      : "Click Any Carved Slot to Inspect or Equip"}
                  </h2>
                </div>
                <span className="rpg-mono text-[11px] text-[var(--rpg-ink-muted)]">
                  {visibleItems.length} / 16 {isZh ? "格已用" : "SLOTS"}
                </span>
              </div>

              {visibleItems.length === 0 ? (
                /* Empty-State Recovery Panel */
                <div
                  style={{
                    borderColor: "var(--rpg-border-strong)",
                    backgroundColor: "var(--rpg-bg-elevated)",
                  }}
                  className="rounded-[3px] border border-dashed px-6 py-10 text-center"
                >
                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-[3px] border border-[var(--rpg-border-strong)] bg-[var(--rpg-bg-inset)] text-[var(--rpg-gold-text)]">
                    <RpgIcon icon={Backpack} size="md" />
                  </div>
                  <h3 className="rpg-display text-base font-bold text-[var(--rpg-ink)]">
                    {isZh ? "当前分类下暂无行囊物品" : "No Relics Found in This Pack Filter"}
                  </h3>
                  <p className="rpg-serif mx-auto mt-1.5 max-w-md text-sm text-[var(--rpg-ink-secondary)]">
                    {isZh
                      ? "你尚未拾取或已消耗完毕该类别道具。可切回全部行囊，或重置默认远征装备。"
                      : "Your satchel holds no matching items under this filter. Return to the full pack or restore default expedition supplies."}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <RpgButton size="sm" variant="gold" onClick={() => setCategory("all")}>
                      <span>{isZh ? "返回全部行囊" : "Show Full Pack"}</span>
                    </RpgButton>
                    <RpgButton
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setItems(INITIAL_ITEMS);
                        setCategory("all");
                      }}
                    >
                      <RpgIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "补齐初始补给" : "Restock Supplies"}</span>
                    </RpgButton>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                  {matrixSlots.map((slotItem, idx) =>
                    slotItem ? (
                      <RpgSlotTile
                        key={slotItem.id}
                        code={slotItem.code}
                        name={isZh ? slotItem.name.zh : slotItem.name.en}
                        rarity={slotItem.rarity}
                        qty={slotItem.qty}
                        equipped={slotItem.equipped}
                        selected={selectedItem?.id === slotItem.id}
                        icon={slotItem.icon}
                        onClick={() => setSelectedItemId(slotItem.id)}
                      />
                    ) : (
                      <RpgSlotTile key={`empty-${idx}`} empty />
                    )
                  )}
                </div>
              )}
            </RpgFrame>

            {/* Interactive Quest Log */}
            <RpgFrame className="p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="rpg-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                    {isZh ? "02 · 烬谷任务志" : "02 · ASHVALE QUEST JOURNAL"}
                  </span>
                  <h2 className="rpg-display mt-0.5 text-lg font-bold text-[var(--rpg-ink)]">
                    {isZh
                      ? "追踪委托进度并领取历练奖赏"
                      : "Track Objectives & Claim Chronicle Rewards"}
                  </h2>
                </div>
                <RpgBadge tone="xp">
                  <RpgIcon icon={ScrollText} size="xs" />
                  <span>
                    {quests.filter((q) => q.completed).length}/{quests.length}{" "}
                    {isZh ? "已完成" : "DONE"}
                  </span>
                </RpgBadge>
              </div>

              <div className="space-y-3">
                {quests.map((q) => {
                  const isTracked = trackedQuestId === q.id;
                  return (
                    <div
                      key={q.id}
                      style={{
                        borderColor: isTracked ? "var(--rpg-gold)" : "var(--rpg-border)",
                        backgroundColor: isTracked
                          ? "var(--rpg-bg-elevated)"
                          : "var(--rpg-bg-inset)",
                      }}
                      className="rounded-[3px] border p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rpg-mono text-[10px] font-semibold text-[var(--rpg-gold-text)]">
                              {q.chapter}
                            </span>
                            {q.completed ? (
                              <RpgBadge tone="xp">
                                <RpgIcon icon={Check} size="xs" />
                                <span>{isZh ? "已结案" : "COMPLETED"}</span>
                              </RpgBadge>
                            ) : isTracked ? (
                              <RpgBadge tone="gold">{isZh ? "追踪中" : "TRACKED"}</RpgBadge>
                            ) : null}
                          </div>
                          <h3 className="rpg-display mt-1 text-base font-bold text-[var(--rpg-ink)]">
                            {isZh ? q.title.zh : q.title.en}
                          </h3>
                          <p className="rpg-serif mt-1 text-xs leading-relaxed text-[var(--rpg-ink-secondary)]">
                            {isZh ? q.objective.zh : q.objective.en}
                          </p>
                        </div>

                        <div className="rpg-mono text-right text-[11px] font-semibold">
                          <div className="text-[var(--rpg-xp-text)]">+{q.rewardXp} XP</div>
                          <div className="text-[var(--rpg-gold-text)]">+{q.rewardGold} GP</div>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rpg-border-faint)] pt-3">
                        <span className="rpg-mono text-[11px] text-[var(--rpg-ink-muted)]">
                          {isZh ? "进度：" : "STEP: "}
                          <strong className="text-[var(--rpg-ink)]">
                            {q.progress} / {q.total}
                          </strong>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          <RpgButton
                            size="sm"
                            variant="outline"
                            onClick={() => setTrackedQuestId(q.id)}
                          >
                            <span>
                              {isTracked
                                ? isZh
                                  ? "当前追踪"
                                  : "Pinned"
                                : isZh
                                  ? "设为追踪"
                                  : "Pin Quest"}
                            </span>
                          </RpgButton>
                          <RpgButton
                            size="sm"
                            variant={q.completed ? "outline" : "emerald"}
                            disabled={q.completed}
                            onClick={() => advanceQuest(q.id)}
                          >
                            <RpgIcon icon={Check} size="xs" />
                            <span>
                              {q.completed
                                ? isZh
                                  ? "已领赏"
                                  : "Claimed"
                                : isZh
                                  ? "推进一阶"
                                  : "Advance Step"}
                            </span>
                          </RpgButton>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </RpgFrame>
          </div>

          {/* Right Column (5): Relic Inspector + Character Attribute Sheet */}
          <aside className="min-w-0 space-y-6 lg:col-span-5">
            {/* Active Slot Inspector */}
            <RpgFrame variant="elevated" className="p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rpg-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                  {isZh ? "遗物鉴识匣" : "RELIC INSPECTOR"}
                </span>
                {selectedItem ? (
                  <RpgBadge
                    tone={
                      selectedItem.rarity === "relic"
                        ? "gold"
                        : selectedItem.rarity === "rare"
                          ? "mp"
                          : selectedItem.rarity === "uncommon"
                            ? "xp"
                            : "muted"
                    }
                  >
                    {selectedItem.rarity.toUpperCase()}
                  </RpgBadge>
                ) : null}
              </div>

              {selectedItem ? (
                <div>
                  <div className="flex items-start gap-3.5">
                    <div className="rpg-frame-inset flex h-14 w-14 shrink-0 items-center justify-center text-[var(--rpg-gold-text)]">
                      <RpgIcon icon={selectedItem.icon} size="lg" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="rpg-display text-lg font-bold text-[var(--rpg-ink)]">
                        {isZh ? selectedItem.name.zh : selectedItem.name.en}
                      </h2>
                      <div className="rpg-mono mt-0.5 text-xs font-semibold text-[var(--rpg-xp-text)]">
                        {isZh ? selectedItem.effectLabel.zh : selectedItem.effectLabel.en}
                      </div>
                    </div>
                  </div>

                  <p className="rpg-serif mt-3 text-sm leading-relaxed text-[var(--rpg-ink-secondary)]">
                    {isZh ? selectedItem.lore.zh : selectedItem.lore.en}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[var(--rpg-border)] pt-3.5">
                    {selectedItem.consumable ? (
                      <RpgButton
                        size="sm"
                        variant={selectedItem.consumable.hp ? "ruby" : "sapphire"}
                        disabled={selectedItem.qty <= 0}
                        onClick={() => consumeItem(selectedItem)}
                      >
                        <RpgIcon icon={FlaskConical} size="xs" />
                        <span>
                          {isZh
                            ? `饮用一瓶 (余 ${selectedItem.qty})`
                            : `Consume Flask (${selectedItem.qty} left)`}
                        </span>
                      </RpgButton>
                    ) : (
                      <RpgButton
                        size="sm"
                        variant={selectedItem.equipped ? "outline" : "gold"}
                        onClick={() => toggleEquip(selectedItem)}
                      >
                        <RpgIcon icon={Shield} size="xs" />
                        <span>
                          {selectedItem.equipped
                            ? isZh
                              ? "卸下装备"
                              : "Unequip Gear"
                            : isZh
                              ? "穿戴装备"
                              : "Equip Gear"}
                        </span>
                      </RpgButton>
                    )}
                  </div>
                </div>
              ) : (
                <p className="rpg-serif text-sm text-[var(--rpg-ink-muted)]">
                  {isZh
                    ? "请先在左侧行囊矩阵中选择一件道具。"
                    : "Select an occupied slot in the 4×4 pack to inspect its properties."}
                </p>
              )}
            </RpgFrame>

            {/* Character Attribute Sheet (STR / DEX / INT / WIS / CHA) */}
            <RpgFrame className="p-5">
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--rpg-border)] pb-3">
                <div>
                  <span className="rpg-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                    {isZh ? "角色属性卷" : "CHARACTER ATTRIBUTE SHEET"}
                  </span>
                  <h2 className="rpg-display mt-0.5 text-lg font-bold text-[var(--rpg-ink)]">
                    {isZh ? "瑟伦·维尔 · 8 级守灯骑士" : "Seren Vale · Lvl 8 Warden"}
                  </h2>
                </div>
                <RpgBadge tone="gold">
                  <span>
                    {equippedItems.length} {isZh ? "件已装备" : "EQUIPPED"}
                  </span>
                </RpgBadge>
              </div>

              <div className="mb-5 space-y-3">
                <RpgMeter kind="hp" label={isZh ? "生命" : "Vitality"} current={hp} max={120} />
                <RpgMeter kind="mp" label={isZh ? "法力" : "Arcana"} current={mp} max={80} />
                <RpgMeter kind="xp" label={isZh ? "历练" : "Chronicle"} current={xp} max={600} />
              </div>

              {/* STR / DEX / INT / WIS / CHA Attribute Matrix */}
              <div className="grid grid-cols-5 gap-2">
                {(
                  [
                    { key: "STR", zh: "力量", val: computedStats.str },
                    { key: "DEX", zh: "敏捷", val: computedStats.dex },
                    { key: "INT", zh: "智力", val: computedStats.int },
                    { key: "WIS", zh: "感知", val: computedStats.wis },
                    { key: "CHA", zh: "魅力", val: computedStats.cha },
                  ] as const
                ).map((stat) => (
                  <div
                    key={stat.key}
                    className="rpg-frame-inset flex min-w-0 flex-col items-center justify-center px-1 py-2.5 text-center"
                  >
                    <span className="rpg-mono text-[9px] font-semibold text-[var(--rpg-gold-text)]">
                      {stat.key}
                    </span>
                    <span className="rpg-display mt-0.5 text-lg leading-tight font-bold text-[var(--rpg-ink)]">
                      {stat.val}
                    </span>
                    <span className="rpg-mono mt-0.5 text-[10px] font-semibold text-[var(--rpg-xp-text)]">
                      {formatMod(stat.val)}
                    </span>
                    <span className="mt-0.5 text-[9px] text-[var(--rpg-ink-muted)]">
                      {isZh ? stat.zh : stat.key}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 border-t border-[var(--rpg-border-faint)] pt-3">
                <div className="rpg-mono mb-2 text-[10px] uppercase text-[var(--rpg-ink-muted)]">
                  {isZh ? "当前已穿戴装备" : "ACTIVE LOADOUT"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {equippedItems.length === 0 ? (
                    <span className="text-xs text-[var(--rpg-ink-muted)]">
                      {isZh ? "未穿戴任何装备" : "No gear currently equipped"}
                    </span>
                  ) : (
                    equippedItems.map((eq) => (
                      <RpgBadge key={eq.id} tone="muted">
                        <span>{isZh ? eq.name.zh : eq.name.en}</span>
                      </RpgBadge>
                    ))
                  )}
                </div>
              </div>
            </RpgFrame>
          </aside>
        </div>
      </div>
    </div>
  );
}
