import { Grid2x2, Layers, MessageSquare, RotateCcw, Sparkles, Wand2, Zap } from "lucide-react";
import * as React from "react";
import {
  MngBadge,
  MngButton,
  MngIcon,
  MngInput,
  MngPanel,
  MngPanelArt,
  MngRibbon,
  MngSpeechBubble,
  MngStarburst,
  MngTabs,
  MngToggle,
  type MangaLocale,
  type MngArtScene,
  type MngToneDensity,
} from "../primitives";

type LayoutMode = "action-3" | "strip-4" | "double-splash";
type BubbleKind = "speech" | "thought" | "shout";

interface SfxStamp {
  id: string;
  zh: string;
  en: string;
}

const SFX_CYCLE: SfxStamp[] = [
  { id: "don", zh: "轰!! DON!!", en: "DON!!" },
  { id: "gogogo", zh: "嗡嗡嗡!!", en: "GOGOGO!!" },
  { id: "zap", zh: "滋啦!! ZAP!!", en: "ZAP!!" },
  { id: "whoosh", zh: "呼——!!", en: "WHOOSH!!" },
  { id: "bam", zh: "砰!! BAM!!", en: "BAM!!" },
];

const ART_SCENES: { value: MngArtScene; zh: string; en: string }[] = [
  { value: "shibuya-dash", zh: "十字口疾走", en: "Scramble Dash" },
  { value: "rooftop-duel", zh: "天台对决", en: "Rooftop Duel" },
  { value: "midnight-ramen", zh: "深夜拉面", en: "Midnight Ramen" },
  { value: "mecha-hangar", zh: "机甲机库", en: "Mecha Hangar" },
  { value: "subway-rush", zh: "末班快车", en: "Subway Rush" },
  { value: "shrine-rain", zh: "暴雨鸟居", en: "Shrine Rain" },
];

interface KomaFrameState {
  id: string;
  komaLabel: string;
  scene: MngArtScene;
  sfxIndex: number;
  speaker: { zh: string; en: string };
  dialogue: { zh: string; en: string };
  customSpeaker?: string;
  customDialogue?: string;
  bubbleVariant: BubbleKind;
}

const INITIAL_FRAMES: KomaFrameState[] = [
  {
    id: "k1",
    komaLabel: "KOMA 01",
    scene: "shibuya-dash",
    sfxIndex: 0,
    speaker: { zh: "阿瞬", en: "SHUN" },
    dialogue: {
      zh: "印刷厂还有七分钟截稿！穿过十字路口就能赶上！",
      en: "Seven minutes before the rotary press locks—cut across the scramble!",
    },
    bubbleVariant: "shout",
  },
  {
    id: "k2",
    komaLabel: "KOMA 02",
    scene: "rooftop-duel",
    sfxIndex: 2,
    speaker: { zh: "水木", en: "MIZUKI" },
    dialogue: {
      zh: "等等，第 12 页的速度线网点我已经帮你刮亮了！",
      en: "Wait up—I just scraped the highlight tones on page 12!",
    },
    bubbleVariant: "speech",
  },
  {
    id: "k3",
    komaLabel: "KOMA 03",
    scene: "mecha-hangar",
    sfxIndex: 1,
    speaker: { zh: "机库播报", en: "BAY COMMS" },
    dialogue: {
      zh: "难道这就是传说中的第 60 期隐藏跨页原稿……？",
      en: "Could this really be the secret Issue #060 splash plate...?",
    },
    bubbleVariant: "thought",
  },
  {
    id: "k4",
    komaLabel: "KOMA 04",
    scene: "midnight-ramen",
    sfxIndex: 4,
    speaker: { zh: "全员", en: "CREW" },
    dialogue: {
      zh: "全卷校样通过！今晚拉面馆不见不散！",
      en: "All plates approved! Midnight ramen is on the studio tonight!",
    },
    bubbleVariant: "shout",
  },
];

export default function MangaPopContent({ locale = "zh" }: { locale?: MangaLocale }) {
  const isZh = locale === "zh";

  const [layout, setLayout] = React.useState<LayoutMode>("action-3");
  const [toneDensity, setToneDensity] = React.useState<MngToneDensity>("fine");
  const [speedLines, setSpeedLines] = React.useState(true);
  const [frames, setFrames] = React.useState<KomaFrameState[]>(INITIAL_FRAMES);
  const [activeFrameId, setActiveFrameId] = React.useState<string>("k1");
  const [sfxClicks, setSfxClicks] = React.useState(0);

  const visibleCount = layout === "strip-4" ? 4 : layout === "double-splash" ? 2 : 3;
  const visibleFrames = frames.slice(0, visibleCount);
  const activeFrame =
    visibleFrames.find((f) => f.id === activeFrameId) ?? visibleFrames[0] ?? frames[0];

  const handleFrameClick = (id: string) => {
    setActiveFrameId(id);
    setSfxClicks((c) => c + 1);
    setFrames((prev) =>
      prev.map((frame) =>
        frame.id === id ? { ...frame, sfxIndex: (frame.sfxIndex + 1) % SFX_CYCLE.length } : frame
      )
    );
  };

  const updateActiveFrame = (patch: Partial<KomaFrameState>) => {
    setFrames((prev) =>
      prev.map((frame) => (frame.id === activeFrame.id ? { ...frame, ...patch } : frame))
    );
  };

  const resetSpread = () => {
    setFrames(INITIAL_FRAMES);
    setLayout("action-3");
    setToneDensity("fine");
    setSpeedLines(true);
    setActiveFrameId("k1");
    setSfxClicks(0);
  };

  const currentSpeaker =
    activeFrame.customSpeaker ?? (isZh ? activeFrame.speaker.zh : activeFrame.speaker.en);
  const currentDialogue =
    activeFrame.customDialogue ?? (isZh ? activeFrame.dialogue.zh : activeFrame.dialogue.en);

  return (
    <div className="mng-root mng-halftone min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1260px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Composer Masthead */}
        <header className="mb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 pl-1">
              <MngRibbon tone="vermilion">
                <MngIcon icon={Wand2} size="xs" />
                <span>
                  {isZh ? "交互式漫画跨页与网点排版器" : "INTERACTIVE KOMA PAGE COMPOSER"}
                </span>
              </MngRibbon>
              <MngBadge tone="yellow">
                <MngIcon icon={Zap} size="xs" />
                <span>
                  {isZh ? `拟声词盖章：${sfxClicks} 次` : `SFX STAMPS CYCLED: ${sfxClicks}`}
                </span>
              </MngBadge>
            </div>

            <MngButton size="sm" variant="outline" onClick={resetSpread}>
              <MngIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "恢复初始分镜" : "Reset Spread"}</span>
            </MngButton>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <h1 className="mng-display text-2xl font-black text-[var(--mng-ink)] sm:text-4xl">
                {isZh
                  ? "点击分镜切拟声词，实时编排漫画对白与网点"
                  : "Click Comic Frames to Cycle SFX & Edit Live Spreads"}
              </h1>
              <p className="mt-1.5 text-xs font-medium text-[var(--mng-ink-secondary)]">
                {isZh
                  ? "切换三格动作 / 四格连环 / 跨页大魄力版式，调节 60 LPI 网点密度与径向速度线，并直接改写对白气泡。"
                  : "Swap panel grid layouts, dial halftone density & radial speed-lines, tap any koma frame to cycle SFX stamps, and edit dialogue live."}
              </p>
            </div>
          </div>

          {/* Global Spread Toolbar */}
          <MngPanel shadow="ink" surface="surface" className="mt-5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mng-mono inline-flex items-center gap-1 text-[10px] font-bold uppercase text-[var(--mng-ink-muted)]">
                    <MngIcon icon={Grid2x2} size="xs" />
                    <span>{isZh ? "分镜版式" : "LAYOUT"}</span>
                  </span>
                  <MngTabs
                    value={layout}
                    onChange={(next) => {
                      setLayout(next);
                      const maxVisible = next === "strip-4" ? 4 : next === "double-splash" ? 2 : 3;
                      if (!frames.slice(0, maxVisible).some((f) => f.id === activeFrameId)) {
                        setActiveFrameId("k1");
                      }
                    }}
                    options={[
                      { value: "action-3", label: isZh ? "动作三格" : "Action 3-Koma" },
                      { value: "strip-4", label: isZh ? "四格连环" : "4-Koma Strip" },
                      { value: "double-splash", label: isZh ? "跨页大魄力" : "Double Splash" },
                    ]}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="mng-mono inline-flex items-center gap-1 text-[10px] font-bold uppercase text-[var(--mng-ink-muted)]">
                    <MngIcon icon={Layers} size="xs" />
                    <span>{isZh ? "网点浓度" : "HALFTONE"}</span>
                  </span>
                  <MngTabs
                    value={toneDensity}
                    onChange={setToneDensity}
                    options={[
                      { value: "off", label: isZh ? "关" : "Off" },
                      { value: "fine", label: isZh ? "60 LPI" : "60 LPI" },
                      { value: "dense", label: isZh ? "浓网" : "Dense" },
                    ]}
                  />
                </div>
              </div>

              <div className="inline-flex items-center gap-2.5">
                <span className="mng-mono text-[11px] font-bold uppercase text-[var(--mng-ink)]">
                  {isZh ? "径向速度线" : "SPEED LINES"}
                </span>
                <MngToggle
                  checked={speedLines}
                  onChange={setSpeedLines}
                  ariaLabel={isZh ? "开关径向速度线" : "Toggle radial speed-lines"}
                />
              </div>
            </div>
          </MngPanel>
        </header>

        {/* Main 12-Col Composer: Live Manga Spread Canvas (8) + Active Koma Inspector (4) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Live Interactive Manga Page Spread */}
          <section className="min-w-0 lg:col-span-8">
            <MngPanel shadow="pop" surface="elevated" className="p-4 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--mng-border)] pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <MngBadge tone="ink">KOMA PRESS · P.14</MngBadge>
                  <span className="mng-mono text-[11px] font-bold text-[var(--mng-vermilion-text)]">
                    {isZh
                      ? "提示：点击任意漫画格循环切换拟声词印章！"
                      : "TIP: CLICK ANY FRAME TO CYCLE SFX STAMPS!"}
                  </span>
                </div>
                <span className="mng-mono text-[10px] font-bold uppercase text-[var(--mng-ink-muted)]">
                  {toneDensity.toUpperCase()} · {speedLines ? "SPEED ON" : "SPEED OFF"}
                </span>
              </div>

              {/* Dynamic Layout Grid */}
              <div
                className={
                  layout === "action-3"
                    ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
                    : layout === "double-splash"
                      ? "grid grid-cols-1 gap-4 md:grid-cols-12"
                      : "grid grid-cols-1 gap-4 sm:grid-cols-2"
                }
              >
                {visibleFrames.map((frame, index) => {
                  const isSelected = frame.id === activeFrame.id;
                  const sfxObj = SFX_CYCLE[frame.sfxIndex] ?? SFX_CYCLE[0];
                  const speakerText =
                    frame.customSpeaker ?? (isZh ? frame.speaker.zh : frame.speaker.en);
                  const dialogueText =
                    frame.customDialogue ?? (isZh ? frame.dialogue.zh : frame.dialogue.en);

                  const spanClass =
                    layout === "action-3" && index === 0
                      ? "sm:col-span-2"
                      : layout === "double-splash" && index === 0
                        ? "md:col-span-8"
                        : layout === "double-splash" && index === 1
                          ? "md:col-span-4"
                          : "";

                  return (
                    <div
                      key={frame.id}
                      style={{
                        borderColor: isSelected ? "var(--mng-vermilion)" : "var(--mng-border)",
                        backgroundColor: "var(--mng-bg-surface)",
                      }}
                      className={`mng-transition relative min-w-0 border-[2.5px] p-3 ${spanClass}`}
                    >
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="mng-mono text-[10px] font-extrabold uppercase text-[var(--mng-ink)]">
                          {frame.komaLabel}
                        </span>
                        <span className="mng-mono text-[10px] font-bold text-[var(--mng-vermilion-text)]">
                          {isSelected
                            ? isZh
                              ? "● 编辑中（点击切 SFX）"
                              : "● EDITING (CLICK FOR SFX)"
                            : isZh
                              ? "点击选中并切 SFX"
                              : "CLICK TO CYCLE SFX"}
                        </span>
                      </div>

                      <MngPanelArt
                        scene={frame.scene}
                        tone={toneDensity}
                        speedLines={speedLines}
                        komaTag={frame.komaLabel}
                        sfx={isZh ? sfxObj.zh : sfxObj.en}
                        selected={isSelected}
                        aspect={layout === "double-splash" && index === 1 ? "1/1" : "16/10"}
                        onClick={() => handleFrameClick(frame.id)}
                      />

                      <div className="mt-3">
                        <MngSpeechBubble
                          variant={frame.bubbleVariant}
                          tail={index % 2 === 0 ? "left" : "right"}
                          speaker={speakerText}
                          tone={frame.bubbleVariant === "shout" ? "yellow" : "paper"}
                        >
                          {dialogueText}
                        </MngSpeechBubble>
                      </div>
                    </div>
                  );
                })}
              </div>
            </MngPanel>
          </section>

          {/* Right Column: Live Dialogue, Bubble Style & SFX Editor */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <MngPanel
              komaNumber={activeFrame.komaLabel}
              shadow="ink"
              halftone="corner"
              className="p-5"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="mng-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--mng-vermilion-text)]">
                    {isZh ? "选中分镜属性面板" : "ACTIVE KOMA INSPECTOR"}
                  </span>
                  <h2 className="mng-display mt-0.5 text-lg font-black text-[var(--mng-ink)]">
                    {isZh ? "对白、气泡与拟声词编排" : "Dialogue, Bubble & SFX Controls"}
                  </h2>
                </div>
                <MngStarburst tone="vermilion" size="sm">
                  {isZh
                    ? (SFX_CYCLE[activeFrame.sfxIndex]?.zh.split(" ")[0] ?? "轰!!")
                    : (SFX_CYCLE[activeFrame.sfxIndex]?.en ?? "DON!!")}
                </MngStarburst>
              </div>

              <div className="space-y-4">
                {/* Quick SFX Cycle Button */}
                <div>
                  <div className="mng-mono mb-1.5 text-[10px] font-bold uppercase text-[var(--mng-ink-muted)]">
                    {isZh ? "拟声词印章（SFX STAMP）" : "ONOMATOPOEIA SFX STAMP"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SFX_CYCLE.map((sfx, idx) => {
                      const active = idx === activeFrame.sfxIndex;
                      return (
                        <button
                          key={sfx.id}
                          type="button"
                          onClick={() => {
                            setSfxClicks((c) => c + 1);
                            updateActiveFrame({ sfxIndex: idx });
                          }}
                          style={{
                            borderColor: "var(--mng-border)",
                            backgroundColor: active
                              ? "var(--mng-vermilion)"
                              : "var(--mng-bg-surface)",
                            color: active ? "var(--mng-on-vermilion)" : "var(--mng-ink)",
                          }}
                          className="mng-transition mng-mono cursor-pointer border-2 px-2 py-1 text-[10px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mng-vermilion)]"
                        >
                          {isZh ? sfx.zh : sfx.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bubble Style Selector */}
                <div>
                  <div className="mng-mono mb-1.5 text-[10px] font-bold uppercase text-[var(--mng-ink-muted)]">
                    {isZh ? "气泡形态" : "BUBBLE SILHOUETTE"}
                  </div>
                  <MngTabs
                    value={activeFrame.bubbleVariant}
                    onChange={(next) => updateActiveFrame({ bubbleVariant: next })}
                    options={[
                      { value: "speech", label: isZh ? "对白" : "Speech" },
                      { value: "thought", label: isZh ? "内心" : "Thought" },
                      { value: "shout", label: isZh ? "呐喊!" : "Shout!" },
                    ]}
                  />
                </div>

                {/* Speaker Input */}
                <MngInput
                  label={isZh ? "角色说话人标签" : "SPEAKER LABEL"}
                  value={currentSpeaker}
                  onChange={(e) => updateActiveFrame({ customSpeaker: e.target.value })}
                />

                {/* Dialogue Textarea */}
                <div className="min-w-0">
                  <label
                    htmlFor="mng-dialogue-box"
                    className="mng-mono mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] uppercase text-[var(--mng-ink-secondary)]"
                  >
                    <MngIcon icon={MessageSquare} size="xs" />
                    <span>{isZh ? "实时漫画对白文案" : "LIVE SPEECH BUBBLE COPY"}</span>
                  </label>
                  <textarea
                    id="mng-dialogue-box"
                    rows={3}
                    value={currentDialogue}
                    onChange={(e) => updateActiveFrame({ customDialogue: e.target.value })}
                    style={{
                      borderWidth: "var(--mng-border-width)",
                      borderStyle: "solid",
                      borderColor: "var(--mng-border)",
                      backgroundColor: "var(--mng-bg-elevated)",
                      color: "var(--mng-ink)",
                      borderRadius: "var(--mng-radius-chip)",
                    }}
                    className="w-full p-3 text-xs leading-relaxed font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mng-vermilion)]"
                  />
                </div>

                {/* Artwork Scene Swapper */}
                <div>
                  <div className="mng-mono mb-1.5 text-[10px] font-bold uppercase text-[var(--mng-ink-muted)]">
                    {isZh ? "切换当前格漫画原画" : "SWAP PANEL ARTWORK"}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {ART_SCENES.map((item) => {
                      const active = activeFrame.scene === item.value;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() => updateActiveFrame({ scene: item.value })}
                          style={{
                            borderColor: "var(--mng-border)",
                            backgroundColor: active ? "var(--mng-yellow)" : "var(--mng-bg-surface)",
                            color: active ? "var(--mng-on-yellow)" : "var(--mng-ink)",
                          }}
                          className="mng-transition mng-mono cursor-pointer truncate border-2 px-2 py-1.5 text-left text-[10px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mng-vermilion)]"
                        >
                          {isZh ? item.zh : item.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t-2 border-[var(--mng-rule)] pt-3">
                  <MngButton
                    variant="yellow"
                    size="sm"
                    className="w-full"
                    onClick={() => handleFrameClick(activeFrame.id)}
                  >
                    <MngIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? "为当前格切换下一枚拟声词" : "Cycle Next SFX Stamp"}</span>
                  </MngButton>
                </div>
              </div>
            </MngPanel>
          </aside>
        </div>
      </div>
    </div>
  );
}
