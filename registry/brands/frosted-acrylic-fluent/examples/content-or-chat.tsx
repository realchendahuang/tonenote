import { Grid, Layers, MessageSquare, Send, Sparkles, Sun } from "lucide-react";
import * as React from "react";
import {
  AcrAcrylicPane,
  AcrBadge,
  AcrButton,
  AcrIcon,
  AcrInput,
  AcrRevealTile,
  AcrToggle,
  type AcrLocale,
} from "../primitives";

interface DaylightScene {
  id: string;
  code: string;
  kelvin: string;
  blurPx: number;
  noisePct: string;
  rimAngle: string;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
}

interface ReviewNote {
  id: string;
  author: string;
  role: { zh: string; en: string };
  time: string;
  tag: "accent" | "teal" | "amber";
  body: { zh: string; en: string };
}

const DAYLIGHT_SCENES: DaylightScene[] = [
  {
    id: "north-skylight",
    code: "DAY-5600K",
    kelvin: "5,600 K",
    blurPx: 22,
    noisePct: "3.2%",
    rimAngle: "135 deg",
    title: { zh: "北向天窗画室漫反射", en: "North Skylight Studio Diffusion" },
    summary: {
      zh: "柔和冷白漫射天光勾勒 1px 左上镜面棱边，微噪点颗粒恰好中和大面积半透明板的塑料感。",
      en: "Soft north skylight traces crisp 1px top-left rims while 3.2% micro-noise neutralizes synthetic glass flatness.",
    },
  },
  {
    id: "overcast-gallery",
    code: "MIST-6200K",
    kelvin: "6,200 K",
    blurPx: 18,
    noisePct: "2.8%",
    rimAngle: "120 deg",
    title: { zh: "阴雾展廊高通透亚克力", en: "Overcast Gallery Clear Frost" },
    summary: {
      zh: "降低模糊半径至 18px 以强化建筑背景轮廓，同时维持所有卡片与徽章 >= 5.58:1 对比度。",
      en: "Tightens blur to 18px to reveal gentle architectural depth while keeping cards and soft badges >= 5.58:1.",
    },
  },
  {
    id: "dusk-slate",
    code: "SLATE-4400K",
    kelvin: "4,400 K",
    blurPx: 26,
    noisePct: "4.0%",
    rimAngle: "150 deg",
    title: { zh: "暮岩夜审低眩光模式", en: "Twilight Slate Low-Glare Deck" },
    summary: {
      zh: "提高微噪点至 4.0% 与 26px 柔焦，夜间审阅多栏表格与代码块时视觉边界沉静清晰。",
      en: "Elevates grain to 4.0% and blur to 26px so dark multi-column panels stay calm and glare-free after dusk.",
    },
  },
];

const INITIAL_NOTES: ReviewNote[] = [
  {
    id: "n1",
    author: "Lin Qiao · 光感结构师",
    role: { zh: "材质定标", en: "Material Calibration" },
    time: "10:14",
    tag: "teal",
    body: {
      zh: "已确认 .acr-pane::before 的 feTurbulence 噪点位于 isolation: isolate 下的 z-index: -1，暗色高亮行实测最低对比度 5.18:1。",
      en: "Confirmed .acr-pane::before feTurbulence grain isolates cleanly at z-index: -1; worst-case dark reveal hover measures 5.18:1.",
    },
  },
  {
    id: "n2",
    author: "Elena Sato · Surface Eng",
    role: { zh: "揭示棱边", en: "Reveal Rim Review" },
    time: "10:28",
    tag: "accent",
    body: {
      zh: "1px 揭示棱边过渡时间锁定为 130ms (--acr-dur-reveal)，键盘 Tab 切换时焦点外框与边界扫掠同步响应。",
      en: "Locked 1px reveal rim transition to 130ms (--acr-dur-reveal) so keyboard Tab focus and edge sheen respond together.",
    },
  },
];

export default function FrostedAcrylicFluentContentOrChat({
  locale = "zh",
}: {
  locale?: AcrLocale;
}) {
  const isZh = locale === "zh";
  const [sceneId, setSceneId] = React.useState("north-skylight");
  const [customBlur, setCustomBlur] = React.useState(22);
  const [enableRevealSheen, setEnableRevealSheen] = React.useState(true);
  const [enableNoiseLayer, setEnableNoiseLayer] = React.useState(true);
  const [notes, setNotes] = React.useState<ReviewNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");

  const activeScene = DAYLIGHT_SCENES.find((scene) => scene.id === sceneId) ?? DAYLIGHT_SCENES[0];

  const handleSelectScene = (scene: DaylightScene) => {
    setSceneId(scene.id);
    setCustomBlur(scene.blurPx);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `n-${prev.length + 1}`,
        author: isZh ? "当前评审员" : "Studio Reviewer",
        role: { zh: "实时记录", en: "Live Note" },
        time: "Now",
        tag: "amber",
        body: { zh: trimmed, en: trimmed },
      },
    ]);
    setDraft("");
  };

  return (
    <div className="acr-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1160px] space-y-6">
        <AcrAcrylicPane
          accentRule
          eyebrow="OPTICAL FROST & REVEAL WORKBENCH"
          title={
            isZh ? "微噪点与 1px 揭示高光实时光学工坊" : "Micro-Noise & 1px Reveal Light Workbench"
          }
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <AcrBadge tone="accent">{activeScene.code}</AcrBadge>
              <AcrBadge tone="teal">
                {customBlur}px · {activeScene.noisePct}
              </AcrBadge>
            </div>
          }
        >
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Architectural Lighting Selector & Live Optical Preview */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="grid gap-3 sm:grid-cols-3">
                {DAYLIGHT_SCENES.map((scene) => (
                  <AcrRevealTile
                    key={scene.id}
                    active={scene.id === sceneId}
                    onClick={() => handleSelectScene(scene)}
                    className="p-3.5"
                  >
                    <div className="acr-mono text-[10px] font-semibold text-[var(--acr-accent-text)]">
                      {scene.kelvin}
                    </div>
                    <div className="acr-display mt-1 text-sm font-bold text-[var(--acr-ink)]">
                      {isZh ? scene.title.zh : scene.title.en}
                    </div>
                    <div className="acr-mono mt-1.5 text-[10.5px] text-[var(--acr-ink-muted)]">
                      {scene.blurPx}px · {scene.noisePct}
                    </div>
                  </AcrRevealTile>
                ))}
              </div>

              {/* Optical Stage Preview Window */}
              <div className="acr-layer space-y-4 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <AcrIcon icon={Sun} size="sm" className="text-[var(--acr-accent-text)]" />
                    <span className="acr-display text-sm font-bold text-[var(--acr-ink)]">
                      {isZh ? activeScene.title.zh : activeScene.title.en}
                    </span>
                  </div>
                  <span className="acr-mono text-[11px] text-[var(--acr-ink-muted)]">
                    {activeScene.rimAngle}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-[var(--acr-ink-sub)] sm:text-sm">
                  {isZh ? activeScene.summary.zh : activeScene.summary.en}
                </p>

                {/* Blur Radius Slider Control */}
                <div className="acr-well space-y-2 p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="acr-blur-slider"
                      className="font-semibold text-[var(--acr-ink)]"
                    >
                      {isZh ? "调节亚克力模糊半径" : "Tune Acrylic Blur Radius"}
                    </label>
                    <span className="acr-mono font-semibold text-[var(--acr-accent-text)]">
                      {customBlur} px
                    </span>
                  </div>
                  <input
                    id="acr-blur-slider"
                    type="range"
                    min={12}
                    max={30}
                    step={2}
                    value={customBlur}
                    onChange={(e) => setCustomBlur(Number(e.target.value))}
                    className="w-full cursor-pointer accent-[var(--acr-accent)]"
                  />
                  <div className="acr-mono flex justify-between text-[10px] text-[var(--acr-ink-muted)]">
                    <span>12px Crisp</span>
                    <span>22px Standard</span>
                    <span>30px Deep Frost</span>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <AcrToggle
                    checked={enableNoiseLayer}
                    onChange={setEnableNoiseLayer}
                    label={isZh ? "隔离 SVG 微噪点" : "Isolated SVG Noise"}
                    description={enableNoiseLayer ? `z-index: -1 · ${activeScene.noisePct}` : "0%"}
                  />
                  <AcrToggle
                    checked={enableRevealSheen}
                    onChange={setEnableRevealSheen}
                    label={isZh ? "1px 揭示光带扫掠" : "1px Reveal Sheen"}
                    description={
                      enableRevealSheen
                        ? isZh
                          ? "135deg 定向棱光开启"
                          : "135deg border sheen active"
                        : isZh
                          ? "仅保留静态镜面边"
                          : "Static bevel only"
                    }
                  />
                </div>

                <div className="acr-well flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--acr-ink-sub)]">
                    <AcrIcon icon={Layers} size="xs" />
                    {isZh ? "光学渲染快照" : "Live Material Snapshot"}
                  </span>
                  <span className="acr-mono text-[11px] text-[var(--acr-teal-text)]">
                    blur({customBlur}px) · noise({enableNoiseLayer ? activeScene.noisePct : "0%"}) ·
                    rim({enableRevealSheen ? "reveal" : "static"})
                  </span>
                </div>
              </div>
            </div>

            {/* Right Optical Review & Critique Feed */}
            <div className="acr-layer flex min-w-0 flex-col justify-between gap-4 p-4 sm:p-5 lg:col-span-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[var(--acr-border-faint)] pb-3">
                  <div className="flex items-center gap-2">
                    <AcrIcon
                      icon={MessageSquare}
                      size="sm"
                      className="text-[var(--acr-accent-text)]"
                    />
                    <h3 className="acr-display text-sm font-bold text-[var(--acr-ink)]">
                      {isZh ? "光学材质评审日志" : "Optical Review Thread"}
                    </h3>
                  </div>
                  <AcrBadge tone="neutral">{notes.length}</AcrBadge>
                </div>

                <div className="space-y-2.5">
                  {notes.map((note) => (
                    <article key={note.id} className="acr-well space-y-1.5 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--acr-ink)]">
                          {note.author}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <AcrBadge tone={note.tag}>{isZh ? note.role.zh : note.role.en}</AcrBadge>
                          <span className="acr-mono text-[10px] text-[var(--acr-ink-muted)]">
                            {note.time}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--acr-ink-sub)]">
                        {isZh ? note.body.zh : note.body.en}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <form
                onSubmit={handleAddNote}
                className="space-y-2.5 border-t border-[var(--acr-border-faint)] pt-3"
              >
                <AcrInput
                  label={isZh ? "追加一条材质评审批注" : "Append optical critique note"}
                  placeholder={
                    isZh
                      ? "例如：确认 22px 磨砂在暗色行高亮下仍清晰…"
                      : "e.g. Verified 22px frost legibility over dark active row…"
                  }
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[var(--acr-ink-muted)]">
                    <AcrIcon icon={Grid} size="xs" />
                    <AcrIcon icon={Sparkles} size="xs" />
                    {isZh ? "实时写入工坊记录" : "Appends live to studio log"}
                  </span>
                  <AcrButton type="submit" variant="accent" size="sm" disabled={!draft.trim()}>
                    <AcrIcon icon={Send} size="xs" />
                    {isZh ? "记录批注" : "Post Note"}
                  </AcrButton>
                </div>
              </form>
            </div>
          </div>
        </AcrAcrylicPane>
      </div>
    </div>
  );
}
