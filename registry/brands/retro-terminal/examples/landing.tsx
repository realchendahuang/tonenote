import * as React from "react";
import { Check, Copy, Terminal } from "lucide-react";
import {
  TuiBox,
  TuiButton,
  TuiIcon,
  TuiShell,
  TuiSpinner,
  TuiTag,
  type TuiLocale,
  type TuiPhosphorMode,
} from "../primitives";

interface HistoryLine {
  id: number;
  kind: "cmd" | "out" | "ok" | "err";
  text: string;
}

const ASCII_BANNER = `██╗  ██╗██████╗ ███╗   ██╗██╗      ██████╗████████╗██╗
██║ ██╔╝██╔══██╗████╗  ██║██║     ██╔════╝╚══██╔══╝██║
█████╔╝ ██████╔╝██╔██╗ ██║██║     ██║        ██║   ██║
██╔═██╗ ██╔══██╗██║╚██╗██║██║     ██║        ██║   ██║
██║  ██╗██║  ██║██║ ╚████║███████╗╚██████╗   ██║   ███████╗
╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚══════╝ ╚═════╝   ╚═╝   ╚══════╝`;

type InstallMethod = "curl" | "brew" | "cargo";

const INSTALL_SNIPPETS: Record<InstallMethod, string> = {
  curl: "curl -fsSL https://get.krnl-ctl.local/install.sh | sh",
  brew: "brew install krnl-tools/tap/krnl-ctl",
  cargo: "cargo install krnl-ctl --locked",
};

export default function TuiLandingExample({ locale = "zh" }: { locale?: TuiLocale }) {
  const isZh = locale === "zh";
  const [phosphor, setPhosphor] = React.useState<TuiPhosphorMode>("green");
  const [scanlines, setScanlines] = React.useState(true);
  const [installTab, setInstallTab] = React.useState<InstallMethod>("curl");
  const [copied, setCopied] = React.useState(false);

  const [cmdInput, setCmdInput] = React.useState("");
  const [history, setHistory] = React.useState<HistoryLine[]>([
    {
      id: 1,
      kind: "ok",
      text: isZh
        ? "KRNL-CTL v4.2.0-posix 已就绪。输入 help、status、ls 或 theme amber 试运行。"
        : "KRNL-CTL v4.2.0-posix ready. Type help, status, ls, or theme amber to test live.",
    },
  ]);

  const executeCommand = React.useCallback(
    (raw: string) => {
      const cmd = raw.trim();
      if (!cmd) return;
      const lower = cmd.toLowerCase();
      const nextLines: HistoryLine[] = [
        { id: Date.now() + Math.random(), kind: "cmd", text: `ops@node01:~$ ${cmd}` },
      ];

      if (lower === "clear") {
        setHistory([
          {
            id: Date.now(),
            kind: "ok",
            text: isZh ? "[屏幕缓冲区已清空]" : "[terminal buffer cleared]",
          },
        ]);
        return;
      }

      if (lower === "help") {
        nextLines.push({
          id: Date.now() + 1,
          kind: "out",
          text: isZh
            ? "可用命令: help | status | ls | theme <green|amber|cyan> | scanlines | clear"
            : "COMMANDS: help | status | ls | theme <green|amber|cyan> | scanlines | clear",
        });
      } else if (lower === "status") {
        nextLines.push({
          id: Date.now() + 1,
          kind: "ok",
          text: isZh
            ? "NODE=node01-eu  UPTIME=48d 12:04  AGENTS=6/6 ONLINE  LATENCY=0.42ms"
            : "NODE=node01-eu  UPTIME=48d 12:04  AGENTS=6/6 ONLINE  LATENCY=0.42ms",
        });
      } else if (lower === "ls") {
        nextLines.push({
          id: Date.now() + 1,
          kind: "out",
          text: "drwxr-xr-x  bin/   etc/   logs/   agents.toml   krnl.sock   README.md",
        });
      } else if (lower.startsWith("theme")) {
        const arg = lower.split(/\s+/)[1];
        if (arg === "green" || arg === "amber" || arg === "cyan") {
          setPhosphor(arg);
          nextLines.push({
            id: Date.now() + 1,
            kind: "ok",
            text: isZh
              ? `[OK] 已切换磷光模式 -> ${arg.toUpperCase()}`
              : `[OK] Phosphor emulsion switched -> ${arg.toUpperCase()}`,
          });
        } else {
          const cycle: TuiPhosphorMode =
            phosphor === "green" ? "amber" : phosphor === "amber" ? "cyan" : "green";
          setPhosphor(cycle);
          nextLines.push({
            id: Date.now() + 1,
            kind: "ok",
            text: isZh
              ? `[OK] 已轮换磷光模式 -> ${cycle.toUpperCase()}`
              : `[OK] Cycled phosphor mode -> ${cycle.toUpperCase()}`,
          });
        }
      } else if (lower === "scanlines") {
        setScanlines((v) => !v);
        nextLines.push({
          id: Date.now() + 1,
          kind: "ok",
          text: isZh ? "[OK] 已切换 CRT 光栅扫描线状态" : "[OK] Toggled CRT scanline overlay",
        });
      } else {
        nextLines.push({
          id: Date.now() + 1,
          kind: "err",
          text: isZh
            ? `sh: 未找到命令 "${cmd}" — 请运行 help 查看支持命令`
            : `sh: command not found: ${cmd} — run 'help' for commands`,
        });
      }

      setHistory((prev) => [...prev.slice(-8), ...nextLines]);
    },
    [isZh, phosphor]
  );

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(INSTALL_SNIPPETS[installTab]).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <TuiShell phosphor={phosphor} scanlines={scanlines}>
      {/* Natural Immersive TTY Session Status Line */}
      <header
        style={{
          backgroundColor: "var(--tui-bg-header)",
          borderColor: "var(--tui-border)",
        }}
        className="border-b px-3 py-2 text-[11px]"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="tui-reverse px-1.5 py-0.5 font-bold uppercase">TTY0</span>
            <span className="truncate font-semibold text-[var(--tui-ink)]">
              {isZh
                ? "krnl-ctl v4.2 // ops@node01-eu"
                : "krnl-ctl v4.2 // ops@node01-eu"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase text-[var(--tui-ink-muted)]">
            <span>UPTIME 48D 12:04</span>
            <TuiTag tone="ok">6/6 AGENTS</TuiTag>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1280px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* ASCII Banner Hero Frame */}
        <TuiBox
          variant="double"
          active
          title="KRNL-CTL // SYSTEMS CLI"
          rightMeta={
            <TuiSpinner
              variant="braille"
              label={isZh ? "在线 · 0.42ms" : "ONLINE · 0.42ms"}
            />
          }
        >
          <div className="space-y-5">
            <div className="w-full overflow-x-auto pb-1">
              <pre
                style={{ color: "var(--tui-accent)" }}
                className="tui-glow m-0 text-[8px] leading-[1.15] font-bold sm:text-[11px] md:text-xs"
              >
                {ASCII_BANNER}
              </pre>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="min-w-0 space-y-3 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <TuiTag tone="ok">v4.2.0</TuiTag>
                  <TuiTag tone="info">STATIC MUSL 1.8MB</TuiTag>
                  <TuiTag tone="sys">MIT LICENSE</TuiTag>
                </div>
                <h1 className="text-lg font-bold leading-snug text-[var(--tui-ink)] sm:text-xl">
                  {isZh
                    ? "面向服务器、容器与自主 Agent 的字符级系统控制总线。"
                    : "Character-cell systems orchestration & telemetry CLI for bare-metal hosts and autonomous agents."}
                </h1>
                <p className="text-xs leading-relaxed text-[var(--tui-ink-secondary)]">
                  {isZh
                    ? "无需浏览器运行时，无需沉重守护进程。通过标准 POSIX 管道与纯 Unicode TUI，在 200 微秒内检视进程树、过滤日志并安全调度远程节点。"
                    : "Zero Electron overhead, zero bloat. Inspect process trees, grep structured logs, and orchestrate remote agents over POSIX pipes at sub-millisecond latency."}
                </p>
              </div>

              {/* Copyable Install Snippet Pane */}
              <div
                style={{
                  borderColor: "var(--tui-border)",
                  backgroundColor: "var(--tui-bg)",
                }}
                className="min-w-0 border p-3 lg:col-span-5"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {(["curl", "brew", "cargo"] as InstallMethod[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setInstallTab(m)}
                        style={{
                          backgroundColor:
                            installTab === m ? "var(--tui-accent)" : "transparent",
                          color:
                            installTab === m ? "var(--tui-accent-ink)" : "var(--tui-ink-muted)",
                          borderColor: "var(--tui-border-muted)",
                        }}
                        className="cursor-pointer border px-2 py-0.5 text-[10px] font-bold uppercase"
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                  <TuiButton size="sm" variant="outline" onClick={handleCopy}>
                    <TuiIcon icon={copied ? Check : Copy} size={12} />
                    <span>{copied ? (isZh ? "已复制" : "COPIED") : (isZh ? "复制" : "COPY")}</span>
                  </TuiButton>
                </div>

                <div className="overflow-x-auto py-2">
                  <code
                    style={{ color: "var(--tui-accent)" }}
                    className="whitespace-nowrap text-xs font-bold"
                  >
                    $ {INSTALL_SNIPPETS[installTab]}
                  </code>
                </div>
                <div className="text-[10px] text-[var(--tui-ink-muted)]">
                  SHA256: 9f8a4b21c...e04a · linux-x86_64 · darwin-arm64
                </div>
              </div>
            </div>
          </div>
        </TuiBox>

        {/* Live Interactive Command Prompt */}
        <TuiBox
          title={isZh ? "实时交互终端提示符 (可输入或点击快捷指令)" : "LIVE INTERACTIVE PROMPT (TYPE OR CLICK)"}
          rightMeta={<span>BASH / POSIX</span>}
        >
          <div className="space-y-3">
            {/* Quick-run command buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] uppercase text-[var(--tui-ink-muted)]">
                {isZh ? "快捷运行:" : "QUICK RUN:"}
              </span>
              {["help", "status", "ls", "theme amber", "theme cyan", "theme green", "clear"].map(
                (q) => (
                  <TuiButton
                    key={q}
                    size="sm"
                    variant="outline"
                    onClick={() => executeCommand(q)}
                  >
                    $ {q}
                  </TuiButton>
                )
              )}
            </div>

            {/* Output Scrollback */}
            <div
              style={{
                borderColor: "var(--tui-border-muted)",
                backgroundColor: "var(--tui-bg)",
              }}
              className="min-h-[140px] space-y-1.5 overflow-x-auto border p-3 text-xs"
            >
              {history.map((line) => (
                <div
                  key={line.id}
                  style={{
                    color:
                      line.kind === "cmd"
                        ? "var(--tui-ink)"
                        : line.kind === "ok"
                          ? "var(--tui-ok)"
                          : line.kind === "err"
                            ? "var(--tui-err)"
                            : "var(--tui-ink-secondary)",
                  }}
                  className="break-words whitespace-pre-wrap"
                >
                  {line.text}
                </div>
              ))}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  executeCommand(cmdInput);
                  setCmdInput("");
                }}
                className="flex items-center gap-2 pt-1"
              >
                <span
                  style={{ color: "var(--tui-accent)" }}
                  className="shrink-0 font-bold"
                >
                  ops@node01:~$
                </span>
                <input
                  type="text"
                  value={cmdInput}
                  onChange={(e) => setCmdInput(e.target.value)}
                  placeholder={isZh ? "输入 help / status / ls / theme..." : "type help / status / ls / theme..."}
                  aria-label={isZh ? "终端命令输入" : "Terminal command input"}
                  className="min-w-0 flex-1 bg-transparent text-xs font-bold text-[var(--tui-ink)] outline-none placeholder:text-[var(--tui-ink-muted)]"
                />
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: "var(--tui-accent)" }}
                  className="tui-cursor-blink hidden h-3.5 w-2 shrink-0 sm:inline-block"
                />
                <TuiButton type="submit" size="sm" variant="primary">
                  <TuiIcon icon={Terminal} size={12} />
                  <span>RUN</span>
                </TuiButton>
              </form>
            </div>
          </div>
        </TuiBox>

        {/* 3-Column Capability Spec Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              code: "MOD-01",
              title: isZh ? "零依赖静态二进制" : "ZERO-DEP STATIC BINARY",
              body: isZh
                ? "单一 1.8MB 静态编译产物，冷启动低于 3 毫秒，直接在 SSH 会话与极简容器中零配置启动。"
                : "Single 1.8MB static binary booting under 3ms directly inside SSH sessions and minimal containers.",
            },
            {
              code: "MOD-02",
              title: isZh ? "原生 POSIX 管道互通" : "NATIVE POSIX PIPELINE",
              body: isZh
                ? "所有子命令原生支持 --json、--tsv 与 ANSI 剥离，与 jq、awk、tmux 无缝串联自动化脚本。"
                : "Every subcommand speaks --json, --tsv, and clean stdout piping with jq, awk, and tmux.",
            },
            {
              code: "MOD-03",
              title: isZh ? "ED25519 零信任集群隧道" : "ED25519 CLUSTER TUNNEL",
              body: isZh
                ? "内置双向密钥握手与硬件指纹白名单，支持跨机房毫秒级远程巡检与安全指令分发。"
                : "Built-in mutual key handshakes and host allowlists for millisecond remote fleet audits.",
            },
          ].map((spec) => (
            <TuiBox key={spec.code} title={spec.code} rightMeta={<span>OK</span>}>
              <h2 className="mb-1.5 text-xs font-bold uppercase text-[var(--tui-accent)]">
                {spec.title}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--tui-ink-secondary)]">
                {spec.body}
              </p>
            </TuiBox>
          ))}
        </div>
      </div>
    </TuiShell>
  );
}
