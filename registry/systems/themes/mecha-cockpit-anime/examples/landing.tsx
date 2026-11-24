import { Activity, Check, Copy, Cpu, Hexagon, Shield, Terminal, Zap } from "lucide-react";
import * as React from "react";
import {
  DEFAULT_HEX_CELLS,
  MchAlertSwitcher,
  MchBadge,
  MchBanner,
  MchButton,
  MchFrame,
  MchHexAlertGrid,
  MchHexEmblem,
  MchIcon,
  MchTabs,
  MchWaveMonitor,
  mchAlertClass,
  type MchAlertMode,
  type MchLocale,
} from "../primitives";

type LaunchStageId = "prep" | "sync" | "launch";

interface LaunchStage {
  id: LaunchStageId;
  jp: string;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  syncGain: number;
  phase: number;
  powerMw: string;
  cli: string;
}

const LAUNCH_STAGES: LaunchStage[] = [
  {
    id: "prep",
    jp: "第一種発進準備",
    title: { zh: "一号弹射道锁定 · 神经接入就绪", en: "Catapult Bay 01 Locked · Neural Bus Ready" },
    summary: {
      zh: "三重演算核心（KAGURA-01 / TSUKIMI-02 / HIKARI-03）已完成全票一致合议，外部主缆供电稳定在 418.4 MW。",
      en: "Tri-core consensus (KAGURA-01 / TSUKIMI-02 / HIKARI-03) verified unanimous approval with umbilical feed steady at 418.4 MW.",
    },
    syncGain: 88,
    phase: 3,
    powerMw: "418.4 MW",
    cli: "aigis07 launch --stage prep --cores unanimous --umbilical locked",
  },
  {
    id: "sync",
    jp: "神経同期率測定",
    title: { zh: "双通道神经波形锁相 · 同步率 95%", en: "Dual-Channel Harmonic Lock · 95% Sync" },
    summary: {
      zh: "驾驶员 Alpha 谐波与核心基准正弦波相位差收敛至 +1°，全部 7 组蜂巢阻隔单元进入满功率防御态势。",
      en: "Pilot Alpha harmonic aligns within +1 deg of core reference curve while all 7 honeycomb barrier cells hold active field load.",
    },
    syncGain: 96,
    phase: 1,
    powerMw: "502.8 MW",
    cli: "aigis07 sync --gain 96 --phase +1deg --barrier honeycomb-full",
  },
  {
    id: "launch",
    jp: "緊急迎撃出撃",
    title: {
      zh: "内部电池切换 · 电磁弹射倒计时",
      en: "Internal Battery Cutoff · Rail Catapult Live",
    },
    summary: {
      zh: "朱红一级警戒态下自动切换高对比度蜂巢告警面板，5 分钟内部核电池倒计时零延迟锁定视野中央。",
      en: "Condition Red engages high-visibility vermilion honeycomb alerts and pins the 5-minute internal battery reserve directly on HUD center.",
    },
    syncGain: 92,
    phase: -4,
    powerMw: "640.0 MW",
    cli: "aigis07 catapult --bay 01 --condition red --timer 05:00",
  },
];

export default function MechaCockpitAnimeLanding({ locale = "zh" }: { locale?: MchLocale }) {
  const isZh = locale === "zh";
  const [alertMode, setAlertMode] = React.useState<MchAlertMode>("amber");
  const [stageId, setStageId] = React.useState<LaunchStageId>("sync");
  const [selectedHex, setSelectedHex] = React.useState("hx-4");
  const [copied, setCopied] = React.useState(false);

  const stage = LAUNCH_STAGES.find((s) => s.id === stageId) ?? LAUNCH_STAGES[1];

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(stage.cli).catch(() => undefined);
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={`mch-root ${mchAlertClass(alertMode)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        {/* Top Command Bridge Strip */}
        <header className="mch-panel flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <MchHexEmblem className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="mch-display truncate text-[17px] font-bold text-[var(--mch-ink)] uppercase">
                {isZh ? "AIGIS-07 · 机甲统合管制室" : "AIGIS-07 TACTICAL COMMAND HUD"}
              </div>
              <div className="mch-mono truncate text-[11px] text-[var(--mch-ink-muted)]">
                {isZh
                  ? "三重超算 KAGURA-01 / TSUKIMI-02 / HIKARI-03 全票通过"
                  : "TRI-CORE CONSENSUS KAGURA-01 / TSUKIMI-02 / HIKARI-03 UNANIMOUS"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <MchBadge tone={alertMode === "vermilion" ? "vermilion" : "sync"}>
              <span
                className="mch-beacon-flash h-2 w-2 rounded-[1px]"
                style={{
                  backgroundColor:
                    alertMode === "vermilion" ? "var(--mch-vermilion)" : "var(--mch-sync)",
                }}
              />
              <span>
                {alertMode === "vermilion"
                  ? isZh
                    ? "朱红一级警戒"
                    : "RED ALERT"
                  : isZh
                    ? "合议锁相中"
                    : "CONSENSUS LOCK"}
              </span>
            </MchBadge>
            <MchAlertSwitcher mode={alertMode} onChange={setAlertMode} locale={locale} />
          </div>
        </header>

        {/* Multilingual Warning Banner */}
        <MchBanner
          code={`STAGE // ${stage.id.toUpperCase()}`}
          jp={stage.jp}
          zh={stage.title.zh}
          en={stage.title.en}
          statusLabel={stage.powerMw}
          tone={alertMode === "vermilion" ? "vermilion" : "amber"}
          locale={locale}
        />

        {/* Hero Stage Split: Condensed Command Deck + Live Oscilloscope & Honeycomb */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <MchFrame active hazard>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="mch-mono text-[11px] font-bold tracking-[0.14em] text-[var(--mch-alert-text)] uppercase">
                  1990S MECHA SUPERCOMPUTER INTERFACE
                </span>
                <MchTabs
                  value={stageId}
                  onChange={setStageId}
                  items={[
                    { id: "prep", label: isZh ? "01 整备" : "01 PREP" },
                    { id: "sync", label: isZh ? "02 同步" : "02 SYNC" },
                    { id: "launch", label: isZh ? "03 出击" : "03 LAUNCH" },
                  ]}
                />
              </div>

              <h1 className="mch-display mt-3.5 text-[26px] leading-[1.12] font-bold text-[var(--mch-ink)] uppercase sm:text-[34px]">
                {stage.title[isZh ? "zh" : "en"]}
              </h1>
              <p className="mt-2.5 max-w-[56ch] text-[14px] leading-[1.65] text-[var(--mch-ink-sub)]">
                {stage.summary[isZh ? "zh" : "en"]}
              </p>

              {/* Tri-Core Vote Cards */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  {
                    name: "KAGURA-01",
                    role: isZh ? "战术推演" : "STRATEGY",
                    vote: "APPROVE",
                    tone: "sync" as const,
                  },
                  {
                    name: "TSUKIMI-02",
                    role: isZh ? "神经生理" : "NEURAL",
                    vote: "APPROVE",
                    tone: "sync" as const,
                  },
                  {
                    name: "HIKARI-03",
                    role: isZh ? "护盾冗余" : "BARRIER",
                    vote: alertMode === "vermilion" ? "OVERRIDE" : "APPROVE",
                    tone: alertMode === "vermilion" ? ("vermilion" as const) : ("amber" as const),
                  },
                ].map((node) => (
                  <div key={node.name} className="mch-deck p-3">
                    <div className="mch-mono text-[10.5px] font-bold text-[var(--mch-ink-muted)]">
                      {node.name}
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-semibold text-[var(--mch-ink)]">
                        {node.role}
                      </span>
                      <MchBadge tone={node.tone}>{node.vote}</MchBadge>
                    </div>
                  </div>
                ))}
              </div>

              {/* Launch Dispatch CLI */}
              <div className="mch-chamber mt-5 flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 overflow-x-auto">
                  <code className="mch-mono block text-[12px] whitespace-nowrap text-[var(--mch-alert-text)]">
                    $ {stage.cli}
                  </code>
                </div>
                <MchButton
                  variant="outline"
                  onClick={handleCopy}
                  className="shrink-0 px-3 py-1.5 text-[11px]"
                >
                  <MchIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied ? (isZh ? "已复制" : "COPIED") : isZh ? "复制指令" : "COPY CMD"}
                  </span>
                </MchButton>
              </div>
            </MchFrame>

            <MchFrame>
              <MchWaveMonitor syncGain={stage.syncGain} phaseOffset={stage.phase} locale={locale} />
            </MchFrame>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-5">
            <MchFrame hazard>
              <MchHexAlertGrid
                cells={DEFAULT_HEX_CELLS}
                selectedId={selectedHex}
                onSelect={setSelectedHex}
                locale={locale}
              />
            </MchFrame>

            <MchFrame>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    icon: Hexagon,
                    title: isZh ? "蜂巢六边形警戒" : "Hex Honeycomb Alerts",
                    desc: isZh
                      ? "7 组可点击六边形阻隔矩阵，即时呈现正常、承压与告警状态。"
                      : "7 clickable containment cells exposing nominal, strain, and breach states.",
                  },
                  {
                    icon: Activity,
                    title: isZh ? "技师维修手册浅色" : "Daylight Tech Manual",
                    desc: isZh
                      ? "切换浅色模式呈现整备档案米白纸面与深琥珀/朱红印刷油墨。"
                      : "Switches seamlessly to daylight technical manual paper inked in deep amber & vermilion.",
                  },
                ].map((item) => (
                  <div key={item.title} className="mch-deck p-3">
                    <MchIcon icon={item.icon} size="md" className="text-[var(--mch-alert-text)]" />
                    <div className="mch-display mt-2 text-[14.5px] font-bold text-[var(--mch-ink)]">
                      {item.title}
                    </div>
                    <p className="mt-1 text-[12px] leading-[1.55] text-[var(--mch-ink-sub)]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </MchFrame>
          </div>
        </section>

        {/* Bottom Avionics Status Rail */}
        <footer className="mch-deck flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-[11.5px]">
          <div className="mch-mono flex items-center gap-2 text-[var(--mch-ink-sub)]">
            <MchIcon icon={Terminal} size="xs" className="text-[var(--mch-alert-text)]" />
            <span>{isZh ? "第 07 机甲统合管制总线已锁定" : "AIGIS-07 COMMAND BUS LOCKED"}</span>
          </div>
          <div className="mch-mono flex items-center gap-3 text-[var(--mch-ink-muted)]">
            <span className="inline-flex items-center gap-1">
              <MchIcon icon={Cpu} size="xs" /> 3/3 CORES
            </span>
            <span className="inline-flex items-center gap-1">
              <MchIcon icon={Shield} size="xs" /> 7 HEX CELLS
            </span>
            <span className="inline-flex items-center gap-1">
              <MchIcon icon={Zap} size="xs" /> {stage.powerMw}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
