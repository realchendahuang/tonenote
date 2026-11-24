import { Crosshair, RotateCcw, Shield, Target, Terminal } from "lucide-react";
import * as React from "react";
import {
  VguiBadge,
  VguiButton,
  VguiDialog,
  VguiIcon,
  VguiInput,
  VguiProgressMeter,
  VguiWell,
  type VguiLocale,
} from "../primitives";

type GearCategory = "handguns" | "smgs" | "rifles" | "armor";

interface GearItem {
  id: string;
  keyBind: string;
  category: GearCategory;
  name: string;
  alias: string;
  price: number;
  caliber: string;
  damage: number;
  accuracy: number;
  fireRate: number;
  mobility: number;
  summary: { zh: string; en: string };
}

const GEAR_CATALOG: GearItem[] = [
  {
    id: "p22",
    keyBind: "1-2",
    category: "handguns",
    name: "K-45 Tactical Pistol",
    alias: "k45",
    price: 500,
    caliber: ".45 ACP · 12/100",
    damage: 46,
    accuracy: 82,
    fireRate: 64,
    mobility: 94,
    summary: {
      zh: "高精度静音副手配枪，适合手枪局中远距离精准点射。",
      en: "High-precision sidearm calibrated for accurate pistol-round tap firing.",
    },
  },
  {
    id: "hc50",
    keyBind: "1-4",
    category: "handguns",
    name: "Nighthawk .50 Sidearm",
    alias: "nh50",
    price: 650,
    caliber: ".50 AE · 7/35",
    damage: 78,
    accuracy: 74,
    fireRate: 44,
    mobility: 88,
    summary: {
      zh: "高穿透大口径副武器，经济局翻盘核心火力点。",
      en: "High-penetration heavy sidearm engineered for eco-round turnarounds.",
    },
  },
  {
    id: "mp5t",
    keyBind: "3-1",
    category: "smgs",
    name: "KM-9 Submachine Gun",
    alias: "km9",
    price: 1500,
    caliber: "9mm · 30/120",
    damage: 42,
    accuracy: 70,
    fireRate: 88,
    mobility: 90,
    summary: {
      zh: "机动均衡的近战冲锋枪，行进射击弹道稳定易控。",
      en: "Balanced close-quarters SMG with steady running burst control.",
    },
  },
  {
    id: "k47",
    keyBind: "4-2",
    category: "rifles",
    name: "CV-47 Assault Carbine",
    alias: "cv47",
    price: 2500,
    caliber: "7.62mm · 30/90",
    damage: 86,
    accuracy: 76,
    fireRate: 72,
    mobility: 76,
    summary: {
      zh: "经典高伤害突击步枪，首发射击穿透力强劲，需配合短点射压枪。",
      en: "Iconic high-impact rifle with decisive first-shot lethality and controlled burst cadence.",
    },
  },
  {
    id: "m4t",
    keyBind: "4-3",
    category: "rifles",
    name: "M4-Tac Carbine",
    alias: "m4tac",
    price: 3100,
    caliber: "5.56mm · 30/90",
    damage: 76,
    accuracy: 86,
    fireRate: 80,
    mobility: 80,
    summary: {
      zh: "防守主力步枪，附带可拆卸消音管，中距离连发弹道集中。",
      en: "Primary defender rifle with tight mid-range recoil recovery and tactical suppressor.",
    },
  },
  {
    id: "awm",
    keyBind: "4-6",
    category: "rifles",
    name: "Magnum-338 Precision Rifle",
    alias: "mag338",
    price: 4750,
    caliber: ".338 Lapua · 10/30",
    damage: 98,
    accuracy: 96,
    fireRate: 24,
    mobility: 58,
    summary: {
      zh: "双倍率光学瞄具重型狙击步枪，负责中路与长廊架点封锁。",
      en: "Dual-zoom heavy bolt-action platform built to lock down long sightlines.",
    },
  },
  {
    id: "vest",
    keyBind: "6-2",
    category: "armor",
    name: "Kevlar Vest + Helmet",
    alias: "vesthelm",
    price: 1000,
    caliber: "ARMOR 100 · CLASS III",
    damage: 0,
    accuracy: 100,
    fireRate: 0,
    mobility: 100,
    summary: {
      zh: "全套防弹背心与战术头盔，大幅降低穿甲伤害与受击抖动。",
      en: "Full torso armor and helmet package preventing aimpunch and head-grazing.",
    },
  },
  {
    id: "kit",
    keyBind: "6-6",
    category: "armor",
    name: "Defusal & Utility Kit",
    alias: "defuser",
    price: 600,
    caliber: "DEFUSE 5s + 2x FLASH + SMOKE",
    damage: 0,
    accuracy: 100,
    fireRate: 0,
    mobility: 100,
    summary: {
      zh: "拆弹钳与烟雾/闪光战术投掷套装，将拆解时间减半至 5 秒。",
      en: "Defuse pliers plus smoke and flash utility bundle cutting defuse time to 5s.",
    },
  },
];

export default function Cs16VguiContentOrChat({ locale = "zh" }: { locale?: VguiLocale }) {
  const isZh = locale === "zh";
  const [category, setCategory] = React.useState<GearCategory>("rifles");
  const [selectedId, setSelectedId] = React.useState("m4t");
  const [cash, setCash] = React.useState(16000);
  const [equipped, setEquipped] = React.useState<string[]>(["K-45 Tactical Pistol"]);
  const [consoleInput, setConsoleInput] = React.useState("");
  const [consoleLines, setConsoleLines] = React.useState<string[]>([
    "] LAN-OPS 1.6 Developer Console (~) Ready",
    "] cl_updaterate 101 · cl_cmdrate 101 · ex_interp 0.01",
    "] Round started. Buyzone active — Budget: $16,000",
  ]);

  const catItems = GEAR_CATALOG.filter((g) => g.category === category);
  const activeItem = catItems.find((g) => g.id === selectedId) ?? catItems[0] ?? GEAR_CATALOG[0];

  const pushLog = (line: string) => {
    setConsoleLines((prev) => [...prev.slice(-7), line]);
  };

  const buyItem = (item: GearItem) => {
    if (cash < item.price) {
      pushLog(
        `] ERROR: Insufficient funds for ${item.name} ($${item.price.toLocaleString()} required).`
      );
      return;
    }
    setCash((prev) => prev - item.price);
    setEquipped((prev) => (prev.includes(item.name) ? prev : [...prev, item.name]));
    pushLog(`] buy ${item.alias} -> Equipped ${item.name} (-$${item.price.toLocaleString()})`);
  };

  const resetRound = () => {
    setCash(16000);
    setEquipped(["K-45 Tactical Pistol"]);
    pushLog("] sv_restartround 1 -> Budget restored to $16,000.");
  };

  const runConsoleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = consoleInput.trim();
    if (!cmd) return;
    if (cmd.toLowerCase() === "clear") {
      setConsoleLines(["] Console buffer cleared."]);
    } else if (cmd.toLowerCase().startsWith("status")) {
      pushLog(
        `] # status -> map: de_foundry | cash: $${cash.toLocaleString()} | items: ${equipped.length}`
      );
    } else if (cmd.toLowerCase().startsWith("rebuy")) {
      buyItem(activeItem);
    } else {
      pushLog(`] ${cmd} -> OK (applied to LAN-OPS 1.6 client)`);
    }
    setConsoleInput("");
  };

  return (
    <div className="vgu-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
        <VguiDialog
          title={isZh ? "战术装备采购菜单 · BUY MENU (B)" : "TACTICAL GEAR LOADOUT · BUY MENU (B)"}
          statusRight={`$${cash.toLocaleString()}`}
        >
          <div className="space-y-4">
            {/* Top Budget & Equipped Strip */}
            <VguiWell
              deep
              className="flex flex-wrap items-center justify-between gap-3 p-3 text-xs"
            >
              <div className="flex flex-wrap items-center gap-2">
                <VguiBadge tone="green">
                  <span>
                    {isZh ? "可用资金" : "BUDGET"}: ${cash.toLocaleString()}
                  </span>
                </VguiBadge>
                <span className="vgu-mono text-[11px] text-[var(--vgu-ink-muted)]">
                  {isZh ? "已装备" : "EQUIPPED"} ({equipped.length}): {equipped.join(" · ")}
                </span>
              </div>
              <VguiButton size="sm" variant="default" onClick={resetRound}>
                <VguiIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置 $16,000" : "Reset $16,000"}</span>
              </VguiButton>
            </VguiWell>

            {/* 3-Column VGUI Buy Menu Layout */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Column 1: Numbered Categories */}
              <div className="space-y-2 lg:col-span-3">
                <div className="vgu-mono text-[10px] font-bold tracking-[0.08em] text-[var(--vgu-ink-muted)] uppercase">
                  {isZh ? "1–4 装备大类" : "CATEGORIES"}
                </div>
                {(
                  [
                    { id: "handguns", key: "1.", label: isZh ? "手枪 Handguns" : "Handguns" },
                    { id: "smgs", key: "2.", label: isZh ? "冲锋枪 SMGs" : "SMGs" },
                    { id: "rifles", key: "3.", label: isZh ? "步枪 Rifles" : "Rifles" },
                    { id: "armor", key: "4.", label: isZh ? "护甲与道具 Armor" : "Armor & Kit" },
                  ] as const
                ).map((cat) => {
                  const selected = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setCategory(cat.id);
                        const first = GEAR_CATALOG.find((g) => g.category === cat.id);
                        if (first) setSelectedId(first.id);
                      }}
                      style={{
                        backgroundColor: selected ? "var(--vgu-well)" : "var(--vgu-surface-alt)",
                        color: selected ? "var(--vgu-gold-ink)" : "var(--vgu-ink)",
                      }}
                      className={`${
                        selected ? "vgu-bevel-sunken" : "vgu-btn"
                      } flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs font-semibold focus-visible:outline-2 focus-visible:outline-[var(--vgu-gold)]`}
                    >
                      <span>
                        <span className="vgu-mono mr-1.5 opacity-80">{cat.key}</span>
                        {cat.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Column 2: Items in Category */}
              <div className="space-y-2 lg:col-span-4">
                <div className="vgu-mono text-[10px] font-bold tracking-[0.08em] text-[var(--vgu-ink-muted)] uppercase">
                  {isZh ? "可选装备清单" : "AVAILABLE EQUIPMENT"}
                </div>
                <VguiWell className="divide-y divide-[var(--vgu-bevel-dark)]">
                  {catItems.map((item) => {
                    const selected = item.id === activeItem.id;
                    const owned = equipped.includes(item.name);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        style={{
                          backgroundColor: selected ? "var(--vgu-row-selected)" : "transparent",
                        }}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-left text-xs focus-visible:outline-2 focus-visible:outline-[var(--vgu-gold)]"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-semibold text-[var(--vgu-ink)]">
                            <span className="vgu-mono mr-1.5 text-[var(--vgu-gold-ink)]">
                              [{item.keyBind}]
                            </span>
                            {item.name}
                          </div>
                          <div className="vgu-mono text-[10px] text-[var(--vgu-ink-muted)]">
                            {item.caliber}
                          </div>
                        </div>
                        <div className="vgu-mono shrink-0 text-right font-bold">
                          <div className="text-[var(--vgu-green)]">
                            ${item.price.toLocaleString()}
                          </div>
                          {owned ? (
                            <div className="text-[9px] text-[var(--vgu-gold-ink)]">OWNED</div>
                          ) : null}
                        </div>
                      </button>
                    );
                  })}
                </VguiWell>
              </div>

              {/* Column 3: Specimen Schematic & Segmented Stat Meters */}
              <div className="min-w-0 lg:col-span-5">
                <VguiWell deep className="flex h-full flex-col justify-between gap-4 p-3.5">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[var(--vgu-gold-ink)]">
                          {activeItem.name}
                        </div>
                        <div className="vgu-mono text-[11px] text-[var(--vgu-ink-muted)]">
                          {activeItem.caliber}
                        </div>
                      </div>
                      <VguiBadge tone="gold">${activeItem.price.toLocaleString()}</VguiBadge>
                    </div>

                    {/* Minimalist Tactical Silhouette Plate */}
                    <div
                      style={{ backgroundColor: "var(--vgu-well)" }}
                      className="vgu-bevel-sunken flex items-center justify-between px-4 py-3"
                    >
                      <VguiIcon
                        icon={activeItem.category === "armor" ? Shield : Target}
                        size="lg"
                        className="text-[var(--vgu-gold)]"
                      />
                      <div className="vgu-mono text-right text-[11px]">
                        <div className="font-bold text-[var(--vgu-ink)]">
                          BIND: {activeItem.keyBind}
                        </div>
                        <div className="text-[var(--vgu-ink-muted)]">
                          ALIAS: buy {activeItem.alias}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-[var(--vgu-ink-secondary)]">
                      {isZh ? activeItem.summary.zh : activeItem.summary.en}
                    </p>

                    <div className="space-y-2">
                      {activeItem.damage > 0 ? (
                        <VguiProgressMeter
                          value={activeItem.damage}
                          label={isZh ? "杀伤力 Damage" : "Damage"}
                          tone="gold"
                        />
                      ) : null}
                      <VguiProgressMeter
                        value={activeItem.accuracy}
                        label={isZh ? "精准度 / 防护值" : "Precision / Rating"}
                        tone="green"
                      />
                      {activeItem.fireRate > 0 ? (
                        <VguiProgressMeter
                          value={activeItem.fireRate}
                          label={isZh ? "射速 Fire Rate" : "Fire Rate"}
                          tone="gold"
                        />
                      ) : null}
                      <VguiProgressMeter
                        value={activeItem.mobility}
                        label={isZh ? "机动性 Mobility" : "Mobility"}
                        tone="green"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <VguiButton
                      variant="primary"
                      size="sm"
                      disabled={cash < activeItem.price}
                      onClick={() => buyItem(activeItem)}
                    >
                      <VguiIcon icon={Crosshair} size="xs" />
                      <span>
                        {isZh
                          ? `购买装备 ($${activeItem.price.toLocaleString()})`
                          : `Buy Equipment ($${activeItem.price.toLocaleString()})`}
                      </span>
                    </VguiButton>
                  </div>
                </VguiWell>
              </div>
            </div>
          </div>
        </VguiDialog>

        {/* Interactive Sunken Developer Console (~) */}
        <VguiDialog
          title={isZh ? "开发者控制台 · CONSOLE (~)" : "DEVELOPER CONSOLE · (~)"}
          statusRight="CVAR READY"
        >
          <div className="space-y-3">
            <VguiWell deep className="vgu-mono max-h-40 space-y-1 overflow-y-auto p-3 text-xs">
              {consoleLines.map((line, i) => (
                <div
                  key={`${i}-${line}`}
                  className={
                    line.includes("ERROR")
                      ? "text-[var(--vgu-danger)]"
                      : line.includes("Equipped")
                        ? "text-[var(--vgu-green)]"
                        : "text-[var(--vgu-ink-secondary)]"
                  }
                >
                  {line}
                </div>
              ))}
            </VguiWell>

            <form onSubmit={runConsoleCommand} className="flex flex-col gap-2 sm:flex-row">
              <div className="min-w-0 flex-1">
                <VguiInput
                  mono
                  aria-label="Console command"
                  placeholder={
                    isZh
                      ? "输入指令：status · rebuy · net_graph 3 · clear"
                      : "Type cvar: status · rebuy · net_graph 3 · clear"
                  }
                  value={consoleInput}
                  onChange={(e) => setConsoleInput(e.target.value)}
                />
              </div>
              <VguiButton type="submit" variant="primary" size="sm">
                <VguiIcon icon={Terminal} size="xs" />
                <span>{isZh ? "执行 Submit" : "Submit"}</span>
              </VguiButton>
            </form>
          </div>
        </VguiDialog>
      </div>
    </div>
  );
}
