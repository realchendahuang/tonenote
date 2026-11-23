import {
  ArrowRight,
  Compass,
  Disc,
  Gamepad2,
  Gem,
  MapPin,
  Shield,
  Sparkles,
  Swords,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  Ps1AtbBar,
  Ps1Badge,
  Ps1Button,
  Ps1CrystalMark,
  Ps1Icon,
  Ps1OrbSocket,
  Ps1PointerCursor,
  Ps1Tabs,
  Ps1Window,
  type Ps1Locale,
  type Ps1OrbElement,
  type Ps1WindowTint,
} from "../primitives";

type TitleCommandId = "new-game" | "continue" | "codex" | "config";

interface TitleCommand {
  id: TitleCommandId;
  label: { zh: string; en: string };
  sub: { zh: string; en: string };
  detailTitle: { zh: string; en: string };
  detailBody: { zh: string; en: string };
  meta: string;
}

const TITLE_COMMANDS: TitleCommand[] = [
  {
    id: "new-game",
    label: { zh: "NEW GAME · 新旅程", en: "NEW GAME" },
    sub: { zh: "从索拉里斯空港 01 号码头启程", en: "Depart from Skyport Solarius Dock 01" },
    detailTitle: { zh: "序章 · 苍穹水晶的共鸣", en: "PROLOGUE · RESONANCE OF THE SKY CRYSTAL" },
    detailBody: {
      zh: "星历 794 年，浮空大陆索拉里斯的七枚以太核心出现波动。苍穹剑士凯伦与星纹术士莱拉登上飞空艇，前往 04 号黑曜反应炉查明真相。",
      en: "In Star Year 794, the seven Aether Cores stabilizing the Solarius Archipelago begin to fracture. Kaelen and Lyra board the airship bound for Obsidian Reactor 04.",
    },
    meta: "DISC 1 OF 3 · CHAPTER 01 · ATB ACTIVE",
  },
  {
    id: "continue",
    label: { zh: "CONTINUE · 读取存档", en: "CONTINUE" },
    sub: {
      zh: "记忆卡槽 1 · MC1-AETH-007 · 42:18:09",
      en: "Memory Card Slot 1 · MC1-AETH-007 · 42:18:09",
    },
    detailTitle: { zh: "存档块 07 · 星陨溶洞深处", en: "SAVE BLOCK 07 · STARFALL CAVERN DEPTHS" },
    detailBody: {
      zh: "凯伦 LV 42 / 莱拉 LV 41 / 加里克 LV 43 / 索莱娅 LV 40。所持金币 14,820 GIL，已收集 18 枚高阶以太晶球，正准备迎战水晶守卫。",
      en: "Kaelen LV 42 / Lyra LV 41 / Garrick LV 43 / Soraia LV 40. 14,820 GIL held, 18 refined Aether Orbs socketed, camped before the Crystalline Sentinel chamber.",
    },
    meta: "SLOT 1 · 15 BLOCKS · CRYSTAL SAVE POINT",
  },
  {
    id: "codex",
    label: { zh: "CRYSTAL CODEX · 晶球图鉴", en: "CRYSTAL CODEX" },
    sub: {
      zh: "已解锁 18 / 24 枚元素与辅助晶球",
      en: "18 / 24 Elemental & Support Orbs cataloged",
    },
    detailTitle: { zh: "以太晶球联动法则", en: "LINKED AETHER ORB RESONANCE" },
    detailBody: {
      zh: "将火焰、寒冰或雷霆晶球与蓝辉辅助晶球插入武器金色联桥插槽，即可解锁全体咏唱、属性附魔与 MP 吸收等 32 位经典战术组合。",
      en: "Pair Fire, Ice, or Thunder orbs beside Support orbs across golden linked weapon sockets to unlock All-Target casting, Elemental Infusion, and MP Drain combos.",
    },
    meta: "CODEX 75% · 6 ELEMENTS · LINKED COMBOS",
  },
  {
    id: "config",
    label: { zh: "CONFIG · 主机设定", en: "CONFIG" },
    sub: { zh: "ATB 速度、钴蓝窗口渐变与声道配置", en: "ATB Speed, Window Tint & Stereo Sound" },
    detailTitle: { zh: "32 位菜单窗口配色与战斗节律", en: "32-BIT WINDOW TINT & BATTLE PACE" },
    detailBody: {
      zh: "自由切换经典钴蓝、深林翠玉或绯红渐变菜单窗口；支持 ACTIVE / WAIT 双战斗模式，确保在战术思考与实时操作间游刃有余。",
      en: "Customize classic Cobalt, Emerald, or Crimson gradient menu plates and switch between ACTIVE and WAIT ATB pacing at any save crystal.",
    },
    meta: "STEREO · BATTLE NORMAL · TEXT CLASSIC",
  },
];

interface PartyMemberPreview {
  id: string;
  code: string;
  name: { zh: string; en: string };
  role: { zh: string; en: string };
  lv: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  atb: number;
  row: "FRONT" | "BACK";
  orbs: Ps1OrbElement[];
}

const PARTY_PREVIEW: PartyMemberPreview[] = [
  {
    id: "kaelen",
    code: "KV",
    name: { zh: "凯伦", en: "Kaelen" },
    role: { zh: "苍穹剑士", en: "Aether Blade" },
    lv: 42,
    hp: 3420,
    maxHp: 3850,
    mp: 248,
    maxMp: 310,
    atb: 100,
    row: "FRONT",
    orbs: ["fire", "support", "cure"],
  },
  {
    id: "lyra",
    code: "LS",
    name: { zh: "莱拉", en: "Lyra" },
    role: { zh: "星纹术士", en: "Astral Weaver" },
    lv: 41,
    hp: 2640,
    maxHp: 2820,
    mp: 465,
    maxMp: 520,
    atb: 84,
    row: "BACK",
    orbs: ["ice", "aether", "cure"],
  },
  {
    id: "garrick",
    code: "GR",
    name: { zh: "加里克", en: "Garrick" },
    role: { zh: "机甲重盾", en: "Bastion Gunner" },
    lv: 43,
    hp: 4510,
    maxHp: 4900,
    mp: 142,
    maxMp: 190,
    atb: 68,
    row: "FRONT",
    orbs: ["thunder", "support", "empty"],
  },
  {
    id: "soraia",
    code: "SN",
    name: { zh: "索莱娅", en: "Soraia" },
    role: { zh: "疾风游侠", en: "Gale Lancer" },
    lv: 40,
    hp: 2980,
    maxHp: 3200,
    mp: 290,
    maxMp: 340,
    atb: 92,
    row: "BACK",
    orbs: ["aether", "ice", "support"],
  },
];

interface WorldSector {
  id: string;
  code: string;
  name: { zh: string; en: string };
  altitude: string;
  danger: { zh: string; en: string };
  saveCrystal: string;
  summary: { zh: string; en: string };
  orbDrop: Ps1OrbElement;
}

const WORLD_SECTORS: WorldSector[] = [
  {
    id: "skyport",
    code: "SECTOR 01",
    name: { zh: "索拉里斯空港", en: "Skyport Solarius" },
    altitude: "ALT 4,200M",
    danger: { zh: "安全港湾 · LV 1–12", en: "SAFE PORT · LV 1–12" },
    saveCrystal: "DOCK-01",
    summary: {
      zh: "浮空群岛的中央枢纽，停泊着星航飞艇并设有以太晶球工坊与记忆卡同步终端。",
      en: "Central aerial hub docking star-vessels, featuring the Aether Orb forge and Memory Card terminal.",
    },
    orbDrop: "cure",
  },
  {
    id: "reactor",
    code: "SECTOR 04",
    name: { zh: "04 号黑曜反应炉", en: "Obsidian Reactor 04" },
    altitude: "ALT 2,850M",
    danger: { zh: "高危警报 · LV 36–42", en: "HIGH ALERT · LV 36–42" },
    saveCrystal: "CORE-B3",
    summary: {
      zh: "古老的蓝晶能源塔，失控的魔导机兵在金属栈道巡逻，深处封存着高纯度雷霆晶球。",
      en: "Ancient cobalt energy spire patrolled by rogue constructs, housing high-grade Thunder orbs deep inside.",
    },
    orbDrop: "thunder",
  },
  {
    id: "cavern",
    code: "SECTOR 07",
    name: { zh: "星陨水晶溶洞", en: "Starfall Crystal Cavern" },
    altitude: "ALT 920M",
    danger: { zh: "首领区域 · LV 44+", en: "BOSS ZONE · LV 44+" },
    saveCrystal: "SANCTUM",
    summary: {
      zh: "倒悬苍穹晶柱映照午夜水面的地底圣所，水晶守卫正守护着第七枚星核碎片。",
      en: "Subterranean sanctuary where cobalt crystal spires mirror midnight pools around the Seventh Core shard.",
    },
    orbDrop: "aether",
  },
];

export default function JrpgPs1Landing({ locale = "zh" }: { locale?: Ps1Locale }) {
  const isZh = locale === "zh";

  const [windowTint, setWindowTint] = React.useState<Ps1WindowTint>("cobalt");
  const [selectedCmd, setSelectedCmd] = React.useState<TitleCommandId>("new-game");
  const [confirmedMsg, setConfirmedMsg] = React.useState<string | null>(null);
  const [activeSector, setActiveSector] = React.useState<string>("skyport");
  const [atbBoost, setAtbBoost] = React.useState(false);

  const currentCmd = TITLE_COMMANDS.find((c) => c.id === selectedCmd) ?? TITLE_COMMANDS[0];

  const handleConfirmCommand = (cmd: TitleCommand) => {
    setSelectedCmd(cmd.id);
    setConfirmedMsg(
      isZh
        ? `▶ 已选定指令：${cmd.label.zh}（${cmd.meta}）`
        : `▶ DISPATCHED: ${cmd.label.en} (${cmd.meta})`
    );
  };

  return (
    <div className="ps1-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Console Status Ribbon */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Ps1Badge tone="cobalt">
              <Ps1Icon icon={Disc} size="xs" />
              <span>DISC 1 / 3</span>
            </Ps1Badge>
            <Ps1Badge tone="gold">
              <span>14,820 GIL</span>
            </Ps1Badge>
            <Ps1Badge tone="muted">
              <span>PLAY 42:18:09</span>
            </Ps1Badge>
          </div>

          <Ps1Tabs<Ps1WindowTint>
            value={windowTint}
            onChange={setWindowTint}
            options={[
              { value: "cobalt", label: isZh ? "钴蓝窗" : "COBALT" },
              { value: "emerald", label: isZh ? "翠玉窗" : "EMERALD" },
              { value: "crimson", label: isZh ? "绯红窗" : "CRIMSON" },
            ]}
          />
        </header>

        {/* HERO: Title Screen Emblem + Iconic Cobalt Command Window */}
        <section className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Clean-Room Aether Crystal VII Title Stage */}
          <div
            style={{
              borderColor: "var(--ps1-panel-border)",
              background:
                "radial-gradient(circle at 30% 24%, rgba(0, 88, 224, 0.42) 0%, rgba(6, 13, 34, 0.96) 62%, #040710 100%)",
              borderRadius: "var(--ps1-radius-window)",
              boxShadow: "var(--ps1-window-shadow)",
            }}
            className="relative flex min-w-0 flex-col justify-between overflow-hidden border-2 p-6 text-[var(--ps1-win-ink)] sm:p-8 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="ps1-scanline-grid pointer-events-none absolute inset-0 opacity-45"
            />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="ps1-pixel text-[10px] text-[var(--ps1-win-cyan)]">
                SOLARIUS ARCHIPELAGO · 1997 EDITION
              </span>
              <Ps1Badge tone="win">
                <Ps1Icon icon={Gamepad2} size="xs" />
                <span>MEM CARD READY</span>
              </Ps1Badge>
            </div>

            <div className="relative z-10 my-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="relative shrink-0">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-full bg-[#56d4ff]/20 blur-xl"
                />
                <Ps1CrystalMark className="ps1-crystal-float relative h-20 w-20 sm:h-24 sm:w-24" />
              </div>

              <div className="min-w-0">
                <p className="ps1-mono text-xs font-semibold tracking-[0.2em] uppercase text-[var(--ps1-win-gold)]">
                  {isZh
                    ? "原创 32 位幻想史诗 · 以太水晶系列"
                    : "ORIGINAL 32-BIT SAGA · CLEAN-ROOM EDITION"}
                </p>
                <h1 className="ps1-display ps1-text-shadow mt-1.5 text-[clamp(1.9rem,4.5vw,3.1rem)] leading-[1.1] font-bold text-[var(--ps1-win-ink)]">
                  {isZh ? "以太水晶 VII" : "AETHER CRYSTAL VII"}
                </h1>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--ps1-win-ink-secondary)]">
                  {isZh
                    ? "在垂直钴蓝渐变对话窗、白手套跳动指针与实时 ATB 行动条的精密秩序中，编成你的苍穹远征小队。"
                    : "Command your sky-knight party through beveled vertical cobalt menus, bouncing gloved-hand cursors, and live Active Time Battle gauges."}
                </p>
              </div>
            </div>

            <div
              style={{ borderColor: "var(--ps1-win-rule)" }}
              className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
            >
              <span className="ps1-mono text-xs text-[var(--ps1-win-ink-muted)]">
                {confirmedMsg ??
                  (isZh
                    ? "提示：点击右侧钴蓝菜单移动白手套光标并确认指令"
                    : "TIP: Click any command in the cobalt menu to move the gloved cursor")}
              </span>
              <span className="ps1-pixel ps1-cursor-blink text-[10px] text-[var(--ps1-win-gold)]">
                PRESS START ▼
              </span>
            </div>
          </div>

          {/* Right: Iconic Beveled Cobalt Title Command Menu */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <Ps1Window
              tint={windowTint}
              title={isZh ? "TITLE COMMAND · 主菜单" : "TITLE COMMAND"}
              badge={<Ps1Badge tone="win">SLOT 1</Ps1Badge>}
              scanlines
              className="flex-1"
            >
              <div className="space-y-1.5" role="menu">
                {TITLE_COMMANDS.map((cmd) => {
                  const active = cmd.id === selectedCmd;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleConfirmCommand(cmd)}
                      onMouseEnter={() => setSelectedCmd(cmd.id)}
                      style={{
                        backgroundColor: active ? "rgba(255, 255, 255, 0.14)" : "transparent",
                        borderColor: active ? "rgba(255, 224, 120, 0.72)" : "transparent",
                      }}
                      className="ps1-transition flex w-full cursor-pointer items-center gap-2 rounded-[2px] border px-2 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]"
                    >
                      <Ps1PointerCursor active={active} />
                      <div className="min-w-0 flex-1">
                        <div
                          className={[
                            "ps1-display ps1-text-shadow truncate text-sm font-bold",
                            active ? "text-[var(--ps1-win-gold)]" : "text-[var(--ps1-win-ink)]",
                          ].join(" ")}
                        >
                          {isZh ? cmd.label.zh : cmd.label.en}
                        </div>
                        <div className="ps1-mono truncate text-[11px] text-[var(--ps1-win-ink-muted)]">
                          {isZh ? cmd.sub.zh : cmd.sub.en}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Ps1Window>

            <Ps1Window
              tint={windowTint}
              title={isZh ? currentCmd.detailTitle.zh : currentCmd.detailTitle.en}
            >
              <p className="ps1-text-shadow text-xs leading-relaxed text-[var(--ps1-win-ink-secondary)]">
                {isZh ? currentCmd.detailBody.zh : currentCmd.detailBody.en}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="ps1-mono text-[10px] font-semibold text-[var(--ps1-win-cyan)]">
                  {currentCmd.meta}
                </span>
                <Ps1Button
                  size="sm"
                  variant="gold"
                  onClick={() => handleConfirmCommand(currentCmd)}
                >
                  <span>{isZh ? "确认指令" : "CONFIRM"}</span>
                  <Ps1Icon icon={ArrowRight} size="xs" />
                </Ps1Button>
              </div>
            </Ps1Window>
          </div>
        </section>

        {/* SECTION 02: Active Party Roster Strip with Live ATB Bars */}
        <section className="mb-10">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="ps1-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ps1-cyan-text)]">
                {isZh ? "ACTIVE PARTY · 当前出战编队" : "ACTIVE PARTY ROSTER · ATB STATUS"}
              </span>
              <h2 className="ps1-display mt-1 text-xl font-bold sm:text-2xl">
                {isZh ? "四人小队战备与实时 ATB 行动槽" : "Four-Hero Readiness & Live ATB Bars"}
              </h2>
            </div>

            <Ps1Button
              size="sm"
              variant={atbBoost ? "gold" : "cyan"}
              onClick={() => setAtbBoost((b) => !b)}
            >
              <Ps1Icon icon={Zap} size="xs" />
              <span>
                {atbBoost
                  ? isZh
                    ? "全员 HASTE 满槽：开启"
                    : "HASTE OVERDRIVE: ON"
                  : isZh
                    ? "模拟全员 ATB 满槽"
                    : "SIMULATE FULL ATB"}
              </span>
            </Ps1Button>
          </div>

          <Ps1Window
            tint={windowTint}
            title={
              isZh ? "PARTY FORMATION · 索拉里斯远征队" : "PARTY FORMATION · SOLARIUS VANGUARD"
            }
            badge={<Ps1Badge tone="win">{isZh ? "全员健康" : "ALL ACTIVE"}</Ps1Badge>}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PARTY_PREVIEW.map((hero) => {
                const displayAtb = atbBoost ? 100 : hero.atb;
                return (
                  <div
                    key={hero.id}
                    style={{
                      borderColor: "var(--ps1-win-rule)",
                      backgroundColor: "rgba(2, 8, 26, 0.45)",
                    }}
                    className="min-w-0 space-y-3 rounded-[3px] border p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          style={{
                            borderColor: "var(--ps1-win-cyan)",
                            background: "linear-gradient(135deg, #003ca8 0%, #001140 100%)",
                          }}
                          className="ps1-pixel inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border-2 text-[10px] text-[var(--ps1-win-gold)]"
                        >
                          {hero.code}
                        </span>
                        <div className="min-w-0">
                          <div className="ps1-display ps1-text-shadow truncate text-sm font-bold text-[var(--ps1-win-ink)]">
                            {isZh ? hero.name.zh : hero.name.en}
                          </div>
                          <div className="ps1-mono truncate text-[10px] text-[var(--ps1-win-ink-muted)]">
                            {isZh ? hero.role.zh : hero.role.en}
                          </div>
                        </div>
                      </div>
                      <span className="ps1-mono shrink-0 text-xs font-bold text-[var(--ps1-win-gold)]">
                        LV {hero.lv}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <Ps1AtbBar
                        label="HP"
                        value={hero.hp}
                        max={hero.maxHp}
                        tone="hp"
                        readout={`${hero.hp}/${hero.maxHp}`}
                        onCobalt
                        compact
                      />
                      <Ps1AtbBar
                        label="MP"
                        value={hero.mp}
                        max={hero.maxMp}
                        tone="mp"
                        readout={`${hero.mp}/${hero.maxMp}`}
                        onCobalt
                        compact
                      />
                      <Ps1AtbBar
                        label="ATB"
                        value={displayAtb}
                        max={100}
                        tone="atb"
                        readout={displayAtb >= 100 ? "READY" : `${displayAtb}%`}
                        onCobalt
                        compact
                      />
                    </div>

                    <div
                      style={{ borderColor: "var(--ps1-win-rule)" }}
                      className="flex items-center justify-between gap-2 border-t pt-2.5"
                    >
                      <span className="ps1-mono text-[10px] text-[var(--ps1-win-cyan)]">
                        {hero.row === "FRONT"
                          ? isZh
                            ? "前排 · FRONT"
                            : "FRONT ROW"
                          : isZh
                            ? "后排 · BACK"
                            : "BACK ROW"}
                      </span>
                      <div className="flex items-center gap-1">
                        {hero.orbs.map((orb, idx) => (
                          <Ps1OrbSocket
                            key={`${hero.id}-${idx}`}
                            element={orb}
                            linked={idx === 0}
                            size="sm"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Ps1Window>
        </section>

        {/* SECTION 03: Solarius World Map Sectors (Strategy-Guide Panel Cards) */}
        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="ps1-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ps1-cyan-text)]">
                {isZh ? "WORLD MAP · 索拉里斯空岛星图" : "WORLD MAP · SOLARIUS SECTORS"}
              </span>
              <h2 className="ps1-display mt-1 text-xl font-bold sm:text-2xl">
                {isZh ? "飞空艇航点与水晶存档点分布" : "Airship Waypoints & Crystal Save Points"}
              </h2>
            </div>
            <Ps1Badge tone="cyan">
              <Ps1Icon icon={Compass} size="xs" />
              <span>{isZh ? "3 处已探索航区" : "3 CHARTED SECTORS"}</span>
            </Ps1Badge>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {WORLD_SECTORS.map((sector) => {
              const selected = activeSector === sector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setActiveSector(sector.id)}
                  className="min-w-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]"
                >
                  <Ps1Window
                    variant={selected ? "cobalt" : "panel"}
                    tint={windowTint}
                    title={sector.code}
                    badge={
                      <Ps1Badge tone={selected ? "win" : "muted"}>
                        <Ps1Icon icon={MapPin} size="xs" />
                        <span>{sector.saveCrystal}</span>
                      </Ps1Badge>
                    }
                    className="h-full"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3
                          className={[
                            "ps1-display text-base font-bold",
                            selected
                              ? "ps1-text-shadow text-[var(--ps1-win-ink)]"
                              : "text-[var(--ps1-ink)]",
                          ].join(" ")}
                        >
                          {isZh ? sector.name.zh : sector.name.en}
                        </h3>
                        <p
                          className={[
                            "ps1-mono mt-1 text-[11px] font-semibold",
                            selected ? "text-[var(--ps1-win-cyan)]" : "text-[var(--ps1-cyan-text)]",
                          ].join(" ")}
                        >
                          {sector.altitude} · {isZh ? sector.danger.zh : sector.danger.en}
                        </p>
                      </div>
                      <Ps1OrbSocket element={sector.orbDrop} size="sm" />
                    </div>

                    <p
                      className={[
                        "mt-3 text-xs leading-relaxed",
                        selected
                          ? "text-[var(--ps1-win-ink-secondary)]"
                          : "text-[var(--ps1-ink-secondary)]",
                      ].join(" ")}
                    >
                      {isZh ? sector.summary.zh : sector.summary.en}
                    </p>

                    <div
                      style={{
                        borderColor: selected ? "var(--ps1-win-rule)" : "var(--ps1-rule)",
                      }}
                      className="mt-4 flex items-center justify-between border-t pt-2.5 text-[11px]"
                    >
                      <span
                        className={[
                          "ps1-mono inline-flex items-center gap-1 font-semibold",
                          selected ? "text-[var(--ps1-win-gold)]" : "text-[var(--ps1-gold-text)]",
                        ].join(" ")}
                      >
                        <Ps1Icon icon={selected ? Sparkles : Gem} size="xs" />
                        <span>
                          {selected
                            ? isZh
                              ? "当前航线已锁定"
                              : "WAYPOINT LOCKED"
                            : isZh
                              ? "点击设定航点"
                              : "SET WAYPOINT"}
                        </span>
                      </span>
                      <span
                        className={[
                          "ps1-mono inline-flex items-center gap-1",
                          selected
                            ? "text-[var(--ps1-win-ink-muted)]"
                            : "text-[var(--ps1-ink-muted)]",
                        ].join(" ")}
                      >
                        <Ps1Icon icon={sector.id === "skyport" ? Shield : Swords} size="xs" />
                        <span>{sector.orbDrop.toUpperCase()}</span>
                      </span>
                    </div>
                  </Ps1Window>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
