import * as React from "react";
import {
  CheckCircle2,
  Clock,
  Droplets,
  Layers,
  Plus,
  Printer,
  RefreshCw,
  Sliders,
} from "lucide-react";
import {
  describeRsoOverprint,
  RSO_DRUM_LIST,
  RSO_DRUMS,
  RsoBadge,
  RsoButton,
  RsoCropFrame,
  RsoIcon,
  RsoInput,
  RsoMark,
  type RsoDrumId,
  type RsoLocale,
} from "../primitives";

type JobStage = "prepress" | "master" | "printing" | "drying";

interface PrintJob {
  id: string;
  title: { zh: string; en: string };
  client: { zh: string; en: string };
  sheets: number;
  paper: string;
  drumA: RsoDrumId;
  drumB: RsoDrumId;
  stage: JobStage;
  halftoneLpi: number;
}

const INITIAL_JOBS: PrintJob[] = [
  {
    id: "JOB-204",
    title: { zh: "秋季书展海报 A3（双色叠印）", en: "Autumn Book Fair A3 Poster" },
    client: { zh: "孔版策展组", en: "Koban Curatorial" },
    sheets: 250,
    paper: "MUNKEN 150G",
    drumA: "pink",
    drumB: "blue",
    stage: "printing",
    halftoneLpi: 70,
  },
  {
    id: "JOB-205",
    title: { zh: "植物手账内页 16P 折页", en: "Botanical Zine 16P Signature" },
    client: { zh: "野草独立社", en: "Wildfern Zines" },
    sheets: 150,
    paper: "KRAFT 120G",
    drumA: "yellow",
    drumB: "green",
    stage: "master",
    halftoneLpi: 65,
  },
  {
    id: "JOB-206",
    title: { zh: "黑胶唱片限量内衬套", en: "Limited 12\" Vinyl Insert" },
    client: { zh: "夜行声波厂牌", en: "Nightwave Records" },
    sheets: 300,
    paper: "COTTON 240G",
    drumA: "red",
    drumB: "blue",
    stage: "prepress",
    halftoneLpi: 80,
  },
  {
    id: "JOB-207",
    title: { zh: "建筑摄影展导览折页", en: "Architecture Foldout Guide" },
    client: { zh: "东街美术馆", en: "East Street Gallery" },
    sheets: 500,
    paper: "NEWSPRINT 80G",
    drumA: "blue",
    drumB: "yellow",
    stage: "drying",
    halftoneLpi: 60,
  },
];

const DRUM_LEVELS: Record<RsoDrumId, { pct: number; ml: number; serial: string }> = {
  pink: { pct: 84, ml: 840, serial: "MZ-PK-1070" },
  blue: { pct: 72, ml: 720, serial: "MZ-CB-1070" },
  yellow: { pct: 91, ml: 910, serial: "MZ-SY-1070" },
  green: { pct: 58, ml: 580, serial: "MZ-KG-1070" },
  red: { pct: 43, ml: 430, serial: "MZ-BR-1070" },
};

const STAGE_ORDER: JobStage[] = ["prepress", "master", "printing", "drying"];

export default function RisographWorkspaceExample({
  locale = "zh",
}: {
  locale?: RsoLocale;
}) {
  const isZh = locale === "zh";

  const [slotA, setSlotA] = React.useState<RsoDrumId>("pink");
  const [slotB, setSlotB] = React.useState<RsoDrumId>("blue");
  const [mountTarget, setMountTarget] = React.useState<"A" | "B">("A");

  // Print-Run Estimator State
  const [estSheets, setEstSheets] = React.useState<number>(150);
  const [estDrums, setEstDrums] = React.useState<1 | 2 | 3>(2);
  const [estPaper, setEstPaper] = React.useState<"munken" | "kraft" | "cotton">("munken");

  // Job Queue State
  const [jobs, setJobs] = React.useState<PrintJob[]>(INITIAL_JOBS);
  const [stageFilter, setStageFilter] = React.useState<"all" | JobStage>("all");
  const [newJobTitle, setNewJobTitle] = React.useState("");

  const paperPricePerSheet = estPaper === "cotton" ? 0.34 : estPaper === "kraft" ? 0.22 : 0.18;
  const masterFee = estDrums * 14;
  const inkPassCost = estSheets * estDrums * 0.09;
  const totalEstimate = Math.round(masterFee + inkPassCost + estSheets * paperPricePerSheet);
  const dryHours = estDrums === 3 ? 18 : estDrums === 2 ? 12 : 6;

  const handleDrumClick = (id: RsoDrumId) => {
    if (mountTarget === "A") {
      setSlotA(id);
    } else {
      setSlotB(id);
    }
  };

  const advanceStage = (jobId: string) => {
    setJobs((prev) =>
      prev.map((job) => {
        if (job.id !== jobId) return job;
        const nextIdx = (STAGE_ORDER.indexOf(job.stage) + 1) % STAGE_ORDER.length;
        return { ...job, stage: STAGE_ORDER[nextIdx] };
      })
    );
  };

  const addJob = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newJobTitle.trim();
    if (!cleaned) return;
    const nextNum = 208 + jobs.length;
    setJobs((prev) => [
      {
        id: `JOB-${nextNum}`,
        title: { zh: cleaned, en: cleaned },
        client: { zh: "自助制版台", en: "Studio Counter" },
        sheets: estSheets,
        paper: estPaper === "cotton" ? "COTTON 240G" : estPaper === "kraft" ? "KRAFT 150G" : "MUNKEN 120G",
        drumA: slotA,
        drumB: slotB,
        stage: "prepress",
        halftoneLpi: 70,
      },
      ...prev,
    ]);
    setNewJobTitle("");
  };

  const stageMeta: Record<
    JobStage,
    { label: { zh: string; en: string }; tone: RsoDrumId | "paper" }
  > = {
    prepress: { label: { zh: "印前分色", en: "Pre-Press" }, tone: "paper" },
    master: { label: { zh: "热敏制版", en: "Master Cut" }, tone: "yellow" },
    printing: { label: { zh: "双滚筒印制中", en: "Printing" }, tone: "pink" },
    drying: { label: { zh: "晾纸架烘干", en: "Drying Rack" }, tone: "green" },
  };

  const visibleJobs =
    stageFilter === "all" ? jobs : jobs.filter((j) => j.stage === stageFilter);

  return (
    <div className="rso-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-7 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Studio Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-[var(--rso-rule)] pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <RsoMark className="h-9 w-9" />
            <div className="min-w-0">
              <h1
                style={{ fontFamily: "var(--rso-font-display)" }}
                className="truncate text-xl font-extrabold uppercase sm:text-2xl"
              >
                {isZh ? "孔版印厂工单与滚筒控制台" : "KOBAN PRINT STUDIO WORKSPACE"}
              </h1>
              <div
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="text-[11px] font-bold uppercase text-[var(--rso-ink-muted)]"
              >
                ⊕ PRESS BAY #01 · TWIN-DRUM MZ-1070 · {isZh ? "当前装机：" : "MOUNTED: "}
                {RSO_DRUMS[slotA].name[locale]} + {RSO_DRUMS[slotB].name[locale]}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <RsoBadge tone={slotA}>A: {RSO_DRUMS[slotA].name[locale]}</RsoBadge>
            <RsoBadge tone={slotB}>B: {RSO_DRUMS[slotB].name[locale]}</RsoBadge>
            <RsoBadge tone="green">
              <RsoIcon icon={CheckCircle2} size="xs" />
              {isZh ? "主机就绪" : "PRESS READY"}
            </RsoBadge>
          </div>
        </header>

        {/* TOP GRID: Ink Drum Inventory + Print-Run Estimator */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Left: Clickable Ink Drum Cartridge Inventory */}
          <RsoCropFrame
            label={isZh ? "大豆油墨滚筒库 (点击装机到 A / B 槽)" : "SOY-INK DRUM INVENTORY (CLICK TO MOUNT)"}
            cornerTag="5 CARTRIDGES"
            className="space-y-4 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <RsoButton
                  size="sm"
                  tone={mountTarget === "A" ? "ink" : "paper"}
                  active={mountTarget === "A"}
                  onClick={() => setMountTarget("A")}
                >
                  {isZh ? "正在更换：滚筒槽 A" : "Target: Slot A"}
                </RsoButton>
                <RsoButton
                  size="sm"
                  tone={mountTarget === "B" ? "ink" : "paper"}
                  active={mountTarget === "B"}
                  onClick={() => setMountTarget("B")}
                >
                  {isZh ? "正在更换：滚筒槽 B" : "Target: Slot B"}
                </RsoButton>
              </div>
              <span
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="text-[11px] font-bold text-[var(--rso-ink-muted)]"
              >
                {describeRsoOverprint(slotA, slotB, locale)}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {RSO_DRUM_LIST.map((drum) => {
                const inv = DRUM_LEVELS[drum.id];
                const inA = slotA === drum.id;
                const inB = slotB === drum.id;
                const mounted = inA || inB;
                return (
                  <button
                    key={drum.id}
                    type="button"
                    onClick={() => handleDrumClick(drum.id)}
                    className="rso-focusable group flex min-w-0 cursor-pointer flex-col justify-between gap-2.5 rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-paper)] p-3 text-left transition-transform duration-100 hover:-translate-y-0.5"
                    style={{
                      boxShadow: mounted ? `3px 3px 0 ${drum.cssVar}` : "none",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{
                          backgroundColor: drum.cssVar,
                          color: drum.onFillVar,
                          fontFamily: "var(--rso-font-mono)",
                        }}
                        className="rounded-[2px] border border-[var(--rso-rule)] px-1.5 py-0.5 text-[10px] font-extrabold"
                      >
                        {drum.code}
                      </span>
                      <div className="flex gap-1">
                        {inA ? <RsoBadge tone="ink">SLOT A</RsoBadge> : null}
                        {inB ? <RsoBadge tone="yellow">SLOT B</RsoBadge> : null}
                      </div>
                    </div>

                    {/* Visual Ink Drum Cylinder */}
                    <div className="space-y-1">
                      <div className="text-sm font-extrabold">{drum.name[locale]}</div>
                      <div
                        style={{ fontFamily: "var(--rso-font-mono)" }}
                        className="text-[10px] font-bold text-[var(--rso-ink-muted)]"
                      >
                        {inv.serial} · {inv.ml}ml
                      </div>
                    </div>

                    {/* Remaining Soy Ink Gauge */}
                    <div className="space-y-1">
                      <div className="h-3 w-full overflow-hidden rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-surface)]">
                        <div
                          style={{
                            width: `${inv.pct}%`,
                            backgroundColor: drum.cssVar,
                          }}
                          className="h-full border-r border-[var(--rso-rule)]"
                        />
                      </div>
                      <div
                        style={{ fontFamily: "var(--rso-font-mono)" }}
                        className="flex justify-between text-[10px] font-bold tabular-nums text-[var(--rso-ink-muted)]"
                      >
                        <span>{isZh ? "余量" : "INK"}</span>
                        <span>{inv.pct}%</span>
                      </div>
                    </div>
                  </button>
                );
              })}

              {/* Live Mounted Overprint Chip Card */}
              <div className="rso-isolate flex min-w-0 flex-col justify-between rounded-[2px] border border-dashed border-[var(--rso-rule)] bg-[var(--rso-surface-alt)] p-3">
                <div
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="text-[10px] font-extrabold uppercase text-[var(--rso-ink-muted)]"
                >
                  ⊕ {isZh ? "当前装机叠色预览" : "MOUNTED OVERPRINT"}
                </div>
                <div className="rso-isolate relative my-2 flex h-12 items-center justify-center">
                  <span
                    style={{ backgroundColor: RSO_DRUMS[slotA].cssVar }}
                    className="rso-overprint-layer h-10 w-10 -translate-x-2 rounded-full"
                  />
                  <span
                    style={{ backgroundColor: RSO_DRUMS[slotB].cssVar }}
                    className="rso-overprint-layer h-10 w-10 translate-x-2 rounded-full"
                  />
                </div>
                <div className="text-[11px] font-bold leading-snug text-[var(--rso-ink)]">
                  {describeRsoOverprint(slotA, slotB, locale)}
                </div>
              </div>
            </div>
          </RsoCropFrame>

          {/* Right: Print-Run Estimator */}
          <RsoCropFrame
            label={isZh ? "印量与制版报价计算器" : "PRINT-RUN COST ESTIMATOR"}
            cornerTag="LIVE QUOTE"
            className="flex flex-col justify-between space-y-5 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Sheet Quantity */}
              <div className="space-y-2">
                <div
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="flex justify-between text-[11px] font-extrabold uppercase"
                >
                  <span>{isZh ? "印张数量 (A3 Sheets)" : "SHEET QUANTITY (A3)"}</span>
                  <span className="tabular-nums">{estSheets}</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {[50, 150, 300, 500].map((qty) => (
                    <RsoButton
                      key={qty}
                      size="sm"
                      tone={estSheets === qty ? "yellow" : "paper"}
                      active={estSheets === qty}
                      onClick={() => setEstSheets(qty)}
                    >
                      {qty}
                    </RsoButton>
                  ))}
                </div>
              </div>

              {/* Drum Pass Count */}
              <div className="space-y-2">
                <div
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="text-[11px] font-extrabold uppercase"
                >
                  {isZh ? "专色滚筒数 (Color Plates)" : "SPOT INK DRUMS"}
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {([1, 2, 3] as const).map((cnt) => (
                    <RsoButton
                      key={cnt}
                      size="sm"
                      tone={estDrums === cnt ? "pink" : "paper"}
                      active={estDrums === cnt}
                      onClick={() => setEstDrums(cnt)}
                    >
                      {cnt} {isZh ? "色" : cnt === 1 ? "DRUM" : "DRUMS"}
                    </RsoButton>
                  ))}
                </div>
              </div>

              {/* Paper Stock */}
              <div className="space-y-2">
                <div
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="text-[11px] font-extrabold uppercase"
                >
                  {isZh ? "纸张介质 (Uncoated Stock)" : "PAPER STOCK"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "munken", label: "Munken 120g" },
                      { id: "kraft", label: "Kraft 150g" },
                      { id: "cotton", label: "Cotton 240g" },
                    ] as const
                  ).map((st) => (
                    <RsoButton
                      key={st.id}
                      size="sm"
                      tone={estPaper === st.id ? "blue" : "paper"}
                      active={estPaper === st.id}
                      onClick={() => setEstPaper(st.id)}
                    >
                      {st.label}
                    </RsoButton>
                  ))}
                </div>
              </div>
            </div>

            {/* Quote Breakdown */}
            <div className="space-y-3 rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-paper)] p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="text-xs font-extrabold uppercase text-[var(--rso-ink-muted)]"
                >
                  {isZh ? "预估印制总价" : "ESTIMATED RUN TOTAL"}
                </span>
                <span
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="text-3xl font-extrabold tabular-nums"
                >
                  ${totalEstimate}
                </span>
              </div>
              <div
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--rso-rule-subtle)] pt-2.5 text-[11px] font-bold text-[var(--rso-ink-muted)]"
              >
                <span className="inline-flex items-center gap-1">
                  <RsoIcon icon={Sliders} size="xs" />
                  {isZh ? `制版费 $${masterFee}` : `Masters $${masterFee}`}
                </span>
                <span className="inline-flex items-center gap-1">
                  <RsoIcon icon={Clock} size="xs" />
                  {isZh ? `晾干约 ${dryHours}h` : `Dry ~${dryHours}h`}
                </span>
              </div>
            </div>
          </RsoCropFrame>
        </section>

        {/* BOTTOM: Halftone Proof Job Queue + Quick Add */}
        <RsoCropFrame
          label={isZh ? "印厂打样与排期工单队列" : "HALFTONE PROOF & PRESS JOB QUEUE"}
          cornerTag={`${jobs.length} ACTIVE JOBS`}
          className="space-y-5"
        >
          {/* Filter + Quick Add Bar */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {(["all", ...STAGE_ORDER] as const).map((st) => (
                <RsoButton
                  key={st}
                  size="sm"
                  tone={stageFilter === st ? "ink" : "paper"}
                  active={stageFilter === st}
                  onClick={() => setStageFilter(st)}
                >
                  {st === "all"
                    ? isZh
                      ? `全部 (${jobs.length})`
                      : `ALL (${jobs.length})`
                    : stageMeta[st].label[locale]}
                </RsoButton>
              ))}
            </div>

            <form onSubmit={addJob} className="flex min-w-0 flex-1 items-center gap-2 lg:max-w-md">
              <RsoInput
                value={newJobTitle}
                onChange={(e) => setNewJobTitle(e.target.value)}
                placeholder={
                  isZh
                    ? "新建双色工单（将自动使用当前装机滚筒）…"
                    : "Queue new 2-drum print job..."
                }
                aria-label={isZh ? "新工单名称" : "New print job title"}
              />
              <RsoButton type="submit" tone="green" className="shrink-0">
                <RsoIcon icon={Plus} size="xs" />
                {isZh ? "入列" : "QUEUE"}
              </RsoButton>
            </form>
          </div>

          {/* Proof Job Cards Grid */}
          <div className="grid gap-4 md:grid-cols-2">
            {visibleJobs.map((job) => {
              const dA = RSO_DRUMS[job.drumA];
              const dB = RSO_DRUMS[job.drumB];
              const meta = stageMeta[job.stage];
              return (
                <div
                  key={job.id}
                  className="min-w-0 flex flex-col justify-between gap-3.5 rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-paper)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          style={{ fontFamily: "var(--rso-font-mono)" }}
                          className="text-[11px] font-extrabold text-[var(--rso-ink-muted)]"
                        >
                          ⊕ {job.id}
                        </span>
                        <RsoBadge tone={meta.tone}>{meta.label[locale]}</RsoBadge>
                      </div>
                      <h3 className="text-base font-extrabold leading-snug">
                        {job.title[locale]}
                      </h3>
                      <div
                        style={{ fontFamily: "var(--rso-font-mono)" }}
                        className="text-[11px] font-bold text-[var(--rso-ink-muted)]"
                      >
                        {job.client[locale]} · {job.sheets} {isZh ? "张" : "SHT"} · {job.paper} · {job.halftoneLpi} LPI
                      </div>
                    </div>

                    {/* Mini Halftone Proof Thumbnail */}
                    <div className="rso-isolate relative h-14 w-14 shrink-0 overflow-hidden rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-surface)]">
                      <div
                        style={{ color: dA.cssVar }}
                        className="rso-overprint-layer rso-halftone-45 absolute inset-0"
                      />
                      <div
                        style={{ backgroundColor: dA.cssVar }}
                        className="rso-overprint-layer absolute top-2 left-2 h-6 w-6 rounded-full"
                      />
                      <div
                        style={{ backgroundColor: dB.cssVar }}
                        className="rso-overprint-layer absolute right-2 bottom-2 h-6 w-6 rounded-[2px]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--rso-rule-subtle)] pt-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <RsoBadge tone={job.drumA}>
                        <RsoIcon icon={Droplets} size="xs" />
                        {dA.name[locale]}
                      </RsoBadge>
                      <RsoBadge tone={job.drumB}>
                        <RsoIcon icon={Layers} size="xs" />
                        {dB.name[locale]}
                      </RsoBadge>
                    </div>
                    <RsoButton
                      size="sm"
                      tone="paper"
                      onClick={() => advanceStage(job.id)}
                    >
                      <RsoIcon icon={job.stage === "printing" ? Printer : RefreshCw} size="xs" />
                      {isZh ? "推进工序" : "NEXT STAGE"}
                    </RsoButton>
                  </div>
                </div>
              );
            })}
          </div>
        </RsoCropFrame>
      </div>
    </div>
  );
}
