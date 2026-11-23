import { Check, Compass, Copy, Radio, Snowflake, Thermometer, Wind } from "lucide-react";
import * as React from "react";
import {
  NraBadge,
  NraButton,
  NraCompassMark,
  NraIcon,
  NraYamlWindow,
  type NraLocale,
  type NraYamlLine,
} from "../primitives";

type FocusChannel = "frost" | "aurora" | "snow";

interface StationCard {
  id: string;
  code: string;
  coords: string;
  temp: string;
  tone: "frost" | "green" | "amber" | "purple";
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
}

const STATIONS: StationCard[] = [
  {
    id: "ny-alesund",
    code: "SVB-01",
    coords: "78.92°N · 11.93°E",
    temp: "-14.2°C",
    tone: "frost",
    title: { zh: "新奥尔松冰芯站", en: "Ny-Alesund Ice Core" },
    desc: {
      zh: "逐层记录 420 米深冰川气泡样本与微弱极夜长波辐射数据。",
      en: "Logging 420m glacier air-pocket strata and calm polar-night radiation flux.",
    },
  },
  {
    id: "adventsdalen",
    code: "SVB-04",
    coords: "78.20°N · 15.83°E",
    temp: "-11.8°C",
    tone: "green",
    title: { zh: "阿德文特极光阵列", en: "Adventdalen Aurora Array" },
    desc: {
      zh: "557.7nm 绿光氧谱光度计持续跟踪平静地磁 Kp 2.3 活动。",
      en: "557.7nm green oxygen photometers monitoring calm Kp 2.3 geomagnetic ribbons.",
    },
  },
  {
    id: "kongsfjorden",
    code: "SVB-07",
    coords: "78.96°N · 12.14°E",
    temp: "-16.5°C",
    tone: "amber",
    title: { zh: "国王峡湾海冰浮标", en: "Kongsfjorden Sea-Ice Buoy" },
    desc: {
      zh: "高频声呐测量峡湾浮冰厚度与冷盐水下沉梯度。",
      en: "Acoustic profiling of seasonal sea-ice draft and cold brine stratification.",
    },
  },
  {
    id: "hornesund",
    code: "SVB-09",
    coords: "77.00°N · 15.55°E",
    temp: "-9.4°C",
    tone: "purple",
    title: { zh: "霍恩松电离层雷达", en: "Hornsund Ionosphere Radar" },
    desc: {
      zh: "低噪短波反射监测极冠区高空电子密度与太阳风耦合。",
      en: "Low-noise HF reflection tracking polar-cap electron density and solar wind.",
    },
  },
];

export default function NordArcticLanding({ locale = "zh" }: { locale?: NraLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<FocusChannel>("frost");
  const [copied, setCopied] = React.useState(false);

  const snippetCmd = `svalbard-desk init --palette nord-arctic --channel ${channel}`;

  const HERO_YAML: NraYamlLine[] = [
    { tokens: [{ text: "# svalbard-desk.yaml · Nord Arctic Profile", tone: "muted" }] },
    {
      tokens: [
        { text: "observatory", tone: "frost" },
        { text: ": ", tone: "muted" },
        { text: '"Svalbard Field Desk"', tone: "green" },
      ],
    },
    {
      tokens: [
        { text: "polarity", tone: "frost" },
        { text: ": ", tone: "muted" },
        { text: "polar-night | snow-storm", tone: "glacier" },
      ],
    },
    {
      tokens: [
        { text: "active_channel", tone: "frost" },
        { text: ": ", tone: "muted" },
        { text: `"${channel}"`, tone: "amber" },
      ],
    },
    {
      tokens: [
        { text: "kp_index", tone: "frost" },
        { text: ": ", tone: "muted" },
        { text: "2.3", tone: "orange" },
        { text: "  # calm aurora corridor", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "wcag_floor", tone: "frost" },
        { text: ": ", tone: "muted" },
        { text: '"AA >= 4.75:1"', tone: "purple" },
      ],
    },
  ];

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(snippetCmd);
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="nra-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Top Observatory Navigation Strip */}
        <header className="nra-card flex flex-wrap items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <NraCompassMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="nra-display truncate text-sm font-bold text-[var(--nra-ink)]">
                {isZh ? "斯瓦尔巴极地观测台" : "Svalbard Field Desk"}
              </div>
              <div className="nra-mono truncate text-[11px] text-[var(--nra-ink-muted)]">
                78°55&apos;N 11°56&apos;E · NORD ARCTIC
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "frost", zh: "冰川霜青", en: "Frost Focus" },
                { id: "aurora", zh: "极光遥测", en: "Aurora Band" },
                { id: "snow", zh: "风雪极简", en: "Snow Storm" },
              ] as const
            ).map((opt) => (
              <NraButton
                key={opt.id}
                size="sm"
                variant={channel === opt.id ? "frost" : "outline"}
                aria-pressed={channel === opt.id}
                onClick={() => setChannel(opt.id)}
              >
                {isZh ? opt.zh : opt.en}
              </NraButton>
            ))}
          </div>
        </header>

        {/* Hero Split */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="nra-card flex min-w-0 flex-col justify-between space-y-5 p-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <NraBadge tone="frost">
                  <NraIcon icon={Snowflake} size="xs" />
                  {isZh ? "零刺眼北方静谧系统" : "Zero-Glare Arctic System"}
                </NraBadge>
                <NraBadge tone="green">
                  {isZh ? "极光平静 · Kp 2.3" : "Calm Aurora · Kp 2.3"}
                </NraBadge>
              </div>
              <h1 className="nra-display text-3xl font-bold leading-tight text-[var(--nra-ink)] sm:text-4xl">
                {isZh
                  ? "以极夜蓝灰与霜青秩序，构筑持久专注的数字工作台。"
                  : "Calm polar slates and crystalline Frost hierarchy built for long focus."}
              </h1>
              <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--nra-ink-sub)]">
                {isZh
                  ? "抛弃刺眼的纯黑高饱和霓虹，让 Polar Night 承载深夜工作空间、Snow Storm 守护日光阅读，用低饱和度极光五色精准区分每一项遥测与代码语义。"
                  : "Leave pure-black glare behind. Polar Night grounds nocturnal workspaces, Snow Storm clarifies daylight reading, and five muted Aurora pigments encode telemetry without fatigue."}
              </p>
            </div>

            {/* Copyable CLI Bar */}
            <div className="nra-panel-deep flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <code className="nra-mono min-w-0 overflow-x-auto text-xs text-[var(--nra-frost-text)]">
                $ {snippetCmd}
              </code>
              <NraButton size="sm" variant="surface" onClick={handleCopy} className="shrink-0">
                <NraIcon icon={copied ? Check : Copy} size="xs" />
                {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy CLI"}
              </NraButton>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <NraYamlWindow filename="svalbard-desk.yaml" tag="YAML" lines={HERO_YAML} />
            <div className="nra-card grid grid-cols-3 gap-3 p-4">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs text-[var(--nra-ink-muted)]">
                  <NraIcon icon={Thermometer} size="xs" className="text-[var(--nra-frost-text)]" />
                  <span className="truncate">{isZh ? "气温" : "Air Temp"}</span>
                </div>
                <div className="nra-display nra-mono mt-1 text-lg font-bold text-[var(--nra-ink)]">
                  -14.2°C
                </div>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs text-[var(--nra-ink-muted)]">
                  <NraIcon icon={Wind} size="xs" className="text-[var(--nra-aurora-green-text)]" />
                  <span className="truncate">{isZh ? "下降风" : "Wind"}</span>
                </div>
                <div className="nra-display nra-mono mt-1 text-lg font-bold text-[var(--nra-ink)]">
                  4.8 m/s
                </div>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs text-[var(--nra-ink-muted)]">
                  <NraIcon icon={Radio} size="xs" className="text-[var(--nra-aurora-amber-text)]" />
                  <span className="truncate">{isZh ? "信道" : "Channel"}</span>
                </div>
                <div className="nra-display nra-mono mt-1 truncate text-lg font-bold text-[var(--nra-frost-text)]">
                  {channel.toUpperCase()}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Station Grid */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="nra-display text-base font-semibold text-[var(--nra-ink)]">
              {isZh ? "活跃极地站点矩阵" : "Active Northern Outposts"}
            </h2>
            <span className="nra-mono text-xs text-[var(--nra-ink-muted)]">
              4 / 4 {isZh ? "在线" : "ONLINE"}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATIONS.map((st) => (
              <article key={st.id} className="nra-card min-w-0 space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <NraBadge tone={st.tone}>{st.code}</NraBadge>
                  <span className="nra-mono text-xs font-semibold text-[var(--nra-ink)]">
                    {st.temp}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="nra-display text-sm font-semibold text-[var(--nra-ink)]">
                    {isZh ? st.title.zh : st.title.en}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--nra-ink-sub)]">
                    {isZh ? st.desc.zh : st.desc.en}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 border-t border-[var(--nra-rule-faint)] pt-2.5 text-[11px] text-[var(--nra-ink-muted)]">
                  <NraIcon icon={Compass} size="xs" className="text-[var(--nra-frost-text)]" />
                  <span className="nra-mono truncate">{st.coords}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
