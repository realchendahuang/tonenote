import * as React from "react";
import {
  TuiBox,
  TuiButton,
  TuiKeyHint,
  TuiProgressBar,
  TuiShell,
  TuiSpinner,
  TuiTag,
  type TuiLocale,
} from "../primitives";

type ProcState = "RUN" | "WAIT" | "STOP";
type SortCol = "cpu" | "mem" | "pid";

interface ProcessRow {
  pid: number;
  name: string;
  role: { zh: string; en: string };
  state: ProcState;
  cpu: number;
  memMb: number;
  uptime: string;
  queueDepth: number;
}

const INITIAL_PROCS: ProcessRow[] = [
  {
    pid: 1042,
    name: "krnl-agent-coord",
    role: { zh: "主控调度守护进程", en: "Swarm coordinator daemon" },
    state: "RUN",
    cpu: 34.2,
    memMb: 412,
    uptime: "14:22:09",
    queueDepth: 4,
  },
  {
    pid: 1108,
    name: "vec-indexd",
    role: { zh: "本地向量索引引擎", en: "Local vector index worker" },
    state: "RUN",
    cpu: 28.6,
    memMb: 1280,
    uptime: "14:21:55",
    queueDepth: 11,
  },
  {
    pid: 1294,
    name: "tty-log-sink",
    role: { zh: "结构化日志聚合器", en: "Structured log aggregator" },
    state: "RUN",
    cpu: 12.1,
    memMb: 196,
    uptime: "14:21:40",
    queueDepth: 2,
  },
  {
    pid: 1410,
    name: "ssh-bastion-mux",
    role: { zh: "加密隧道多路复用", en: "SSH tunnel multiplexer" },
    state: "WAIT",
    cpu: 3.4,
    memMb: 94,
    uptime: "09:11:02",
    queueDepth: 0,
  },
  {
    pid: 1588,
    name: "eval-sandbox-02",
    role: { zh: "隔离构建沙箱实例", en: "Isolated build sandbox" },
    state: "RUN",
    cpu: 18.9,
    memMb: 748,
    uptime: "01:45:18",
    queueDepth: 6,
  },
  {
    pid: 1620,
    name: "snapshot-gc",
    role: { zh: "冷快照定期回收", en: "Cold snapshot compactor" },
    state: "WAIT",
    cpu: 1.2,
    memMb: 62,
    uptime: "00:38:44",
    queueDepth: 0,
  },
];

const SPARK_CHARS = ["▁", "▂", "▃", "▄", "▅", "▆", "▇", "█"];

function toSparkline(values: number[]): string {
  return values
    .map((v) => {
      const idx = Math.max(0, Math.min(7, Math.floor((v / 100) * 7.99)));
      return SPARK_CHARS[idx];
    })
    .join("");
}

export default function TuiWorkspaceExample({ locale = "zh" }: { locale?: TuiLocale }) {
  const isZh = locale === "zh";
  const [paused, setPaused] = React.useState(false);
  const [showHelp, setShowHelp] = React.useState(false);
  const [stateFilter, setStateFilter] = React.useState<"ALL" | ProcState>("ALL");
  const [sortBy, setSortBy] = React.useState<SortCol>("cpu");
  const [procs, setProcs] = React.useState<ProcessRow[]>(INITIAL_PROCS);
  const [selectedPid, setSelectedPid] = React.useState<number>(INITIAL_PROCS[0].pid);
  const [cpuHistory, setCpuHistory] = React.useState<number[]>([
    42, 48, 55, 62, 58, 71, 66, 74, 68, 63, 72, 69,
  ]);
  const [netHistory, setNetHistory] = React.useState<number[]>([
    18, 26, 31, 44, 38, 52, 49, 41, 60, 54, 46, 51,
  ]);
  const [notice, setNotice] = React.useState<string>("");

  React.useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setCpuHistory((prev) => {
        const last = prev[prev.length - 1] ?? 65;
        const next = Math.max(18, Math.min(94, last + ((prev.length * 7 + last) % 13) - 6));
        return [...prev.slice(1), next];
      });
      setNetHistory((prev) => {
        const last = prev[prev.length - 1] ?? 45;
        const next = Math.max(12, Math.min(88, last + ((prev.length * 5 + last) % 11) - 5));
        return [...prev.slice(1), next];
      });
    }, 1200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const cycleSort = () => {
    setSortBy((s) => (s === "cpu" ? "mem" : s === "mem" ? "pid" : "cpu"));
  };

  const visibleProcs = React.useMemo(() => {
    return procs
      .filter((p) => (stateFilter === "ALL" ? true : p.state === stateFilter))
      .sort((a, b) => {
        if (sortBy === "cpu") return b.cpu - a.cpu;
        if (sortBy === "mem") return b.memMb - a.memMb;
        return a.pid - b.pid;
      });
  }, [procs, stateFilter, sortBy]);

  const selectedProc = procs.find((p) => p.pid === selectedPid) ?? visibleProcs[0] ?? procs[0];

  const toggleProcState = (pid: number) => {
    setProcs((prev) =>
      prev.map((p) => {
        if (p.pid !== pid) return p;
        const nextState: ProcState = p.state === "STOP" ? "RUN" : "STOP";
        return {
          ...p,
          state: nextState,
          cpu: nextState === "STOP" ? 0 : Math.max(8.4, p.cpu || 14.5),
        };
      })
    );
    setNotice(
      isZh ? `已向 PID ${pid} 发送状态切换信号` : `Sent state signal to PID ${pid}`
    );
  };

  const resetAll = () => {
    setProcs(INITIAL_PROCS);
    setStateFilter("ALL");
    setSortBy("cpu");
    setPaused(false);
    setShowHelp(false);
    setNotice(isZh ? "已重置全部监控窗格" : "Reset telemetry panes to baseline");
  };

  const latestCpu = cpuHistory[cpuHistory.length - 1] ?? 68;
  const latestNet = netHistory[netHistory.length - 1] ?? 48;
  const totalMem = procs.reduce((acc, p) => acc + (p.state === "STOP" ? 0 : p.memMb), 0);
  const memPct = Math.min(98, Math.round((totalMem / 4096) * 100));

  return (
    <TuiShell phosphor="green" scanlines>
      {/* Authentic tmux Session Header Strip */}
      <header
        style={{
          backgroundColor: "var(--tui-bg-header)",
          borderColor: "var(--tui-border)",
        }}
        className="border-b px-3 py-2 text-[11px]"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 font-bold">
            <span className="tui-reverse px-1.5 py-0.5 uppercase">[0] SYSMON*</span>
            <span className="truncate text-[var(--tui-ink-secondary)]">
              1:agents  2:net-io  3:journald
            </span>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-[var(--tui-ink-muted)]">
            <span>HOST node01-eu</span>
            <span>LOAD 1.42</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1280px] space-y-4 px-3 py-4 sm:px-5">
        {/* Top Telemetry Meters + Live ASCII Sparklines */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <TuiBox
            title={isZh ? "节点遥测 // HTOP METERS" : "HOST TELEMETRY // HTOP METERS"}
            rightMeta={
              <TuiSpinner
                active={!paused}
                variant="ascii"
                label={paused ? "PAUSED" : "1.2s TICK"}
              />
            }
            className="lg:col-span-7"
          >
            <div className="space-y-2">
              <TuiProgressBar label="CPU " percent={latestCpu} />
              <TuiProgressBar label="MEM " percent={memPct} tone="info" />
              <TuiProgressBar label="GPU " percent={Math.min(96, Math.round(latestCpu * 0.85))} />
              <TuiProgressBar label="NET " percent={latestNet} tone="warn" />
            </div>
          </TuiBox>

          <TuiBox
            title={isZh ? "实时 ASCII 波形" : "LIVE ASCII SPARKLINES"}
            rightMeta={<span>LOAD 1.42 1.28 1.09</span>}
            className="lg:col-span-5"
          >
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--tui-ink-muted)]">CPU_TRACE</span>
                <span
                  style={{ color: "var(--tui-accent)" }}
                  className="tui-glow text-base tracking-[0.06em]"
                >
                  {toSparkline(cpuHistory)}
                </span>
                <span className="font-bold">{latestCpu}%</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--tui-ink-muted)]">NET_RX/TX</span>
                <span
                  style={{ color: "var(--tui-info)" }}
                  className="text-base tracking-[0.06em]"
                >
                  {toSparkline(netHistory)}
                </span>
                <span className="font-bold">{latestNet}MB/s</span>
              </div>
              <div
                style={{ borderColor: "var(--tui-border-muted)" }}
                className="flex flex-wrap items-center justify-between gap-2 border-t pt-2 text-[11px]"
              >
                <span className="text-[var(--tui-ink-muted)]">
                  {isZh ? "内存占用:" : "MEM ALLOC:"} {totalMem}M / 4096M
                </span>
                <TuiTag tone={paused ? "warn" : "ok"}>
                  {paused ? (isZh ? "已暂停" : "PAUSED") : (isZh ? "采样中" : "STREAM")}
                </TuiTag>
              </div>
            </div>
          </TuiBox>
        </div>

        {/* Help Drawer (triggered by [F1] HELP) */}
        {showHelp ? (
          <TuiBox
            variant="double"
            active
            title={isZh ? "F1 快捷键说明" : "F1 KEYBOARD SHORTCUT REFERENCE"}
            rightMeta={
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                className="cursor-pointer font-bold text-[var(--tui-accent)]"
              >
                [X]
              </button>
            }
          >
            <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-3">
              <div>[F1] {isZh ? "展开 / 关闭帮助面板" : "Toggle help reference"}</div>
              <div>[F2] {isZh ? "轮换进程排序列 (CPU/MEM/PID)" : "Cycle process sort (CPU/MEM/PID)"}</div>
              <div>[F5] {isZh ? "暂停 / 恢复实时遥测采样" : "Pause / resume telemetry"}</div>
            </div>
          </TuiBox>
        ) : null}

        {/* Main Split: Process Table (8 cols) + Agent Inspector Pane (4 cols) */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <TuiBox
            title={isZh ? "进程与 Agent 调度表" : "PROCESS & AGENT TABLE"}
            rightMeta={
              <div className="flex flex-wrap items-center gap-1">
                {(["ALL", "RUN", "WAIT", "STOP"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStateFilter(st)}
                    style={{
                      backgroundColor:
                        stateFilter === st ? "var(--tui-accent)" : "transparent",
                      color:
                        stateFilter === st ? "var(--tui-accent-ink)" : "var(--tui-ink-muted)",
                    }}
                    className="cursor-pointer px-1.5 py-0.5 text-[10px] font-bold"
                  >
                    {st}
                  </button>
                ))}
              </div>
            }
            className="lg:col-span-8"
          >
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-1.5">
                <span className="text-[var(--tui-ink-muted)]">
                  {isZh ? "排序:" : "SORT:"}
                </span>
                {(["cpu", "mem", "pid"] as SortCol[]).map((col) => (
                  <TuiButton
                    key={col}
                    size="sm"
                    variant={sortBy === col ? "primary" : "outline"}
                    onClick={() => setSortBy(col)}
                  >
                    {col.toUpperCase()}
                  </TuiButton>
                ))}
              </div>
              {notice ? (
                <span style={{ color: "var(--tui-accent)" }} className="text-[11px]">
                  * {notice}
                </span>
              ) : null}
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--tui-bg-header)",
                      borderColor: "var(--tui-border)",
                    }}
                    className="border-t border-b text-[10px] uppercase text-[var(--tui-ink-muted)]"
                  >
                    <th className="px-2 py-1.5">PID</th>
                    <th className="px-2 py-1.5">{isZh ? "进程名" : "COMMAND"}</th>
                    <th className="px-2 py-1.5">STAT</th>
                    <th className="px-2 py-1.5 text-right">CPU%</th>
                    <th className="px-2 py-1.5 text-right">MEM</th>
                    <th className="px-2 py-1.5 text-right">TIME+</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleProcs.map((proc) => {
                    const selected = selectedProc?.pid === proc.pid;
                    return (
                      <tr
                        key={proc.pid}
                        onClick={() => setSelectedPid(proc.pid)}
                        style={{
                          backgroundColor: selected ? "var(--tui-accent)" : undefined,
                          color: selected ? "var(--tui-accent-ink)" : "var(--tui-ink)",
                        }}
                        className={`cursor-pointer ${selected ? "font-bold" : "tui-zebra-row"}`}
                      >
                        <td className="px-2 py-1.5">{proc.pid}</td>
                        <td className="px-2 py-1.5 whitespace-nowrap">{proc.name}</td>
                        <td className="px-2 py-1.5">{proc.state}</td>
                        <td className="px-2 py-1.5 text-right">{proc.cpu.toFixed(1)}</td>
                        <td className="px-2 py-1.5 text-right">{proc.memMb}M</td>
                        <td className="px-2 py-1.5 text-right">{proc.uptime}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </TuiBox>

          {/* Right 4-Col Selected Process Inspector */}
          {selectedProc ? (
            <TuiBox
              variant="double"
              active
              title={`PID ${selectedProc.pid}`}
              rightMeta={
                <TuiTag
                  tone={
                    selectedProc.state === "RUN"
                      ? "ok"
                      : selectedProc.state === "WAIT"
                        ? "warn"
                        : "err"
                  }
                >
                  {selectedProc.state}
                </TuiTag>
              }
              className="lg:col-span-4"
            >
              <div className="space-y-3 text-xs">
                <div>
                  <div className="font-bold text-[var(--tui-accent)]">
                    {selectedProc.name}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--tui-ink-secondary)]">
                    {selectedProc.role[locale]}
                  </div>
                </div>

                <dl
                  style={{ borderColor: "var(--tui-border-muted)" }}
                  className="space-y-1.5 border-t border-b py-2.5 text-[11px]"
                >
                  <div className="flex justify-between">
                    <dt className="text-[var(--tui-ink-muted)]">CPU_SHARE</dt>
                    <dd className="font-bold">{selectedProc.cpu.toFixed(1)}%</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[var(--tui-ink-muted)]">RSS_MEM</dt>
                    <dd className="font-bold">{selectedProc.memMb} MB</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[var(--tui-ink-muted)]">TASK_QUEUE</dt>
                    <dd className="font-bold">{selectedProc.queueDepth} jobs</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[var(--tui-ink-muted)]">SOCKET</dt>
                    <dd className="font-bold">/run/krnl/{selectedProc.pid}.sock</dd>
                  </div>
                </dl>

                <TuiProgressBar
                  label="QUOTA"
                  percent={Math.min(100, Math.round(selectedProc.cpu * 2.4))}
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  <TuiButton
                    size="sm"
                    variant={selectedProc.state === "STOP" ? "primary" : "outline"}
                    className="flex-1"
                    onClick={() => toggleProcState(selectedProc.pid)}
                  >
                    {selectedProc.state === "STOP"
                      ? isZh
                        ? "[ SIGCONT 重启 ]"
                        : "[ SIGCONT START ]"
                      : isZh
                        ? "[ SIGSTOP 挂起 ]"
                        : "[ SIGSTOP HALT ]"}
                  </TuiButton>
                </div>
              </div>
            </TuiBox>
          ) : null}
        </div>

        {/* Authentic htop Function-Key Footer */}
        <footer
          style={{
            backgroundColor: "var(--tui-bg-header)",
            borderColor: "var(--tui-border)",
          }}
          className="flex flex-wrap items-center gap-2 border p-2"
        >
          <TuiKeyHint
            keyLabel="F1"
            actionLabel={isZh ? "帮助" : "HELP"}
            active={showHelp}
            onClick={() => setShowHelp((v) => !v)}
          />
          <TuiKeyHint
            keyLabel="F2"
            actionLabel={isZh ? `排序:${sortBy.toUpperCase()}` : `SORT:${sortBy.toUpperCase()}`}
            onClick={cycleSort}
          />
          <TuiKeyHint
            keyLabel="F3"
            actionLabel={isZh ? `筛选:${stateFilter}` : `FILTER:${stateFilter}`}
            active={stateFilter !== "ALL"}
            onClick={() =>
              setStateFilter((f) =>
                f === "ALL" ? "RUN" : f === "RUN" ? "WAIT" : f === "WAIT" ? "STOP" : "ALL"
              )
            }
          />
          <TuiKeyHint
            keyLabel="F5"
            actionLabel={paused ? (isZh ? "继续" : "RESUME") : (isZh ? "暂停" : "PAUSE")}
            active={paused}
            onClick={() => setPaused((v) => !v)}
          />
          <TuiKeyHint
            keyLabel="F9"
            actionLabel={isZh ? "切换进程" : "SIGNAL"}
            onClick={() => selectedProc && toggleProcState(selectedProc.pid)}
          />
          <TuiKeyHint
            keyLabel="Q"
            actionLabel={isZh ? "重置" : "RESET"}
            onClick={resetAll}
          />
        </footer>
      </div>
    </TuiShell>
  );
}
