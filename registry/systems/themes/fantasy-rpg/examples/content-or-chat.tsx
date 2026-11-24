import {
  Coins,
  Compass,
  Crown,
  Dices,
  Feather,
  Flame,
  RotateCcw,
  ScrollText,
  Send,
  Shield,
  Sparkles,
  Swords,
  Wand2,
} from "lucide-react";
import * as React from "react";
import {
  RpgBadge,
  RpgButton,
  RpgFrame,
  RpgIcon,
  RpgInput,
  RpgMeter,
  type RpgLocale,
} from "../primitives";

interface EncounterBranch {
  id: string;
  label: { zh: string; en: string };
  checkTag: string;
  dice: "d20" | "2d6";
  dc: number;
  mod: number;
  mpCost?: number;
  icon: typeof Dices;
  variant: "gold" | "ruby" | "sapphire" | "emerald";
  onPass: {
    hp: number;
    mp: number;
    xp: number;
    gold: number;
    text: { zh: string; en: string };
  };
  onFail: {
    hp: number;
    mp: number;
    xp: number;
    gold: number;
    text: { zh: string; en: string };
  };
}

interface EncounterScene {
  id: string;
  chapter: string;
  location: { zh: string; en: string };
  title: { zh: string; en: string };
  narrative: { zh: string; en: string };
  branches: EncounterBranch[];
}

const ENCOUNTERS: EncounterScene[] = [
  {
    id: "tavern",
    chapter: "SCENE I · HEARTH",
    location: { zh: "余烬提灯酒馆", en: "The Cinder Lantern Tavern" },
    title: { zh: "灰袍行商的火漆密函", en: "The Ash-Broker's Wax-Sealed Letter" },
    narrative: {
      zh: "雨点敲打黑曜橡木窗棂。角落里的灰袍行商推过一卷盖着双菱火漆的羊皮纸，低声称沉钟古塔的铜锁今夜会随退潮显露。",
      en: "Rain taps the leaded panes. From a shadowed oak booth, a hooded ash-broker slides a double-diamond wax scroll across the table, whispering that low tide will bare the Sunken Belltower lock tonight.",
    },
    branches: [
      {
        id: "parley",
        label: { zh: "以公会信物交涉探听底细", en: "Parley with Guild Signet" },
        checkTag: "d20 +3 CHA · DC 12",
        dice: "d20",
        dc: 12,
        mod: 3,
        icon: Crown,
        variant: "gold",
        onPass: {
          hp: 0,
          mp: 0,
          xp: 55,
          gold: 25,
          text: {
            zh: "行商认出你的余烬戒，主动让出沉钟塔密径简图与 25 金币定金。",
            en: "Recognizing your Ember Signet, the broker yields a secret causeway sketch and 25 gp retainer.",
          },
        },
        onFail: {
          hp: -6,
          mp: 0,
          xp: 20,
          gold: -10,
          text: {
            zh: "交涉僵持，你在暗巷撤离时遭扒手划伤，损失 6 HP 与 10 金币。",
            en: "The parley sours; a cutpurse nicks your sleeve in the alley (-6 HP, -10 gp).",
          },
        },
      },
      {
        id: "ward",
        label: { zh: "咏唱蓝宝石真言探测符印", en: "Cast Sapphire Truth Ward" },
        checkTag: "2d6 +2 INT · DC 8 (-10 MP)",
        dice: "2d6",
        dc: 8,
        mod: 2,
        mpCost: 10,
        icon: Wand2,
        variant: "sapphire",
        onPass: {
          hp: 0,
          mp: -10,
          xp: 70,
          gold: 10,
          text: {
            zh: "法印亮起冷蓝微光，揭穿信笺暗藏的伪造坐标，全队识破埋伏 (+70 XP)。",
            en: "Sapphire runes reveal a forged coordinate ink layer, saving the party from an ambush (+70 XP).",
          },
        },
        onFail: {
          hp: -8,
          mp: -10,
          xp: 25,
          gold: 0,
          text: {
            zh: "火漆上的旧咒反噬指尖，灼伤 8 HP，但仍记录下部分残缺符文。",
            en: "An old counter-ward singes your fingers (-8 HP), though partial glyph notes remain.",
          },
        },
      },
      {
        id: "hearth",
        label: { zh: "点一壶暖姜蜜酒并围炉休整", en: "Rest by the Oak Hearth" },
        checkTag: "2d6 +1 WIS · DC 6",
        dice: "2d6",
        dc: 6,
        mod: 1,
        icon: Flame,
        variant: "emerald",
        onPass: {
          hp: 20,
          mp: 16,
          xp: 25,
          gold: -5,
          text: {
            zh: "壁炉余温驱散湿寒，旅队恢复 +20 HP、+16 MP，并听闻北堤守火传言。",
            en: "Hearth warmth restores +20 HP and +16 MP while tavern ballads hint at the northern brazier.",
          },
        },
        onFail: {
          hp: 8,
          mp: 6,
          xp: 10,
          gold: -5,
          text: {
            zh: "酒馆喧闹令你浅眠片刻，仅恢复 +8 HP 与 +6 MP。",
            en: "Rowdy dice tables cut rest short, recovering +8 HP and +6 MP.",
          },
        },
      },
    ],
  },
  {
    id: "causeway",
    chapter: "SCENE II · MARSH",
    location: { zh: "沉钟湿地石板古道", en: "Mist-Bound Marsh Causeway" },
    title: { zh: "雾中三响铜钟与铁甲游魂", en: "The Third Toll & Marsh Sentinel" },
    narrative: {
      zh: "退潮后的青石古道覆满银灰水雾。残破灯柱旁矗立着一尊身披青铜甲的古塔守卫，胸前灯笼忽明忽暗。",
      en: "Silver mist drifts over the low-tide flagstones. Beside a cracked brazier stands a bronze-armored belltower sentinel, its chest lantern flickering in warning.",
    },
    branches: [
      {
        id: "clash",
        label: { zh: "挥动烬铁长剑强破守卫架势", en: "Strike with Cinderbrand Blade" },
        checkTag: "d20 +4 STR · DC 13",
        dice: "d20",
        dc: 13,
        mod: 4,
        icon: Swords,
        variant: "ruby",
        onPass: {
          hp: -5,
          mp: 0,
          xp: 85,
          gold: 30,
          text: {
            zh: "剑锋击碎铜盾扣锁，守卫化作余烬散去，留下 30 枚旧纪元金币与 +85 XP。",
            en: "Your blade shatters the bronze clasp; the sentinel dissolves into embers (+85 XP, +30 gp).",
          },
        },
        onFail: {
          hp: -16,
          mp: 0,
          xp: 30,
          gold: 0,
          text: {
            zh: "重戟横扫震退旅队，承受 16 HP 钝击伤害后勉强退回石堤。",
            en: "A sweeping halberd blow rattles your shield (-16 HP) before you regroup on dry stone.",
          },
        },
      },
      {
        id: "scout",
        label: { zh: "绕行芦苇暗径点亮引路灯柱", en: "Flank & Light the Marsh Brazier" },
        checkTag: "d20 +3 DEX · DC 11",
        dice: "d20",
        dc: 11,
        mod: 3,
        icon: Compass,
        variant: "emerald",
        onPass: {
          hp: 0,
          mp: 6,
          xp: 75,
          gold: 15,
          text: {
            zh: "提灯金火瞬间驱散沼雾，守卫单膝行礼让出通往地窟的石阶 (+75 XP)。",
            en: "The lit brazier parts the ash fog; the sentinel salutes and opens the crypt stair (+75 XP).",
          },
        },
        onFail: {
          hp: -10,
          mp: 0,
          xp: 25,
          gold: 0,
          text: {
            zh: "湿滑苔藓暴露行踪，擦伤 10 HP 才成功点燃灯芯。",
            en: "Slick moss betrays your footing (-10 HP) before the tinder finally catches.",
          },
        },
      },
      {
        id: "banish",
        label: { zh: "施放星盘安魂咒平息执念", en: "Channel Astrolabe Requiem" },
        checkTag: "2d6 +3 INT · DC 9 (-12 MP)",
        dice: "2d6",
        dc: 9,
        mod: 3,
        mpCost: 12,
        icon: Sparkles,
        variant: "sapphire",
        onPass: {
          hp: 6,
          mp: -12,
          xp: 90,
          gold: 20,
          text: {
            zh: "钟鸣归于宁静，守卫赠予一枚纯净魔力碎片 (+90 XP, +6 HP)。",
            en: "The bell tolls softly in peace; the guardian bestows a pure mana shard (+90 XP, +6 HP).",
          },
        },
        onFail: {
          hp: -9,
          mp: -12,
          xp: 30,
          gold: 0,
          text: {
            zh: "咒文在湿地回声中偏折，损耗 12 MP 与 9 HP，但雾势有所减弱。",
            en: "Mist echoes fracture the chant (-12 MP, -9 HP), though the fog thins.",
          },
        },
      },
    ],
  },
];

interface ChronicleEntry {
  id: string;
  turn: number;
  tag: string;
  tone: "gold" | "hp" | "mp" | "xp" | "muted";
  rollSummary?: string;
  text: { zh: string; en: string };
}

interface LastRoll {
  formula: string;
  raw: number[];
  mod: number;
  total: number;
  dc?: number;
  outcome?: "pass" | "fail" | "crit" | "fumble";
  seq: number;
}

const INITIAL_LOG: ChronicleEntry[] = [
  {
    id: "init-1",
    turn: 1,
    tag: "CHRONICLE",
    tone: "gold",
    text: {
      zh: "第四纪元秋末，守灯小队抵达余烬提灯酒馆。壁炉火光映照着沉钟湿地的潮汐星表。",
      en: "Late autumn, Era IV. The Lantern fellowship arrives at the Cinder Lantern Tavern as tide charts foretell a rare marsh ebb.",
    },
  },
  {
    id: "init-2",
    turn: 1,
    tag: "D20 +2 WIS",
    tone: "mp",
    rollSummary: "16 + 2 = 18 (PASS)",
    text: {
      zh: "你在酒馆悬赏板下方察觉一枚新鲜的双菱火漆印记，指向角落里的灰袍行商。",
      en: "Beneath the tavern bounty board you spot a fresh double-diamond wax seal pointing toward the hooded ash-broker.",
    },
  },
];

function rollDie(sides: number): number {
  return Math.floor(Math.random() * sides) + 1;
}

export default function FantasyRpgContent({ locale = "zh" }: { locale?: RpgLocale }) {
  const isZh = locale === "zh";

  const [sceneIdx, setSceneIdx] = React.useState(0);
  const [turn, setTurn] = React.useState(2);
  const [hp, setHp] = React.useState(84);
  const [mp, setMp] = React.useState(48);
  const [xp, setXp] = React.useState(320);
  const [gold, setGold] = React.useState(142);
  const [log, setLog] = React.useState<ChronicleEntry[]>(INITIAL_LOG);
  const [lastRoll, setLastRoll] = React.useState<LastRoll>({
    formula: "1d20 + 2",
    raw: [16],
    mod: 2,
    total: 18,
    dc: 12,
    outcome: "pass",
    seq: 1,
  });
  const [noteDraft, setNoteDraft] = React.useState("");

  const scene = ENCOUNTERS[sceneIdx] ?? ENCOUNTERS[0];

  const handleQuickRoll = (kind: "d20" | "2d6") => {
    const raw = kind === "d20" ? [rollDie(20)] : [rollDie(6), rollDie(6)];
    const mod = kind === "d20" ? 3 : 2;
    const total = raw.reduce((a, b) => a + b, 0) + mod;
    const isCrit = kind === "d20" && raw[0] === 20;
    const isFumble = kind === "d20" && raw[0] === 1;

    setLastRoll((prev) => ({
      formula: kind === "d20" ? "1d20 + 3" : "2d6 + 2",
      raw,
      mod,
      total,
      outcome: isCrit ? "crit" : isFumble ? "fumble" : undefined,
      seq: prev.seq + 1,
    }));

    setLog((prev) => [
      {
        id: `roll-${Date.now()}-${prev.length}`,
        turn,
        tag: kind === "d20" ? "FREE D20" : "FREE 2D6",
        tone: isCrit ? "xp" : isFumble ? "hp" : "gold",
        rollSummary: `[${raw.join("+")}] + ${mod} = ${total}`,
        text: {
          zh: isCrit
            ? "大成功！自然 20 映亮酒馆铜灯，全队士气高涨。"
            : isFumble
              ? "大失败！自然 1 滚落橡木桌缝，空气骤然凝滞。"
              : `桌面自由掷骰（${kind}）：点数组合 [${raw.join(" + ")}] 加值 +${mod}，总计 ${total}。`,
          en: isCrit
            ? "Natural 20! Golden sparks flare along the tavern lantern as fortune favors your fellowship."
            : isFumble
              ? "Natural 1! The die clatters into an oak seam as an ominous silence falls."
              : `Tabletop ${kind} roll: [${raw.join(" + ")}] + ${mod} modifier = ${total}.`,
        },
      },
      ...prev,
    ]);
  };

  const handleBranch = (branch: EncounterBranch) => {
    if (branch.mpCost && mp < branch.mpCost) {
      setLog((prev) => [
        {
          id: `mp-${Date.now()}`,
          turn,
          tag: "LOW MP",
          tone: "mp",
          text: {
            zh: `奥术法力不足（需要 ${branch.mpCost} MP），请先于壁炉休整或改选其他行动。`,
            en: `Insufficient Arcana (${branch.mpCost} MP required). Rest by the hearth or choose another branch.`,
          },
        },
        ...prev,
      ]);
      return;
    }

    const raw = branch.dice === "d20" ? [rollDie(20)] : [rollDie(6), rollDie(6)];
    const sum = raw.reduce((a, b) => a + b, 0);
    const total = sum + branch.mod;
    const isCrit = branch.dice === "d20" && raw[0] === 20;
    const isFumble = branch.dice === "d20" && raw[0] === 1;
    const passed = isCrit || (!isFumble && total >= branch.dc);
    const res = passed ? branch.onPass : branch.onFail;

    setHp((v) => Math.max(4, Math.min(100, v + res.hp)));
    setMp((v) => Math.max(0, Math.min(60, v + res.mp)));
    setXp((v) => (v + res.xp >= 500 ? v + res.xp - 500 : v + res.xp));
    setGold((g) => Math.max(0, g + res.gold));
    setTurn((t) => t + 1);

    setLastRoll((prev) => ({
      formula: `${branch.dice} + ${branch.mod}`,
      raw,
      mod: branch.mod,
      total,
      dc: branch.dc,
      outcome: isCrit ? "crit" : isFumble ? "fumble" : passed ? "pass" : "fail",
      seq: prev.seq + 1,
    }));

    setLog((prev) => [
      {
        id: `act-${Date.now()}-${prev.length}`,
        turn,
        tag: passed ? "PASS" : "FAIL",
        tone: passed ? "xp" : "hp",
        rollSummary: `${branch.dice}[${raw.join("+")}]+${branch.mod}=${total} vs DC ${branch.dc}`,
        text: res.text,
      },
      ...prev,
    ]);

    setSceneIdx((idx) => (idx + 1) % ENCOUNTERS.length);
  };

  const handleInscribeNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteDraft.trim();
    if (!trimmed) return;
    setLog((prev) => [
      {
        id: `note-${Date.now()}`,
        turn,
        tag: "QUILL",
        tone: "muted",
        text: { zh: trimmed, en: trimmed },
      },
      ...prev,
    ]);
    setNoteDraft("");
  };

  return (
    <div className="rpg-root rpg-parchment min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Encounter Header & Party Vitals Strip */}
        <header className="mb-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <RpgBadge tone="gold">
                <RpgIcon icon={Dices} size="xs" />
                <span>
                  {isZh ? "桌面酒馆与遭遇编年史" : "TABLETOP TAVERN & ENCOUNTER CHRONICLE"}
                </span>
              </RpgBadge>
              <RpgBadge tone="plate">
                <span>
                  {isZh ? `第 ${turn} 回合` : `TURN ${turn}`} · {gold} GP
                </span>
              </RpgBadge>
            </div>
            <RpgButton
              size="sm"
              variant="outline"
              onClick={() => {
                setSceneIdx(0);
                setTurn(2);
                setHp(84);
                setMp(48);
                setXp(320);
                setGold(142);
                setLog(INITIAL_LOG);
              }}
            >
              <RpgIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重开遭遇" : "Reset Chronicle"}</span>
            </RpgButton>
          </div>

          <RpgFrame ornate={false} className="p-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <RpgMeter kind="hp" label={isZh ? "生命值" : "Vitality"} current={hp} max={100} />
              <RpgMeter kind="mp" label={isZh ? "奥术法力" : "Arcana"} current={mp} max={60} />
              <RpgMeter kind="xp" label={isZh ? "编年历练" : "Chronicle"} current={xp} max={500} />
            </div>
          </RpgFrame>
        </header>

        {/* Main 12-Col Encounter Bench: Left Narrative & Choices (7) | Right Dice Tray & Parchment Log (5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column (7): Active Tabletop Encounter & Action Branches */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <RpgFrame className="p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rpg-border)] pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rpg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--rpg-gold-text)]">
                    {scene.chapter}
                  </span>
                  <RpgBadge tone="muted">
                    <RpgIcon icon={Flame} size="xs" />
                    <span>{isZh ? scene.location.zh : scene.location.en}</span>
                  </RpgBadge>
                </div>
                <span className="rpg-mono inline-flex items-center gap-1 text-xs font-semibold text-[var(--rpg-gold-text)]">
                  <RpgIcon icon={Coins} size="xs" />
                  <span>{gold} GP</span>
                </span>
              </div>

              <h1 className="rpg-display text-2xl font-bold text-[var(--rpg-ink)] sm:text-3xl">
                {isZh ? scene.title.zh : scene.title.en}
              </h1>

              <p className="rpg-serif mt-3 text-base leading-relaxed text-[var(--rpg-ink-secondary)]">
                {isZh ? scene.narrative.zh : scene.narrative.en}
              </p>

              {/* Dialogue & Action Branch Choices */}
              <div className="mt-6 space-y-3 border-t border-[var(--rpg-border)] pt-5">
                <div className="rpg-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                  {isZh
                    ? "择一行动分支并自动掷骰检定"
                    : "CHOOSE A DIALOGUE / ACTION BRANCH TO ROLL"}
                </div>

                {scene.branches.map((branch) => {
                  const lockedMp = Boolean(branch.mpCost && mp < branch.mpCost);
                  return (
                    <div
                      key={branch.id}
                      style={{
                        borderColor: "var(--rpg-border-strong)",
                        backgroundColor: "var(--rpg-bg-elevated)",
                      }}
                      className="flex flex-col justify-between gap-3 rounded-[3px] border p-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--rpg-ink)]">
                          <RpgIcon
                            icon={branch.icon}
                            size="sm"
                            className="text-[var(--rpg-gold-text)]"
                          />
                          <span>{isZh ? branch.label.zh : branch.label.en}</span>
                        </div>
                        <div className="rpg-mono mt-1 text-[11px] text-[var(--rpg-ink-muted)]">
                          {branch.checkTag}
                        </div>
                      </div>
                      <RpgButton
                        size="sm"
                        variant={branch.variant}
                        disabled={lockedMp}
                        onClick={() => handleBranch(branch)}
                      >
                        <RpgIcon icon={Dices} size="xs" />
                        <span>{isZh ? "掷骰执行" : "Roll & Act"}</span>
                      </RpgButton>
                    </div>
                  );
                })}
              </div>
            </RpgFrame>

            {/* Quill Note Inscription Form */}
            <RpgFrame variant="elevated" ornate={false} className="p-5">
              <form
                onSubmit={handleInscribeNote}
                className="flex flex-col gap-3 sm:flex-row sm:items-end"
              >
                <div className="min-w-0 flex-1">
                  <RpgInput
                    id="rpg-quill-note"
                    label={
                      isZh
                        ? "鹅毛笔自录编年史（酒馆发言 / 跑团笔记）"
                        : "INSCRIBE CUSTOM CHRONICLE ENTRY"
                    }
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder={
                      isZh
                        ? "例如：瑟伦将沉钟塔铜钥收入腰间暗袋..."
                        : "e.g. Seren tucks the bronze Belltower key beneath her cloak..."
                    }
                  />
                </div>
                <RpgButton type="submit" variant="gold" disabled={!noteDraft.trim()}>
                  <RpgIcon icon={Send} size="xs" />
                  <span>{isZh ? "落笔入卷" : "Inscribe"}</span>
                </RpgButton>
              </form>
            </RpgFrame>
          </div>

          {/* Right Column (5): Interactive Dice Tray + Parchment Chronicle Log */}
          <aside className="min-w-0 space-y-6 lg:col-span-5">
            {/* Tabletop Dice Tray */}
            <RpgFrame variant="elevated" className="p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rpg-mono inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                  <RpgIcon icon={Dices} size="xs" />
                  <span>{isZh ? "橡木掷骰盘" : "OAK DICE TRAY"}</span>
                </span>
                {lastRoll.outcome ? (
                  <RpgBadge
                    tone={lastRoll.outcome === "crit" || lastRoll.outcome === "pass" ? "xp" : "hp"}
                  >
                    {lastRoll.outcome === "crit"
                      ? "NAT 20 · CRIT"
                      : lastRoll.outcome === "fumble"
                        ? "NAT 1 · FUMBLE"
                        : lastRoll.outcome === "pass"
                          ? "CHECK PASSED"
                          : "CHECK FAILED"}
                  </RpgBadge>
                ) : null}
              </div>

              <div
                key={lastRoll.seq}
                className="rpg-dice-tumble rpg-frame-inset flex items-center justify-between gap-4 p-4"
              >
                <div className="min-w-0">
                  <div className="rpg-mono text-[10px] uppercase text-[var(--rpg-ink-muted)]">
                    {lastRoll.formula}
                    {lastRoll.dc ? ` · DC ${lastRoll.dc}` : ""}
                  </div>
                  <div className="rpg-mono mt-1 text-xs text-[var(--rpg-ink-secondary)]">
                    {isZh ? "骰面：" : "RAW: "}[{lastRoll.raw.join(" + ")}] + {lastRoll.mod}
                  </div>
                </div>
                <div
                  style={{
                    borderColor: "var(--rpg-gold)",
                    backgroundColor: "var(--rpg-bg-surface)",
                  }}
                  className="rpg-display flex h-14 w-14 shrink-0 items-center justify-center rounded-[4px] border-2 text-2xl font-bold text-[var(--rpg-gold-text)]"
                >
                  {lastRoll.total}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <RpgButton size="sm" variant="gold" onClick={() => handleQuickRoll("d20")}>
                  <RpgIcon icon={Dices} size="xs" />
                  <span>{isZh ? "掷 d20 +3" : "Roll d20 +3"}</span>
                </RpgButton>
                <RpgButton size="sm" variant="outline" onClick={() => handleQuickRoll("2d6")}>
                  <RpgIcon icon={Shield} size="xs" />
                  <span>{isZh ? "掷 2d6 +2" : "Roll 2d6 +2"}</span>
                </RpgButton>
              </div>
            </RpgFrame>

            {/* Parchment Chronicle Log */}
            <RpgFrame className="p-5">
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--rpg-border)] pb-3">
                <span className="rpg-mono inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                  <RpgIcon icon={ScrollText} size="xs" />
                  <span>{isZh ? "羊皮卷编年史日志" : "PARCHMENT CHRONICLE LOG"}</span>
                </span>
                <span className="rpg-mono text-[10px] text-[var(--rpg-ink-muted)]">
                  {log.length} {isZh ? "条记载" : "ENTRIES"}
                </span>
              </div>

              <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1">
                {log.map((entry) => (
                  <article key={entry.id} className="rpg-scroll-unfurl rpg-frame-inset p-3.5">
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <RpgBadge tone={entry.tone}>{entry.tag}</RpgBadge>
                        <span className="rpg-mono text-[10px] text-[var(--rpg-ink-muted)]">
                          T{entry.turn}
                        </span>
                      </div>
                      {entry.rollSummary ? (
                        <span className="rpg-mono text-[10px] font-semibold text-[var(--rpg-gold-text)]">
                          {entry.rollSummary}
                        </span>
                      ) : null}
                    </div>
                    <p className="rpg-serif text-xs leading-relaxed text-[var(--rpg-ink)]">
                      {isZh ? entry.text.zh : entry.text.en}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-3 flex items-center gap-1.5 border-t border-[var(--rpg-border-faint)] pt-2.5 text-[11px] text-[var(--rpg-ink-muted)]">
                <RpgIcon icon={Feather} size="xs" className="text-[var(--rpg-gold-text)]" />
                <span className="rpg-serif">
                  {isZh
                    ? "每次行动检定均自动落墨归档并实时同步上方状态槽。"
                    : "Every skill check is inscribed automatically and synced to party vitals."}
                </span>
              </div>
            </RpgFrame>
          </aside>
        </div>
      </div>
    </div>
  );
}
