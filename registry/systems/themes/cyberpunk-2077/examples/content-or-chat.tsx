import {
  CheckCircle2,
  FileCode2,
  Lock,
  Radio,
  Send,
  ShieldCheck,
  Terminal,
  Unlock,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  CyberBadge,
  CyberBarcodeTag,
  CyberBreachMatrix,
  CyberButton,
  CyberChamferCard,
  CyberIcon,
  CyberInput,
  CyberTabs,
  type CyberLocale,
} from "../primitives";

interface HoloMessage {
  id: string;
  channel: "fixer" | "ripper";
  sender: string;
  self: boolean;
  time: string;
  text: { zh: string; en: string };
}

interface ShardDossier {
  id: string;
  hexId: string;
  category: { zh: string; en: string };
  title: { zh: string; en: string };
  source: string;
  initiallyLocked: boolean;
  body: { zh: string; en: string };
  keyFragment: string;
}

const SHARDS: ShardDossier[] = [
  {
    id: "sh-01",
    hexId: "SHARD // 0x4F2A",
    category: { zh: "义眼固件", en: "OPTICS SPEC" },
    title: { zh: "Kiroshi Mk.3 军用滤波固件泄露", en: "Kiroshi Mk.3 Military Filter Leak" },
    source: "WATSON · KABUKI",
    initiallyLocked: false,
    body: {
      zh: "内部测试记录显示，Mk.3 光学滤波芯片在 8.0× 变焦下可穿透烟幕标定自动炮塔电源耦合器，但连续开启超过 90 秒会导致前额叶缓存升温 4.2°C。",
      en: "Internal bench logs confirm Mk.3 optical filters penetrate thermal smoke at 8.0× zoom to highlight turret power couplers, adding +4.2°C cortex draw past 90 seconds.",
    },
    keyFragment: "KEY: BD-55-E9-04F2",
  },
  {
    id: "sh-02",
    hexId: "SHARD // 0x89C1",
    category: { zh: "诊所档案", en: "CLINIC LOG" },
    title: { zh: "歌舞伎地下诊所冷存储清单", en: "Kabuki Ripperdoc Cold Manifest" },
    source: "VIKTOR'S CLINIC",
    initiallyLocked: false,
    body: {
      zh: "本周到货 3 套 Tetratronic Rippler Mk.4 原厂接入仓与 2 枚军用级 Kerenzikov 反射加速器。老主顾报暗语 KIRA-BD55 免收神经接口校准费。",
      en: "Inbound shipment: 3 factory-sealed Tetratronic Rippler Mk.4 decks and 2 mil-spec Kerenzikov reflex boosters. Mention KIRA-BD55 to waive neural port calibration.",
    },
    keyFragment: "KEY: 1C-7A-BD-89C1",
  },
  {
    id: "sh-03",
    hexId: "SHARD // 0xE710",
    category: { zh: "加密密令", en: "ENCRYPTED" },
    title: { zh: "轨道安保无人机 09 层巡逻密匙", en: "Orbital Drone Lvl-09 Patrol Keys" },
    source: "CORPO PLAZA",
    initiallyLocked: true,
    body: {
      zh: "【已解密】巡逻窗口切换时刻：00:15 / 02:30 / 04:45。无人机敌我识别每 180 秒轮换一次种子，注入 IFF_SPOOF 守护进程后可获得 90 秒静默通行权。",
      en: "[DECRYPTED] Patrol shift windows: 00:15 / 02:30 / 04:45. Drone IFF seeds rotate every 180s; uploading IFF_SPOOF grants a 90-second silent transit corridor.",
    },
    keyFragment: "KEY: FF-E9-1C-E710",
  },
  {
    id: "sh-04",
    hexId: "SHARD // 0x11B8",
    category: { zh: "黑墙告警", en: "BLACKWALL" },
    title: { zh: "太平洲废弃光纤异常回波报告", en: "Pacifica Relay Rogue Echo Report" },
    source: "PACIFICA GRID",
    initiallyLocked: true,
    body: {
      zh: "【已解密】在 61.8 MHz 废弃中继盒检测到未知旧网协议握手包。请勿直接挂载未隔离接入仓，务必先运行 TRACE_PURGE 切断反向追踪通道。",
      en: "[DECRYPTED] Unidentified Old Net handshake packets detected on the 61.8 MHz dead relay. Do not jack in unshielded — run TRACE_PURGE first to sever traceback.",
    },
    keyFragment: "KEY: 55-BD-FF-11B8",
  },
];

const INITIAL_HOLO: HoloMessage[] = [
  {
    id: "h1",
    channel: "fixer",
    sender: "FIXER // WAKAKO-09",
    self: false,
    time: "23:41:08",
    text: {
      zh: "你已接入歌舞伎区骨干中继。先破译左侧入侵协议矩阵拿到守护进程，同时可自动解锁加密芯片档案。",
      en: "You're jacked into the Kabuki backbone. Clear a daemon on the breach matrix to unlock the encrypted shards automatically.",
    },
  },
  {
    id: "h2",
    channel: "fixer",
    sender: "KIRA // RUNNER",
    self: true,
    time: "23:41:24",
    text: {
      zh: "收到，防火墙延迟 11ms，正在同步缓冲区槽位并提取芯片密匙。",
      en: "Copy. ICE ping is 11ms — locking buffer slots and pulling shard keys now.",
    },
  },
  {
    id: "h3",
    channel: "ripper",
    sender: "RIPPER // VIK-04",
    self: false,
    time: "23:38:15",
    text: {
      zh: "Kiroshi Mk.3 刚给你刷完最新弱点滤波固件，接入高危黑墙前记得盯着前额叶温度。",
      en: "Flashed the latest weakpoint filter onto your Kiroshi Mk.3. Keep an eye on cortex temps before hitting Blackwall nodes.",
    },
  },
];

export default function CyberpunkContentOrChat({ locale = "zh" }: { locale?: CyberLocale }) {
  const isZh = locale === "zh";
  const [messages, setMessages] = React.useState<HoloMessage[]>(INITIAL_HOLO);
  const [channel, setChannel] = React.useState<"fixer" | "ripper">("fixer");
  const [draft, setDraft] = React.useState("");
  const [uploadedDaemons, setUploadedDaemons] = React.useState<string[]>([]);
  const [selectedShardId, setSelectedShardId] = React.useState<string>(SHARDS[0].id);
  const [unlockedShardIds, setUnlockedShardIds] = React.useState<string[]>(["sh-01", "sh-02"]);
  const [archivedShardIds, setArchivedShardIds] = React.useState<string[]>([]);

  const activeShard = SHARDS.find((s) => s.id === selectedShardId) ?? SHARDS[0];
  const isShardUnlocked = unlockedShardIds.includes(activeShard.id);
  const isShardArchived = archivedShardIds.includes(activeShard.id);
  const visibleMessages = messages.filter((m) => m.channel === channel);

  const appendMsg = (
    text: { zh: string; en: string },
    sender = "KIRA // RUNNER",
    self = true,
    targetChannel = channel
  ) => {
    const now = new Date();
    const stamp = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    setMessages((prev) => [
      ...prev,
      {
        id: `h-${Date.now()}-${Math.random()}`,
        channel: targetChannel,
        sender,
        self,
        time: stamp,
        text,
      },
    ]);
  };

  const handleBreachComplete = (daemons: string[]) => {
    setUploadedDaemons(daemons);
    setUnlockedShardIds(SHARDS.map((s) => s.id));
    appendMsg(
      {
        zh: `守护进程上传成功：[${daemons.join(", ")}] — 全部加密芯片档案已自动解密！`,
        en: `DAEMON UPLOAD CONFIRMED: [${daemons.join(", ")}] — ALL ENCRYPTED SHARDS DECRYPTED.`,
      },
      "SYSTEM // ICE-BREACH",
      false,
      channel
    );
  };

  const crackSingleShard = (id: string) => {
    if (unlockedShardIds.includes(id)) return;
    setUnlockedShardIds((prev) => [...prev, id]);
    appendMsg(
      {
        zh: `手动破解芯片防线成功：${activeShard.hexId} 已开放完整阅览。`,
        en: `MANUAL SHARD CRACK COMPLETE: ${activeShard.hexId} payload decrypted.`,
      },
      "SYSTEM // SHARD-DECRYPT",
      false,
      channel
    );
  };

  const toggleArchiveShard = (id: string) => {
    setArchivedShardIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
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
        {/* Top Signal Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <CyberBadge tone="crimson">
              <CyberIcon icon={Radio} size="xs" />
              <span>{isZh ? "全息加密频段 · 74.2 MHz" : "ENCRYPTED HOLOCALL · 74.2 MHz"}</span>
            </CyberBadge>
            <CyberBadge tone={uploadedDaemons.length > 0 ? "emerald" : "yellow"}>
              <CyberIcon icon={uploadedDaemons.length > 0 ? ShieldCheck : Terminal} size="xs" />
              <span>
                {uploadedDaemons.length > 0
                  ? isZh
                    ? `已突破 ${uploadedDaemons.length} 项守护进程`
                    : `${uploadedDaemons.length} DAEMON(S) UPLOADED`
                  : isZh
                    ? "入侵协议待命"
                    : "BREACH PROTOCOL ARMED"}
              </span>
            </CyberBadge>
            <CyberBadge tone="cyan">
              <CyberIcon icon={FileCode2} size="xs" />
              <span>
                {unlockedShardIds.length}/{SHARDS.length} {isZh ? "芯片已解密" : "SHARDS DECRYPTED"}
              </span>
            </CyberBadge>
          </div>
          <CyberBarcodeTag code="V-2077 // HOLO-09" compact />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Playable Breach Matrix + Shard Dossier Reader */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <CyberChamferCard
              title={isZh ? "入侵协议终端 // BREACH PROTOCOL" : "BREACH PROTOCOL TERMINAL"}
              serial="HEX MATRIX 4×4"
              tone="yellow"
              hazard
              glitchOffset
            >
              <CyberBreachMatrix locale={locale} onBreachComplete={handleBreachComplete} />
            </CyberChamferCard>

            {/* Encrypted Shard Dossier Reader */}
            <CyberChamferCard
              title={isZh ? "加密数据芯片档案阅读器" : "SHARD DOSSIER READER"}
              serial={activeShard.hexId}
              tone="cyan"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                {/* Shard List */}
                <div className="min-w-0 space-y-2 md:col-span-5">
                  {SHARDS.map((shard) => {
                    const active = shard.id === activeShard.id;
                    const unlocked = unlockedShardIds.includes(shard.id);
                    const archived = archivedShardIds.includes(shard.id);
                    return (
                      <button
                        key={shard.id}
                        type="button"
                        onClick={() => setSelectedShardId(shard.id)}
                        style={{
                          borderColor: active ? "var(--cpk-yellow-fill)" : "var(--cpk-rule)",
                          backgroundColor: active
                            ? "var(--cpk-yellow-soft)"
                            : "var(--cpk-bg-elevated)",
                        }}
                        className="cpk-chamfer-sm block w-full cursor-pointer border p-2.5 text-left focus-visible:outline-2 focus-visible:outline-[var(--cpk-cyan)]"
                      >
                        <div className="flex items-center justify-between gap-1.5 font-mono text-[10px]">
                          <span className="font-bold text-[var(--cpk-cyan-text)]">
                            {shard.hexId}
                          </span>
                          <CyberIcon
                            icon={unlocked ? Unlock : Lock}
                            size="xs"
                            className={
                              unlocked
                                ? "text-[var(--cpk-emerald-text)]"
                                : "text-[var(--cpk-crimson-text)]"
                            }
                          />
                        </div>
                        <div className="mt-1 line-clamp-1 text-xs font-bold text-[var(--cpk-ink)]">
                          {isZh ? shard.title.zh : shard.title.en}
                        </div>
                        <div className="cpk-mono mt-0.5 flex items-center justify-between text-[10px] text-[var(--cpk-ink-muted)]">
                          <span>{isZh ? shard.category.zh : shard.category.en}</span>
                          {archived ? (
                            <span className="text-[var(--cpk-yellow-text)]">
                              {isZh ? "已归档" : "ARCHIVED"}
                            </span>
                          ) : null}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Shard Inspector */}
                <div
                  style={{
                    borderColor: isShardUnlocked ? "var(--cpk-cyan)" : "var(--cpk-crimson)",
                    backgroundColor: "var(--cpk-bg-recessed)",
                  }}
                  className="flex min-w-0 flex-col justify-between gap-4 border p-4 md:col-span-7"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <CyberBadge tone={isShardUnlocked ? "emerald" : "crimson"}>
                        <CyberIcon icon={isShardUnlocked ? Unlock : Lock} size="xs" />
                        <span>
                          {isShardUnlocked
                            ? isZh
                              ? "数据已解密"
                              : "DECRYPTED"
                            : isZh
                              ? "ICE 加密锁定"
                              : "ICE LOCKED"}
                        </span>
                      </CyberBadge>
                      <span className="cpk-mono text-[10px] font-bold text-[var(--cpk-ink-muted)]">
                        {activeShard.source}
                      </span>
                    </div>

                    <h2 className="cpk-display text-xl font-bold uppercase text-[var(--cpk-ink)]">
                      {isZh ? activeShard.title.zh : activeShard.title.en}
                    </h2>

                    {isShardUnlocked ? (
                      <>
                        <p className="text-xs leading-relaxed text-[var(--cpk-ink-secondary)]">
                          {isZh ? activeShard.body.zh : activeShard.body.en}
                        </p>
                        <div
                          style={{
                            borderColor: "var(--cpk-rule)",
                            backgroundColor: "var(--cpk-bg-surface)",
                          }}
                          className="cpk-mono border px-3 py-2 text-[11px] font-bold text-[var(--cpk-yellow-text)]"
                        >
                          {activeShard.keyFragment}
                        </div>
                      </>
                    ) : (
                      <div className="space-y-3 py-2">
                        <p className="cpk-mono text-xs leading-relaxed text-[var(--cpk-crimson-text)]">
                          {isZh
                            ? ">> 检测到军用级分片加密。破译上方任意入侵协议守护进程，或点击下方强制破解芯片 ICE。"
                            : ">> MIL-SPEC SHARD ENCRYPTION DETECTED. Upload any Breach daemon above or force-crack ICE below."}
                        </p>
                        <div
                          style={{
                            borderColor: "var(--cpk-rule)",
                            backgroundColor: "var(--cpk-bg-surface)",
                          }}
                          className="cpk-mono select-none border p-2.5 text-[10px] tracking-[0.14em] text-[var(--cpk-ink-muted)]"
                        >
                          0xE7 0x10 0xFF 0x9C // 0x4A 0xBD 0x00 0x7E
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--cpk-rule)] pt-3">
                    {isShardUnlocked ? (
                      <CyberButton
                        size="sm"
                        variant={isShardArchived ? "cyan" : "ghost"}
                        onClick={() => toggleArchiveShard(activeShard.id)}
                      >
                        <CyberIcon icon={CheckCircle2} size="xs" />
                        <span>
                          {isShardArchived
                            ? isZh
                              ? "已存入本地库"
                              : "ARCHIVED IN VAULT"
                            : isZh
                              ? "标记归档"
                              : "ARCHIVE SHARD"}
                        </span>
                      </CyberButton>
                    ) : (
                      <CyberButton
                        size="sm"
                        variant="crimson"
                        tag="ICE"
                        onClick={() => crackSingleShard(activeShard.id)}
                      >
                        <CyberIcon icon={Zap} size="xs" />
                        <span>{isZh ? "强制破解芯片 ICE" : "CRACK SHARD ICE"}</span>
                      </CyberButton>
                    )}
                    <span className="cpk-mono text-[10px] text-[var(--cpk-ink-muted)]">
                      CRC-32 OK
                    </span>
                  </div>
                </div>
              </div>
            </CyberChamferCard>
          </div>

          {/* Right Column: Encrypted Fixer & Ripperdoc Holocall Stream */}
          <CyberChamferCard
            title={isZh ? "加密全息语音频道" : "ENCRYPTED HOLOCALL STREAM"}
            serial="AES-2077"
            tone="cyan"
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between gap-4">
              {/* Caller Switcher + Holocall Audio Waveform SVG */}
              <div className="space-y-3">
                <CyberTabs
                  value={channel}
                  onChange={setChannel}
                  options={[
                    { value: "fixer", code: "01", label: isZh ? "中间人 WAKAKO" : "FIXER WAKAKO" },
                    { value: "ripper", code: "02", label: isZh ? "义体医生 VIK" : "RIPPER VIK" },
                  ]}
                />

                <div
                  style={{
                    borderColor: "var(--cpk-crimson)",
                    backgroundColor: "var(--cpk-bg-recessed)",
                  }}
                  className="flex items-center justify-between gap-3 border px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="cpk-mono text-[10px] font-bold tracking-[0.14em] text-[var(--cpk-crimson-text)]">
                      {channel === "fixer" ? "FIXER // WAKAKO-09" : "RIPPER // VIK-04"}
                    </div>
                    <div className="cpk-mono text-[10px] text-[var(--cpk-ink-muted)]">
                      {channel === "fixer"
                        ? isZh
                          ? "威斯特布鲁克 · 端到端加密"
                          : "WESTBROOK · E2E ENCRYPTED"
                        : isZh
                          ? "歌舞伎诊所 · 生物遥测链路"
                          : "KABUKI CLINIC · BIOMETRIC LINK"}
                    </div>
                  </div>
                  {/* Procedural Holocall Voice Signal Bars */}
                  <svg
                    viewBox="0 0 88 26"
                    fill="none"
                    className="h-6 w-22 shrink-0"
                    aria-hidden="true"
                  >
                    {[6, 14, 22, 10, 24, 16, 8, 20, 14, 22, 9, 15].map((h, i) => (
                      <rect
                        key={i}
                        x={i * 7 + 2}
                        y={(26 - h) / 2}
                        width="4"
                        height={h}
                        fill={i % 3 === 0 ? "var(--cpk-crimson)" : "var(--cpk-cyan)"}
                      />
                    ))}
                  </svg>
                </div>
              </div>

              {/* Message Feed */}
              <div
                style={{
                  borderColor: "var(--cpk-rule)",
                  backgroundColor: "var(--cpk-bg-recessed)",
                }}
                className="min-h-[300px] flex-1 space-y-3 border p-3.5"
              >
                {visibleMessages.map((msg) => (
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

              {/* Quick Tactical Replies + Packet Input */}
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
                    <span>{isZh ? "回报：追踪清零" : "PING: TRACE CLEAR"}</span>
                  </CyberButton>
                  <CyberButton
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      appendMsg({
                        zh: "已解锁目标芯片密匙，准备移交并结算赏金。",
                        en: "Target shard keys decrypted — ready for handoff and payout.",
                      })
                    }
                  >
                    <CyberIcon icon={ShieldCheck} size="xs" />
                    <span>{isZh ? "回报：芯片到手" : "PING: SHARD SECURED"}</span>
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
