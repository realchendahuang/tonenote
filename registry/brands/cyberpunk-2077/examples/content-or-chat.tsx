import { Radio, Send, ShieldCheck, Terminal, Zap } from "lucide-react";
import * as React from "react";
import {
  CyberBadge,
  CyberBarcodeTag,
  CyberBreachMatrix,
  CyberButton,
  CyberChamferCard,
  CyberIcon,
  CyberInput,
  type CyberLocale,
} from "../primitives";

interface HoloMessage {
  id: string;
  sender: string;
  self: boolean;
  time: string;
  text: { zh: string; en: string };
}

const INITIAL_HOLO: HoloMessage[] = [
  {
    id: "h1",
    sender: "FIXER // DEX-09",
    self: false,
    time: "23:41:08",
    text: {
      zh: "你已接入歌舞伎区骨干中继。先破译右侧矩阵中的 BD → 55 拿到 DATAMINE_V1 权限。",
      en: "You're jacked into the Kabuki backbone. Run BD → 55 on the breach matrix to lift DATAMINE_V1 first.",
    },
  },
  {
    id: "h2",
    sender: "KIRA // RUNNER",
    self: true,
    time: "23:41:24",
    text: {
      zh: "收到，防火墙延迟 11ms，正在同步缓冲区槽位。",
      en: "Copy. ICE ping is 11ms — locking buffer slots now.",
    },
  },
];

export default function CyberpunkContentOrChat({ locale = "zh" }: { locale?: CyberLocale }) {
  const isZh = locale === "zh";
  const [messages, setMessages] = React.useState<HoloMessage[]>(INITIAL_HOLO);
  const [draft, setDraft] = React.useState("");
  const [uploadedDaemons, setUploadedDaemons] = React.useState<string[]>([]);

  const appendMsg = (text: { zh: string; en: string }, sender = "KIRA // RUNNER", self = true) => {
    const now = new Date();
    const stamp = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    setMessages((prev) => [
      ...prev,
      {
        id: `h-${Date.now()}-${Math.random()}`,
        sender,
        self,
        time: stamp,
        text,
      },
    ]);
  };

  const handleBreachComplete = (daemons: string[]) => {
    setUploadedDaemons(daemons);
    appendMsg(
      {
        zh: `守护进程上传成功：[${daemons.join(", ")}] — 本地子网权限已接管！`,
        en: `DAEMON UPLOAD CONFIRMED: [${daemons.join(", ")}] — SUBNET OVERRIDE ACTIVE.`,
      },
      "SYSTEM // ICE-BREACH",
      false
    );
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const val = draft.trim();
    appendMsg({ zh: val, en: val });
    setDraft("");
  };

  return (
    <div className="cpk-root cpk-scanlines min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <CyberBadge tone="crimson">
              <CyberIcon icon={Radio} size="xs" />
              <span>{isZh ? "全息加密频段 · 74.2 MHz" : "ENCRYPTED HOLOCALL · 74.2 MHz"}</span>
            </CyberBadge>
            <CyberBadge tone={uploadedDaemons.length > 0 ? "cyan" : "yellow"}>
              <CyberIcon icon={uploadedDaemons.length > 0 ? ShieldCheck : Terminal} size="xs" />
              <span>
                {uploadedDaemons.length > 0
                  ? isZh
                    ? `已突破 ${uploadedDaemons.length} 项守护进程`
                    : `${uploadedDaemons.length} DAEMON(S) UPLOADED`
                  : isZh
                    ? "等待执行入侵协议"
                    : "BREACH PROTOCOL ARMED"}
              </span>
            </CyberBadge>
          </div>
          <CyberBarcodeTag code="V-2077 // HOLO-09" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Playable Breach Protocol Console */}
          <CyberChamferCard
            title={isZh ? "入侵协议终端 // BREACH PROTOCOL" : "BREACH PROTOCOL TERMINAL"}
            serial="HEX MATRIX 4×4"
            tone="yellow"
            hazard
            glitchOffset
            className="lg:col-span-7"
          >
            <CyberBreachMatrix locale={locale} onBreachComplete={handleBreachComplete} />
          </CyberChamferCard>

          {/* Right: Fixer Encrypted Holocall Feed */}
          <CyberChamferCard
            title={isZh ? "中间人加密全息频道" : "FIXER HOLOCALL STREAM"}
            serial="AES-2077"
            tone="cyan"
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between gap-4">
              <div
                style={{
                  borderColor: "var(--cpk-rule)",
                  backgroundColor: "var(--cpk-bg-recessed)",
                }}
                className="min-h-[250px] space-y-3 border p-3.5"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    style={{
                      borderLeftColor: msg.self ? "var(--cpk-yellow-fill)" : "var(--cpk-cyan)",
                      backgroundColor: "var(--cpk-bg-surface)",
                    }}
                    className="border-l-2 px-3 py-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px]">
                      <span
                        className={`cpk-mono font-bold ${msg.self ? "text-[var(--cpk-yellow-text)]" : "text-[var(--cpk-cyan-text)]"}`}
                      >
                        {msg.sender}
                      </span>
                      <span className="cpk-mono text-[var(--cpk-ink-muted)]">{msg.time}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--cpk-ink)]">
                      {isZh ? msg.text.zh : msg.text.en}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap gap-2">
                  <CyberButton
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      appendMsg({
                        zh: "黑墙追踪已清零，正在提取数据分片撤离。",
                        en: "Trace neutralized. Extracting shard and pulling out.",
                      })
                    }
                  >
                    <CyberIcon icon={Zap} size="xs" />
                    <span>{isZh ? "回报：追踪已清零" : "PING: TRACE CLEAR"}</span>
                  </CyberButton>
                </div>

                <form onSubmit={handleSend} className="flex flex-col gap-2 sm:flex-row">
                  <div className="min-w-0 flex-1">
                    <CyberInput
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={
                        isZh ? "输入全息加密指令..." : "Transmit encrypted holocall packet..."
                      }
                      aria-label={isZh ? "全息频道输入" : "Holocall message"}
                      mono
                    />
                  </div>
                  <CyberButton type="submit" variant="cyan" disabled={!draft.trim()}>
                    <CyberIcon icon={Send} size="xs" />
                    <span>{isZh ? "发送" : "SEND"}</span>
                  </CyberButton>
                </form>
              </div>
            </div>
          </CyberChamferCard>
        </div>
      </div>
    </div>
  );
}
