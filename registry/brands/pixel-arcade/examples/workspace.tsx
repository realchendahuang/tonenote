import * as React from "react";
import { CheckSquare, Heart, Shield, Sparkles, Square, Swords } from "lucide-react";
import {
  PxlBadge,
  PxlButton,
  PxlCartridgeBar,
  PxlCursor,
  PxlFrame,
  PxlHeartRow,
  PxlSegmentBar,
  PxlShell,
  PxlSprite,
  type PxlCartridge,
  type PxlLocale,
  type PxlSpriteKind,
} from "../primitives";

interface InventoryItem {
  id: string;
  sprite: PxlSpriteKind;
  nameZh: string;
  nameEn: string;
  kind: "weapon" | "armor" | "consumable" | "key";
  statZh: string;
  statEn: string;
  descZh: string;
  descEn: string;
  atkBonus?: number;
  defBonus?: number;
  healHp?: number;
  healMp?: number;
  qty: number;
}

const INITIAL_ITEMS: InventoryItem[] = [
  {
    id: "star-blade",
    sprite: "sword",
    nameZh: "星辰像素剑",
    nameEn: "STAR BLADE",
    kind: "weapon",
    statZh: "ATK +18",
    statEn: "ATK +18",
    descZh: "以高纯度卡带硅晶锻造，普通挥斩附加离散电光伤害。",
    descEn: "Forged from crystal ROM shards; strikes crackle with 8-bit arcs.",
    atkBonus: 18,
    qty: 1,
  },
  {
    id: "aegis-shield",
    sprite: "shield",
    nameZh: "像素钢盾",
    nameEn: "PIXEL BUCKLE",
    kind: "armor",
    statZh: "DEF +14",
    statEn: "DEF +14",
    descZh: "双层阶梯像素边框盾牌，格挡远程弹幕消耗减半。",
    descEn: "Double-stepped iron buckler that halves ranged projectile knockback.",
    defBonus: 14,
    qty: 1,
  },
  {
    id: "elixir",
    sprite: "potion",
    nameZh: "翡翠星辰药水",
    nameEn: "STAR ELIXIR",
    kind: "consumable",
    statZh: "HP +4 / MP +30",
    statEn: "HP +4 / MP +30",
    descZh: "饮用后立刻恢复 2 颗完整像素红心与 30 点魔力槽。",
    descEn: "Instantly restores 2 full pixel hearts and 30 MP segments.",
    healHp: 4,
    healMp: 30,
    qty: 3,
  },
  {
    id: "vault-key",
    sprite: "key",
    nameZh: "钟楼金钥匙",
    nameEn: "TOWER KEY",
    kind: "key",
    statZh: "剧情关键道具",
    statEn: "KEY ITEM",
    descZh: "开启第 4 关像素钟楼顶层密室的古董黄铜钥匙。",
    descEn: "Unlocks the sealed clocktower chamber on World 4-4.",
    qty: 1,
  },
  {
    id: "warp-gem",
    sprite: "gem",
    nameZh: "折跃蓝晶",
    nameEn: "WARP GEM",
    kind: "consumable",
    statZh: "MP +50",
    statEn: "MP +50",
    descZh: "瞬间充能 50 点魔力值，可在地牢中直接传回旅店。",
    descEn: "Surges +50 MP and opens an instant escape portal back to town.",
    healMp: 50,
    qty: 2,
  },
  {
    id: "lucky-coin",
    sprite: "coin",
    nameZh: "街机幸运币",
    nameEn: "LUCKY COIN",
    kind: "key",
    statZh: "掉落率 +20%",
    statEn: "LOOT +20%",
    descZh: "放入背包即可提升宝箱掉落稀有素材的几率。",
    descEn: "Passive charm raising treasure drop odds inside boss rooms.",
    qty: 4,
  },
  {
    id: "rom-seal",
    sprite: "cartridge",
    nameZh: "绿光芯片圣印",
    nameEn: "DMG SEAL",
    kind: "key",
    statZh: "圣印 3 / 4",
    statEn: "SEAL 3 / 4",
    descZh: "散发 1989 年四阶橄榄绿微光的古老卡带核心碎片。",
    descEn: "An ancient olive-glowing cartridge core needed to unlock the citadel.",
    qty: 1,
  },
  {
    id: "arena-cup",
    sprite: "trophy",
    nameZh: "铁匠试炼杯",
    nameEn: "ARENA CUP",
    kind: "armor",
    statZh: "DEF +8",
    statEn: "DEF +8",
    descZh: "竞技场连胜奖励，佩戴后提供额外护甲抗性。",
    descEn: "Earned in the pixel arena; grants steady defense bonus when equipped.",
    defBonus: 8,
    qty: 1,
  },
];

export default function PixelArcadeWorkspaceExample({
  locale = "zh",
}: {
  locale?: PxlLocale;
}) {
  const isZh = locale === "zh";
  const [cartridge, setCartridge] = React.useState<PxlCartridge>("auto");
  const [dotGrid, setDotGrid] = React.useState(true);

  const [hp, setHp] = React.useState(6);
  const [mp, setMp] = React.useState(50);
  const [xp, setXp] = React.useState(70);
  const [gold, setGold] = React.useState(1280);

  const [items, setItems] = React.useState<InventoryItem[]>(INITIAL_ITEMS);
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_ITEMS[0].id);
  const [equippedWeapon, setEquippedWeapon] = React.useState("star-blade");
  const [equippedArmor, setEquippedArmor] = React.useState("aegis-shield");
  const [statusNote, setStatusNote] = React.useState(
    isZh ? "选择背包格子可即时装备或使用道具。" : "Select any slot to inspect, equip, or consume."
  );

  const [quests, setQuests] = React.useState([
    {
      id: "q1",
      done: true,
      titleZh: "修复南门 8-Bit 传送石碑",
      titleEn: "Repair South Gate 8-Bit Warp Obelisk",
      reward: "+120 XP",
    },
    {
      id: "q2",
      done: false,
      titleZh: "收集第 4 枚卡带芯片圣印",
      titleEn: "Recover the 4th Cartridge ROM Seal",
      reward: "+250 XP",
    },
    {
      id: "q3",
      done: false,
      titleZh: "与钟楼像素铁匠对话升级护盾",
      titleEn: "Visit Forge Bot to temper Pixel Buckle",
      reward: "+90 G",
    },
  ]);

  const selectedItem = items.find((i) => i.id === selectedId) ?? items[0];
  const weaponBonus =
    items.find((i) => i.id === equippedWeapon)?.atkBonus ?? 0;
  const armorBonus = items.find((i) => i.id === equippedArmor)?.defBonus ?? 0;

  const handleAction = (item: InventoryItem) => {
    if (item.kind === "weapon") {
      setEquippedWeapon(item.id);
      setStatusNote(
        isZh
          ? `已装备武器：${item.nameZh} (${item.statZh})`
          : `EQUIPPED WEAPON: ${item.nameEn} (${item.statEn})`
      );
      return;
    }
    if (item.kind === "armor") {
      setEquippedArmor(item.id);
      setStatusNote(
        isZh
          ? `已装备防具：${item.nameZh} (${item.statZh})`
          : `EQUIPPED ARMOR: ${item.nameEn} (${item.statEn})`
      );
      return;
    }
    if (item.kind === "consumable" && item.qty > 0) {
      if (item.healHp) setHp((v) => Math.min(10, v + item.healHp!));
      if (item.healMp) setMp((v) => Math.min(100, v + item.healMp!));
      setItems((prev) =>
        prev.map((it) =>
          it.id === item.id ? { ...it, qty: Math.max(0, it.qty - 1) } : it
        )
      );
      setStatusNote(
        isZh
          ? `使用了 ${item.nameZh}！状态已恢复。`
          : `USED ${item.nameEn}! PARTY VITALS RESTORED.`
      );
      return;
    }
    setStatusNote(
      isZh
        ? `${item.nameZh} 为任务关键道具，将在剧情节点自动触发。`
        : `${item.nameEn} is a quest key item triggered automatically.`
    );
  };

  return (
    <PxlShell cartridge={cartridge} dotGrid={dotGrid}>
      <PxlCartridgeBar
        cartridge={cartridge}
        onCartridgeChange={setCartridge}
        dotGrid={dotGrid}
        onDotGridToggle={() => setDotGrid((v) => !v)}
        locale={locale}
        romTitle={
          isZh
            ? "QUEST HUB // 8-BIT 背包与冒险状态板"
            : "QUEST HUB // 8-BIT INVENTORY & PARTY HUD"
        }
      />

      <div className="mx-auto max-w-[1280px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Party Hero Status HUD */}
        <PxlFrame
          variant="dialog"
          title={isZh ? "勇者状态栏 // PARTY STATUS" : "HERO STATUS // LV.24 KNIGHT"}
          rightSlot={
            <div className="flex flex-wrap items-center gap-2">
              <PxlBadge tone="gold">
                <PxlSprite kind="coin" size={14} />
                <span>{gold} G</span>
              </PxlBadge>
              <PxlButton
                size="sm"
                variant="green"
                onClick={() => {
                  setHp(10);
                  setMp(100);
                  setGold((g) => Math.max(0, g - 20));
                  setStatusNote(
                    isZh
                      ? "在像素旅店休息完毕（-20G），HP/MP 全满！"
                      : "RESTED AT PIXEL INN (-20G): HP & MP MAXED!"
                  );
                }}
              >
                <Heart size={12} strokeWidth={2} />
                <span>{isZh ? "旅店满血 (-20G)" : "REST INN (-20G)"}</span>
              </PxlButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
            <div className="flex min-w-0 items-center gap-3 md:col-span-4">
              <div
                style={{
                  backgroundColor: "var(--pxl-bg)",
                  borderColor: "var(--pxl-border)",
                }}
                className="shrink-0 border-4 p-2.5"
              >
                <PxlSprite kind="hero" size={44} className="pxl-bob" />
              </div>
              <div className="min-w-0 space-y-1.5">
                <div className="pxl-display text-xs font-bold uppercase text-[var(--pxl-ink)]">
                  {isZh ? "勇者 KAI" : "HERO KAI"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <PxlBadge tone="red">
                    <Swords size={11} strokeWidth={2} />
                    <span>ATK {24 + weaponBonus}</span>
                  </PxlBadge>
                  <PxlBadge tone="blue">
                    <Shield size={11} strokeWidth={2} />
                    <span>DEF {12 + armorBonus}</span>
                  </PxlBadge>
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-3 md:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="pxl-ui text-xs font-bold uppercase text-[var(--pxl-red-text)]">
                    HP
                  </span>
                  <PxlHeartRow current={hp} max={10} size={20} />
                </div>
                <span className="pxl-ui text-xs font-bold text-[var(--pxl-ink)]">
                  {hp} / 10
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="min-w-0">
                  <PxlSegmentBar label="MP" value={mp} max={100} tone="blue" />
                </div>
                <div className="min-w-0">
                  <PxlSegmentBar label="XP" value={xp} max={100} tone="green" />
                </div>
              </div>
            </div>
          </div>
        </PxlFrame>

        {/* Main Workspace Split: 8-Bit Quest Inventory Grid (7) + Inspector & Quests (5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 8-Bit Quest Inventory Grid */}
          <PxlFrame
            title={isZh ? "8-BIT 道具背包网格" : "8-BIT QUEST INVENTORY GRID"}
            rightSlot={
              <PxlBadge tone="neutral">
                <span>{items.length} / 12 SLOTS</span>
              </PxlBadge>
            }
            className="lg:col-span-7"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {items.map((item) => {
                  const active = item.id === selectedItem.id;
                  const equipped =
                    item.id === equippedWeapon || item.id === equippedArmor;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      style={{
                        backgroundColor: active
                          ? "var(--pxl-surface-alt)"
                          : "var(--pxl-bg)",
                        color: "var(--pxl-ink)",
                      }}
                      className="pxl-slot flex min-w-0 cursor-pointer flex-col items-center gap-2 p-3 text-center"
                    >
                      <div className="flex w-full items-center justify-between text-[10px]">
                        <PxlCursor active={active} />
                        <span className="pxl-ui font-bold text-[var(--pxl-gold-text)]">
                          {equipped ? "EQ" : `x${item.qty}`}
                        </span>
                      </div>
                      <PxlSprite kind={item.sprite} size={30} />
                      <div className="pxl-ui w-full truncate text-[11px] font-bold uppercase">
                        {isZh ? item.nameZh : item.nameEn}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Action Status Ribbon */}
              <div
                style={{
                  backgroundColor: "var(--pxl-bg)",
                  borderColor: "var(--pxl-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-2 px-3 py-2 text-xs"
              >
                <span className="pxl-ui text-[var(--pxl-green-text)]">
                  ▶ {statusNote}
                </span>
              </div>
            </div>
          </PxlFrame>

          {/* Right Column: Selected Item Inspector + Active Quest List */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <PxlFrame
              title={isZh ? "道具检视器" : "ITEM INSPECTOR"}
              rightSlot={
                <PxlBadge tone="gold">
                  <span>{isZh ? selectedItem.statZh : selectedItem.statEn}</span>
                </PxlBadge>
              }
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div
                    style={{
                      backgroundColor: "var(--pxl-bg)",
                      borderColor: "var(--pxl-border)",
                    }}
                    className="shrink-0 border-4 p-2.5"
                  >
                    <PxlSprite kind={selectedItem.sprite} size={36} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="pxl-display text-xs font-bold uppercase text-[var(--pxl-ink)]">
                      {isZh ? selectedItem.nameZh : selectedItem.nameEn}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--pxl-ink-secondary)]">
                      {isZh ? selectedItem.descZh : selectedItem.descEn}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <PxlButton
                    size="sm"
                    variant={
                      selectedItem.kind === "consumable" ? "green" : "gold"
                    }
                    onClick={() => handleAction(selectedItem)}
                    disabled={
                      selectedItem.kind === "consumable" &&
                      selectedItem.qty <= 0
                    }
                  >
                    <Sparkles size={12} strokeWidth={2} />
                    <span>
                      {selectedItem.kind === "consumable"
                        ? isZh
                          ? `使用 (剩 ${selectedItem.qty})`
                          : `USE (${selectedItem.qty} LEFT)`
                        : selectedItem.kind === "key"
                          ? isZh
                            ? "检视圣印"
                            : "INSPECT KEY"
                          : isZh
                            ? "立即装备"
                            : "EQUIP ITEM"}
                    </span>
                  </PxlButton>
                </div>
              </div>
            </PxlFrame>

            <PxlFrame title={isZh ? "支线任务清单" : "ACTIVE QUEST LOG"}>
              <div className="space-y-2">
                {quests.map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setQuests((prev) =>
                        prev.map((item) =>
                          item.id === q.id
                            ? { ...item, done: !item.done }
                            : item
                        )
                      );
                      if (!q.done) setXp((v) => Math.min(100, v + 15));
                    }}
                    style={{
                      backgroundColor: "var(--pxl-bg)",
                      borderColor: q.done
                        ? "var(--pxl-green)"
                        : "var(--pxl-border-muted)",
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 border-2 px-3 py-2 text-left text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      {q.done ? (
                        <CheckSquare
                          size={15}
                          strokeWidth={2}
                          style={{ color: "var(--pxl-green-text)" }}
                          className="shrink-0"
                        />
                      ) : (
                        <Square
                          size={15}
                          strokeWidth={2}
                          className="shrink-0 text-[var(--pxl-ink-muted)]"
                        />
                      )}
                      <span
                        className={`min-w-0 truncate ${
                          q.done
                            ? "line-through opacity-75"
                            : "font-bold text-[var(--pxl-ink)]"
                        }`}
                      >
                        {isZh ? q.titleZh : q.titleEn}
                      </span>
                    </div>
                    <span className="pxl-ui shrink-0 text-[10px] font-bold text-[var(--pxl-gold-text)]">
                      {q.reward}
                    </span>
                  </button>
                ))}
              </div>
            </PxlFrame>
          </div>
        </div>
      </div>
    </PxlShell>
  );
}
