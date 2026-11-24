import {
  Check,
  Disc,
  Mic,
  Pause,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Square,
  Sliders,
} from "lucide-react";
import * as React from "react";
import {
  SkmAnalogNeedleGauge,
  SkmBinderRings,
  SkmButton,
  SkmChromeToggle,
  SkmCraftMark,
  SkmFaderSlider,
  SkmGlassWell,
  SkmIcon,
  SkmJewelLed,
  SkmRotaryKnob,
  SkmScrewHead,
  SkmWaxStamp,
  type SkmLocale,
} from "../primitives";

interface StudioTask {
  id: string;
  titleZh: string;
  titleEn: string;
  tagZh: string;
  tagEn: string;
  stampType: "wax" | "ink";
  done: boolean;
}

const INITIAL_TASKS: StudioTask[] = [
  {
    id: "t1",
    titleZh: "校准 A 类电子管母带前级电平至 -3.0 dB",
    titleEn: "Calibrate Class-A tube mastering preamp to -3.0 dB",
    tagZh: "声学",
    tagEn: "AUDIO",
    stampType: "wax",
    done: true,
  },
  {
    id: "t2",
    titleZh: "缝制 030 号手账脊背米白双股马鞍线",
    titleEn: "Saddle-stitch spine of Field Folio #030 with cream linen thread",
    tagZh: "鞍革",
    tagEn: "HIDE",
    stampType: "ink",
    done: true,
  },
  {
    id: "t3",
    titleZh: "校调模拟压缩器拉丝面板表头归零刻度",
    titleEn: "Zero analog compressor VU meter needle on brushed faceplate",
    tagZh: "精钢",
    tagEn: "STEEL",
    stampType: "wax",
    done: true,
  },
  {
    id: "t4",
    titleZh: "录制黄铜滚花旋钮 24-bit 实体棘轮采样",
    titleEn: "Record 24-bit acoustic detent clicks from brass rotary dial",
    tagZh: "采样",
    tagEn: "FOLEY",
    stampType: "ink",
    done: false,
  },
  {
    id: "t5",
    titleZh: "归档横线棉纸任务簿并加盖完结火漆印章",
    titleEn: "Archive ruled cotton ledger and affix final crimson wax seal",
    tagZh: "归档",
    tagEn: "FOLIO",
    stampType: "wax",
    done: false,
  },
];

export default function SkeuomorphismWorkspaceExample({ locale = "zh" }: { locale?: SkmLocale }) {
  const isZh = locale === "zh";

  const [tasks, setTasks] = React.useState<StudioTask[]>(INITIAL_TASKS);
  const [filter, setFilter] = React.useState<"all" | "pending" | "done">("all");
  const [draftTask, setDraftTask] = React.useState("");

  // Brushed-Steel Analog Instrument Toolbar State
  const [bpm, setBpm] = React.useState(108);
  const [driveGain, setDriveGain] = React.useState(68);
  const [tapeSync, setTapeSync] = React.useState(true);
  const [monitorOn, setMonitorOn] = React.useState(true);

  // Analog Rack Faders & Transport
  const [warmthFader, setWarmthFader] = React.useState(74);
  const [roomFader, setRoomFader] = React.useState(46);
  const [paperFader, setPaperFader] = React.useState(60);
  const [transport, setTransport] = React.useState<"play" | "rec" | "stop">("play");

  const doneCount = tasks.filter((t) => t.done).length;
  const progressPct = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  const audioVuLevel =
    transport === "stop" || !monitorOn
      ? 6
      : Math.min(
          98,
          Math.round(
            progressPct * 0.42 +
              driveGain * 0.35 +
              warmthFader * 0.2 +
              (transport === "rec" ? 12 : 0)
          )
        );

  const visibleTasks = tasks.filter((t) => {
    if (filter === "done") return t.done;
    if (filter === "pending") return !t.done;
    return true;
  });

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftTask.trim();
    if (!cleaned) return;
    setTasks((prev) => [
      {
        id: `t-${Date.now()}`,
        titleZh: cleaned,
        titleEn: cleaned,
        tagZh: "新增",
        tagEn: "NEW",
        stampType: "wax",
        done: false,
      },
      ...prev,
    ]);
    setDraftTask("");
  };

  const ledSegments = 14;
  const litSegments = Math.round((progressPct / 100) * ledSegments);

  return (
    <div className="skm-desk min-h-screen w-full min-w-0 overflow-x-hidden px-3 py-5 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* 1. Stitched Saddle Leather Studio Top Bar */}
        <header className="skm-leather rounded-[15px] p-1.5">
          <div className="skm-leather-stitch flex flex-wrap items-center justify-between gap-3 rounded-[11px] px-4 py-3.5 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <SkmCraftMark className="h-7 w-7 shrink-0 text-[var(--skm-brass-hi)]" />
              <div className="min-w-0">
                <h1
                  style={{ fontFamily: "var(--skm-font-display)" }}
                  className="skm-leather-deboss truncate text-base font-extrabold tracking-tight sm:text-lg"
                >
                  {isZh
                    ? "匠造工作台 · 模拟音频与任务账簿"
                    : "Tactile Studio Organizer & Analog Deck"}
                </h1>
                <div
                  style={{ fontFamily: "var(--skm-font-mono)" }}
                  className="truncate text-[10px] tracking-[0.12em] text-[var(--skm-leather-ink-muted)] uppercase"
                >
                  SESSION 030 · {doneCount}/{tasks.length}{" "}
                  {isZh ? "项已盖章归档" : "STAMPED ON LEDGER"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "all", label: isZh ? "全部事项" : "All" },
                  { id: "pending", label: isZh ? "待盖章" : "Pending" },
                  { id: "done", label: isZh ? "已完成" : "Stamped" },
                ] as const
              ).map((tab) => (
                <SkmButton
                  key={tab.id}
                  size="sm"
                  variant={filter === tab.id ? "brass" : "gloss"}
                  pressed={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </SkmButton>
              ))}
            </div>
          </div>
        </header>

        {/* 2. Brushed-Metal Instrument Toolbar */}
        <section className="skm-steel rounded-[15px] p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-black/15 pb-2.5">
            <div className="flex items-center gap-2">
              <SkmScrewHead finish="steel" angle={25} />
              <span
                style={{ fontFamily: "var(--skm-font-mono)" }}
                className="skm-letterpress-muted text-[10px] font-bold tracking-[0.14em] uppercase"
              >
                {isZh
                  ? "拉丝精钢主控工具条 · ANALOG TELEMETRY"
                  : "BRUSHED-STEEL INSTRUMENT TOOLBAR"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <SkmJewelLed
                tone={transport === "rec" ? "ruby" : monitorOn ? "emerald" : "off"}
                pulse={transport !== "stop"}
                size="sm"
              />
              <SkmScrewHead finish="steel" angle={105} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            {/* Live Illuminated Progress & VU Meter Well */}
            <div className="min-w-0 lg:col-span-5">
              <SkmGlassWell
                title={isZh ? "任务完结率 & 实时 VU 表" : "LEDGER COMPLETION & LIVE VU"}
                status={`${progressPct}% · ${bpm} BPM`}
                tone={progressPct === 100 ? "emerald" : "amber"}
                pulse
              >
                <div className="space-y-3">
                  {/* Illuminated Jewel Bar */}
                  <div className="flex items-center gap-1 rounded-[6px] border border-white/10 bg-black/55 p-1.5">
                    {Array.from({ length: ledSegments }, (_, idx) => {
                      const active = idx < litSegments;
                      const pct = (idx + 1) / ledSegments;
                      const bg = !active
                        ? "#2b3038"
                        : pct > 0.85
                          ? "#e8524a"
                          : pct > 0.65
                            ? "#f5a623"
                            : "#26b864";
                      const glow = !active
                        ? "none"
                        : pct > 0.85
                          ? "0 0 8px rgba(232,82,74,0.7)"
                          : pct > 0.65
                            ? "0 0 8px rgba(245,166,35,0.65)"
                            : "0 0 8px rgba(38,184,100,0.65)";
                      return (
                        <span
                          key={idx}
                          style={{ backgroundColor: bg, boxShadow: glow }}
                          className="h-3.5 flex-1 rounded-[2px] transition-all duration-200"
                        />
                      );
                    })}
                  </div>
                  <div
                    style={{ fontFamily: "var(--skm-font-mono)" }}
                    className="flex items-center justify-between text-[10px] text-[var(--skm-glass-ink-muted)] tabular-nums"
                  >
                    <span>
                      {isZh
                        ? `已签章 ${doneCount} / ${tasks.length} 项`
                        : `STAMPED ${doneCount} / ${tasks.length}`}
                    </span>
                    <span className="text-[var(--skm-amber)]">
                      {tapeSync ? "SYNC LOCKED" : "FREE RUN"}
                    </span>
                  </div>
                </div>
              </SkmGlassWell>
            </div>

            {/* Brass Tempo & Steel Gain Knobs */}
            <div className="skm-steel-inset min-w-0 grid grid-cols-2 gap-3 rounded-[11px] p-3 lg:col-span-4">
              <div className="min-w-0">
                <SkmRotaryKnob
                  label={isZh ? "节拍" : "TEMPO"}
                  value={bpm}
                  min={80}
                  max={140}
                  step={4}
                  unit=" BPM"
                  finish="brass"
                  size="sm"
                  onChange={setBpm}
                />
              </div>
              <div className="min-w-0">
                <SkmRotaryKnob
                  label={isZh ? "激励" : "DRIVE"}
                  value={driveGain}
                  unit="%"
                  finish="steel"
                  size="sm"
                  onChange={setDriveGain}
                />
              </div>
            </div>

            {/* Chrome Toolbar Flip Switches */}
            <div className="skm-steel-inset min-w-0 space-y-3 rounded-[11px] p-3.5 lg:col-span-3">
              <SkmChromeToggle
                checked={tapeSync}
                onChange={setTapeSync}
                label={isZh ? "磁带同步" : "Tape Sync"}
                tone="amber"
              />
              <SkmChromeToggle
                checked={monitorOn}
                onChange={setMonitorOn}
                label={isZh ? "监听输出" : "Monitor"}
                tone="emerald"
              />
            </div>
          </div>
        </section>

        {/* 3. Main Split Workbench: Brass-Clipped Ruled Paper Ledger + Steel Rack */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: Ruled Paper Task Ledger with Realistic Brass Binder Clip */}
          <section className="relative min-w-0 pt-5 lg:col-span-7">
            {/* Metallic Brass Spring Binder Clip */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center"
            >
              <div
                style={{
                  border: "3px solid #c9973e",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.38)",
                }}
                className="h-5 w-10 rounded-t-full border-b-0"
              />
              <div
                style={{
                  background: "linear-gradient(180deg, #f3d78f 0%, #c8963c 48%, #895f1a 100%)",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,248,224,0.8)",
                }}
                className="-mt-1 flex h-6 w-24 items-center justify-center rounded-[5px] border border-[var(--skm-brass-border)]"
              >
                <span
                  style={{ fontFamily: "var(--skm-font-mono)" }}
                  className="text-[9px] font-extrabold tracking-[0.18em] text-[var(--skm-brass-ink)]"
                >
                  BRASS CLIP
                </span>
              </div>
            </div>

            <SkmBinderRings count={6} finish="brass" className="relative z-10 -mb-3" />

            <div className="skm-paper-ruled rounded-[14px] pt-7 pr-4 pb-6 pl-14 sm:pr-6 sm:pl-16">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-[var(--skm-paper-border)] pb-3">
                <div className="min-w-0">
                  <span
                    style={{ fontFamily: "var(--skm-font-mono)" }}
                    className="text-[10px] font-bold tracking-[0.14em] text-[var(--skm-paper-ink-muted)] uppercase"
                  >
                    {isZh ? "工坊每日待办账页 · PAGE 14" : "DAILY CRAFT LEDGER · PAGE 14"}
                  </span>
                  <h2
                    style={{ fontFamily: "var(--skm-font-paper-title)" }}
                    className="mt-0.5 text-xl font-bold text-[var(--skm-paper-ink)]"
                  >
                    {isZh
                      ? "Studio Production Checklist · 制作清单"
                      : "Studio Production Checklist"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setTasks(INITIAL_TASKS)}
                  className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[var(--skm-paper-ink-muted)] hover:text-[var(--skm-paper-ink)]"
                >
                  <RotateCcw size={12} />
                  {isZh ? "重置清单" : "Reset"}
                </button>
              </div>

              {/* Add Task Directly onto Ruled Line */}
              <form onSubmit={addTask} className="mb-4 flex min-w-0 flex-wrap gap-2 sm:flex-nowrap">
                <input
                  type="text"
                  value={draftTask}
                  onChange={(e) => setDraftTask(e.target.value)}
                  placeholder={
                    isZh
                      ? "在横线上写下新的制作事项……"
                      : "Write a new ledger item onto the ruled sheet..."
                  }
                  className="min-w-0 flex-1 rounded-[7px] border border-[var(--skm-paper-border)] bg-black/5 px-3 py-2 text-xs font-medium text-[var(--skm-paper-ink)] placeholder:text-[var(--skm-paper-ink-muted)] focus:border-[var(--skm-amber)] focus:outline-none dark:bg-white/5"
                />
                <SkmButton type="submit" variant="brass" size="sm" className="shrink-0">
                  <SkmIcon icon={Plus} size="xs" depth="none" />
                  {isZh ? "记入账页" : "Add Line"}
                </SkmButton>
              </form>

              {/* Ruled Paper Task Rows with Checkable Wax / Ink Stamps */}
              <ul className="divide-y divide-[var(--skm-paper-rule)]">
                {visibleTasks.map((task) => (
                  <li
                    key={task.id}
                    className="flex min-w-0 flex-wrap items-center justify-between gap-2.5 py-3"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      <button
                        type="button"
                        onClick={() => toggleTask(task.id)}
                        aria-label={isZh ? task.titleZh : task.titleEn}
                        className={`mt-0.5 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)] ${
                          task.done
                            ? "border-[var(--skm-emerald-ink)] bg-[var(--skm-emerald)] text-white"
                            : "border-[var(--skm-paper-border)] bg-transparent hover:border-[var(--skm-paper-ink-secondary)]"
                        }`}
                      >
                        {task.done ? <Check size={12} strokeWidth={2.8} /> : null}
                      </button>
                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-xs font-semibold leading-snug sm:text-[13px] ${
                            task.done
                              ? "line-through opacity-65 text-[var(--skm-paper-ink-secondary)]"
                              : "text-[var(--skm-paper-ink)]"
                          }`}
                        >
                          {isZh ? task.titleZh : task.titleEn}
                        </div>
                        <span
                          style={{ fontFamily: "var(--skm-font-mono)" }}
                          className="mt-0.5 inline-block text-[10px] font-bold tracking-wider text-[var(--skm-paper-ink-muted)] uppercase"
                        >
                          #{isZh ? task.tagZh : task.tagEn}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <SkmWaxStamp
                        tone={task.stampType}
                        stamped={task.done}
                        label={
                          task.done
                            ? task.stampType === "wax"
                              ? isZh
                                ? "火漆封讫"
                                : "SEALED"
                              : isZh
                                ? "墨印核准"
                                : "VERIFIED"
                            : isZh
                              ? "点击盖章"
                              : "STAMP"
                        }
                        onClick={() => toggleTask(task.id)}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* RIGHT: Brushed-Steel Analog Audio Rack & Transport */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            <div className="skm-steel rounded-[15px] p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-black/15 pb-3">
                <div className="flex items-center gap-2">
                  <SkmIcon icon={Sliders} size="sm" depth="embossed" />
                  <h3
                    style={{ fontFamily: "var(--skm-font-display)" }}
                    className="skm-letterpress text-sm font-bold sm:text-base"
                  >
                    {isZh ? "模拟母带推子机架" : "Analog Mastering Fader Rack"}
                  </h3>
                </div>
                <SkmScrewHead finish="brass" angle={42} />
              </div>

              <div className="space-y-4">
                <SkmAnalogNeedleGauge
                  value={audioVuLevel}
                  label={transport === "rec" ? "REC LEVEL" : "STUDIO VU"}
                  unit="%"
                />

                <div className="skm-steel-inset space-y-4 rounded-[11px] p-4">
                  <SkmFaderSlider
                    label={isZh ? "电子管温暖度 (Tube Warmth)" : "Tube Warmth Drive"}
                    value={warmthFader}
                    onChange={setWarmthFader}
                    valueDisplay={`${warmthFader}%`}
                    tone="amber"
                  />
                  <SkmFaderSlider
                    label={isZh ? "木质听音室混响 (Room Reverb)" : "Wood Room Reverb"}
                    value={roomFader}
                    onChange={setRoomFader}
                    valueDisplay={`${roomFader}%`}
                    tone="emerald"
                  />
                  <SkmFaderSlider
                    label={isZh ? "纸页翻动环境音 (Paper Foley)" : "Paper Foley Ambience"}
                    value={paperFader}
                    onChange={setPaperFader}
                    valueDisplay={`${paperFader}%`}
                    tone="cobalt"
                  />
                </div>

                {/* Glossy Dark-Bevel Mechanical Transport Keys */}
                <div className="space-y-2.5">
                  <div
                    style={{ fontFamily: "var(--skm-font-mono)" }}
                    className="skm-letterpress-muted text-[10px] font-bold tracking-[0.14em] uppercase"
                  >
                    {isZh ? "物理走带控制键" : "PHYSICAL TRANSPORT DECK"}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <SkmButton
                      variant="gloss"
                      size="sm"
                      pressed={transport === "rec"}
                      led={transport === "rec" ? "ruby" : "off"}
                      onClick={() => setTransport("rec")}
                      className="min-w-0"
                    >
                      <SkmIcon icon={Mic} size="xs" depth="none" />
                      REC
                    </SkmButton>
                    <SkmButton
                      variant="gloss"
                      size="sm"
                      pressed={transport === "play"}
                      led={transport === "play" ? "emerald" : "off"}
                      onClick={() => setTransport("play")}
                      className="min-w-0"
                    >
                      <SkmIcon icon={transport === "play" ? Pause : Play} size="xs" depth="none" />
                      PLAY
                    </SkmButton>
                    <SkmButton
                      variant="steel"
                      size="sm"
                      pressed={transport === "stop"}
                      onClick={() => setTransport("stop")}
                      className="min-w-0"
                    >
                      <SkmIcon icon={Square} size="xs" depth="embossed" />
                      STOP
                    </SkmButton>
                  </div>
                </div>
              </div>
            </div>

            {/* Stitched Leather Quick Status Pocket */}
            <div className="skm-leather rounded-[14px] p-2">
              <div className="skm-leather-stitch flex items-center justify-between gap-3 rounded-[10px] px-4 py-3.5">
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--skm-leather-ink)]">
                    <SkmIcon icon={Radio} size="xs" depth="debossed" />
                    {isZh ? "24-bit 实体模拟母带链路" : "24-Bit Analog Tape Chain"}
                  </div>
                  <p className="text-[11px] text-[var(--skm-leather-ink-muted)]">
                    {transport === "rec"
                      ? isZh
                        ? "正在录制人声备忘并同步写入账簿时间码……"
                        : "Recording live memo and stamping ledger timecode..."
                      : transport === "play"
                        ? isZh
                          ? "双声道监听正常 · 指针随账页进度与增益联动。"
                          : "Stereo monitor active · needle tracks ledger & drive."
                        : isZh
                          ? "磁带走带已暂停 · 点击 PLAY 或 REC 恢复运行。"
                          : "Transport parked · press PLAY or REC to engage."}
                  </p>
                </div>
                <SkmIcon
                  icon={Disc}
                  size="lg"
                  depth="debossed"
                  className={`shrink-0 text-[var(--skm-brass-hi)] ${
                    transport !== "stop" ? "skm-reel-spin" : ""
                  }`}
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
