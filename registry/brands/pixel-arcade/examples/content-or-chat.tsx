import * as React from "react";
import { FastForward, MessageSquare, RotateCcw, Sparkles } from "lucide-react";
import {
  PxlBadge,
  PxlButton,
  PxlCartridgeBar,
  PxlCursor,
  PxlFrame,
  PxlShell,
  PxlSprite,
  type PxlCartridge,
  type PxlLocale,
  type PxlSpriteKind,
} from "../primitives";

interface DialogueNode {
  id: string;
  speakerZh: string;
  speakerEn: string;
  sprite: PxlSpriteKind;
  lineZh: string;
  lineEn: string;
  choices: {
    labelZh: string;
    labelEn: string;
    nextId: string;
    logZh: string;
    logEn: string;
  }[];
}

const DIALOGUE_GRAPH: Record<string, DialogueNode> = {
  intro: {
    id: "intro",
    speakerZh: "星图贤者 · ORIN",
    speakerEn: "ARCHIVIST ORIN",
    sprite: "sage",
    lineZh:
      "欢迎来到 8-Bit 钟楼档案室，旅人！第四枚卡带圣印的脉冲信号刚刚从北塔传来，你准备先调查哪里？",
    lineEn:
      "Welcome to the 8-Bit Clocktower Archive, traveler! A crisp pulse from the 4th ROM Seal just echoed from the North Spire. Where shall we begin?",
    choices: [
      {
        labelZh: "询问北塔机关密码",
        labelEn: "ASK ABOUT NORTH SPIRE CODE",
        nextId: "code",
        logZh: "向贤者 ORIN 打听了北塔像素机关。",
        logEn: "Asked Archivist Orin about the North Spire cipher.",
      },
      {
        labelZh: "前往锻造机器人处强化装备",
        labelEn: "VISIT FORGE BOT 09",
        nextId: "forge",
        logZh: "转身前往地下铁匠铺拜访 FORGE BOT 09。",
        logEn: "Headed downstairs to speak with Forge Bot 09.",
      },
      {
        labelZh: "请求补给一瓶星辰药水",
        labelEn: "REQUEST A STAR ELIXIR",
        nextId: "potion",
        logZh: "向档案室申请了一瓶紧急翡翠药水。",
        logEn: "Requested a backup Star Elixir from the archive.",
      },
    ],
  },
  code: {
    id: "code",
    speakerZh: "星图贤者 · ORIN",
    speakerEn: "ARCHIVIST ORIN",
    sprite: "sage",
    lineZh:
      "听好了：古老的阶梯石门只认四个方向键节拍——上、上、下、右！切换 DMG-01 掌机滤镜还能看见隐藏符文。",
    lineEn:
      "Listen closely: the stepped stone gate unlocks to four directional beats — UP, UP, DOWN, RIGHT! Flipping to DMG-01 olive reveals hidden runes.",
    choices: [
      {
        labelZh: "记下密码并拜访铁匠",
        labelEn: "NOTE CODE & VISIT FORGE BOT",
        nextId: "forge",
        logZh: "记录机关节拍 [↑ ↑ ↓ →] 并前往铁匠铺。",
        logEn: "Logged cipher [UP UP DOWN RIGHT] and moved to the forge.",
      },
      {
        labelZh: "返回大厅重新对话",
        labelEn: "RETURN TO ARCHIVE HALL",
        nextId: "intro",
        logZh: "回到钟楼档案室大厅整理线索。",
        logEn: "Returned to the Clocktower Archive hall.",
      },
    ],
  },
  forge: {
    id: "forge",
    speakerZh: "锻造机械师 · BOT-09",
    speakerEn: "FORGE BOT 09",
    sprite: "forge",
    lineZh:
      "哔——检测到高纯度星辰像素剑！只要投入 2 枚街机金币，我就能在 0 毫秒内为你打磨 3px 锋锐倒角。",
    lineEn:
      "BEEP — Star Blade detected! Drop 2 arcade coins on my anvil and I will temper a razor 3px pixel bevel in zero frames flat.",
    choices: [
      {
        labelZh: "投入 2 枚金币强化武器",
        labelEn: "PAY 2 COINS TO TEMPER BLADE",
        nextId: "tempered",
        logZh: "花费 2 枚金币完成星辰像素剑强化（ATK +5）！",
        logEn: "Spent 2 coins to temper Star Blade (ATK +5)!",
      },
      {
        labelZh: "先回楼上找贤者商量",
        labelEn: "RETURN TO ARCHIVIST ORIN",
        nextId: "intro",
        logZh: "暂缓强化，返回楼上与贤者商议。",
        logEn: "Held coins and returned upstairs to Orin.",
      },
    ],
  },
  potion: {
    id: "potion",
    speakerZh: "勇者队长 · KAI",
    speakerEn: "HERO KAI",
    sprite: "hero",
    lineZh:
      "太及时了！翡翠星辰药水已放入第 3 号背包槽，全队像素红心恢复满格。我们随时可以向北塔进发！",
    lineEn:
      "Right on time! Stashed the Star Elixir in Inventory Slot #3 — party hearts are topped off and ready for the North Spire!",
    choices: [
      {
        labelZh: "查看北塔石门密码",
        labelEn: "CHECK SPIRE GATE CIPHER",
        nextId: "code",
        logZh: "收好星辰药水，核对北塔石门密码。",
        logEn: "Stowed Star Elixir and double-checked the gate code.",
      },
      {
        labelZh: "重新开始本段对话",
        labelEn: "REPLAY SCENE FROM START",
        nextId: "intro",
        logZh: "重整旗鼓，准备迎接下一阶段冒险。",
        logEn: "Regrouped at the entrance for the next quest.",
      },
    ],
  },
  tempered: {
    id: "tempered",
    speakerZh: "锻造机械师 · BOT-09",
    speakerEn: "FORGE BOT 09",
    sprite: "forge",
    lineZh:
      "叮咚！强化成功——星辰像素剑升级为 [STAR BLADE +1]！离散步进光效已激活，祝你一举夺回第四枚圣印。",
    lineEn:
      "DING! Upgrade complete — Star Blade is now [STAR BLADE +1]! Discrete edge sparks online. Go claim that 4th ROM Seal!",
    choices: [
      {
        labelZh: "返回大厅继续探索",
        labelEn: "BACK TO ARCHIVE HALL",
        nextId: "intro",
        logZh: "装备 [STAR BLADE +1] 返回档案室大厅。",
        logEn: "Equipped [STAR BLADE +1] and returned to the hall.",
      },
    ],
  },
};

export default function PixelArcadeDialogueExample({
  locale = "zh",
}: {
  locale?: PxlLocale;
}) {
  const isZh = locale === "zh";
  const [cartridge, setCartridge] = React.useState<PxlCartridge>("auto");
  const [dotGrid, setDotGrid] = React.useState(true);
  const [nodeId, setNodeId] = React.useState<string>("intro");
  const [hoveredChoice, setHoveredChoice] = React.useState(0);
  const [typedLen, setTypedLen] = React.useState(0);

  const [chronicle, setChronicle] = React.useState<
    { id: number; time: string; text: string }[]
  >([
    {
      id: 1,
      time: "00:01",
      text: isZh
        ? "踏入 8-Bit 钟楼档案室，与星图贤者展开对话。"
        : "Entered the 8-Bit Clocktower Archive and greeted Archivist Orin.",
    },
  ]);

  const node = DIALOGUE_GRAPH[nodeId] ?? DIALOGUE_GRAPH.intro;
  const fullLine = isZh ? node.lineZh : node.lineEn;

  React.useEffect(() => {
    setTypedLen(0);
    setHoveredChoice(0);
    const id = window.setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= fullLine.length) {
          window.clearInterval(id);
          return prev;
        }
        return prev + 2;
      });
    }, 28);
    return () => window.clearInterval(id);
  }, [nodeId, fullLine]);

  const isTypingDone = typedLen >= fullLine.length;

  const handleChoose = (choice: DialogueNode["choices"][number]) => {
    const mins = String(chronicle.length + 1).padStart(2, "0");
    setChronicle((prev) => [
      {
        id: Date.now(),
        time: `00:${mins}`,
        text: isZh ? choice.logZh : choice.logEn,
      },
      ...prev.slice(0, 6),
    ]);
    setNodeId(choice.nextId);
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
            ? "DIALOGUE BOX // JRPG 打字机剧情与冒险日志"
            : "DIALOGUE BOX // JRPG TYPEWRITER & CHRONICLE"
        }
      />

      <div className="mx-auto max-w-[1040px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* NPC Quick Jump Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <PxlBadge tone="gold">
              <MessageSquare size={12} strokeWidth={2} />
              <span>{isZh ? "分支剧情实测" : "BRANCHING DIALOGUE"}</span>
            </PxlBadge>
            {(
              [
                { id: "intro", label: isZh ? "贤者 ORIN" : "SAGE ORIN" },
                { id: "forge", label: "FORGE BOT" },
                { id: "potion", label: isZh ? "勇者 KAI" : "HERO KAI" },
              ] as const
            ).map((npc) => (
              <PxlButton
                key={npc.id}
                size="sm"
                variant={nodeId === npc.id ? "gold" : "outline"}
                onClick={() => setNodeId(npc.id)}
              >
                {npc.label}
              </PxlButton>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <PxlButton
              size="sm"
              variant="outline"
              onClick={() => setTypedLen(fullLine.length)}
            >
              <FastForward size={12} strokeWidth={2} />
              <span>{isZh ? "瞬间显示" : "SKIP"}</span>
            </PxlButton>
            <PxlButton
              size="sm"
              variant="blue"
              onClick={() => setTypedLen(0)}
            >
              <RotateCcw size={12} strokeWidth={2} />
              <span>{isZh ? "重播打字" : "REPLAY"}</span>
            </PxlButton>
          </div>
        </div>

        {/* Authentic Double-Border JRPG Typewriter Dialogue Box */}
        <PxlFrame
          variant="dialog"
          title={isZh ? node.speakerZh : node.speakerEn}
          rightSlot={
            <PxlBadge tone={isTypingDone ? "green" : "blue"}>
              <span>
                {isTypingDone
                  ? isZh
                    ? "等待抉择"
                    : "AWAITING INPUT"
                  : isZh
                    ? "输出中..."
                    : "SPEAKING..."}
              </span>
            </PxlBadge>
          }
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
            {/* Pixel Character Portrait */}
            <div className="flex min-w-0 flex-col items-center gap-2 sm:col-span-3">
              <div
                style={{
                  backgroundColor: "var(--pxl-bg)",
                  borderColor: "var(--pxl-border)",
                }}
                className="flex h-24 w-24 items-center justify-center border-4"
              >
                <PxlSprite kind={node.sprite} size={56} className="pxl-bob" />
              </div>
              <span className="pxl-ui text-[10px] font-bold uppercase text-[var(--pxl-gold-text)]">
                NPC // {node.sprite.toUpperCase()}
              </span>
            </div>

            {/* Typewriter Text Box + Branching ▶ Choices */}
            <div className="min-w-0 space-y-4 sm:col-span-9">
              <div
                style={{
                  backgroundColor: "var(--pxl-bg)",
                  borderColor: "var(--pxl-border)",
                }}
                className="min-h-[96px] border-2 p-4 text-sm leading-relaxed text-[var(--pxl-ink)]"
              >
                <span>{fullLine.slice(0, typedLen)}</span>
                <span
                  aria-hidden="true"
                  style={{ color: "var(--pxl-gold-text)" }}
                  className="pxl-blink ml-1.5 inline-block font-bold"
                >
                  {isTypingDone ? "▼" : "█"}
                </span>
              </div>

              {/* Branching Menu Choices */}
              <div className="space-y-1.5">
                <div className="pxl-ui text-[10px] font-bold uppercase text-[var(--pxl-ink-muted)]">
                  {isZh ? "选择你的回应：" : "SELECT YOUR RESPONSE:"}
                </div>
                {node.choices.map((choice, idx) => {
                  const active = hoveredChoice === idx;
                  return (
                    <button
                      key={choice.nextId + idx}
                      type="button"
                      onMouseEnter={() => setHoveredChoice(idx)}
                      onFocus={() => setHoveredChoice(idx)}
                      onClick={() => handleChoose(choice)}
                      style={{
                        backgroundColor: active
                          ? "var(--pxl-surface-alt)"
                          : "var(--pxl-bg)",
                        borderColor: active
                          ? "var(--pxl-gold)"
                          : "var(--pxl-border-muted)",
                        color: "var(--pxl-ink)",
                      }}
                      className="pxl-ui flex w-full cursor-pointer items-center gap-2 border-2 px-3 py-2 text-left text-xs font-bold uppercase"
                    >
                      <PxlCursor active={active} />
                      <span className="min-w-0 flex-1">
                        {isZh ? choice.labelZh : choice.labelEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </PxlFrame>

        {/* Live Adventure Chronicle Log */}
        <PxlFrame
          title={isZh ? "冒险编年史日志" : "ADVENTURE CHRONICLE LOG"}
          rightSlot={
            <PxlBadge tone="neutral">
              <Sparkles size={11} strokeWidth={2} />
              <span>{chronicle.length} LOGS</span>
            </PxlBadge>
          }
        >
          <div className="space-y-2">
            {chronicle.map((entry, idx) => (
              <div
                key={entry.id}
                style={{
                  backgroundColor:
                    idx === 0 ? "var(--pxl-surface-alt)" : "var(--pxl-bg)",
                  borderColor:
                    idx === 0
                      ? "var(--pxl-green)"
                      : "var(--pxl-border-muted)",
                }}
                className="flex items-start gap-3 border-2 px-3 py-2 text-xs"
              >
                <span className="pxl-ui shrink-0 font-bold text-[var(--pxl-blue-text)]">
                  [{entry.time}]
                </span>
                <span className="min-w-0 leading-relaxed text-[var(--pxl-ink-secondary)]">
                  {entry.text}
                </span>
              </div>
            ))}
          </div>
        </PxlFrame>
      </div>
    </PxlShell>
  );
}
