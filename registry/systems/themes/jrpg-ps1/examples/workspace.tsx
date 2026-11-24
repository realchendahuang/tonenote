import {
  ArrowLeftRight,
  Flame,
  Gem,
  Heart,
  RotateCcw,
  Search,
  Shield,
  Sparkles,
  Swords,
  X,
} from "lucide-react";
import * as React from "react";
import {
  Ps1AtbBar,
  Ps1Badge,
  Ps1Button,
  Ps1Icon,
  Ps1Input,
  Ps1OrbSocket,
  Ps1PointerCursor,
  Ps1Tabs,
  Ps1Window,
  type Ps1Locale,
  type Ps1OrbElement,
  type Ps1WindowTint,
} from "../primitives";

type OrbCategory = "all" | "elemental" | "cure" | "support" | "aether";

interface AetherOrbItem {
  id: string;
  name: { zh: string; en: string };
  element: Exclude<Ps1OrbElement, "empty">;
  category: Exclude<OrbCategory, "all">;
  level: number;
  ap: string;
  atkBonus: number;
  magBonus: number;
  defBonus: number;
  desc: { zh: string; en: string };
}

const INITIAL_ORB_CATALOG: AetherOrbItem[] = [
  {
    id: "orb-flare",
    name: { zh: "炽焰 · FLARE", en: "Flare Orb" },
    element: "fire",
    category: "elemental",
    level: 3,
    ap: "4,200 / 6,000 AP",
    atkBonus: 14,
    magBonus: 18,
    defBonus: 0,
    desc: {
      zh: "赋予火焰咏唱，与辅助晶球联动时可攻击全体。",
      en: "Grants Fire spells; pairs with Support for All-Target blast.",
    },
  },
  {
    id: "orb-glacier",
    name: { zh: "冰河 · GLACIER", en: "Glacier Orb" },
    element: "ice",
    category: "elemental",
    level: 2,
    ap: "2,150 / 4,000 AP",
    atkBonus: 8,
    magBonus: 16,
    defBonus: 4,
    desc: {
      zh: "寒冰魔导晶球，削弱敌方装甲并附带减速。",
      en: "Frost conduit lowering enemy speed and brittle armor.",
    },
  },
  {
    id: "orb-bolt",
    name: { zh: "雷鸣 · VOLT", en: "Volt Orb" },
    element: "thunder",
    category: "elemental",
    level: 3,
    ap: "5,100 / 6,000 AP",
    atkBonus: 12,
    magBonus: 20,
    defBonus: 0,
    desc: {
      zh: "对机械单位造成双倍伤害的高压雷霆晶球。",
      en: "High-voltage lightning orb dealing 2× damage to constructs.",
    },
  },
  {
    id: "orb-restore",
    name: { zh: "愈合 · RESTORE", en: "Restore Orb" },
    element: "cure",
    category: "cure",
    level: 3,
    ap: "MASTER",
    atkBonus: 0,
    magBonus: 14,
    defBonus: 10,
    desc: {
      zh: "解锁回复术与再生光环，提升装备者精神抗性。",
      en: "Unlocks Cure II & Regen while boosting spirit ward.",
    },
  },
  {
    id: "orb-all",
    name: { zh: "全体化 · ALL-CAST", en: "All-Cast Link" },
    element: "support",
    category: "support",
    level: 2,
    ap: "1,800 / 3,500 AP",
    atkBonus: 4,
    magBonus: 8,
    defBonus: 8,
    desc: {
      zh: "置于金色联动槽中，使相邻元素或回复晶球变为全体效果。",
      en: "Place in a linked slot to expand the paired orb to all targets.",
    },
  },
  {
    id: "orb-drain",
    name: { zh: "以太吸取 · MP SIPHON", en: "MP Siphon Link" },
    element: "support",
    category: "support",
    level: 2,
    ap: "2,600 / 5,000 AP",
    atkBonus: 6,
    magBonus: 10,
    defBonus: 6,
    desc: {
      zh: "与相邻攻击晶球共鸣，将 12% 技能伤害转化为自身 MP。",
      en: "Resonates with linked attack orbs to recover 12% damage as MP.",
    },
  },
  {
    id: "orb-nova",
    name: { zh: "星穹召唤 · AETHER NOVA", en: "Aether Nova" },
    element: "aether",
    category: "aether",
    level: 4,
    ap: "8,900 / 10,000 AP",
    atkBonus: 16,
    magBonus: 28,
    defBonus: 6,
    desc: {
      zh: "高阶紫晶召唤石，释放跨越星界的无属性光束打击。",
      en: "Apex violet summon stone calling down astral non-elemental rays.",
    },
  },
  {
    id: "orb-barrier",
    name: { zh: "圣盾 · AEGIS CURE", en: "Aegis Ward" },
    element: "cure",
    category: "cure",
    level: 2,
    ap: "1,450 / 3,000 AP",
    atkBonus: 0,
    magBonus: 10,
    defBonus: 18,
    desc: {
      zh: "战斗开局自动生成以太护盾，物理减伤 25%。",
      en: "Projects an opening Aether Wall reducing physical damage by 25%.",
    },
  },
];

interface HeroLoadout {
  id: string;
  code: string;
  name: { zh: string; en: string };
  title: { zh: string; en: string };
  lv: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  baseAtk: number;
  baseMag: number;
  baseDef: number;
  row: "FRONT" | "BACK";
  weaponName: { zh: string; en: string };
  armorName: { zh: string; en: string };
  weaponSlots: (string | null)[];
  armorSlots: (string | null)[];
}

const INITIAL_HEROES: HeroLoadout[] = [
  {
    id: "kaelen",
    code: "KV",
    name: { zh: "凯伦", en: "Kaelen" },
    title: { zh: "苍穹剑士", en: "Aether Blade" },
    lv: 42,
    hp: 3420,
    maxHp: 3850,
    mp: 248,
    maxMp: 310,
    baseAtk: 148,
    baseMag: 96,
    baseDef: 112,
    row: "FRONT",
    weaponName: { zh: "钴蓝长刃 · Cobalt Edge", en: "Cobalt Edge" },
    armorName: { zh: "瓦尔基里臂甲 · Valkyrie Bracer", en: "Valkyrie Bracer" },
    weaponSlots: ["orb-flare", "orb-all", "orb-restore", null],
    armorSlots: ["orb-barrier", null, null, null],
  },
  {
    id: "lyra",
    code: "LS",
    name: { zh: "莱拉", en: "Lyra" },
    title: { zh: "星纹术士", en: "Astral Weaver" },
    lv: 41,
    hp: 2640,
    maxHp: 2820,
    mp: 465,
    maxMp: 520,
    baseAtk: 84,
    baseMag: 172,
    baseDef: 94,
    row: "BACK",
    weaponName: { zh: "星辉法杖 · Starlight Rod", en: "Starlight Rod" },
    armorName: { zh: "星丝法袍 · Silk Ward", en: "Silk Ward" },
    weaponSlots: ["orb-glacier", "orb-drain", "orb-nova", null],
    armorSlots: [null, null, null, null],
  },
  {
    id: "garrick",
    code: "GR",
    name: { zh: "加里克", en: "Garrick" },
    title: { zh: "机甲重盾", en: "Bastion Gunner" },
    lv: 43,
    hp: 4510,
    maxHp: 4900,
    mp: 142,
    maxMp: 190,
    baseAtk: 162,
    baseMag: 78,
    baseDef: 156,
    row: "FRONT",
    weaponName: { zh: "神盾臂炮 · Aegis Cannon", en: "Aegis Cannon" },
    armorName: { zh: "泰坦重甲 · Titan Plate", en: "Titan Plate" },
    weaponSlots: ["orb-bolt", null, null, null],
    armorSlots: [null, null, null, null],
  },
];

type SlotTarget = { gear: "weapon" | "armor"; index: number };

export default function JrpgPs1Workspace({ locale = "zh" }: { locale?: Ps1Locale }) {
  const isZh = locale === "zh";

  const [heroes, setHeroes] = React.useState<HeroLoadout[]>(INITIAL_HEROES);
  const [activeHeroId, setActiveHeroId] = React.useState<string>("kaelen");
  const [activeSlot, setActiveSlot] = React.useState<SlotTarget>({ gear: "weapon", index: 3 });
  const [categoryFilter, setCategoryFilter] = React.useState<OrbCategory>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [windowTint] = React.useState<Ps1WindowTint>("cobalt");
  const [statusNotice, setStatusNotice] = React.useState<string | null>(null);

  const orbById = React.useMemo(() => {
    const map = new Map<string, AetherOrbItem>();
    for (const item of INITIAL_ORB_CATALOG) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  const activeHero = heroes.find((h) => h.id === activeHeroId) ?? heroes[0];

  // Track which orbs are currently equipped across all party members
  const equippedOwner = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const hero of heroes) {
      for (const id of [...hero.weaponSlots, ...hero.armorSlots]) {
        if (id) map.set(id, hero.id);
      }
    }
    return map;
  }, [heroes]);

  // Compute live hero stats from base + equipped orbs
  const equippedIds = [...activeHero.weaponSlots, ...activeHero.armorSlots].filter(
    (id): id is string => id !== null
  );
  const totalAtk =
    activeHero.baseAtk + equippedIds.reduce((sum, id) => sum + (orbById.get(id)?.atkBonus ?? 0), 0);
  const totalMag =
    activeHero.baseMag + equippedIds.reduce((sum, id) => sum + (orbById.get(id)?.magBonus ?? 0), 0);
  const totalDef =
    activeHero.baseDef + equippedIds.reduce((sum, id) => sum + (orbById.get(id)?.defBonus ?? 0), 0);

  // Check if Linked Pair (slots 0 & 1 on weapon) has an active elemental + support synergy
  const link0Id = activeHero.weaponSlots[0];
  const link1Id = activeHero.weaponSlots[1];
  const link0 = link0Id ? orbById.get(link0Id) : undefined;
  const link1 = link1Id ? orbById.get(link1Id) : undefined;
  const hasLinkedSynergy =
    Boolean(link0 && link1) &&
    ((link0?.category === "support" && link1?.category !== "support") ||
      (link1?.category === "support" && link0?.category !== "support"));

  const toggleFormationRow = () => {
    setHeroes((prev) =>
      prev.map((h) =>
        h.id === activeHero.id ? { ...h, row: h.row === "FRONT" ? "BACK" : "FRONT" } : h
      )
    );
    setStatusNotice(
      isZh
        ? `${activeHero.name.zh} 已切换至${activeHero.row === "FRONT" ? "后排防御位" : "前排突击位"}。`
        : `${activeHero.name.en} moved to ${activeHero.row === "FRONT" ? "Back Row" : "Front Row"}.`
    );
  };

  const unsocketSlot = (gear: "weapon" | "armor", index: number) => {
    const currentId =
      gear === "weapon" ? activeHero.weaponSlots[index] : activeHero.armorSlots[index];
    setActiveSlot({ gear, index });
    if (!currentId) return;

    const orb = orbById.get(currentId);
    setHeroes((prev) =>
      prev.map((h) => {
        if (h.id !== activeHero.id) return h;
        const list = gear === "weapon" ? [...h.weaponSlots] : [...h.armorSlots];
        list[index] = null;
        return gear === "weapon" ? { ...h, weaponSlots: list } : { ...h, armorSlots: list };
      })
    );
    setStatusNotice(
      isZh
        ? `已卸下 ${orb?.name.zh ?? "晶球"}，插槽已空闲待嵌合。`
        : `Unsocketed ${orb?.name.en ?? "Orb"} back into Aether Vault.`
    );
  };

  const equipOrbIntoActiveSlot = (orb: AetherOrbItem) => {
    setHeroes((prev) =>
      prev.map((h) => {
        // First remove orb from any other hero/slot where it may be equipped
        const cleanWeapon = h.weaponSlots.map((id) => (id === orb.id ? null : id));
        const cleanArmor = h.armorSlots.map((id) => (id === orb.id ? null : id));

        if (h.id !== activeHero.id) {
          return { ...h, weaponSlots: cleanWeapon, armorSlots: cleanArmor };
        }

        if (activeSlot.gear === "weapon") {
          cleanWeapon[activeSlot.index] = orb.id;
        } else {
          cleanArmor[activeSlot.index] = orb.id;
        }
        return { ...h, weaponSlots: cleanWeapon, armorSlots: cleanArmor };
      })
    );
    setStatusNotice(
      isZh
        ? `已将 ${orb.name.zh} 嵌合至 ${activeHero.name.zh} 的${activeSlot.gear === "weapon" ? "武器" : "防具"}槽 #${activeSlot.index + 1}。`
        : `Socketed ${orb.name.en} into ${activeHero.name.en}'s ${activeSlot.gear} slot #${activeSlot.index + 1}.`
    );
  };

  const filteredOrbs = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INITIAL_ORB_CATALOG.filter((orb) => {
      if (categoryFilter !== "all" && orb.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        orb.name.zh.toLowerCase().includes(q) ||
        orb.name.en.toLowerCase().includes(q) ||
        orb.element.toLowerCase().includes(q) ||
        orb.desc.zh.toLowerCase().includes(q) ||
        orb.desc.en.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, searchQuery]);

  const resetFilters = () => {
    setCategoryFilter("all");
    setSearchQuery("");
  };

  return (
    <div className="ps1-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Workspace Header */}
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Ps1Badge tone="cobalt">
                <Ps1Icon icon={Gem} size="xs" />
                <span>ORB MATRIX · 晶球整备</span>
              </Ps1Badge>
              <Ps1Badge tone={hasLinkedSynergy ? "gold" : "muted"}>
                <Ps1Icon icon={Sparkles} size="xs" />
                <span>
                  {hasLinkedSynergy
                    ? isZh
                      ? "联动共鸣：已激活"
                      : "LINK SYNERGY: ACTIVE"
                    : isZh
                      ? "联动共鸣：待配对"
                      : "LINK SYNERGY: IDLE"}
                </span>
              </Ps1Badge>
            </div>
            <h1 className="ps1-display text-2xl font-bold sm:text-3xl">
              {isZh ? "队伍编成与以太晶球插槽矩阵" : "Party Formation & Aether Orb Slot Matrix"}
            </h1>
          </div>

          <Ps1Button size="sm" variant="outline" onClick={toggleFormationRow}>
            <Ps1Icon icon={ArrowLeftRight} size="xs" />
            <span>
              {activeHero.row === "FRONT"
                ? isZh
                  ? "当前前排 · 切换后排"
                  : "FRONT ROW · SWAP TO BACK"
                : isZh
                  ? "当前后排 · 切换前排"
                  : "BACK ROW · SWAP TO FRONT"}
            </span>
          </Ps1Button>
        </header>

        {/* Party Member Switcher Strip */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {heroes.map((hero) => {
            const active = hero.id === activeHero.id;
            const slotCount = [...hero.weaponSlots, ...hero.armorSlots].filter(Boolean).length;
            return (
              <button
                key={hero.id}
                type="button"
                onClick={() => {
                  setActiveHeroId(hero.id);
                  setActiveSlot({ gear: "weapon", index: 0 });
                }}
                className="min-w-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]"
              >
                <Ps1Window
                  variant={active ? "cobalt" : "panel"}
                  tint={windowTint}
                  className="h-full"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <Ps1PointerCursor active={active} />
                      <div className="min-w-0">
                        <div
                          className={[
                            "ps1-display truncate text-sm font-bold",
                            active
                              ? "ps1-text-shadow text-[var(--ps1-win-gold)]"
                              : "text-[var(--ps1-ink)]",
                          ].join(" ")}
                        >
                          {isZh ? hero.name.zh : hero.name.en} · LV {hero.lv}
                        </div>
                        <div
                          className={[
                            "ps1-mono truncate text-[11px]",
                            active
                              ? "text-[var(--ps1-win-ink-muted)]"
                              : "text-[var(--ps1-ink-muted)]",
                          ].join(" ")}
                        >
                          {isZh ? hero.title.zh : hero.title.en} · {hero.row}
                        </div>
                      </div>
                    </div>
                    <Ps1Badge tone={active ? "win" : "muted"}>{slotCount} / 8</Ps1Badge>
                  </div>
                </Ps1Window>
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Workspace: Left Equipment & Orb Sockets, Right Orb Inventory Vault */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Active Hero Stats & Linked Orb Slots */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <Ps1Window
              tint={windowTint}
              title={
                isZh
                  ? `${activeHero.name.zh} · 装备与晶球联动矩阵`
                  : `${activeHero.name.en.toUpperCase()} · GEAR & ORB SOCKETS`
              }
              badge={
                <Ps1Badge tone="win">
                  {activeHero.row === "FRONT"
                    ? isZh
                      ? "前排突击"
                      : "FRONT ROW"
                    : isZh
                      ? "后排支援"
                      : "BACK ROW"}
                </Ps1Badge>
              }
              scanlines
            >
              {/* HP/MP + Live Derived Combat Stats */}
              <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Ps1AtbBar
                  label="HP"
                  value={activeHero.hp}
                  max={activeHero.maxHp}
                  tone="hp"
                  readout={`${activeHero.hp} / ${activeHero.maxHp}`}
                  onCobalt
                />
                <Ps1AtbBar
                  label="MP"
                  value={activeHero.mp}
                  max={activeHero.maxMp}
                  tone="mp"
                  readout={`${activeHero.mp} / ${activeHero.maxMp}`}
                  onCobalt
                />
              </div>

              <div
                style={{ borderColor: "var(--ps1-win-rule)" }}
                className="mb-5 grid grid-cols-3 gap-2.5 border-y py-3"
              >
                {[
                  { label: "ATK", value: totalAtk, base: activeHero.baseAtk, icon: Swords },
                  { label: "MAG", value: totalMag, base: activeHero.baseMag, icon: Sparkles },
                  { label: "DEF", value: totalDef, base: activeHero.baseDef, icon: Shield },
                ].map((stat) => {
                  const diff = stat.value - stat.base;
                  return (
                    <div
                      key={stat.label}
                      className="min-w-0 rounded-[2px] bg-black/30 px-3 py-2 text-center"
                    >
                      <div className="ps1-mono inline-flex items-center gap-1 text-[10px] text-[var(--ps1-win-ink-muted)]">
                        <Ps1Icon icon={stat.icon} size="xs" />
                        <span>{stat.label}</span>
                      </div>
                      <div className="ps1-mono ps1-text-shadow mt-0.5 text-lg font-bold text-[var(--ps1-win-ink)]">
                        {stat.value}
                        {diff > 0 ? (
                          <span className="ml-1 text-xs text-[var(--ps1-win-hp)]">+{diff}</span>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* WEAPON 4-Slot Row (2 Linked Pairs!) */}
              <div className="mb-5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="ps1-display ps1-text-shadow text-xs font-bold text-[var(--ps1-win-gold)]">
                    {isZh ? "武器 · " : "WEAPON · "}
                    {isZh ? activeHero.weaponName.zh : activeHero.weaponName.en}
                  </span>
                  <span className="ps1-mono text-[10px] text-[var(--ps1-win-cyan)]">
                    {isZh ? "双联金桥插槽 (0-1 / 2-3)" : "DOUBLE LINKED PAIRS"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 rounded-[3px] border border-white/20 bg-black/35 p-3">
                  {/* Linked Pair 1 */}
                  <div className="flex items-center">
                    {[0, 1].map((idx) => {
                      const orbId = activeHero.weaponSlots[idx];
                      const orb = orbId ? orbById.get(orbId) : undefined;
                      const isSel = activeSlot.gear === "weapon" && activeSlot.index === idx;
                      return (
                        <Ps1OrbSocket
                          key={`w-${idx}`}
                          element={orb?.element ?? "empty"}
                          linked={idx === 0}
                          selected={isSel}
                          label={
                            orb ? (isZh ? orb.name.zh : orb.name.en) : `Weapon Slot ${idx + 1}`
                          }
                          onClick={() => unsocketSlot("weapon", idx)}
                        />
                      );
                    })}
                  </div>

                  {/* Linked Pair 2 */}
                  <div className="flex items-center">
                    {[2, 3].map((idx) => {
                      const orbId = activeHero.weaponSlots[idx];
                      const orb = orbId ? orbById.get(orbId) : undefined;
                      const isSel = activeSlot.gear === "weapon" && activeSlot.index === idx;
                      return (
                        <Ps1OrbSocket
                          key={`w-${idx}`}
                          element={orb?.element ?? "empty"}
                          linked={idx === 2}
                          selected={isSel}
                          label={
                            orb ? (isZh ? orb.name.zh : orb.name.en) : `Weapon Slot ${idx + 1}`
                          }
                          onClick={() => unsocketSlot("weapon", idx)}
                        />
                      );
                    })}
                  </div>

                  <span className="ps1-mono ml-auto text-[11px] text-[var(--ps1-win-ink-muted)]">
                    {isZh
                      ? "点击已嵌槽卸下 · 点击空槽选中"
                      : "Click filled to remove · empty to target"}
                  </span>
                </div>
              </div>

              {/* ARMOR 4-Slot Row (1 Linked Pair + 2 Single) */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="ps1-display ps1-text-shadow text-xs font-bold text-[var(--ps1-win-gold)]">
                    {isZh ? "防具 · " : "ARMOR · "}
                    {isZh ? activeHero.armorName.zh : activeHero.armorName.en}
                  </span>
                  <span className="ps1-mono text-[10px] text-[var(--ps1-win-ink-muted)]">
                    {isZh ? "1 组联桥 + 2 独立槽" : "1 LINKED PAIR + 2 SINGLE"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 rounded-[3px] border border-white/20 bg-black/35 p-3">
                  <div className="flex items-center">
                    {[0, 1].map((idx) => {
                      const orbId = activeHero.armorSlots[idx];
                      const orb = orbId ? orbById.get(orbId) : undefined;
                      const isSel = activeSlot.gear === "armor" && activeSlot.index === idx;
                      return (
                        <Ps1OrbSocket
                          key={`a-${idx}`}
                          element={orb?.element ?? "empty"}
                          linked={idx === 0}
                          selected={isSel}
                          label={orb ? (isZh ? orb.name.zh : orb.name.en) : `Armor Slot ${idx + 1}`}
                          onClick={() => unsocketSlot("armor", idx)}
                        />
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2.5">
                    {[2, 3].map((idx) => {
                      const orbId = activeHero.armorSlots[idx];
                      const orb = orbId ? orbById.get(orbId) : undefined;
                      const isSel = activeSlot.gear === "armor" && activeSlot.index === idx;
                      return (
                        <Ps1OrbSocket
                          key={`a-${idx}`}
                          element={orb?.element ?? "empty"}
                          selected={isSel}
                          label={orb ? (isZh ? orb.name.zh : orb.name.en) : `Armor Slot ${idx + 1}`}
                          onClick={() => unsocketSlot("armor", idx)}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Active Target Slot Status Bar */}
              <div
                style={{ borderColor: "var(--ps1-win-rule)" }}
                className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs"
              >
                <span className="ps1-mono text-[var(--ps1-win-cyan)]">
                  {isZh
                    ? `目标插槽：${activeSlot.gear === "weapon" ? "武器" : "防具"} #${activeSlot.index + 1}`
                    : `TARGET SLOT: ${activeSlot.gear.toUpperCase()} #${activeSlot.index + 1}`}
                </span>
                <span className="text-[var(--ps1-win-ink-secondary)]">
                  {statusNotice ??
                    (isZh
                      ? "从右侧晶球库点击任意以太晶球即可嵌合。"
                      : "Select any Aether Orb from the vault to socket it.")}
                </span>
              </div>
            </Ps1Window>
          </div>

          {/* Right Column: Filterable Aether Orb Vault + Empty State Recovery */}
          <div className="min-w-0 lg:col-span-5">
            <Ps1Window
              variant="panel"
              title={isZh ? "AETHER ORB VAULT · 晶球仓库" : "AETHER ORB VAULT"}
              badge={
                <Ps1Badge tone="cyan">
                  {filteredOrbs.length} / {INITIAL_ORB_CATALOG.length}
                </Ps1Badge>
              }
              className="h-full"
            >
              <div className="space-y-4">
                <div className="relative">
                  <Ps1Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isZh
                        ? "搜索晶球名称或元素（如 Flare / 冰河）..."
                        : "Filter orbs (e.g. Flare, Cure, Nova)..."
                    }
                    aria-label={isZh ? "搜索以太晶球" : "Filter Aether Orbs"}
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label={isZh ? "清除搜索" : "Clear filter"}
                      className="absolute top-2.5 right-2.5 cursor-pointer p-1 text-[var(--ps1-ink-muted)] hover:text-[var(--ps1-ink)]"
                    >
                      <Ps1Icon icon={X} size="xs" />
                    </button>
                  ) : null}
                </div>

                <Ps1Tabs<OrbCategory>
                  value={categoryFilter}
                  onChange={setCategoryFilter}
                  options={[
                    { value: "all", label: isZh ? "全部" : "ALL" },
                    { value: "elemental", label: isZh ? "元素" : "ELEM" },
                    { value: "cure", label: isZh ? "回复" : "CURE" },
                    { value: "support", label: isZh ? "辅助" : "LINK" },
                    { value: "aether", label: isZh ? "召唤" : "SUMMON" },
                  ]}
                />

                {/* Empty-State Recovery Panel */}
                {filteredOrbs.length === 0 ? (
                  <div
                    style={{
                      borderColor: "var(--ps1-rule-strong)",
                      backgroundColor: "var(--ps1-bg-surface)",
                    }}
                    className="rounded-[3px] border-2 border-dashed p-6 text-center"
                  >
                    <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[var(--ps1-rule-strong)] bg-[var(--ps1-bg-elevated)] text-[var(--ps1-cyan-text)]">
                      <Ps1Icon icon={Search} size="md" />
                    </div>
                    <h3 className="ps1-display text-sm font-bold text-[var(--ps1-ink)]">
                      {isZh ? "晶球仓库中无匹配项" : "NO MATCHING AETHER ORBS"}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ps1-ink-muted)]">
                      {isZh
                        ? "当前筛选条件或关键词未命中任何已收集晶球，请清除筛选条件以恢复完整仓库列表。"
                        : "Your active search query or category filter matched zero orbs. Reset filters to inspect the full Solarius vault."}
                    </p>
                    <div className="mt-4">
                      <Ps1Button size="sm" variant="cyan" onClick={resetFilters}>
                        <Ps1Icon icon={RotateCcw} size="xs" />
                        <span>{isZh ? "重置筛选并恢复晶球库" : "RESET VAULT FILTERS"}</span>
                      </Ps1Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {filteredOrbs.map((orb) => {
                      const ownerId = equippedOwner.get(orb.id);
                      const ownerHero = ownerId ? heroes.find((h) => h.id === ownerId) : undefined;
                      const isOnCurrent = ownerId === activeHero.id;

                      return (
                        <button
                          key={orb.id}
                          type="button"
                          onClick={() => equipOrbIntoActiveSlot(orb)}
                          style={{
                            borderColor: isOnCurrent ? "var(--ps1-accent)" : "var(--ps1-rule)",
                            backgroundColor: isOnCurrent
                              ? "var(--ps1-accent-soft)"
                              : "var(--ps1-bg-surface)",
                          }}
                          className="ps1-transition flex w-full min-w-0 cursor-pointer items-start gap-3 rounded-[3px] border-2 p-3 text-left hover:border-[var(--ps1-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]"
                        >
                          <div className="pt-0.5">
                            <Ps1OrbSocket element={orb.element} size="sm" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-1.5">
                              <span className="ps1-display truncate text-xs font-bold text-[var(--ps1-ink)]">
                                {isZh ? orb.name.zh : orb.name.en}
                              </span>
                              <span className="ps1-mono text-[10px] font-semibold text-[var(--ps1-cyan-text)]">
                                LV {orb.level} · {orb.ap}
                              </span>
                            </div>

                            <p className="mt-1 text-xs leading-snug text-[var(--ps1-ink-secondary)]">
                              {isZh ? orb.desc.zh : orb.desc.en}
                            </p>

                            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                              <span className="ps1-mono font-semibold text-[var(--ps1-ink-muted)]">
                                {orb.atkBonus > 0 ? `ATK+${orb.atkBonus} ` : ""}
                                {orb.magBonus > 0 ? `MAG+${orb.magBonus} ` : ""}
                                {orb.defBonus > 0 ? `DEF+${orb.defBonus}` : ""}
                              </span>
                              {ownerHero ? (
                                <Ps1Badge tone={isOnCurrent ? "cyan" : "gold"}>
                                  <Ps1Icon
                                    icon={orb.category === "cure" ? Heart : Flame}
                                    size="xs"
                                  />
                                  <span>
                                    {isZh
                                      ? `装备中：${ownerHero.name.zh}`
                                      : `EQUIPPED: ${ownerHero.name.en}`}
                                  </span>
                                </Ps1Badge>
                              ) : (
                                <span className="ps1-mono font-semibold text-[var(--ps1-gold-text)]">
                                  {isZh ? "+ 嵌合至目标槽" : "+ EQUIP TO SLOT"}
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </Ps1Window>
          </div>
        </div>
      </div>
    </div>
  );
}
