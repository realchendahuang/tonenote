import { BookOpen, CheckCircle2, Copy, MessageSquare, Send, Terminal } from "lucide-react";
import * as React from "react";
import {
  NaiveAlert,
  NaiveButton,
  NaiveCard,
  NaiveDescriptions,
  NaiveLayoutHeader,
  NaiveTag,
  NaiveTimeline,
} from "../primitives";

type RunbookId = "inc204" | "rel819" | "ops112";

interface RunbookSpec {
  id: RunbookId;
  code: string;
  tone: "warning" | "info" | "success";
  title: { zh: string; en: string };
  owner: string;
  zone: string;
  severity: string;
  summary: { zh: string; en: string };
  command: string;
  timeline: Array<{
    id: string;
    tone: "success" | "info" | "warning" | "error";
    title: { zh: string; en: string };
    detail: { zh: string; en: string };
    time: string;
  }>;
}

const RUNBOOKS: RunbookSpec[] = [
  {
    id: "inc204",
    code: "INC-204",
    tone: "warning",
    title: {
      zh: "新加坡节点 KV-Cache 显存抖动排查",
      en: "Singapore Node KV-Cache Spikes Mitigation",
    },
    owner: "Aoi Sato · SRE",
    zone: "ap-singapore / sg-edge-09",
    severity: "SEV-2",
    summary: {
      zh: "当长上下文（>32k tokens）并发请求激增导致 L40S 显存占用突破 88% 时，开启分块预填充并将超长会话分流至 H100 节点。",
      en: "When >32k-token bursts push L40S HBM past 88%, enable chunked prefill and route long-context sessions to H100 nodes.",
    },
    command: `qlctl router drain --zone ap-singapore --node sg-edge-09 \\\n  --spillover sh-east-04 --max-prefill-tokens 4096`,
    timeline: [
      {
        id: "t1",
        tone: "warning",
        title: { zh: "KV-Cache 水位触及 91%", en: "KV-Cache hit 91%" },
        detail: { zh: "队列等待时间上升至 27.4ms", en: "Queue wait climbed to 27.4ms" },
        time: "13:14",
      },
      {
        id: "t2",
        tone: "info",
        title: { zh: "开启长上下文溢出路由", en: "Enabled long-context spillover" },
        detail: {
          zh: "32k+ 会话自动调度至上海 H100 池",
          en: "32k+ prompts routed to Shanghai H100",
        },
        time: "13:19",
      },
      {
        id: "t3",
        tone: "success",
        title: { zh: "延迟回落至 18.2ms 基线", en: "Latency back to 18.2ms baseline" },
        detail: { zh: "显存碎片率降至 4.6%", en: "VRAM fragmentation down to 4.6%" },
        time: "13:26",
      },
    ],
  },
  {
    id: "rel819",
    code: "REL-819",
    tone: "info",
    title: {
      zh: "vLLM 0.7.2 连续批处理灰度发布手册",
      en: "vLLM 0.7.2 Continuous Batching Rollout",
    },
    owner: "Shen Wei · Platform",
    zone: "ap-tokyo / tyo-core-02",
    severity: "ROLLOUT",
    summary: {
      zh: "按 10% → 30% → 100% 三阶段切流，确保首字延迟（TTFT）下降不低于 12% 且无 OOM 重启后再全量升级。",
      en: "Promote in 10% -> 30% -> 100% stages; require >=12% TTFT improvement and zero OOM restarts before global cutover.",
    },
    command: `qlctl deploy canary --endpoint deepseek-r1-distill-32b \\\n  --image registry.qinglian/vllm:0.7.2-fp8 --weight 30`,
    timeline: [
      {
        id: "t4",
        tone: "info",
        title: { zh: "10% 灰度镜像预热完成", en: "10% canary image warmed" },
        detail: { zh: "FP8 权重校验 SHA256 通过", en: "FP8 weights SHA256 verified" },
        time: "14:05",
      },
      {
        id: "t5",
        tone: "success",
        title: { zh: "30% 流量对比达标", en: "30% traffic telemetry green" },
        detail: { zh: "吞吐提升 21%，P99 下降 3.4ms", en: "Throughput +21%, P99 -3.4ms" },
        time: "14:32",
      },
    ],
  },
  {
    id: "ops112",
    code: "OPS-112",
    tone: "success",
    title: {
      zh: "H100 NVLink 集合通信带宽巡检",
      en: "H100 NVLink All-Reduce Bandwidth Audit",
    },
    owner: "Zhou Ming · Infra",
    zone: "cn-shanghai / sh-east-04",
    severity: "ROUTINE",
    summary: {
      zh: "每周例行运行 NCCL All-Reduce 基准压测，若任意节点互联带宽低于 820 GB/s 自动摘除并触发光模块报修单。",
      en: "Weekly NCCL All-Reduce audit; auto-cordon any host dropping below 820 GB/s and file transceiver diagnostics.",
    },
    command: `qlctl diag nccl-bench --pool sh-east-04 --min-busbw 820GBs --auto-cordon`,
    timeline: [
      {
        id: "t6",
        tone: "success",
        title: { zh: "32 台 H100 节点全量巡检通过", en: "All 32 H100 hosts passed" },
        detail: { zh: "实测平均带宽 896 GB/s", en: "Measured avg busbw 896 GB/s" },
        time: "09:10",
      },
    ],
  },
];

interface SreNote {
  id: string;
  author: string;
  role: { zh: string; en: string };
  time: string;
  body: { zh: string; en: string };
  signedOff?: boolean;
}

const INITIAL_NOTES: SreNote[] = [
  {
    id: "sre-1",
    author: "Shen Wei",
    role: { zh: "平台架构师", en: "Platform Architect" },
    time: "15:10",
    body: {
      zh: "东京节点 vLLM 0.7.2 已稳定运行 45 分钟，无显存泄漏，建议 16:00 推至 100% 流量。",
      en: "Tokyo vLLM 0.7.2 canary has been steady for 45m with zero memory drift; ready for 100% at 16:00.",
    },
    signedOff: true,
  },
  {
    id: "sre-2",
    author: "Aoi Sato",
    role: { zh: "亚太 SRE 负责人", en: "APAC SRE Lead" },
    time: "15:28",
    body: {
      zh: "新加坡边缘节点已开启长上下文溢出路由，队列水位回落至 64%，告警已自动消除。",
      en: "Singapore spillover routing stabilized queue depth at 64%; pager alert cleared automatically.",
    },
    signedOff: true,
  },
];

export default function NaiveContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState<RunbookId>("inc204");
  const [notes, setNotes] = React.useState<SreNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const book = RUNBOOKS.find((b) => b.id === activeId) ?? RUNBOOKS[0];

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `sre-${Date.now()}`,
        author: isZh ? "值班工程师" : "On-Call SRE",
        role: { zh: "集群运维", en: "Cluster Ops" },
        time: isZh ? "刚刚" : "Now",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nve-bg-canvas)",
        color: "var(--nve-ink)",
        fontFamily: "var(--nve-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <NaiveLayoutHeader
        locale={locale}
        active="runbooks"
        rightSlot={
          <div className="flex flex-wrap items-center gap-1.5">
            {RUNBOOKS.map((rb) => (
              <NaiveButton
                key={rb.id}
                size="sm"
                variant={rb.id === book.id ? "secondary" : "tertiary"}
                onClick={() => {
                  setActiveId(rb.id);
                  setCopiedCmd(false);
                }}
              >
                {rb.code}
              </NaiveButton>
            ))}
          </div>
        }
      />

      <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Structured SRE Incident / Rollout Runbook */}
          <NaiveCard className="space-y-5 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--nve-divider)] pb-3.5">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <NaiveTag tone={book.tone}>{book.code}</NaiveTag>
                  <NaiveTag tone="default">{book.severity}</NaiveTag>
                </div>
                <h1 className="text-base font-semibold text-[var(--nve-ink)] sm:text-lg">
                  {book.title[locale]}
                </h1>
              </div>
              <BookOpen size={16} style={{ color: "var(--nve-primary-ink)" }} />
            </div>

            <NaiveDescriptions
              items={[
                { label: isZh ? "值守负责人" : "Incident Lead", value: book.owner },
                {
                  label: isZh ? "涉及集群" : "Target Zone",
                  value: <span style={{ fontFamily: "var(--nve-font-mono)" }}>{book.zone}</span>,
                },
              ]}
            />

            <NaiveAlert
              tone={book.tone === "warning" ? "warning" : "info"}
              title={isZh ? "处置策略说明" : "Mitigation Summary"}
            >
              {book.summary[locale]}
            </NaiveAlert>

            {/* Operational CLI Command Block */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Terminal size={13} style={{ color: "var(--nve-primary-ink)" }} />
                  <span>{isZh ? "标准处置命令" : "Standard Mitigation Command"}</span>
                </span>
                <NaiveButton variant="tertiary" size="sm" onClick={() => setCopiedCmd(true)}>
                  <Copy size={11} />
                  <span>
                    {copiedCmd ? (isZh ? "已复制命令" : "Copied") : isZh ? "复制" : "Copy"}
                  </span>
                </NaiveButton>
              </div>
              <div
                style={{
                  backgroundColor: "var(--nve-bg-subtle)",
                  borderColor: "var(--nve-divider)",
                  borderRadius: "var(--nve-radius-sm)",
                  fontFamily: "var(--nve-font-mono)",
                }}
                className="overflow-x-auto border p-3 text-[11px] leading-relaxed text-[var(--nve-ink)]"
              >
                <pre>{book.command}</pre>
              </div>
            </div>

            {/* Event Chronology */}
            <div className="space-y-2.5 border-t border-[var(--nve-divider)] pt-4">
              <h2 className="text-xs font-semibold text-[var(--nve-ink-muted)]">
                {isZh ? "处置时间线" : "Execution Chronology"}
              </h2>
              <NaiveTimeline
                events={book.timeline.map((t) => ({
                  id: t.id,
                  tone: t.tone,
                  title: t.title[locale],
                  detail: t.detail[locale],
                  time: t.time,
                }))}
              />
            </div>
          </NaiveCard>

          {/* Right: Live Bilingual On-Call SRE Dispatch Stream */}
          <NaiveCard className="flex flex-col justify-between gap-4 p-5 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--nve-divider)] pb-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <MessageSquare size={15} style={{ color: "var(--nve-primary-ink)" }} />
                  <span>{isZh ? "值班协同与签发流" : "On-Call SRE Dispatch"}</span>
                </span>
                <span className="nve-tabular text-xs text-[var(--nve-ink-muted)]">
                  {notes.length} {isZh ? "条日志" : "entries"}
                </span>
              </div>

              <div className="space-y-3">
                {notes.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: "var(--nve-bg-subtle)",
                      borderColor: "var(--nve-divider)",
                      borderRadius: "var(--nve-radius-sm)",
                    }}
                    className="nve-fade-in space-y-1.5 border p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-[var(--nve-ink)]">
                          {item.author}
                        </span>
                        <span className="text-[11px] text-[var(--nve-ink-muted)]">
                          · {isZh ? item.role.zh : item.role.en}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {item.signedOff ? (
                          <span
                            style={{ color: "var(--nve-success-ink)" }}
                            className="inline-flex items-center gap-0.5 text-[11px] font-medium"
                          >
                            <CheckCircle2 size={11} />
                            <span>{isZh ? "已确认" : "Verified"}</span>
                          </span>
                        ) : null}
                        <span
                          style={{ fontFamily: "var(--nve-font-mono)" }}
                          className="nve-tabular text-[10px] text-[var(--nve-ink-muted)]"
                        >
                          {item.time}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--nve-ink-secondary)]">
                      {isZh ? item.body.zh : item.body.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handlePost}
              className="space-y-2 border-t border-[var(--nve-divider)] pt-3"
            >
              <label htmlFor="nve-sre-input" className="block text-xs font-medium">
                {isZh ? "登记值班进展" : "Append On-Call Note"}
              </label>
              <div className="flex gap-2">
                <input
                  id="nve-sre-input"
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh ? "输入节点核验或切流说明…" : "Record probe check or traffic update…"
                  }
                  style={{
                    backgroundColor: "var(--nve-bg-surface)",
                    borderColor: "var(--nve-border)",
                    color: "var(--nve-ink)",
                    borderRadius: "var(--nve-radius-sm)",
                  }}
                  className="nve-ctrl nve-focus h-8 min-w-0 flex-1 border px-2.5 text-xs hover:border-[var(--nve-border-focus)]"
                />
                <NaiveButton type="submit" variant="primary" size="md">
                  <Send size={13} />
                  <span>{isZh ? "发布" : "Post"}</span>
                </NaiveButton>
              </div>
            </form>
          </NaiveCard>
        </div>
      </main>
    </div>
  );
}
