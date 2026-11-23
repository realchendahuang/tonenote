import { BookOpen, Radio, Send, Snowflake } from "lucide-react";
import * as React from "react";
import {
  NraBadge,
  NraButton,
  NraIcon,
  NraInput,
  type NraBadgeTone,
  type NraLocale,
} from "../primitives";

interface RadioDispatch {
  id: string;
  utc: string;
  callsign: string;
  band: string;
  tone: NraBadgeTone;
  text: { zh: string; en: string };
}

const INITIAL_DISPATCHES: RadioDispatch[] = [
  {
    id: "d1",
    utc: "21:14 UTC",
    callsign: "SVB-NORTH",
    band: "557.7nm",
    tone: "green",
    text: {
      zh: "东北海平线出现柔和绿青极光幕帘，气压稳定在 1014 hPa。",
      en: "Soft green-cyan aurora curtain rising along the NNE horizon; pressure steady at 1014 hPa.",
    },
  },
  {
    id: "d2",
    utc: "21:42 UTC",
    callsign: "GLC-CAMP",
    band: "CORE-80M",
    tone: "frost",
    text: {
      zh: "80 米冰芯样本已完成低温封管，气泡夹层透光极佳。",
      en: "80m ice-core segment sealed in cold storage; translucent air-bubble strata verified.",
    },
  },
  {
    id: "d3",
    utc: "22:05 UTC",
    callsign: "FJORD-07",
    band: "ICE-SONAR",
    tone: "amber",
    text: {
      zh: "外湾风速升至 9.2 m/s，海冰浮标自动切入低温省电轮询。",
      en: "Outer fjord gusts at 9.2 m/s; sea-ice buoy entered calm low-power polling.",
    },
  },
];

const ICE_LAYERS = [
  {
    id: "firn",
    depth: "0–18m",
    age: "1998–2026",
    tone: "frost" as const,
    zh: "表层粒雪带",
    en: "Surface Firn",
  },
  {
    id: "clear",
    depth: "18–64m",
    age: "1840–1998",
    tone: "green" as const,
    zh: "透明冰川冰",
    en: "Clear Glacial Ice",
  },
  {
    id: "ash",
    depth: "64–82m",
    age: "1783 Laki",
    tone: "amber" as const,
    zh: "火山灰标记层",
    en: "Volcanic Tephra Band",
  },
];

export default function NordArcticContentOrChat({ locale = "zh" }: { locale?: NraLocale }) {
  const isZh = locale === "zh";
  const [dispatches, setDispatches] = React.useState<RadioDispatch[]>(INITIAL_DISPATCHES);
  const [draft, setDraft] = React.useState("");
  const [selectedLayer, setSelectedLayer] = React.useState<string>("clear");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setDispatches((prev) => [
      ...prev,
      {
        id: `d-${Date.now()}`,
        utc: "22:18 UTC",
        callsign: "DESK-OP",
        band: "HF-LOG",
        tone: "frost",
        text: { zh: trimmed, en: trimmed },
      },
    ]);
    setDraft("");
  };

  return (
    <div className="nra-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12">
        {/* Editorial Polar Field Journal */}
        <article className="nra-card min-w-0 space-y-5 p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <NraBadge tone="frost">
              <NraIcon icon={BookOpen} size="xs" />
              {isZh ? "越冬手记 · 第 42 日" : "OVERWINTER LOG · DAY 42"}
            </NraBadge>
            <span className="nra-mono text-xs text-[var(--nra-ink-muted)]">
              78.92°N · POLAR NIGHT
            </span>
          </div>

          <h1 className="nra-display text-2xl font-bold leading-snug text-[var(--nra-ink)] sm:text-3xl">
            {isZh
              ? "在极夜蓝灰与霜白之间：低刺眼界面的光学节制"
              : "Between Polar Night and Snow Storm: Optical Restraint at 78° North"}
          </h1>

          <div className="max-w-[65ch] space-y-4 text-sm leading-relaxed text-[var(--nra-ink-sub)]">
            <p>
              {isZh
                ? "极夜降临后的第六周，窗外既不是绝对的漆黑，也不是刺目的纯白。雪原反射着高层大气残存的蓝灰天光，视野中的一切都落在柔和的冷色调阶梯里——这正是 Nord 色彩哲学令人长看不倦的物理来源。"
                : "Six weeks into polar night, the horizon is never pure black nor blinding white. Snowfields reflect diffuse slate-blue twilight across gentle tonal steps—the exact optical calm that makes Nord effortless during ten-hour editing sessions."}
            </p>
            <p>
              {isZh
                ? "在我们的观测日志里，冰川霜青（Frost）只用于当前焦点与航向指引，而极光绿与琥珀黄则严格保留给仪器状态变化。减少色彩噪音后，文字与坐标本身成为最清晰的主角。"
                : "Inside the observatory desk, crystalline Frost marks only active orientation and focus, while muted Aurora green and amber stay reserved for genuine state shifts. Removing chromatic noise lets prose and coordinates lead."}
            </p>
          </div>

          {/* Interactive Ice-Core Strata Selector */}
          <div className="nra-panel-deep space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="nra-mono text-xs font-semibold uppercase tracking-[0.08em] text-[var(--nra-frost-text)]">
                {isZh ? "冰芯地层剖面检视" : "Ice-Core Strata Inspector"}
              </span>
              <NraIcon icon={Snowflake} size="xs" className="text-[var(--nra-frost-text)]" />
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {ICE_LAYERS.map((layer) => {
                const active = selectedLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedLayer(layer.id)}
                    style={{ borderRadius: "var(--nra-radius-ctrl)" }}
                    className={[
                      "nra-transition cursor-pointer border p-3 text-left",
                      active
                        ? "border-[var(--nra-frost)] bg-[var(--nra-frost-soft)]"
                        : "border-[var(--nra-rule)] bg-[var(--nra-bg-surface)] hover:border-[var(--nra-frost)]/60",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="nra-mono text-xs font-semibold text-[var(--nra-ink)]">
                        {layer.depth}
                      </span>
                      <NraBadge tone={layer.tone}>{layer.age}</NraBadge>
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-[var(--nra-ink-sub)]">
                      {isZh ? layer.zh : layer.en}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </article>

        {/* Live Shortwave Aurora Radio Dispatch Feed */}
        <aside className="nra-card flex min-w-0 flex-col justify-between space-y-4 p-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--nra-rule)] pb-3">
              <div className="flex items-center gap-2">
                <NraIcon icon={Radio} size="sm" className="text-[var(--nra-aurora-green-text)]" />
                <h2 className="nra-display text-sm font-bold text-[var(--nra-ink)]">
                  {isZh ? "短波极光观测电台" : "Shortwave Aurora Dispatch"}
                </h2>
              </div>
              <NraBadge tone="green">HF 4.62 MHz</NraBadge>
            </div>

            <div className="space-y-3">
              {dispatches.map((msg) => (
                <div key={msg.id} className="nra-panel-deep nra-frost-settle space-y-1.5 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <NraBadge tone={msg.tone}>{msg.callsign}</NraBadge>
                      <span className="nra-mono text-[11px] text-[var(--nra-ink-muted)]">
                        {msg.band}
                      </span>
                    </div>
                    <span className="nra-mono text-[11px] text-[var(--nra-ink-muted)]">
                      {msg.utc}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--nra-ink-sub)]">
                    {isZh ? msg.text.zh : msg.text.en}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSend}
            className="space-y-2.5 border-t border-[var(--nra-rule)] pt-4"
          >
            <NraInput
              label={isZh ? "追加现场观测电文" : "Append Field Dispatch"}
              placeholder={
                isZh ? "输入极光方位或冰层观测记录..." : "Log aurora bearing or sky clarity..."
              }
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <NraButton type="submit" variant="frost" className="w-full">
              <NraIcon icon={Send} size="xs" />
              {isZh ? "发送短波记录" : "Transmit Log Entry"}
            </NraButton>
          </form>
        </aside>
      </div>
    </div>
  );
}
