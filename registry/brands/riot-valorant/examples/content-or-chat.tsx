import { FileText, MessageSquare, Radio, Send } from "lucide-react";
import * as React from "react";
import {
  ProtocolVMark,
  ValorantBadge,
  ValorantButton,
  ValorantChamferCard,
  ValorantTabs,
} from "../primitives";

type PatchSection = "operatives" | "weapons" | "maps";

interface SquadMsg {
  id: string;
  sender: string;
  tag: "ECO" | "FORCE" | "ROTATE";
  time: string;
  body: string;
}

export default function ValorantContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<PatchSection>("operatives");
  const [draft, setDraft] = React.useState("");
  const [calloutTag, setCalloutTag] = React.useState<SquadMsg["tag"]>("ROTATE");
  const [messages, setMessages] = React.useState<SquadMsg[]>([
    {
      id: "m1",
      sender: "VANGUARD#8842",
      tag: "FORCE",
      time: "01:28",
      body: isZh
        ? "对方经济见底，本回合全起半甲突击步枪强压 A 主道。"
        : "Enemy economy broken — force rifles + light shields and explode A-Main.",
    },
    {
      id: "m2",
      sender: "OBSIDIAN#992",
      tag: "ROTATE",
      time: "01:14",
      body: isZh
        ? "中路相位烟已就位，声呐箭探测到 B 区仅剩 1 名哨卫，准备转点 B。"
        : "Mid phase smoke ready; sonar bolt tags solo sentinel on B — fast rotate B.",
    },
  ]);

  const patchData: Record<
    PatchSection,
    {
      code: string;
      title: string;
      badge: string;
      entries: Array<{ head: string; delta: string; desc: string }>;
    }
  > = {
    operatives: {
      code: "PATCH 4.08 // OP",
      title: isZh ? "干员技能与充能平衡调整" : "OPERATIVE KIT & ULTIMATE TUNING",
      badge: "5 AGENTS",
      entries: [
        {
          head: "KESTREL // Zero-Frame Dash",
          delta: isZh ? "激活窗 12s → 10s" : "Window 12s -> 10s",
          desc: isZh
            ? "缩短冲刺预备窗口，鼓励决斗者在道具配合下果断突破而非长时间架枪。"
            : "Tightens dash readiness window to reward synchronized entry timing over passive off-angle holding.",
        },
        {
          head: "BASTION // Sector Lockdown",
          delta: isZh ? "充能点数 7 → 8" : "Ult Cost 7 -> 8",
          desc: isZh
            ? "提高终极技点数需求，平衡加时赛关键包点回防的统治力。"
            : "Adjusts ultimate orb requirement to balance overtime retake control on compact bomb sites.",
        },
      ],
    },
    weapons: {
      code: "PATCH 4.08 // ARMORY",
      title: isZh ? "步枪首发精度与经济定价校准" : "RIFLE FIRST-SHOT & ECONOMY CALIBRATION",
      badge: "ARMORY",
      entries: [
        {
          head: "Phantom S2 // 30m Damage Falloff",
          delta: "124 -> 140 DMG",
          desc: isZh
            ? "略微延伸中距离爆头致死衰减阈值，拉平两把主力步枪在长廊图中的出场率。"
            : "Extends medium-range headshot threshold to equalize main-rifle viability on long sightline maps.",
        },
        {
          head: "Spectre // Running Error",
          delta: "+14% Spread",
          desc: isZh
            ? "增加移动射击扩散系数，强化急停控枪在强起经济回合的价值。"
            : "Increases moving inaccuracy to reward counter-strafe discipline in force-buy rounds.",
        },
      ],
    },
    maps: {
      code: "PATCH 4.08 // SECTOR",
      title: isZh ? "竞技地图池与掩体视野修正" : "COMPETITIVE MAP POOL & SIGHTLINE FIXES",
      badge: "ASCENT-ZERO",
      entries: [
        {
          head: "ASCENT-ZERO // B-Market Crate",
          delta: isZh ? "可穿透度降低" : "Wallbang Reduced",
          desc: isZh
            ? "提高 B 市场入口箱体材质厚度，减少开局固定穿点带来的无交互击杀。"
            : "Upgrades B-Market corner crate material density to curb uncontested opening spam kills.",
        },
      ],
    },
  };

  const doc = patchData[section];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m${prev.length + 1}`,
        sender: "YOU#0001",
        tag: calloutTag,
        time: "00:58",
        body: text,
      },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--vlr-bg)",
        color: "var(--vlr-ink)",
        fontFamily: "var(--vlr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <div
          style={{
            backgroundColor: "var(--vlr-bg-card)",
            borderColor: "var(--vlr-border)",
          }}
          className="vlr-chamfer flex flex-wrap items-center justify-between gap-3 border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <ProtocolVMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-primary-ink)" }}
                className="text-[10.5px] font-bold uppercase"
              >
                ACT 04 INTELLIGENCE & SQUAD COMMS
              </div>
              <h1
                style={{ fontFamily: "var(--vlr-font-display)" }}
                className="truncate text-xl font-bold tracking-[0.04em] uppercase"
              >
                {isZh ? "平衡补丁简报与五排战术通讯" : "Act Balance Patch Notes & Squad Comms"}
              </h1>
            </div>
          </div>

          <ValorantTabs
            ariaLabel={isZh ? "补丁分类" : "Patch category"}
            value={section}
            onChange={setSection}
            options={[
              { value: "operatives", label: isZh ? "干员" : "OPERATIVES" },
              { value: "weapons", label: isZh ? "军械" : "WEAPONS" },
              { value: "maps", label: isZh ? "地图" : "MAPS" },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Patch Notes */}
          <div className="min-w-0 lg:col-span-7">
            <ValorantChamferCard
              code={doc.code}
              title={doc.title}
              action={
                <ValorantBadge tone="crimson">
                  <FileText size={11} />
                  <span>{doc.badge}</span>
                </ValorantBadge>
              }
            >
              <div className="vlr-hud-in space-y-3 p-5">
                {doc.entries.map((entry) => (
                  <article
                    key={entry.head}
                    style={{
                      backgroundColor: "var(--vlr-bg-subtle)",
                      borderColor: "var(--vlr-border)",
                    }}
                    className="space-y-2 border p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2
                        style={{ fontFamily: "var(--vlr-font-display)", color: "var(--vlr-ink)" }}
                        className="text-base font-bold tracking-[0.04em] uppercase"
                      >
                        {entry.head}
                      </h2>
                      <ValorantBadge tone="amber">{entry.delta}</ValorantBadge>
                    </div>
                    <p
                      style={{ color: "var(--vlr-ink-secondary)" }}
                      className="text-[13.5px] leading-relaxed"
                    >
                      {entry.desc}
                    </p>
                  </article>
                ))}
              </div>
            </ValorantChamferCard>
          </div>

          {/* Right: 5-Stack Tactical Comms */}
          <div className="min-w-0 lg:col-span-5">
            <ValorantChamferCard
              code="COMMS-5"
              accent="teal"
              title={isZh ? "小队战术报点频道" : "SQUAD TACTICAL COMMS"}
              action={
                <ValorantBadge tone="teal">
                  <Radio size={11} className="vlr-scan-pulse" />
                  <span>VOICE LIVE</span>
                </ValorantBadge>
              }
            >
              <div className="space-y-3 p-4">
                <div className="space-y-2.5">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      style={{
                        backgroundColor: "var(--vlr-bg-subtle)",
                        borderColor: "var(--vlr-border)",
                      }}
                      className="space-y-1.5 border p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-ink)" }}
                          className="text-xs font-bold"
                        >
                          {m.sender}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <ValorantBadge
                            tone={
                              m.tag === "FORCE" ? "crimson" : m.tag === "ROTATE" ? "teal" : "amber"
                            }
                          >
                            [{m.tag}]
                          </ValorantBadge>
                          <span
                            style={{
                              fontFamily: "var(--vlr-font-mono)",
                              color: "var(--vlr-ink-muted)",
                            }}
                            className="vlr-tabular text-[10.5px]"
                          >
                            {m.time}
                          </span>
                        </div>
                      </div>
                      <p
                        style={{ color: "var(--vlr-ink-secondary)" }}
                        className="text-xs leading-relaxed"
                      >
                        {m.body}
                      </p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSend} className="space-y-2.5 pt-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(["ECO", "FORCE", "ROTATE"] as const).map((t) => (
                      <ValorantButton
                        key={t}
                        variant={calloutTag === t ? "teal" : "outline"}
                        size="xs"
                        onClick={() => setCalloutTag(t)}
                      >
                        [{t}]
                      </ValorantButton>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={
                        isZh
                          ? "输入报点指令（如：A 点两颗烟后同步进场）..."
                          : "Enter tactical callout..."
                      }
                      aria-label={isZh ? "输入战术报点" : "Tactical callout message"}
                      style={{
                        backgroundColor: "var(--vlr-bg-card)",
                        borderColor: "var(--vlr-input)",
                        color: "var(--vlr-ink)",
                      }}
                      className="vlr-ctrl vlr-focus min-w-0 flex-1 border px-3 py-2 text-xs"
                    />
                    <ValorantButton
                      type="submit"
                      variant="crimson"
                      size="sm"
                      disabled={!draft.trim()}
                    >
                      <Send size={13} />
                      <span>{isZh ? "发送" : "SEND"}</span>
                    </ValorantButton>
                  </div>
                  <div
                    style={{ color: "var(--vlr-ink-muted)" }}
                    className="flex items-center gap-1.5 text-[11px]"
                  >
                    <MessageSquare size={12} />
                    <span>
                      {isZh
                        ? "频道已加密 · 仅 5 人排位队列可见"
                        : "Encrypted 5-stack party channel"}
                    </span>
                  </div>
                </form>
              </div>
            </ValorantChamferCard>
          </div>
        </div>
      </div>
    </div>
  );
}
