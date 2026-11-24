import {
  Beaker,
  Check,
  Clock,
  Droplets,
  Flame,
  Pause,
  Play,
  Plus,
  RotateCcw,
  SkipForward,
  Thermometer,
  Timer,
} from "lucide-react";
import * as React from "react";
import {
  FilmBadge,
  FilmButton,
  FilmDateStamp,
  FilmDialTabs,
  FilmIcon,
  FilmSafelightSwitch,
} from "../primitives";

type TimerLocale = "zh" | "en";
type PushMode = "box" | "push1" | "push2";

interface BathStep {
  id: string;
  code: string;
  name: { zh: string; en: string };
  chemistry: { zh: string; en: string };
  baseSeconds: number;
  agitation: { zh: string; en: string };
  temp: string;
}

const BATH_STEPS: BathStep[] = [
  {
    id: "dev",
    code: "STEP 01",
    name: { zh: "显影浴 · DEVELOPER", en: "DEVELOPER BATH" },
    chemistry: { zh: "D-76 (1+1) 新鲜工作液", en: "D-76 (1+1) Fresh Working Solution" },
    baseSeconds: 570, // 09:30 box speed
    agitation: {
      zh: "前 30 秒连续轻柔倒置，随后每 60 秒倒置 4 次（10 秒）",
      en: "Continuous gentle inversions for first 30s, then 4 inversions every 60s",
    },
    temp: "20.0°C",
  },
  {
    id: "stop",
    code: "STEP 02",
    name: { zh: "停显浴 · STOP BATH", en: "ACID STOP BATH" },
    chemistry: { zh: "2% 柠檬酸指示型停显液", en: "2% Citric Acid Indicator Stop" },
    baseSeconds: 60,
    agitation: {
      zh: "全程连续缓慢旋转显影罐 60 秒，迅速中止银盐显影",
      en: "Continuous slow tank inversion for 60s to halt silver development cleanly",
    },
    temp: "20.0°C",
  },
  {
    id: "fix",
    code: "STEP 03",
    name: { zh: "快速定影 · RAPID FIXER", en: "RAPID FIXER" },
    chemistry: { zh: "TF-4 / 铵盐快速定影液 (1+4)", en: "Rapid Ammonium Thiosulfate Fixer (1+4)" },
    baseSeconds: 300,
    agitation: {
      zh: "初始 30 秒倒置搅拌，此后每 60 秒轻摇 5 秒至底片透亮",
      en: "Invert 30s initially, then 5s every minute until emulsion clears",
    },
    temp: "20.0°C",
  },
  {
    id: "wash",
    code: "STEP 04",
    name: { zh: "档案水洗 · ARCHIVAL WASH", en: "ARCHIVAL FINAL WASH" },
    chemistry: { zh: "流水槽冲洗 + 30 秒润湿剂防渍", en: "Running Water Wash + 30s Wetting Agent" },
    baseSeconds: 420,
    agitation: {
      zh: "三段换水法（5 / 10 / 20 次倒置），随后挂夹无尘阴干",
      en: "Ilford-style 3-stage inversion wash (5 / 10 / 20), then hang in dust-free cabinet",
    },
    temp: "19.5°C",
  },
];

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

interface LabLogItem {
  id: string;
  stamp: string;
  roll: string;
  note: string | { zh: string; en: string };
}

export default function AnalogFilmContent({ locale = "zh" }: { locale?: TimerLocale }) {
  const isZh = locale === "zh";

  // Start with Darkroom Safelight ON in the timer scene so users immediately feel the darkroom lamp glow, and can toggle it freely
  const [safelight, setSafelight] = React.useState(true);
  const [pushMode, setPushMode] = React.useState<PushMode>("push1");
  const [stepIndex, setStepIndex] = React.useState(0);
  const [running, setRunning] = React.useState(false);

  const getStepDuration = React.useCallback((idx: number, push: PushMode) => {
    const step = BATH_STEPS[idx];
    if (!step) return 60;
    if (step.id !== "dev") return step.baseSeconds;
    if (push === "push1") return 690; // 11:30
    if (push === "push2") return 840; // 14:00
    return step.baseSeconds; // 09:30
  }, []);

  const [remainingSec, setRemainingSec] = React.useState<number>(() => getStepDuration(0, "push1"));

  const [logDraft, setLogDraft] = React.useState("");
  const [logs, setLogs] = React.useState<LabLogItem[]>([
    {
      id: "log-1",
      stamp: "'26 11 22",
      roll: "ROLL #048 · SILVER-400 (+1 EV)",
      note: {
        zh: "室温 20.1°C，D-76 1+1 新配制；11 分 30 秒倒置平稳，底片片基清澈无灰雾。",
        en: "20.1°C ambient, fresh D-76 1+1; smooth 11m30s agitation, clean base with zero fog.",
      },
    },
    {
      id: "log-2",
      stamp: "'26 11 19",
      roll: "ROLL #047 · TUNGSTEN-800 (BOX)",
      note: {
        zh: "C-41 38°C 水浴恒温误差 ±0.2°C，夜拍霓虹光晕过渡饱满。",
        en: "C-41 rotary bath held within ±0.2°C of 38°C; rich night halation across frames 14A–28A.",
      },
    },
  ]);

  const currentStep = BATH_STEPS[stepIndex] ?? BATH_STEPS[0];
  const stepTotalSec = getStepDuration(stepIndex, pushMode);
  const elapsedSec = Math.max(0, stepTotalSec - remainingSec);
  const progressPct = Math.min(100, Math.round((elapsedSec / Math.max(1, stepTotalSec)) * 100));

  // Agitation alert active during first 30s or first 10s of every subsequent minute
  const isAgitationWindow = running && (elapsedSec < 30 || elapsedSec % 60 < 10);

  React.useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const selectStep = (idx: number) => {
    setRunning(false);
    setStepIndex(idx);
    setRemainingSec(getStepDuration(idx, pushMode));
  };

  const handlePushChange = (next: PushMode) => {
    setPushMode(next);
    setRunning(false);
    setRemainingSec(getStepDuration(stepIndex, next));
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = logDraft.trim();
    if (!cleaned) return;
    setLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        stamp: "'26 11 22",
        roll: `ROLL #048 · ${pushMode === "box" ? "ISO 400" : pushMode === "push1" ? "PUSH +1 EV" : "PUSH +2 EV"}`,
        note: cleaned,
      },
      ...prev,
    ]);
    setLogDraft("");
  };

  return (
    <div
      className={`flm-root min-h-full w-full overflow-x-hidden ${safelight ? "flm-safelight" : ""}`}
    >
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header Bar */}
        <header className="mb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <FilmBadge tone="amber">
                <FilmIcon icon={Timer} size="xs" />
                <span>
                  {isZh ? "暗房药浴计时台 · WET BENCH" : "DARKROOM CHEMICAL TIMER · WET BENCH"}
                </span>
              </FilmBadge>
              <FilmBadge tone="muted">
                <FilmIcon icon={Thermometer} size="xs" />
                <span>20.0°C ±0.2°C</span>
              </FilmBadge>
            </div>

            <FilmSafelightSwitch
              enabled={safelight}
              onToggle={() => setSafelight((s) => !s)}
              locale={locale}
            />
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <h1 className="flm-display text-2xl font-bold text-[var(--flm-ink)] sm:text-3xl">
                {isZh
                  ? "显影、停显、定影与水洗流程控制台"
                  : "Developer, Stop, Fixer & Wash Processing Console"}
              </h1>
              <p className="mt-1 text-xs text-[var(--flm-ink-muted)]">
                {isZh
                  ? "支持暗房 OC-1A 红橙安全灯护眼显示、迫冲时间实时换算与摇罐搅拌节拍提示。"
                  : "Calibrated for OC-1A darkroom safelight legibility, live push-process scaling, and inversion agitation cues."}
              </p>
            </div>

            <FilmDialTabs
              value={pushMode}
              onChange={handlePushChange}
              options={[
                { value: "box", code: "400", label: isZh ? "标准迫冲 0" : "Box Speed" },
                { value: "push1", code: "800", label: isZh ? "迫冲 +1 档" : "Push +1 EV" },
                { value: "push2", code: "1600", label: isZh ? "迫冲 +2 档" : "Push +2 EV" },
              ]}
            />
          </div>
        </header>

        {/* Main 12-Col Grid: Left Live Chemical Bath Timer (7) + Right Lab Journal (5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Live Darkroom Chemical Bath Timer */}
          <section className="min-w-0 space-y-5 lg:col-span-7">
            <div
              style={{
                borderColor: "var(--flm-amber)",
                backgroundColor: "var(--flm-bg-surface)",
                borderRadius: "var(--flm-radius-sharp)",
              }}
              className="border p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <FilmBadge tone="amber">
                    <FilmIcon icon={Beaker} size="xs" />
                    <span>{currentStep.code}</span>
                  </FilmBadge>
                  <span className="flm-mono text-xs font-semibold text-[var(--flm-ink)]">
                    {isZh ? currentStep.name.zh : currentStep.name.en}
                  </span>
                </div>
                <span className="flm-mono inline-flex items-center gap-1.5 text-xs text-[var(--flm-amber-text)]">
                  <FilmIcon icon={Thermometer} size="xs" />
                  <span>{currentStep.temp}</span>
                </span>
              </div>

              {/* Monumental Tabular Darkroom Clock */}
              <div
                style={{
                  borderColor: "var(--flm-rule-strong)",
                  backgroundColor: "var(--flm-bg-strip)",
                }}
                className="rounded-[2px] border px-5 py-7 text-center"
              >
                <div className="flm-datestamp text-[clamp(3rem,9vw,5.25rem)] leading-none font-bold">
                  {formatClock(remainingSec)}
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs">
                  <span className="flm-mono text-[var(--flm-plate-ink-secondary)]">
                    {isZh ? currentStep.chemistry.zh : currentStep.chemistry.en}
                  </span>
                  {isAgitationWindow ? (
                    <span
                      style={{
                        borderColor: "var(--flm-amber)",
                        backgroundColor: "var(--flm-amber-soft)",
                        color: "var(--flm-plate-amber)",
                      }}
                      className="flm-safelight-pulse flm-mono inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 text-[10px] font-semibold uppercase"
                    >
                      <FilmIcon icon={Flame} size="xs" />
                      <span>{isZh ? "立即摇罐搅拌 10S" : "AGITATE TANK NOW"}</span>
                    </span>
                  ) : null}
                </div>

                {/* Progress Bar */}
                <div className="mt-5 h-2 w-full overflow-hidden rounded-[1px] bg-[var(--flm-plate-track)]">
                  <div
                    style={{
                      width: `${progressPct}%`,
                      backgroundColor: "var(--flm-amber)",
                      transition: "width 300ms linear",
                    }}
                    className="h-full"
                  />
                </div>
              </div>

              {/* Agitation Instruction */}
              <div
                style={{
                  borderColor: "var(--flm-rule)",
                  backgroundColor: "var(--flm-bg-elevated)",
                }}
                className="mt-4 flex items-start gap-2.5 rounded-[2px] border p-3.5 text-xs text-[var(--flm-ink-secondary)]"
              >
                <FilmIcon
                  icon={Droplets}
                  size="sm"
                  className="mt-0.5 text-[var(--flm-amber-text)]"
                />
                <div className="min-w-0">
                  <div className="flm-mono text-[10px] font-semibold uppercase text-[var(--flm-amber-text)]">
                    {isZh ? "摇罐倒置节拍规程" : "INVERSION AGITATION PROTOCOL"}
                  </div>
                  <p className="mt-0.5 leading-relaxed">
                    {isZh ? currentStep.agitation.zh : currentStep.agitation.en}
                  </p>
                </div>
              </div>

              {/* Controls */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <FilmButton
                  variant={running ? "grease" : "amber"}
                  onClick={() => setRunning((r) => !r)}
                >
                  <FilmIcon icon={running ? Pause : Play} size="xs" />
                  <span>
                    {running
                      ? isZh
                        ? "暂停药浴计时"
                        : "Pause Timer"
                      : isZh
                        ? "启动当前药浴"
                        : "Start Bath"}
                  </span>
                </FilmButton>
                <FilmButton
                  variant="outline"
                  onClick={() => {
                    setRunning(false);
                    setRemainingSec(stepTotalSec);
                  }}
                >
                  <FilmIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重置本步" : "Reset Step"}</span>
                </FilmButton>
                <FilmButton
                  variant="outline"
                  onClick={() => selectStep((stepIndex + 1) % BATH_STEPS.length)}
                >
                  <span>{isZh ? "进入下道药浴" : "Next Bath"}</span>
                  <FilmIcon icon={SkipForward} size="xs" />
                </FilmButton>
              </div>
            </div>

            {/* 4-Step Chemistry Sequence Matrix */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {BATH_STEPS.map((step, idx) => {
                const active = idx === stepIndex;
                const done = idx < stepIndex;
                const dur = getStepDuration(idx, pushMode);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => selectStep(idx)}
                    style={{
                      borderColor: active ? "var(--flm-amber)" : "var(--flm-rule)",
                      backgroundColor: active ? "var(--flm-bg-elevated)" : "var(--flm-bg-surface)",
                    }}
                    className="flm-transition min-w-0 cursor-pointer rounded-[2px] border p-4 text-left hover:border-[var(--flm-amber)]"
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="flm-mono text-[10px] font-semibold text-[var(--flm-amber-text)]">
                        {step.code}
                      </span>
                      <span className="flm-mono inline-flex items-center gap-1 text-xs font-bold text-[var(--flm-ink)]">
                        {done ? (
                          <FilmIcon
                            icon={Check}
                            size="xs"
                            className="text-[var(--flm-amber-text)]"
                          />
                        ) : null}
                        <span>{formatClock(dur)}</span>
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[var(--flm-ink)]">
                      {isZh ? step.name.zh : step.name.en}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--flm-ink-muted)]">
                      {isZh ? step.chemistry.zh : step.chemistry.en}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Right Column: Roll Chemistry Processing Log */}
          <aside
            style={{
              borderColor: "var(--flm-rule-strong)",
              backgroundColor: "var(--flm-bg-surface)",
              borderRadius: "var(--flm-radius-sharp)",
            }}
            className="min-w-0 border p-5 lg:col-span-5"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="flm-mono inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--flm-amber-text)]">
                <FilmIcon icon={Clock} size="xs" />
                <span>{isZh ? "暗房冲洗配方手记" : "ROLL CHEMISTRY LAB LOG"}</span>
              </span>
              <FilmDateStamp date="'26 11 22" />
            </div>

            <form onSubmit={handleAddLog} className="mb-5 space-y-2.5">
              <textarea
                rows={3}
                value={logDraft}
                onChange={(e) => setLogDraft(e.target.value)}
                placeholder={
                  isZh
                    ? "记录水温、药液复用次数、底片灰雾或颗粒观察..."
                    : "Record bath temperature, dilution reuse count, base fog, or grain notes..."
                }
                aria-label={isZh ? "记录暗房冲洗日志" : "Add darkroom chemistry note"}
                style={{
                  borderColor: "var(--flm-rule-strong)",
                  backgroundColor: "var(--flm-bg)",
                  color: "var(--flm-ink)",
                }}
                className="w-full rounded-[2px] border p-3 text-xs leading-relaxed placeholder:text-[var(--flm-ink-muted)] focus:border-[var(--flm-amber)] focus:outline-none"
              />
              <FilmButton type="submit" variant="amber" size="sm" className="w-full">
                <FilmIcon icon={Plus} size="xs" />
                <span>{isZh ? "归档至本卷冲洗日志" : "Append Roll Lab Entry"}</span>
              </FilmButton>
            </form>

            <div className="space-y-3">
              {logs.map((entry) => (
                <article
                  key={entry.id}
                  style={{
                    borderColor: "var(--flm-rule)",
                    backgroundColor: "var(--flm-bg-elevated)",
                  }}
                  className="rounded-[2px] border p-3.5"
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="flm-mono text-[11px] font-semibold text-[var(--flm-ink)]">
                      {entry.roll}
                    </span>
                    <FilmDateStamp date={entry.stamp} className="text-[10px]" />
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--flm-ink-secondary)]">
                    {typeof entry.note === "string"
                      ? entry.note
                      : isZh
                        ? entry.note.zh
                        : entry.note.en}
                  </p>
                </article>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
