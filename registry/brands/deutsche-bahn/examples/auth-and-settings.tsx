import * as React from "react";
import { Accessibility, BellRing, CheckCircle2, Ticket } from "lucide-react";
import { DbxButton, DbxCard, DbxSwitch, DbxTextField, EuroRailMark } from "../primitives";

export default function DeutscheBahnAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("anna.weber@eurorail-pass.de");
  const [bookingCode, setBookingCode] = React.useState("");
  const [emailErr, setEmailErr] = React.useState<string | null>(null);
  const [codeErr, setCodeErr] = React.useState<string | null>(null);
  const [verifying, setVerifying] = React.useState(false);
  const [loadedTicket, setLoadedTicket] = React.useState(false);

  const [prefs, setPrefs] = React.useState({
    delayPush: true,
    platformSwapAlert: true,
    stepFreeOnly: false,
    quietCarriage: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailErr(
        isZh ? "请输入有效的乘客电子邮箱地址。" : "Enter a valid passenger account email."
      );
      hasErr = true;
    } else {
      setEmailErr(null);
    }

    if (!/^ER-\d{6}$/.test(bookingCode.trim().toUpperCase())) {
      setCodeErr(
        isZh
          ? "订单号格式无效：请输入 ER- 加六位数字（如 ER-884210）。"
          : "Invalid booking code: enter ER- followed by 6 digits (e.g. ER-884210)."
      );
      hasErr = true;
    } else {
      setCodeErr(null);
    }

    if (hasErr) {
      setLoadedTicket(false);
      return;
    }

    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setLoadedTicket(true);
    }, 520);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dbx-bg-canvas)",
        color: "var(--dbx-ink)",
        fontFamily: "var(--dbx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6"
    >
      <div className="mx-auto grid max-w-5xl items-start gap-6 lg:grid-cols-12">
        {/* Left: Ticket & RailCard Verification */}
        <DbxCard pulseBar className="space-y-5 p-5 lg:col-span-5">
          <div className="flex items-center gap-3">
            <EuroRailMark className="h-7 w-7" />
            <div>
              <h1 className="text-base font-extrabold text-[var(--dbx-ink)]">
                {isZh ? "电子车票与通票导入" : "Import Ticket & RailCard"}
              </h1>
              <p className="text-xs text-[var(--dbx-ink-muted)]">
                {isZh ? "绑定后同步实时股道变更提醒" : "Sync live platform & delay notices"}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <DbxTextField
              id="dbx-passenger-email"
              type="email"
              label={isZh ? "乘客账号邮箱" : "Passenger Account Email"}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailErr) setEmailErr(null);
              }}
              error={emailErr}
            />

            <DbxTextField
              id="dbx-booking-code"
              label={isZh ? "6 位铁路订单号" : "Rail Booking Reference"}
              value={bookingCode}
              onChange={(e) => {
                setBookingCode(e.target.value.toUpperCase());
                if (codeErr) setCodeErr(null);
              }}
              placeholder="ER-884210"
              error={codeErr}
              hint={
                isZh
                  ? "留空提交可测试脉搏红字段级与表单级告警提示"
                  : "Submit blank to verify Pulse Red field and form alerts"
              }
            />

            {emailErr || codeErr ? (
              <div
                role="alert"
                style={{
                  backgroundColor: "var(--dbx-delay-soft)",
                  borderColor: "var(--dbx-border-error)",
                  borderRadius: "var(--dbx-radius-sm)",
                  color: "var(--dbx-pulse-ink)",
                }}
                className="border px-3 py-2 text-xs font-bold"
              >
                {isZh
                  ? "电子车票核验失败，请修正上方标红信息。"
                  : "Ticket verification failed. Please correct the highlighted fields above."}
              </div>
            ) : null}

            <DbxButton type="submit" variant="primary" loading={verifying} className="w-full">
              <Ticket size={15} />
              <span>
                {verifying
                  ? isZh
                    ? "正在核验车票信息…"
                    : "Retrieving Ticket…"
                  : isZh
                    ? "导入电子车票并开启提醒"
                    : "Import Ticket & Enable Alerts"}
              </span>
            </DbxButton>

            {loadedTicket ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--dbx-ontime-soft)",
                  color: "var(--dbx-ontime-ink)",
                  borderRadius: "var(--dbx-radius-sm)",
                }}
                className="flex items-center gap-2 px-3 py-2.5 text-xs font-bold"
              >
                <CheckCircle2 size={15} />
                <span>
                  {isZh
                    ? `订单 ${bookingCode} 已同步：ICE 594 · 7 号车厢 42 座。`
                    : `Booking ${bookingCode} synced: ICE 594 · Coach 7, Seat 42.`}
                </span>
              </div>
            ) : null}
          </form>
        </DbxCard>

        {/* Right: Passenger Wayfinding & Accessibility Settings */}
        <DbxCard className="space-y-4 p-5 lg:col-span-7">
          <div>
            <h2 className="text-base font-extrabold text-[var(--dbx-ink)]">
              {isZh ? "旅途导视提醒与无障碍偏好" : "Journey Alerts & Accessibility Preferences"}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--dbx-ink-muted)]">
              {isZh
                ? "所有联程检索与站台推送将自动应用以下个人偏好。"
                : "Applied automatically across departure boards and connection routing."}
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                key: "delayPush" as const,
                icon: BellRing,
                zhTitle: "晚点超过 5 分钟即时推送",
                enTitle: "Push Alert on Delays Over 5 Minutes",
                zhDesc: "同步推荐替代换乘车次与最新到达时间",
                enDesc: "Includes instant alternative connection suggestions",
              },
              {
                key: "platformSwapAlert" as const,
                icon: BellRing,
                zhTitle: "临时变更停靠股道 (Gl.) 强提醒",
                enTitle: "High-Priority Platform (Gl.) Reassignment Notice",
                zhDesc: "当发车站台变动时在车票页高亮脉搏红股道徽章",
                enDesc: "Highlights changed track numbers in Pulse Red on your ticket",
              },
              {
                key: "stepFreeOnly" as const,
                icon: Accessibility,
                zhTitle: "优先无障碍电梯换乘路径",
                enTitle: "Step-Free Elevator Transfers Only",
                zhDesc: "自动延长中转换乘缓冲时间并避开无电梯站台",
                enDesc: "Extends transfer margins and prioritizes elevator-equipped platforms",
              },
              {
                key: "quietCarriage" as const,
                icon: Ticket,
                zhTitle: "默认首选静音工作车厢 (Ruhebereich)",
                enTitle: "Prefer Quiet Zone Carriage (Ruhebereich)",
                zhDesc: "预订 ICE 列车座位时优先分配静音区靠窗座席",
                enDesc: "Prioritizes window seats inside quiet-zone ICE coaches",
              },
            ].map((row) => (
              <div
                key={row.key}
                style={{
                  backgroundColor: "var(--dbx-bg-elevated)",
                  borderColor: "var(--dbx-border)",
                  borderRadius: "var(--dbx-radius-sm)",
                }}
                className="flex items-center justify-between gap-4 border p-3.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--dbx-ink)]">
                    <row.icon size={14} className="text-[var(--dbx-pulse-ink)]" />
                    <span>{isZh ? row.zhTitle : row.enTitle}</span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--dbx-ink-muted)]">
                    {isZh ? row.zhDesc : row.enDesc}
                  </p>
                </div>
                <DbxSwitch
                  checked={prefs[row.key]}
                  onChange={(next) => setPrefs((prev) => ({ ...prev, [row.key]: next }))}
                  label={isZh ? row.zhTitle : row.enTitle}
                />
              </div>
            ))}
          </div>
        </DbxCard>
      </div>
    </div>
  );
}
