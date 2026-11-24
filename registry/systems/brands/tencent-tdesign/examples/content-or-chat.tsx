import {
  CheckCircle2,
  MapPin,
  MessageSquare,
  Monitor,
  QrCode,
  Send,
  Smartphone,
} from "lucide-react";
import * as React from "react";
import { TdsBanner, TdsButton, TdsCard, TdsHeadMenu, TdsTag } from "../primitives";

type TicketStage = "dispatched" | "checked-in" | "completed";

interface SyncNote {
  id: string;
  sender: string;
  terminal: "Web" | "Mini-Program";
  time: string;
  body: { zh: string; en: string };
}

const INITIAL_NOTES: SyncNote[] = [
  {
    id: "sn-1",
    sender: "Wei Jun",
    terminal: "Web",
    time: "15:08",
    body: {
      zh: "已从调度中心派发工单 WO-4082（华东冷链仓温控传感器校准），请现场工程师到点扫码签到。",
      en: "Dispatched WO-4082 (East Cold-Chain sensor calibration) from Web console. Please scan QR on arrival.",
    },
  },
  {
    id: "sn-2",
    sender: "Mei Lin",
    terminal: "Mini-Program",
    time: "15:16",
    body: {
      zh: "已抵达 B2 冷库门禁，正在核对 4 号温控探头读数，预计 10 分钟内回传验收照片。",
      en: "Arrived at B2 Cold Storage gate; checking probe #4 telemetry and uploading sign-off photos shortly.",
    },
  },
];

export default function TdsContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [stage, setStage] = React.useState<TicketStage>("dispatched");
  const [notes, setNotes] = React.useState<SyncNote[]>(INITIAL_NOTES);
  const [message, setMessage] = React.useState("");
  const [syncAlert, setSyncAlert] = React.useState<string | null>(null);

  const pushSystemEvent = (terminal: "Web" | "Mini-Program", zhText: string, enText: string) => {
    setNotes((prev) => [
      ...prev,
      {
        id: `sn-${Date.now()}`,
        sender: terminal === "Web" ? "Wei Jun" : "Mei Lin",
        terminal,
        time: isZh ? "刚刚" : "Now",
        body: { zh: zhText, en: enText },
      },
    ]);
    setSyncAlert(isZh ? zhText : enText);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `sn-${Date.now()}`,
        sender: isZh ? "调度值班员" : "Dispatcher",
        terminal: "Web",
        time: isZh ? "刚刚" : "Now",
        body: { zh: trimmed, en: trimmed },
      },
    ]);
    setMessage("");
  };

  const stageTag =
    stage === "completed"
      ? { tone: "success" as const, zh: "已验收完工", en: "Completed" }
      : stage === "checked-in"
        ? { tone: "brand" as const, zh: "现场处理中", en: "On-Site" }
        : { tone: "warning" as const, zh: "待到场签到", en: "Dispatched" };

  return (
    <div
      style={{
        backgroundColor: "var(--tds-bg-page)",
        color: "var(--tds-ink)",
        fontFamily: "var(--tds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <TdsHeadMenu
        locale={locale}
        active="sync"
        rightSlot={<TdsTag tone={stageTag.tone}>{stageTag[locale]}</TdsTag>}
      />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6">
        {syncAlert ? (
          <TdsBanner
            tone="brand"
            title={isZh ? "双端状态已实时同步" : "Live Sync Broadcast"}
            message={syncAlert}
          />
        ) : null}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Live State-Synced Web Dispatch Console & Mini-Program Field Card */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {/* Web Dispatch Console Card */}
            <TdsCard className="flex flex-col justify-between space-y-4 p-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--tds-stroke)] pb-3">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                    <Monitor size={15} style={{ color: "var(--tds-brand-ink)" }} />
                    <span>{isZh ? "Web 调度中心" : "Web Dispatch Console"}</span>
                  </span>
                  <TdsTag tone={stageTag.tone}>{stageTag[locale]}</TdsTag>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--tds-bg-secondary)",
                    borderColor: "var(--tds-stroke)",
                    borderRadius: "var(--tds-radius-md)",
                  }}
                  className="space-y-2.5 border p-4"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span
                      style={{ fontFamily: "var(--tds-font-mono)", color: "var(--tds-brand-ink)" }}
                      className="font-bold"
                    >
                      WO-4082
                    </span>
                    <span className="text-[var(--tds-ink-muted)]">SLA · 45 min</span>
                  </div>
                  <div className="text-sm font-bold text-[var(--tds-ink)]">
                    {isZh ? "华东冷链仓 4 号温控校准" : "Cold-Chain Probe #4 Calibration"}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--tds-ink-secondary)]">
                    {isZh
                      ? "负责人：梅琳 · 地点：上海嘉定园区 B2 冷库。点击下方按钮实时联动现场小程序。"
                      : "Assignee: Mei Lin · Site: Shanghai Jiading B2 Vault. Actions sync live to field mobile."}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <TdsButton
                  variant="base"
                  size="sm"
                  onClick={() => {
                    setStage("dispatched");
                    pushSystemEvent(
                      "Web",
                      "调度中心已向现场小程序推送加急提醒。",
                      "Web console sent priority ping to field Mini-Program."
                    );
                  }}
                >
                  {isZh ? "推送加急提醒" : "Send Priority Ping"}
                </TdsButton>
                <TdsButton
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setStage("completed");
                    pushSystemEvent(
                      "Web",
                      "调度中心已复核回执并归档工单 WO-4082。",
                      "Web dispatcher verified receipt and closed WO-4082."
                    );
                  }}
                >
                  {isZh ? "远程核销归档" : "Close Ticket"}
                </TdsButton>
              </div>
            </TdsCard>

            {/* Companion Mini-Program Mobile Card */}
            <TdsCard mobile className="flex flex-col justify-between space-y-4 p-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--tds-stroke)] pb-3">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                    <Smartphone size={15} style={{ color: "var(--tds-brand-ink)" }} />
                    <span>{isZh ? "现场小程序端" : "Field Mini-Program"}</span>
                  </span>
                  <TdsTag tone="success">ONLINE</TdsTag>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--tds-bg-secondary)",
                    borderColor: "var(--tds-stroke)",
                    borderRadius: "var(--tds-radius-lg)",
                  }}
                  className="space-y-3 border p-4"
                >
                  <div className="flex items-center gap-1.5 text-xs text-[var(--tds-ink-muted)]">
                    <MapPin size={13} style={{ color: "var(--tds-brand-ink)" }} />
                    <span>
                      {isZh ? "上海嘉定园区 B2 冷库 · 已定位" : "Jiading B2 Vault · GPS Locked"}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[var(--tds-ink)]">
                    {stage === "completed"
                      ? isZh
                        ? "WO-4082 已完工并回传凭证"
                        : "WO-4082 Completed & Synced"
                      : stage === "checked-in"
                        ? isZh
                          ? "已扫码签到 · 正在校准探头"
                          : "Checked In · Calibrating Probe"
                        : isZh
                          ? "待现场工程师扫码签到"
                          : "Awaiting On-Site QR Check-In"}
                  </div>
                  <div className="space-y-2 pt-1">
                    {stage === "dispatched" ? (
                      <TdsButton
                        variant="base"
                        size="lg"
                        className="w-full"
                        onClick={() => {
                          setStage("checked-in");
                          pushSystemEvent(
                            "Mini-Program",
                            "现场工程师已通过小程序完成 B2 冷库扫码签到。",
                            "Field engineer scanned QR check-in at B2 Vault via Mini-Program."
                          );
                        }}
                      >
                        <QrCode size={15} />
                        <span>{isZh ? "扫码到场签到" : "Scan QR Check-In"}</span>
                      </TdsButton>
                    ) : stage === "checked-in" ? (
                      <TdsButton
                        variant="base"
                        size="lg"
                        className="w-full"
                        onClick={() => {
                          setStage("completed");
                          pushSystemEvent(
                            "Mini-Program",
                            "探头读数校准完成（-18.2°C），已在小程序确认完工。",
                            "Probe calibrated (-18.2°C); marked complete from Mini-Program."
                          );
                        }}
                      >
                        <CheckCircle2 size={15} />
                        <span>{isZh ? "提交校准并完工" : "Submit & Complete"}</span>
                      </TdsButton>
                    ) : (
                      <TdsButton
                        variant="outline"
                        size="lg"
                        className="w-full"
                        onClick={() => setStage("dispatched")}
                      >
                        {isZh ? "重新演示工单流转" : "Replay Workflow"}
                      </TdsButton>
                    )}
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs text-[var(--tds-success-ink)]">
                <CheckCircle2 size={13} />
                <span>
                  {isZh ? "弱网断点续传与定位水印已开启" : "Offline retry & GPS stamp active"}
                </span>
              </div>
            </TdsCard>
          </div>

          {/* Right: Interactive Cross-Terminal Dispatch Log */}
          <TdsCard className="flex flex-col justify-between space-y-4 p-5 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--tds-stroke)] pb-3">
                <h1 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <MessageSquare size={15} style={{ color: "var(--tds-brand-ink)" }} />
                  <span>{isZh ? "双端工单协同日志" : "Dual-Terminal Sync Thread"}</span>
                </h1>
                <span className="tds-tabular text-xs text-[var(--tds-ink-muted)]">
                  {notes.length}
                </span>
              </div>

              <div className="space-y-3">
                {notes.map((n) => (
                  <div
                    key={n.id}
                    style={{
                      backgroundColor: "var(--tds-bg-secondary)",
                      borderColor: "var(--tds-stroke)",
                      borderRadius: "var(--tds-radius-md)",
                    }}
                    className="tds-panel-in border p-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-[var(--tds-ink)]">{n.sender}</span>
                        <TdsTag tone={n.terminal === "Web" ? "brand" : "success"}>
                          {n.terminal}
                        </TdsTag>
                      </div>
                      <span
                        style={{ fontFamily: "var(--tds-font-mono)" }}
                        className="tds-tabular text-[11px] text-[var(--tds-ink-muted)]"
                      >
                        {n.time}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--tds-ink-secondary)]">
                      {n.body[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSend}
              className="space-y-2 border-t border-[var(--tds-stroke)] pt-3"
            >
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isZh
                    ? "向现场小程序端发送调度说明…"
                    : "Send dispatch instructions to field Mini-Program…"
                }
                style={{
                  backgroundColor: "var(--tds-bg-container)",
                  color: "var(--tds-ink)",
                  borderColor: "var(--tds-border)",
                  borderRadius: "var(--tds-radius-sm)",
                }}
                className="tds-ctrl tds-focus w-full border p-2.5 text-xs placeholder:text-[var(--tds-ink-muted)]"
              />
              <div className="flex justify-end">
                <TdsButton variant="base" size="sm" type="submit">
                  <Send size={12} />
                  <span>{isZh ? "发送协同消息" : "Send Note"}</span>
                </TdsButton>
              </div>
            </form>
          </TdsCard>
        </div>
      </main>
    </div>
  );
}
