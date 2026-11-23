import {
  FastForward,
  Flame,
  Heart,
  Pause,
  Play,
  RotateCcw,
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
  Ps1PointerCursor,
  Ps1Tabs,
  Ps1Window,
  type Ps1Locale,
  type Ps1WindowTint,
} from "../primitives";

type BattleCmdId = "attack" | "magic" | "item" | "guard";

interface BattleHero {
  id: string;
  code: string;
  name: { zh: string; en: string };
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  atb: number;
  speed: number;
  guarding: boolean;
}

interface DialogueLine {
  id: string;
  speaker: { zh: string; en: string };
  code: string;
  text: { zh: string; en: string };
}

interface CombatLogEntry {
  id: number;
  turn: string;
  tone: "cyan" | "gold" | "hp" | "danger";
  text: string;
}

const DIALOGUE_SCRIPT: DialogueLine[] = [
  {
    id: "d1",
    speaker: { zh: "莱拉 · 星纹术士", en: "LYRA · ASTRAL WEAVER" },
    code: "LS",
    text: {
      zh: "凯伦，水晶守卫的核心护罩正在吸收蓝晶脉冲！先用雷鸣以太魔法破防，再衔接苍穹斩！",
      en: "Kaelen, the Crystalline Sentinel's barrier is absorbing the cobalt surge! Crack its shell with Aether Magic before you strike!",
    },
  },
  {
    id: "d2",
    speaker: { zh: "凯伦 · 苍穹剑士", en: "KAELEN · AETHER BLADE" },
    code: "KV",
    text: {
      zh: "收到！等我的 ATB 行动条充能至 100% READY，立刻切入正面牵制它的激光炮口。",
      en: "Copy that! The second my ATB gauge locks at 100% READY, I'll draw its prism beam away from the back row.",
    },
  },
  {
    id: "d3",
    speaker: { zh: "加里克 · 机甲重盾", en: "GARRICK · BASTION GUNNER" },
    code: "GR",
    text: {
      zh: "护盾充能完毕！如果队伍血量告急，记得使用『道具』以太灵药或直接切到防御姿态稳住战线。",
      en: "Aegis plates locked! If HP dips into crimson, pop an Aether Elixir from Item or hold Guard until our healer charges.",
    },
  },
  {
    id: "d4",
    speaker: { zh: "水晶守卫 · 古代核心", en: "CRYSTALLINE SENTINEL" },
    code: "CS",
    text: {
      zh: "『检测到未授权的索拉里斯访问者……启动星陨净化协议，倒计时开始。』",
      en: '"Unauthorized Solarius intruders detected... Initiating Starfall Purge Protocol. Brace for impact."',
    },
  },
];

const INITIAL_HEROES: BattleHero[] = [
  {
    id: "kaelen",
    code: "KV",
    name: { zh: "凯伦", en: "Kaelen" },
    hp: 3280,
    maxHp: 3850,
    mp: 248,
    maxMp: 310,
    atb: 100,
    speed: 6.5,
    guarding: false,
  },
  {
    id: "lyra",
    code: "LS",
    name: { zh: "莱拉", en: "Lyra" },
    hp: 2460,
    maxHp: 2820,
    mp: 465,
    maxMp: 520,
    atb: 72,
    speed: 5.8,
    guarding: false,
  },
  {
    id: "garrick",
    code: "GR",
    name: { zh: "加里克", en: "Garrick" },
    hp: 4320,
    maxHp: 4900,
    mp: 142,
    maxMp: 190,
    atb: 48,
    speed: 4.9,
    guarding: false,
  },
];

const BOSS_MAX_HP = 12800;

export default function JrpgPs1ContentOrChat({ locale = "zh" }: { locale?: Ps1Locale }) {
  const isZh = locale === "zh";

  const [windowTint, setWindowTint] = React.useState<Ps1WindowTint>("cobalt");
  const [atbRunning, setAtbRunning] = React.useState(true);
  const [heroes, setHeroes] = React.useState<BattleHero[]>(INITIAL_HEROES);
  const [activeHeroId, setActiveHeroId] = React.useState<string>("kaelen");
  const [selectedCmd, setSelectedCmd] = React.useState<BattleCmdId>("attack");
  const [bossHp, setBossHp] = React.useState(BOSS_MAX_HP);
  const [potionsLeft, setPotionsLeft] = React.useState(4);
  const [floatingHit, setFloatingHit] = React.useState<{
    id: number;
    label: string;
    tone: "gold" | "cyan" | "hp" | "danger";
  } | null>(null);

  // Typewriter RPG Dialogue state
  const [lineIndex, setLineIndex] = React.useState(0);
  const [typedChars, setTypedChars] = React.useState(0);
  const [replaySeed, setReplaySeed] = React.useState(0);

  const [combatLog, setCombatLog] = React.useState<CombatLogEntry[]>(() => [
    {
      id: 1,
      turn: "00:01",
      tone: "cyan",
      text: isZh
        ? "遭遇首领：水晶守卫 (LV 45)！ATB 行动条开始实时充能。"
        : "Encountered Crystalline Sentinel (LV 45)! ATB gauges charging live.",
    },
    {
      id: 2,
      turn: "00:04",
      tone: "gold",
      text: isZh
        ? "凯伦的 ATB 已满槽 (100% READY)，请从蓝框菜单下达指令！"
        : "Kaelen reached 100% READY — select a command from the cobalt menu!",
    },
  ]);

  const currentDialogue = DIALOGUE_SCRIPT[lineIndex] ?? DIALOGUE_SCRIPT[0];
  const fullLineText = isZh ? currentDialogue.text.zh : currentDialogue.text.en;
  const isTypingDone = typedChars >= fullLineText.length;

  // Typewriter interval
  React.useEffect(() => {
    setTypedChars(0);
  }, [lineIndex, locale, replaySeed]);

  React.useEffect(() => {
    if (typedChars >= fullLineText.length) return;
    const timer = window.setTimeout(() => {
      setTypedChars((c) => Math.min(fullLineText.length, c + 2));
    }, 28);
    return () => window.clearTimeout(timer);
  }, [typedChars, fullLineText]);

  // Live ATB ticking engine
  React.useEffect(() => {
    if (!atbRunning || bossHp <= 0) return;
    const interval = window.setInterval(() => {
      setHeroes((prev) =>
        prev.map((h) => ({
          ...h,
          atb: Math.min(100, Math.round((h.atb + h.speed * 0.45) * 10) / 10),
        }))
      );
    }, 220);
    return () => window.clearInterval(interval);
  }, [atbRunning, bossHp]);

  const activeHero = heroes.find((h) => h.id === activeHeroId) ?? heroes[0];
  const heroReady = activeHero.atb >= 100 && bossHp > 0;

  const pushLog = (text: string, tone: CombatLogEntry["tone"]) => {
    const now = new Date();
    const stamp = `${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    setCombatLog((prev) =>
      [{ id: Date.now() + Math.random(), turn: stamp, tone, text }, ...prev].slice(0, 7)
    );
  };

  const executeCommand = (cmd: BattleCmdId) => {
    setSelectedCmd(cmd);
    if (bossHp <= 0) return;
    if (activeHero.atb < 100) {
      pushLog(
        isZh
          ? `${activeHero.name.zh} 的 ATB 仍在充能 (${Math.floor(activeHero.atb)}%)，请等待满槽或切换已就绪队员。`
          : `${activeHero.name.en}'s ATB is still charging (${Math.floor(activeHero.atb)}%). Wait or select a READY hero.`,
        "danger"
      );
      return;
    }

    let nextBossHp = bossHp;
    const heroName = isZh ? activeHero.name.zh : activeHero.name.en;

    if (cmd === "attack") {
      const dmg = activeHero.id === "garrick" ? 1640 : activeHero.id === "kaelen" ? 1920 : 1120;
      nextBossHp = Math.max(0, bossHp - dmg);
      setBossHp(nextBossHp);
      setFloatingHit({ id: Date.now(), label: `-${dmg} HP`, tone: "gold" });
      pushLog(
        isZh
          ? `${heroName} 发动『苍穹斩』，对水晶守卫造成 ${dmg} 点物理伤害！`
          : `${heroName} used Aether Slash for ${dmg} physical damage!`,
        "gold"
      );
      setHeroes((prev) =>
        prev.map((h) => (h.id === activeHero.id ? { ...h, atb: 0, guarding: false } : h))
      );
    } else if (cmd === "magic") {
      if (activeHero.mp < 28) {
        pushLog(
          isZh
            ? `${heroName} 的 MP 不足 28，无法咏唱雷鸣星爆！`
            : `${heroName} lacks 28 MP to cast Volt Burst!`,
          "danger"
        );
        return;
      }
      const dmg = activeHero.id === "lyra" ? 2860 : 2140;
      nextBossHp = Math.max(0, bossHp - dmg);
      setBossHp(nextBossHp);
      setFloatingHit({ id: Date.now(), label: `-${dmg} WEAK!`, tone: "cyan" });
      pushLog(
        isZh
          ? `${heroName} 咏唱『雷鸣星爆』（-28 MP），触发弱点击破造成 ${dmg} 点伤害！`
          : `${heroName} cast Volt Burst (-28 MP), hitting weakness for ${dmg} damage!`,
        "cyan"
      );
      setHeroes((prev) =>
        prev.map((h) =>
          h.id === activeHero.id ? { ...h, mp: h.mp - 28, atb: 0, guarding: false } : h
        )
      );
    } else if (cmd === "item") {
      if (potionsLeft <= 0) {
        pushLog(isZh ? "以太灵药已耗尽！" : "No Aether Elixirs remaining!", "danger");
        return;
      }
      setPotionsLeft((p) => p - 1);
      setFloatingHit({ id: Date.now(), label: "+950 PARTY HP", tone: "hp" });
      pushLog(
        isZh
          ? `${heroName} 使用『以太灵药』，全队恢复 950 HP 与 40 MP！`
          : `${heroName} used Aether Elixir — Party recovered +950 HP & +40 MP!`,
        "hp"
      );
      setHeroes((prev) =>
        prev.map((h) => ({
          ...h,
          hp: Math.min(h.maxHp, h.hp + 950),
          mp: Math.min(h.maxMp, h.mp + 40),
          atb: h.id === activeHero.id ? 0 : h.atb,
          guarding: h.id === activeHero.id ? false : h.guarding,
        }))
      );
    } else if (cmd === "guard") {
      setFloatingHit({ id: Date.now(), label: isZh ? "铁壁防御" : "GUARD UP", tone: "cyan" });
      pushLog(
        isZh
          ? `${heroName} 进入『铁壁防御』姿态，下次受击减伤 50% 并加快蓄力。`
          : `${heroName} assumed Guard stance — 50% damage reduction active.`,
        "cyan"
      );
      setHeroes((prev) =>
        prev.map((h) => (h.id === activeHero.id ? { ...h, atb: 30, guarding: true } : h))
      );
    }

    // Boss counter-pulse when still alive
    if (nextBossHp > 0 && cmd !== "guard") {
      window.setTimeout(() => {
        setHeroes((prev) =>
          prev.map((h) => {
            if (h.id !== activeHero.id) return h;
            const raw = 440;
            const taken = h.guarding ? Math.round(raw * 0.5) : raw;
            return { ...h, hp: Math.max(120, h.hp - taken), guarding: false };
          })
        );
        pushLog(
          isZh
            ? `水晶守卫反击『棱镜光束』，${heroName} 承受 440 点以太伤害。`
            : `Crystalline Sentinel countered with Prism Beam on ${heroName} (-440 HP).`,
          "danger"
        );
      }, 380);
    } else if (nextBossHp <= 0) {
      pushLog(
        isZh
          ? "★ VICTORY！水晶守卫已击破！获得 4,200 EXP、2,400 GIL 与『星核碎片』！"
          : "★ VICTORY! Crystalline Sentinel defeated! Gained 4,200 EXP & 2,400 GIL!",
        "gold"
      );
    }
  };

  const resetEncounter = () => {
    setBossHp(BOSS_MAX_HP);
    setHeroes(INITIAL_HEROES);
    setPotionsLeft(4);
    setActiveHeroId("kaelen");
    setFloatingHit(null);
    pushLog(
      isZh
        ? "已重置水晶圣所首领战，ATB 行动条重新启动。"
        : "Boss encounter reset. ATB gauges active.",
      "cyan"
    );
  };

  const COMMANDS: {
    id: BattleCmdId;
    label: { zh: string; en: string };
    sub: { zh: string; en: string };
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }[] = [
    {
      id: "attack",
      label: { zh: "攻击 · ATTACK", en: "ATTACK" },
      sub: { zh: "0 MP · 物理斩击", en: "0 MP · Blade Strike" },
      icon: Swords,
    },
    {
      id: "magic",
      label: { zh: "以太魔法 · MAGIC", en: "AETHER MAGIC" },
      sub: { zh: "28 MP · 雷鸣星爆", en: "28 MP · Volt Burst" },
      icon: Sparkles,
    },
    {
      id: "item",
      label: { zh: `道具 · ITEM (${potionsLeft})`, en: `ITEM (${potionsLeft})` },
      sub: { zh: "全队 +950 HP", en: "Party +950 HP" },
      icon: Heart,
    },
    {
      id: "guard",
      label: { zh: "防御 · GUARD", en: "GUARD" },
      sub: { zh: "减伤 50% + 快充", en: "-50% DMG & Boost" },
      icon: Shield,
    },
  ];

  return (
    <div className="ps1-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Battle Header */}
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Ps1Badge tone="cobalt">
              <Ps1Icon icon={Swords} size="xs" />
              <span>{isZh ? "ATB 战斗与对话控制台" : "ATB BATTLE & DIALOGUE CONSOLE"}</span>
            </Ps1Badge>
            <Ps1Badge tone={atbRunning ? "hp" : "gold"}>
              <Ps1Icon icon={atbRunning ? Zap : Pause} size="xs" />
              <span>{atbRunning ? "MODE: ACTIVE" : "MODE: WAIT"}</span>
            </Ps1Badge>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Ps1Tabs<Ps1WindowTint>
              value={windowTint}
              onChange={setWindowTint}
              options={[
                { value: "cobalt", label: isZh ? "钴蓝" : "COBALT" },
                { value: "emerald", label: isZh ? "翠玉" : "EMERALD" },
                { value: "crimson", label: isZh ? "绯红" : "CRIMSON" },
              ]}
            />
            <Ps1Button
              size="sm"
              variant={atbRunning ? "outline" : "gold"}
              onClick={() => setAtbRunning((r) => !r)}
            >
              <Ps1Icon icon={atbRunning ? Pause : Play} size="xs" />
              <span>
                {atbRunning ? (isZh ? "暂停 ATB" : "WAIT") : isZh ? "继续 ATB" : "RESUME"}
              </span>
            </Ps1Button>
            <Ps1Button size="sm" variant="outline" onClick={resetEncounter}>
              <Ps1Icon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置战斗" : "RESET"}</span>
            </Ps1Button>
          </div>
        </header>

        {/* STAGE 1: Boss Encounter Diorama Viewport */}
        <section
          style={{
            borderColor: "var(--ps1-panel-border)",
            background:
              "radial-gradient(ellipse 68% 60% at 50% 34%, rgba(0, 72, 204, 0.36) 0%, rgba(6, 9, 20, 0.96) 72%, #040710 100%)",
            borderRadius: "var(--ps1-radius-window)",
            boxShadow: "var(--ps1-window-shadow)",
          }}
          className="relative mb-5 overflow-hidden border-2 p-5 text-[var(--ps1-win-ink)] sm:p-6"
        >
          <div
            aria-hidden="true"
            className="ps1-scanline-grid pointer-events-none absolute inset-0 opacity-45"
          />

          <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
            <div className="flex min-w-0 items-center justify-center md:col-span-5">
              {/* Clean-Room Crystalline Sentinel Boss SVG */}
              <div className="relative flex items-center justify-center py-2">
                <svg
                  viewBox="0 0 220 140"
                  fill="none"
                  className="h-32 w-52 sm:h-36 sm:w-56"
                  aria-hidden="true"
                >
                  {/* Floating crystalline wings */}
                  <polygon
                    points="34,72 78,34 86,74 70,104"
                    fill="#003ca8"
                    stroke="#6ee0ff"
                    strokeWidth="1.5"
                    opacity={bossHp > 0 ? "0.9" : "0.25"}
                  />
                  <polygon
                    points="186,72 142,34 134,74 150,104"
                    fill="#003ca8"
                    stroke="#6ee0ff"
                    strokeWidth="1.5"
                    opacity={bossHp > 0 ? "0.9" : "0.25"}
                  />
                  {/* Core crystal sentinel body */}
                  <polygon
                    points="110,12 144,58 110,126 76,58"
                    fill={bossHp > 0 ? "url(#ps1-boss-grad)" : "#1e293b"}
                    stroke="#e8f0ff"
                    strokeWidth="2"
                  />
                  <polygon
                    points="110,36 126,58 110,88 94,58"
                    fill="#ffd452"
                    opacity={bossHp > 0 ? "0.95" : "0.2"}
                  />
                  <circle
                    cx="110"
                    cy="58"
                    r="8"
                    fill="#060913"
                    stroke="#6ee0ff"
                    strokeWidth="1.5"
                  />
                  <ellipse cx="110" cy="130" rx="56" ry="6" fill="#56d4ff" opacity="0.22" />
                  <defs>
                    <linearGradient
                      id="ps1-boss-grad"
                      x1="110"
                      y1="12"
                      x2="110"
                      y2="126"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#56d4ff" />
                      <stop offset="50%" stopColor="#003399" />
                      <stop offset="100%" stopColor="#000824" />
                    </linearGradient>
                  </defs>
                </svg>

                {floatingHit ? (
                  <span
                    key={floatingHit.id}
                    style={{
                      borderColor: "#e8f0ff",
                      backgroundColor: "#060913",
                      color:
                        floatingHit.tone === "gold"
                          ? "#ffe078"
                          : floatingHit.tone === "hp"
                            ? "#5ce696"
                            : floatingHit.tone === "danger"
                              ? "#ff9aa6"
                              : "#6ee0ff",
                    }}
                    className="ps1-pixel ps1-window-open absolute top-2 right-0 rounded-[2px] border px-2 py-1 text-[10px]"
                  >
                    {floatingHit.label}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="min-w-0 space-y-3 md:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="ps1-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--ps1-win-cyan)]">
                    BOSS ENCOUNTER · STARFALL SANCTUM
                  </span>
                  <h1 className="ps1-display ps1-text-shadow mt-0.5 text-xl font-bold text-[var(--ps1-win-ink)] sm:text-2xl">
                    {isZh ? "水晶守卫 · 古代星核 (LV 45)" : "CRYSTALLINE SENTINEL · LV 45"}
                  </h1>
                </div>
                <Ps1Badge tone="win">
                  <Ps1Icon icon={Flame} size="xs" />
                  <span>{isZh ? "弱点：雷霆" : "WEAK: VOLT"}</span>
                </Ps1Badge>
              </div>

              <Ps1AtbBar
                label="BOSS HP"
                value={bossHp}
                max={BOSS_MAX_HP}
                tone="hp"
                readout={
                  bossHp > 0 ? `${bossHp} / ${BOSS_MAX_HP}` : isZh ? "0 · 已击破" : "0 · DEFEATED"
                }
                onCobalt
              />

              <p className="ps1-mono text-xs text-[var(--ps1-win-ink-secondary)]">
                {bossHp <= 0
                  ? isZh
                    ? "★ 战斗胜利！点击右上角『重置战斗』可再次体验实时 ATB 攻防。"
                    : "★ VICTORY! Press RESET above to replay the live ATB boss battle."
                  : isZh
                    ? `当前操作角色：${activeHero.name.zh}（ATB ${Math.floor(activeHero.atb)}%）— 满槽后点击下方蓝框指令出招。`
                    : `Active Hero: ${activeHero.name.en} (ATB ${Math.floor(activeHero.atb)}%) — Issue a command below once 100% READY.`}
              </p>
            </div>
          </div>
        </section>

        {/* STAGE 2: Iconic Typewriter RPG Dialogue Window */}
        <section className="mb-5">
          <Ps1Window
            tint={windowTint}
            title={
              isZh
                ? `DIALOGUE · ${currentDialogue.speaker.zh}`
                : `DIALOGUE · ${currentDialogue.speaker.en}`
            }
            badge={
              <Ps1Badge tone="win">
                {lineIndex + 1} / {DIALOGUE_SCRIPT.length}
              </Ps1Badge>
            }
            scanlines
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div
                style={{
                  borderColor: "var(--ps1-window-border)",
                  background: "linear-gradient(180deg, #003ca8 0%, #000b29 100%)",
                }}
                className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-[3px] border-2"
              >
                <Ps1CrystalMark className="h-6 w-6" />
                <span className="ps1-pixel mt-0.5 text-[8px] text-[var(--ps1-win-gold)]">
                  {currentDialogue.code}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="ps1-text-shadow min-h-[3.2rem] text-sm leading-relaxed text-[var(--ps1-win-ink)] sm:text-[15px]">
                  {fullLineText.slice(0, typedChars)}
                  <span
                    aria-hidden="true"
                    className={`ml-1 inline-block text-[var(--ps1-win-gold)] ${isTypingDone ? "ps1-cursor-blink" : ""}`}
                  >
                    {isTypingDone ? "▼" : "▌"}
                  </span>
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="ps1-mono text-[10px] text-[var(--ps1-win-ink-muted)]">
                    {isTypingDone
                      ? isZh
                        ? "文本显示完毕 · 点击继续推进剧情"
                        : "LINE COMPLETE · ADVANCE DIALOGUE"
                      : isZh
                        ? "打字机逐字输出中..."
                        : "TYPEWRITER STREAMING..."}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {!isTypingDone ? (
                      <Ps1Button
                        size="sm"
                        variant="menu"
                        onClick={() => setTypedChars(fullLineText.length)}
                      >
                        <Ps1Icon icon={FastForward} size="xs" />
                        <span>{isZh ? "立即显示" : "SKIP"}</span>
                      </Ps1Button>
                    ) : null}
                    <Ps1Button size="sm" variant="menu" onClick={() => setReplaySeed((s) => s + 1)}>
                      <Ps1Icon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "重播打字" : "REPLAY"}</span>
                    </Ps1Button>
                    <Ps1Button
                      size="sm"
                      variant="gold"
                      onClick={() => setLineIndex((i) => (i + 1) % DIALOGUE_SCRIPT.length)}
                    >
                      <span>{isZh ? "下一句 ▼" : "ADVANCE ▼"}</span>
                    </Ps1Button>
                  </div>
                </div>
              </div>
            </div>
          </Ps1Window>
        </section>

        {/* STAGE 3: 3-Column ATB Command Deck (Command Menu + Live Party ATB + Combat Log) */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Gloved-Hand Command Window */}
          <Ps1Window
            tint={windowTint}
            title={
              isZh
                ? `COMMAND · ${activeHero.name.zh}`
                : `COMMAND · ${activeHero.name.en.toUpperCase()}`
            }
            badge={
              <Ps1Badge tone="win">
                {heroReady ? (isZh ? "★ 就绪" : "★ READY") : `${Math.floor(activeHero.atb)}%`}
              </Ps1Badge>
            }
            className="lg:col-span-4"
          >
            <div className="space-y-1.5" role="menu">
              {COMMANDS.map((cmd) => {
                const active = selectedCmd === cmd.id;
                return (
                  <button
                    key={cmd.id}
                    type="button"
                    role="menuitem"
                    onClick={() => executeCommand(cmd.id)}
                    onMouseEnter={() => setSelectedCmd(cmd.id)}
                    style={{
                      backgroundColor: active ? "rgba(255, 255, 255, 0.14)" : "transparent",
                      borderColor: active ? "rgba(255, 224, 120, 0.72)" : "transparent",
                    }}
                    className="ps1-transition flex w-full cursor-pointer items-center gap-2 rounded-[2px] border px-2 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]"
                  >
                    <Ps1PointerCursor active={active} />
                    <Ps1Icon
                      icon={cmd.icon}
                      size="xs"
                      className={
                        active ? "text-[var(--ps1-win-gold)]" : "text-[var(--ps1-win-cyan)]"
                      }
                    />
                    <div className="min-w-0 flex-1">
                      <div
                        className={[
                          "ps1-display ps1-text-shadow truncate text-xs font-bold",
                          active ? "text-[var(--ps1-win-gold)]" : "text-[var(--ps1-win-ink)]",
                        ].join(" ")}
                      >
                        {isZh ? cmd.label.zh : cmd.label.en}
                      </div>
                      <div className="ps1-mono truncate text-[10px] text-[var(--ps1-win-ink-muted)]">
                        {isZh ? cmd.sub.zh : cmd.sub.en}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Ps1Window>

          {/* Center: Live Party ATB Status Table */}
          <Ps1Window
            tint={windowTint}
            title={isZh ? "PARTY ATB · 点击切换出招角色" : "PARTY ATB · SELECT HERO"}
            className="lg:col-span-4"
          >
            <div className="space-y-3">
              {heroes.map((hero) => {
                const isSelected = hero.id === activeHero.id;
                const ready = hero.atb >= 100;
                return (
                  <button
                    key={hero.id}
                    type="button"
                    onClick={() => setActiveHeroId(hero.id)}
                    style={{
                      borderColor: isSelected ? "var(--ps1-win-gold)" : "var(--ps1-win-rule)",
                      backgroundColor: isSelected
                        ? "rgba(255, 255, 255, 0.1)"
                        : "rgba(0, 8, 28, 0.35)",
                    }}
                    className="ps1-transition block w-full min-w-0 cursor-pointer rounded-[3px] border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="ps1-display ps1-text-shadow text-xs font-bold text-[var(--ps1-win-ink)]">
                        {isSelected ? "▶ " : ""}
                        {isZh ? hero.name.zh : hero.name.en}
                        {hero.guarding ? (isZh ? " [防]" : " [GRD]") : ""}
                      </span>
                      <span
                        className={[
                          "ps1-mono text-[10px] font-bold",
                          ready ? "text-[var(--ps1-win-gold)]" : "text-[var(--ps1-win-cyan)]",
                        ].join(" ")}
                      >
                        HP {hero.hp} · MP {hero.mp}
                      </span>
                    </div>
                    <Ps1AtbBar
                      label="ATB"
                      value={Math.floor(hero.atb)}
                      max={100}
                      tone="atb"
                      readout={ready ? "READY!" : `${Math.floor(hero.atb)}%`}
                      onCobalt
                      compact
                    />
                  </button>
                );
              })}
            </div>
          </Ps1Window>

          {/* Right: Combat Transcript Log (Strategy-Guide Panel) */}
          <Ps1Window
            variant="panel"
            title={isZh ? "COMBAT LOG · 战况记录" : "COMBAT LOG"}
            badge={<Ps1Badge tone="cyan">{combatLog.length} EVENTS</Ps1Badge>}
            className="lg:col-span-4"
          >
            <div className="space-y-2.5" aria-live="polite">
              {combatLog.map((entry) => (
                <div
                  key={entry.id}
                  style={{
                    borderColor: "var(--ps1-rule)",
                    backgroundColor: "var(--ps1-bg-surface)",
                  }}
                  className="rounded-[2px] border px-3 py-2"
                >
                  <div className="mb-0.5 flex items-center justify-between gap-2">
                    <Ps1Badge tone={entry.tone}>{entry.turn}</Ps1Badge>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--ps1-ink-secondary)]">
                    {entry.text}
                  </p>
                </div>
              ))}
            </div>
          </Ps1Window>
        </section>
      </div>
    </div>
  );
}
