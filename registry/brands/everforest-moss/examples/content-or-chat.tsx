import { BookOpen, Droplets, Leaf, Send } from "lucide-react";
import * as React from "react";
import {
  EvfBadge,
  EvfButton,
  EvfIcon,
  EvfInput,
  type EvfBadgeTone,
  type EvfLocale,
} from "../primitives";

interface FieldLog {
  id: string;
  time: string;
  author: string;
  tag: string;
  tone: EvfBadgeTone;
  body: { zh: string; en: string };
}

const INITIAL_LOGS: FieldLog[] = [
  {
    id: "l1",
    time: "07:20",
    author: "M. Takahashi",
    tag: "MIST",
    tone: "aqua",
    body: {
      zh: "晨雾穿过柳杉林冠，地面泥炭藓含水量回升至 92%，色泽温润偏鼠尾草绿。",
      en: "Morning fog drifted through cedar canopy; Sphagnum moisture reached 92% in soft sage hue.",
    },
  },
  {
    id: "l2",
    time: "09:45",
    author: "Chen Yao",
    tag: "SPORE",
    tone: "yellow",
    body: {
      zh: "在北坡倒木采得三份大金发藓孢蒴，已用淡黄羊皮纸吸潮夹平。",
      en: "Collected three haircap moss capsules on a north nurse log and pressed them in rag parchment.",
    },
  },
];

const MICRO_LAYERS = [
  { id: "canopy", label: "24m", tone: "sage" as const, zh: "针叶林冠散射光", en: "Dappled Canopy" },
  { id: "trunk", label: "4m", tone: "aqua" as const, zh: "湿润树皮附生层", en: "Epiphyte Bark" },
  {
    id: "floor",
    label: "0m",
    tone: "yellow" as const,
    zh: "林地苔藓腐殖层",
    en: "Forest Floor Moss",
  },
];

export default function EverforestMossContentOrChat({ locale = "zh" }: { locale?: EvfLocale }) {
  const isZh = locale === "zh";
  const [logs, setLogs] = React.useState<FieldLog[]>(INITIAL_LOGS);
  const [draft, setDraft] = React.useState("");
  const [layer, setLayer] = React.useState<string>("floor");

  const handleAppend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setLogs((prev) => [
      ...prev,
      {
        id: `l-${Date.now()}`,
        time: "11:15",
        author: isZh ? "田野记录员" : "Field Curator",
        tag: layer.toUpperCase(),
        tone: "sage",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  return (
    <div className="evf-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12">
        <article className="evf-card min-w-0 space-y-5 p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <EvfBadge tone="sage">
              <EvfIcon icon={BookOpen} size="xs" />
              {isZh ? "雾林手记 · 第 19 札" : "FIELD NOTEBOOK · ENTRY 19"}
            </EvfBadge>
            <EvfBadge tone="aqua">1,420m · 88% RH</EvfBadge>
          </div>

          <h1 className="evf-display text-2xl font-semibold leading-snug text-[var(--evf-ink)] sm:text-3xl">
            {isZh
              ? "为什么暖绿炭底与羊皮纸最适合十小时深度阅读？"
              : "Why Warm Forest Charcoal and Soft Parchment Protect Long Focus"}
          </h1>

          <div className="max-w-[65ch] space-y-4 text-sm leading-7 text-[var(--evf-ink-sub)]">
            <p>
              {isZh
                ? "走入雨后针叶林时，人眼无需眯缝就能看清远近每一片蕨叶：绿灰树冠把刺眼的直射日光过滤为均匀漫射，枯叶与苔藓构成了温和而不失辨识度的明暗阶梯。"
                : "Stepping beneath a rain-washed cedar canopy, the eye reads every frond effortlessly: green-gray shade diffuses direct glare while moss and amber bark supply clear yet gentle separation."}
            </p>
            <p>
              {isZh
                ? "Everforest Moss 将这一光学平衡带入知识库与代码编辑器：深色模式采用带松绿底韵的 #2d353b 配暖米字色 #d3c6aa，浅色模式则以 #fdf6e3 暖羊皮纸承接经过 AA 校深的松炭墨，让眼睛在日夜切换时毫无顿挫。"
                : "Everforest Moss brings that balance to digital notebooks: charcoal-pine dark surfaces pair with warm cream text, while daylight parchment pairs with AA-calibrated deep slate ink for seamless comfort."}
            </p>
          </div>

          <div className="evf-panel-deep space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="evf-mono text-xs font-semibold uppercase tracking-[0.08em] text-[var(--evf-sage-text)]">
                {isZh ? "林地垂直微气候剖面" : "Vertical Micro-Climate Strata"}
              </span>
              <EvfIcon icon={Droplets} size="xs" className="text-[var(--evf-aqua-text)]" />
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {MICRO_LAYERS.map((m) => {
                const active = layer === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLayer(m.id)}
                    style={{ borderRadius: "var(--evf-radius-ctrl)" }}
                    className={[
                      "evf-transition cursor-pointer border p-3 text-left",
                      active
                        ? "border-[var(--evf-sage)] bg-[var(--evf-sage-soft)]"
                        : "border-[var(--evf-rule)] bg-[var(--evf-bg-surface)] hover:border-[var(--evf-sage)]/60",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="evf-mono text-xs font-semibold text-[var(--evf-ink)]">
                        {m.label}
                      </span>
                      <EvfBadge tone={m.tone}>{m.id}</EvfBadge>
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-[var(--evf-ink-sub)]">
                      {isZh ? m.zh : m.en}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </article>

        <aside className="evf-card flex min-w-0 flex-col justify-between space-y-4 p-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--evf-rule)] pb-3">
              <div className="flex items-center gap-2">
                <EvfIcon icon={Leaf} size="sm" className="text-[var(--evf-sage-text)]" />
                <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                  {isZh ? "林地观察速记流" : "Field Observation Stream"}
                </h2>
              </div>
              <EvfBadge tone="sage">{logs.length}</EvfBadge>
            </div>

            <div className="space-y-3">
              {logs.map((item) => (
                <div key={item.id} className="evf-panel-deep evf-canopy-settle space-y-1.5 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[var(--evf-ink)]">
                        {item.author}
                      </span>
                      <EvfBadge tone={item.tone}>{item.tag}</EvfBadge>
                    </div>
                    <span className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">
                      {item.time}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--evf-ink-sub)]">
                    {isZh ? item.body.zh : item.body.en}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleAppend}
            className="space-y-2.5 border-t border-[var(--evf-rule)] pt-4"
          >
            <EvfInput
              label={isZh ? "追加林地观察笔记" : "Append Field Observation"}
              placeholder={
                isZh ? "输入苔藓湿度或孢子观察..." : "Log moss moisture or canopy light..."
              }
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <EvfButton type="submit" variant="sage" className="w-full">
              <EvfIcon icon={Send} size="xs" />
              {isZh ? "写入标本日志" : "Record Note"}
            </EvfButton>
          </form>
        </aside>
      </div>
    </div>
  );
}
