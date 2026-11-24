import { AlertCircle, BookOpen, Camera, Compass, FileText, Send, Sparkles } from "lucide-react";
import * as React from "react";
import {
  AurButton,
  AurCrestMark,
  AurGlassPanel,
  AurIcon,
  AurLuminousBadge,
  AurShell,
  type AurLocale,
  type AurMood,
} from "../primitives";

interface SkyBriefing {
  id: string;
  tag: string;
  mood: AurMood;
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  promptZh: string;
  promptEn: string;
  answerZh: string;
  answerEn: string;
}

const SKY_BRIEFINGS: SkyBriefing[] = [
  {
    id: "b1",
    tag: "SOLAR · 25",
    mood: "boreal",
    titleZh: "第 25 太阳周期高纬磁暴观测窗口",
    titleEn: "Solar Cycle 25 High-Latitude Storm Windows",
    summaryZh: "结合冕洞高速流与日冕物质抛射抵达时刻，锁定未来 72 小时高发亚暴时段。",
    summaryEn:
      "Coronal hole streams and arriving CME fronts point to prime substorm windows over the next 72 hours.",
    promptZh: "今晚特罗姆瑟最值得守候的亚暴爆发时段是什么时候？",
    promptEn: "When is the highest-probability substorm window over Tromsø tonight?",
    answerZh:
      "根据 DSCOVR 卫星监测，南向磁场 Bz 在 22:10 前后进入 -7 nT 区间，叠加 550 km/s 太阳风速，预计 22:30 至 01:45 为特罗姆瑟最活跃的主弧与冠冕爆发窗口，建议优先前往峡湾北岸避开城郊光污染。",
    answerEn:
      "DSCOVR readings show southward Bz dipping near -7 nT around 22:10 alongside 550 km/s solar wind. Expect peak active arcs and overhead corona breaks between 22:30 and 01:45 — head toward the northern fjord shore for clear low-horizon views.",
  },
  {
    id: "b2",
    tag: "OPTICS · ISO",
    mood: "cosmic",
    titleZh: "动态极光垂幕与星空低光曝光参考",
    titleEn: "Fast Aurora Curtain Exposure & Focus Field Guide",
    summaryZh: "针对不同运动速率的绿弧与洋红极光，平衡快门时长、光圈与感光度以保留锐利星点。",
    summaryEn:
      "Balance shutter speed, wide aperture, and ISO across calm green arcs vs fast-dancing violet curtains.",
    promptZh: "拍摄快速跳动的极光垂幕应该怎么设定快门和 ISO？",
    promptEn: "What shutter speed and ISO keep fast-dancing aurora curtains crisp?",
    answerZh:
      "当极光垂幕快速舞动时，建议采用 14–24mm f/1.4–f/2.0 广角镜头，快门控制在 2–4 秒（避免超过 6 秒把垂幕纹理糊成绿雾），ISO 设为 1600–3200，白平衡手动锁定在 3600K–4000K 还原自然冷青色调。",
    answerEn:
      "For fast-moving curtains, use a wide 14–24mm f/1.4–f/2.0 lens with a 2–4s shutter (longer than 6s blurs curtain pillars into haze), ISO 1600–3200, and manual white balance near 3600K–4000K to keep emerald and violet layers crisp.",
  },
  {
    id: "b3",
    tag: "FJORD · MAP",
    mood: "dawn",
    titleZh: "阿比斯库与峡湾谷地晴空微气候简报",
    titleEn: "Abisko Rain-Shadow & Fjord Clear-Sky Brief",
    summaryZh: "西风越过斯堪的纳维亚山脉形成背风坡晴空洞，是海滨阴云天气下的经典备选路线。",
    summaryEn:
      "Westerly flow over the Scandinavian ridge opens a reliable clear pocket even when coastal towns overcast.",
    promptZh: "海滨站多云时，向内陆迁移到哪个谷地最容易遇到晴空？",
    promptEn: "If coastal skies cloud over, which inland valley holds the clearest microclimate?",
    answerZh:
      "当特罗姆瑟沿海云量高于 70% 时，向东南驱车至 Skibotn 谷地或越境前往阿比斯库湖畔通常可将云量降至 15% 以下；出发前请核对实时全天鱼眼画面与山地阵风播报。",
    answerEn:
      "When coastal cloud cover rises above 70%, driving southeast toward Skibotn valley or across to Lake Torneträsk in Abisko typically drops cloud cover below 15%. Always check the live all-sky horizon feed before departing.",
  },
];

interface ChatTurn {
  id: string;
  role: "assistant" | "user";
  textZh: string;
  textEn: string;
  citation?: string;
}

const INITIAL_CHAT: ChatTurn[] = [
  {
    id: "c1",
    role: "assistant",
    textZh:
      "你好，我是 Solis 极夜观测顾问。点击左侧实况简报，或直接询问今夜地磁趋势、晴空路线与低光拍摄参数。",
    textEn:
      "Welcome to the Solis Sky Advisor. Select a live polar briefing on the left or ask about tonight's substorm timing, clear valleys, and camera settings.",
    citation: "SOLAR · 25",
  },
  {
    id: "c2",
    role: "user",
    textZh: "为什么有时 Kp 只有 3，在北极圈依然能看到强烈的头顶极光？",
    textEn: "Why can overhead aurora still erupt at Arctic latitudes even when Kp reads 3?",
  },
  {
    id: "c3",
    role: "assistant",
    textZh:
      "Kp 是全球 3 小时平均地磁指数，而北纬 68°–70° 正好位于极光椭圆带正下方。只要本地 Bz 短时南偏并触发局部亚暴，即便全局 Kp 仅 2–3，特罗姆瑟与阿比斯库头顶依然会出现明亮的翠绿与紫红冠冕。",
    textEn:
      "Kp is a 3-hour global planetary average, whereas 68°–70° N sits directly beneath the auroral oval. A brief local southward Bz turn can trigger bright overhead emerald and violet substorms even at planetary Kp 2–3.",
    citation: "SOLAR · 25",
  },
];

export default function AuroraGlassContentExample({ locale = "zh" }: { locale?: AurLocale }) {
  const isZh = locale === "zh";

  const [selectedId, setSelectedId] = React.useState<string>("b1");
  const [messages, setMessages] = React.useState<ChatTurn[]>(INITIAL_CHAT);
  const [draft, setDraft] = React.useState<string>("");
  const [inputError, setInputError] = React.useState<string | null>(null);
  const [replying, setReplying] = React.useState<boolean>(false);

  const activeBrief = SKY_BRIEFINGS.find((b) => b.id === selectedId) ?? SKY_BRIEFINGS[0];

  const sendMessage = (promptText: string, brief?: SkyBriefing) => {
    const clean = promptText.trim();
    if (!clean) {
      setInputError(
        isZh
          ? "请输入想咨询的极光预报或拍摄问题。"
          : "Enter a forecast or astrophotography question before sending."
      );
      return;
    }
    setInputError(null);
    const now = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `u-${now}`, role: "user", textZh: clean, textEn: clean },
    ]);
    setDraft("");
    setReplying(true);

    window.setTimeout(() => {
      const replyZh =
        brief?.answerZh ??
        "已结合最新卫星太阳风与高空红外云图评估：未来两小时北极圈核心观测带地磁维持活跃，建议优先选择视野向北开阔且无路灯遮挡的高地，并留意午夜前后的 Bz 南偏峰值。";
      const replyEn =
        brief?.answerEn ??
        "Cross-checked with current L1 solar wind and infrared cloud charts: auroral oval activity remains steady over the next two hours. Favor an unobstructed north-facing ridge away from town lights around midnight.";

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${now + 1}`,
          role: "assistant",
          textZh: replyZh,
          textEn: replyEn,
          citation: brief?.tag ?? "SOLIS LIVE",
        },
      ]);
      setReplying(false);
    }, 360);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(draft);
  };

  return (
    <AurShell mood={activeBrief.mood} className="min-h-[700px]">
      <div className="mx-auto max-w-[1240px] space-y-5 px-4 py-5 sm:px-6 sm:py-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Polar Field Briefings Sidebar (4 cols) */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-3.5 p-4 sm:p-5 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <AurIcon icon={BookOpen} size="sm" className="text-[var(--aur-teal-ink)]" />
                <h1 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh ? "今夜观测简报" : "Tonight's Field Briefings"}
                </h1>
              </div>
              <AurLuminousBadge tone="teal">{SKY_BRIEFINGS.length}</AurLuminousBadge>
            </div>

            <div className="space-y-2.5">
              {SKY_BRIEFINGS.map((note) => {
                const active = note.id === selectedId;
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(note.id);
                      sendMessage(isZh ? note.promptZh : note.promptEn, note);
                    }}
                    className={[
                      "w-full cursor-pointer rounded-2xl border p-3.5 text-left transition-all duration-200",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)]",
                      active
                        ? "aur-glass-elevated border-[var(--aur-accent-ink)]"
                        : "aur-glass-subtle border-[var(--aur-border)] hover:border-[var(--aur-border-strong)]",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="aur-font-mono text-[10px] font-semibold text-[var(--aur-accent-ink)]">
                        {note.tag}
                      </span>
                      <AurIcon icon={Camera} size="xs" className="text-[var(--aur-ink-muted)]" />
                    </div>
                    <div className="aur-font-display mt-1.5 text-xs font-bold text-[var(--aur-ink)]">
                      {isZh ? note.titleZh : note.titleEn}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[var(--aur-ink-secondary)]">
                      {isZh ? note.summaryZh : note.summaryEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </AurGlassPanel>

          {/* Right: Observatory Sky Advisor Stream (8 cols) */}
          <AurGlassPanel
            tier="base"
            prism
            className="flex min-w-0 flex-col justify-between gap-4 p-4 sm:p-5 lg:col-span-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--aur-border)] pb-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="aur-glass-elevated inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--aur-teal-ink)]">
                  <AurCrestMark className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="aur-font-display truncate text-sm font-bold text-[var(--aur-ink)]">
                    {isZh ? "Solis 极夜观测顾问" : "Solis Polar Sky Advisor"}
                  </div>
                  <div className="truncate text-[11px] text-[var(--aur-ink-muted)]">
                    {isZh
                      ? "实时接入北极圈地磁监测与云图简报"
                      : "Connected to Arctic magnetometers & cloud-break briefings"}
                  </div>
                </div>
              </div>
              <AurLuminousBadge tone="indigo">
                <AurIcon icon={Compass} size="xs" />
                <span>{activeBrief.tag}</span>
              </AurLuminousBadge>
            </div>

            {/* Message Feed */}
            <div className="space-y-3">
              {messages.slice(-5).map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div key={msg.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                    <div
                      className={[
                        "max-w-[92%] rounded-2xl px-4 py-3 text-xs leading-relaxed sm:max-w-[82%]",
                        isUser
                          ? "aur-btn-aurora text-[var(--aur-ink-on-accent)]"
                          : "aur-glass-elevated text-[var(--aur-ink)]",
                      ].join(" ")}
                    >
                      <p>{isZh ? msg.textZh : msg.textEn}</p>
                      {msg.citation ? (
                        <div className="mt-2">
                          <span className="aur-font-mono inline-flex items-center gap-1.5 rounded-full border border-[var(--aur-border)] bg-[var(--aur-glass-subtle)] px-2 py-0.5 text-[10px] font-semibold text-[var(--aur-teal-ink)]">
                            <AurIcon icon={FileText} size="xs" />
                            <span>{msg.citation}</span>
                          </span>
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="space-y-2.5 border-t border-[var(--aur-border)] pt-3"
            >
              <div className="flex flex-wrap gap-1.5">
                {[
                  {
                    zh: "今晚手机手持夜景模式能拍清极光吗？",
                    en: "Can a smartphone capture tonight's aurora on a tripod?",
                  },
                  {
                    zh: "推荐一处距特罗姆瑟 40 分钟内的晴空峡湾",
                    en: "Suggest a clear fjord within 40 min of Tromsø",
                  },
                ].map((chip) => (
                  <AurButton
                    key={chip.en}
                    size="sm"
                    variant="glass"
                    onClick={() => sendMessage(isZh ? chip.zh : chip.en)}
                  >
                    <AurIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? chip.zh : chip.en}</span>
                  </AurButton>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 sm:flex-nowrap">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    if (inputError) setInputError(null);
                  }}
                  aria-invalid={inputError ? true : undefined}
                  placeholder={
                    isZh
                      ? "输入你想查询的站点天气、地磁窗口或镜头参数…"
                      : "Ask about station clouds, substorm windows, or lens settings…"
                  }
                  style={inputError ? { borderColor: "var(--aur-err-border)" } : undefined}
                  className="min-w-0 flex-1 rounded-full border border-[var(--aur-border-strong)] bg-[var(--aur-glass-strong)] px-4 py-2 text-xs text-[var(--aur-ink)] placeholder:text-[var(--aur-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)]"
                />
                <AurButton type="submit" size="md" variant="aurora" loading={replying}>
                  {!replying ? <AurIcon icon={Send} size="xs" /> : null}
                  <span>{replying ? (isZh ? "研判中" : "Thinking") : isZh ? "发送" : "Send"}</span>
                </AurButton>
              </div>
              {inputError ? (
                <p
                  role="alert"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--aur-err)]"
                >
                  <AurIcon icon={AlertCircle} size="xs" />
                  <span>{inputError}</span>
                </p>
              ) : null}
            </form>
          </AurGlassPanel>
        </div>
      </div>
    </AurShell>
  );
}
