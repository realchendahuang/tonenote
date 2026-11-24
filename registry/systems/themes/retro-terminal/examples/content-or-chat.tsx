import { Search, Send } from "lucide-react";
import * as React from "react";
import {
  TuiBox,
  TuiButton,
  TuiIcon,
  TuiShell,
  TuiTag,
  type TuiLocale,
  type TuiTagTone,
} from "../primitives";

type LogSeverity = "INFO" | "WARN" | "ERR" | "OK";

interface LogEntry {
  id: string;
  ts: string;
  level: LogSeverity;
  unit: string;
  message: { zh: string; en: string };
  detail: string;
}

const LOG_ENTRIES: LogEntry[] = [
  {
    id: "L-101",
    ts: "03:14:02.118",
    level: "OK",
    unit: "krnl-boot",
    message: {
      zh: "字符栅格渲染总线初始化完成 (80×24 流体模式)",
      en: "Character-cell bus initialized (80x24 fluid mode)",
    },
    detail: "tty=pts/0 baud=115200 phosphor=P31 encoding=UTF-8",
  },
  {
    id: "L-102",
    ts: "03:14:04.502",
    level: "INFO",
    unit: "agent-repl",
    message: {
      zh: "已挂载工作区只读快照 /srv/repo/krnl-cluster@main",
      en: "Mounted read-only workspace snapshot /srv/repo/krnl-cluster@main",
    },
    detail: "files=142 checksum=sha256:9f8a4b21c041 latency=1.8ms",
  },
  {
    id: "L-103",
    ts: "03:14:09.847",
    level: "WARN",
    unit: "net-mesh",
    message: {
      zh: "节点 node03-ap 握手抖动达到 142ms，切换备用路由",
      en: "Peer node03-ap handshake jitter 142ms; switching fallback route",
    },
    detail: "primary=10.8.0.14 rtt=142ms fallback=10.8.0.22 rtt=19ms",
  },
  {
    id: "L-104",
    ts: "03:14:15.209",
    level: "ERR",
    unit: "ssh-guard",
    message: {
      zh: "拒绝未签名公钥指纹 SHA256:bad0...f19e (已隔离来源)",
      en: "Rejected unsigned key fingerprint SHA256:bad0...f19e (source quarantined)",
    },
    detail: "src=198.51.100.77 proto=ssh-ed25519 policy=strict-allowlist",
  },
  {
    id: "L-105",
    ts: "03:14:18.640",
    level: "INFO",
    unit: "vec-indexd",
    message: {
      zh: "完成 12 个集群节点配置校验，零漂移",
      en: "Verified 12 cluster node manifests with zero drift",
    },
    detail: "scope=eu-west-mesh rules=614 drift=0 duration=38ms",
  },
  {
    id: "L-106",
    ts: "03:14:22.004",
    level: "OK",
    unit: "eval-pipe",
    message: {
      zh: "边缘网关节点延迟巡检通过 (p99 <= 12ms)",
      en: "Edge gateway p99 latency check passed (p99 <= 12ms)",
    },
    detail: "region=ap-east p99_ms=8.4 packet_loss=0.00%",
  },
];

interface ReplTurn {
  id: number;
  role: "user" | "agent" | "tool";
  tag: string;
  body: string;
}

const LEVEL_TONE: Record<LogSeverity, TuiTagTone> = {
  OK: "ok",
  INFO: "info",
  WARN: "warn",
  ERR: "err",
};

export default function TuiLogAndReplExample({ locale = "zh" }: { locale?: TuiLocale }) {
  const isZh = locale === "zh";

  // Log Stream State
  const [levelFilter, setLevelFilter] = React.useState<"ALL" | LogSeverity>("ALL");
  const [grepQuery, setGrepQuery] = React.useState("");
  const [expandedId, setExpandedId] = React.useState<string | null>("L-104");

  // Agent REPL State
  const [replInput, setReplInput] = React.useState("");
  const [turns, setTurns] = React.useState<ReplTurn[]>([
    {
      id: 1,
      role: "user",
      tag: "usr@node01",
      body: isZh
        ? "检查最近 5 分钟的 ERR 日志并确认备用路由延迟。"
        : "Audit ERR logs from the last 5m and confirm fallback route latency.",
    },
    {
      id: 2,
      role: "tool",
      tag: "tool> grep",
      body: "grep -E 'ERR|WARN' /var/log/krnl.log -> 2 hits (L-103, L-104)",
    },
    {
      id: 3,
      role: "agent",
      tag: "agent>",
      body: isZh
        ? "[PLAN] 1 条未签名 SSH 连接已被 ssh-guard 自动隔离 (L-104)；备用路由 10.8.0.22 稳定在 19ms，服务无降级。"
        : "[PLAN] 1 unsigned SSH attempt was quarantined by ssh-guard (L-104); fallback route 10.8.0.22 holds steady at 19ms with zero degradation.",
    },
  ]);

  const filteredLogs = React.useMemo(() => {
    const q = grepQuery.trim().toLowerCase();
    return LOG_ENTRIES.filter((entry) =>
      levelFilter === "ALL" ? true : entry.level === levelFilter
    ).filter((entry) => {
      if (!q) return true;
      return (
        entry.unit.toLowerCase().includes(q) ||
        entry.message.zh.toLowerCase().includes(q) ||
        entry.message.en.toLowerCase().includes(q) ||
        entry.detail.toLowerCase().includes(q)
      );
    });
  }, [levelFilter, grepQuery]);

  const submitRepl = (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    const now = Date.now();
    const isErrCheck = /err|fail|ssh|错误|异常/i.test(trimmed);
    const replyTool = isErrCheck
      ? "krnl-ctl audit --level=ERR --last=10m -> 1 quarantined"
      : "krnl-ctl inspect --routes --checksum -> 0 drift, 19ms RTT";
    const replyAgent = isErrCheck
      ? isZh
        ? "[OK] 仅检测到 1 条已拦截的异常公钥尝试 (L-104)，当前活跃隧道签名全部有效。"
        : "[OK] Only 1 blocked key attempt found (L-104); all active tunnel signatures verified."
      : isZh
        ? `[OK] 已执行「${trimmed}」：节点健康度 100%，内存余量 54%，无积压告警。`
        : `[OK] Executed "${trimmed}": host health 100%, 54% memory headroom, zero queued alerts.`;

    setTurns((prev) => [
      ...prev.slice(-6),
      { id: now, role: "user", tag: "usr@node01", body: trimmed },
      { id: now + 1, role: "tool", tag: "tool> exec", body: replyTool },
      { id: now + 2, role: "agent", tag: "agent>", body: replyAgent },
    ]);
  };

  return (
    <TuiShell phosphor="green" scanlines>
      <header
        style={{
          backgroundColor: "var(--tui-bg-header)",
          borderColor: "var(--tui-border)",
        }}
        className="border-b px-3 py-2 text-[11px]"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 font-bold">
            <span className="tui-reverse px-1.5 py-0.5 uppercase">TTY1</span>
            <span className="truncate text-[var(--tui-ink)]">
              {isZh
                ? "/var/log/krnl.log // 实时日志与 Agent REPL"
                : "/var/log/krnl.log // LIVE LOGS & AGENT REPL"}
            </span>
          </div>
          <TuiTag tone="ok">STREAMING</TuiTag>
        </div>
      </header>

      <div className="mx-auto max-w-[1280px] px-3 py-5 sm:px-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 7-Col: Filterable Severity Terminal Log Stream */}
          <TuiBox
            title={isZh ? "系统日志流 // /VAR/LOG/KRNL.LOG" : "LOG STREAM // /VAR/LOG/KRNL.LOG"}
            rightMeta={
              <span>
                {filteredLogs.length}/{LOG_ENTRIES.length} LINES
              </span>
            }
            className="lg:col-span-7"
          >
            {/* Severity Filters + grep Input */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1">
                {(["ALL", "OK", "INFO", "WARN", "ERR"] as const).map((lvl) => {
                  const active = levelFilter === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLevelFilter(lvl)}
                      style={{
                        borderColor: active ? "var(--tui-accent)" : "var(--tui-border-muted)",
                        backgroundColor: active ? "var(--tui-accent)" : "transparent",
                        color: active ? "var(--tui-accent-ink)" : "var(--tui-ink)",
                      }}
                      className="cursor-pointer border px-2 py-0.5 text-[10px] font-bold uppercase"
                    >
                      [{lvl}]
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  borderColor: "var(--tui-border)",
                  backgroundColor: "var(--tui-bg)",
                }}
                className="flex min-w-0 flex-1 items-center gap-1.5 border px-2 py-1 sm:max-w-[210px]"
              >
                <TuiIcon icon={Search} size={12} className="text-[var(--tui-ink-muted)]" />
                <input
                  type="text"
                  value={grepQuery}
                  onChange={(e) => setGrepQuery(e.target.value)}
                  placeholder="grep..."
                  aria-label={isZh ? "过滤日志" : "Filter logs"}
                  className="w-full min-w-0 bg-transparent text-xs text-[var(--tui-ink)] outline-none placeholder:text-[var(--tui-ink-muted)]"
                />
              </div>
            </div>

            {/* Log Lines */}
            <div
              style={{
                borderColor: "var(--tui-border-muted)",
                backgroundColor: "var(--tui-bg)",
              }}
              className="divide-y border"
            >
              {filteredLogs.map((entry) => {
                const expanded = expandedId === entry.id;
                return (
                  <div
                    key={entry.id}
                    style={{ borderColor: "var(--tui-border-muted)" }}
                    className="p-2.5 text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(expanded ? null : entry.id)}
                      className="flex w-full cursor-pointer flex-wrap items-start gap-2 text-left"
                    >
                      <span className="shrink-0 text-[11px] text-[var(--tui-ink-muted)]">
                        {entry.ts}
                      </span>
                      <TuiTag tone={LEVEL_TONE[entry.level]}>{entry.level}</TuiTag>
                      <span
                        style={{ color: "var(--tui-accent)" }}
                        className="shrink-0 text-[11px] font-bold"
                      >
                        {entry.unit}
                      </span>
                      <span className="min-w-0 flex-1 break-words text-[var(--tui-ink)]">
                        {entry.message[locale]}
                      </span>
                    </button>

                    {expanded ? (
                      <div
                        style={{
                          borderColor: "var(--tui-border-muted)",
                          backgroundColor: "var(--tui-bg-alt)",
                        }}
                        className="mt-2 overflow-x-auto border-l-2 px-2.5 py-1.5 text-[11px] text-[var(--tui-ink-secondary)]"
                      >
                        └─ {entry.detail}
                      </div>
                    ) : null}
                  </div>
                );
              })}

              {filteredLogs.length === 0 ? (
                <div className="p-6 text-center text-xs text-[var(--tui-ink-muted)]">
                  {isZh ? "(grep 无匹配结果)" : "(0 matching log lines)"}
                </div>
              ) : null}
            </div>
          </TuiBox>

          {/* Right 5-Col: Interactive Agent REPL Session */}
          <TuiBox
            variant="double"
            active
            title={isZh ? "AGENT REPL // 自主终端会话" : "AGENT REPL // AUTONOMOUS SESSION"}
            rightMeta={<TuiTag tone="ok">TTY-LIVE</TuiTag>}
            className="flex flex-col lg:col-span-5"
          >
            <div className="flex flex-col justify-between gap-3">
              {/* Quick Prompts */}
              <div className="flex flex-wrap gap-1.5">
                {(isZh
                  ? ["复查 ERR 安全告警", "检查节点路由延迟"]
                  : ["Re-check ERR alerts", "Verify route latency"]
                ).map((preset) => (
                  <TuiButton
                    key={preset}
                    size="sm"
                    variant="outline"
                    onClick={() => submitRepl(preset)}
                  >
                    &gt; {preset}
                  </TuiButton>
                ))}
              </div>

              {/* Transcript Window */}
              <div
                style={{
                  borderColor: "var(--tui-border-muted)",
                  backgroundColor: "var(--tui-bg)",
                }}
                className="min-h-[250px] space-y-2.5 border p-3 text-xs"
              >
                {turns.map((turn) => (
                  <div
                    key={turn.id}
                    style={{
                      borderColor:
                        turn.role === "agent"
                          ? "var(--tui-accent)"
                          : turn.role === "tool"
                            ? "var(--tui-info)"
                            : "var(--tui-border-muted)",
                      backgroundColor: turn.role === "tool" ? "var(--tui-bg-alt)" : "transparent",
                    }}
                    className="border-l-2 pl-2.5 py-1"
                  >
                    <div
                      style={{
                        color:
                          turn.role === "agent"
                            ? "var(--tui-accent)"
                            : turn.role === "tool"
                              ? "var(--tui-info)"
                              : "var(--tui-ink-muted)",
                      }}
                      className="text-[10px] font-bold uppercase"
                    >
                      {turn.tag}
                    </div>
                    <div className="mt-0.5 break-words leading-relaxed text-[var(--tui-ink)]">
                      {turn.body}
                    </div>
                  </div>
                ))}
              </div>

              {/* REPL Input Line */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitRepl(replInput);
                  setReplInput("");
                }}
                style={{
                  borderColor: "var(--tui-accent)",
                  backgroundColor: "var(--tui-bg)",
                }}
                className="flex items-center gap-2 border p-2"
              >
                <span style={{ color: "var(--tui-accent)" }} className="shrink-0 text-xs font-bold">
                  repl&gt;
                </span>
                <input
                  type="text"
                  value={replInput}
                  onChange={(e) => setReplInput(e.target.value)}
                  placeholder={
                    isZh ? "向系统 Agent 发送指令..." : "Send command to system agent..."
                  }
                  aria-label={isZh ? "Agent REPL 输入" : "Agent REPL input"}
                  className="min-w-0 flex-1 bg-transparent text-xs text-[var(--tui-ink)] outline-none placeholder:text-[var(--tui-ink-muted)]"
                />
                <TuiButton type="submit" size="sm" variant="primary">
                  <TuiIcon icon={Send} size={12} />
                  <span>{isZh ? "发送" : "EXEC"}</span>
                </TuiButton>
              </form>
            </div>
          </TuiBox>
        </div>
      </div>
    </TuiShell>
  );
}
