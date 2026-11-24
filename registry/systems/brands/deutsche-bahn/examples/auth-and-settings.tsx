import {
  Accessibility,
  BellRing,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import * as React from "react";
import {
  DbxButton,
  DbxCard,
  DbxDelayBadge,
  DbxHeader,
  DbxPlatformBadge,
  DbxSwitch,
  DbxTextField,
  DbxTrainClassPill,
} from "../primitives";

const AZTEC_GRID = [
  1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1,
  0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1,
];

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
  const [activeRef, setActiveRef] = React.useState("ER-884210");
  const [cardTier, setCardTier] = React.useState<"bc25" | "bc50" | "bc100">("bc50");
  const [transferBuffer, setTransferBuffer] = React.useState<10 | 15 | 20>(15);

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

    const cleaned = bookingCode.trim().toUpperCase();
    if (!/^ER-\d{6}$/.test(cleaned)) {
      setCodeErr(
        isZh
          ? "订单号格式无效：请输入 ER- 加六位数字（如 ER-884210）。"
          : "Invalid booking code: enter ER- followed by 6 digits (e.g. ER-884210)."
      );
      hasErr = true;
    } else {
      setCodeErr(null);
    }

    if (hasErr) return;

    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setActiveRef(cleaned);
    }, 520);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dbx-bg-canvas)",
        color: "var(--dbx-ink)",
        fontFamily: "var(--dbx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <DbxHeader locale={locale} activeNav="bahncard" />

      <div className="mx-auto grid max-w-6xl items-start gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Left: Digital Mobile Rail Ticket Card + Ticket Import Form */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          {/* Authentic Digital ICE Ticket Wallet Pass */}
          <DbxCard pulseBar className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="font-mono text-[10.5px] font-bold tracking-[0.08em] text-[var(--dbx-pulse-ink)] uppercase">
                  ONLINETICKET · {activeRef}
                </div>
                <div
                  style={{ fontFamily: "var(--dbx-font-display)" }}
                  className="text-base font-extrabold text-[var(--dbx-ink)]"
                >
                  Frankfurt Hbf → München Hbf
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <DbxTrainClassPill trainClass="ICE" number="594" />
                  <DbxPlatformBadge platform="Gl. 7" />
                  <DbxDelayBadge delayMin={4} locale={locale} />
                </div>
              </div>

              {/* Geometric Aztec-style Mobile Ticket Matrix */}
              <div
                style={{
                  backgroundColor: "#ffffff",
                  borderColor: "var(--dbx-border-strong)",
                  borderRadius: "var(--dbx-radius-sm)",
                }}
                className="grid shrink-0 grid-cols-7 gap-0.5 border p-1.5"
                aria-label={isZh ? "电子车票核验码" : "Digital ticket verification matrix"}
              >
                {AZTEC_GRID.map((bit, i) => (
                  <span
                    key={i}
                    style={{ backgroundColor: bit ? "#282d37" : "transparent" }}
                    className="h-2 w-2"
                  />
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-dashed border-[var(--dbx-border-strong)] pt-3.5 font-mono text-xs">
              <div>
                <div className="text-[10px] text-[var(--dbx-ink-muted)]">
                  {isZh ? "车厢 / 座席" : "COACH / SEAT"}
                </div>
                <div className="font-bold text-[var(--dbx-ink)]">Wg. 7 · Pl. 42</div>
              </div>
              <div>
                <div className="text-[10px] text-[var(--dbx-ink-muted)]">
                  {isZh ? "车厢分区" : "ZONE"}
                </div>
                <div className="font-bold text-[var(--dbx-ink)]">Ruhebereich</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-[var(--dbx-ink-muted)]">
                  {isZh ? "状态" : "STATUS"}
                </div>
                <div className="font-bold text-[var(--dbx-ontime-ink)]">
                  {isZh ? "可检票" : "VALID"}
                </div>
              </div>
            </div>
          </DbxCard>

          {/* Booking Reference Import & Validation Form */}
          <DbxCard className="space-y-4 p-5">
            <div>
              <h1
                style={{ fontFamily: "var(--dbx-font-display)" }}
                className="text-base font-extrabold text-[var(--dbx-ink)]"
              >
                {isZh ? "导入新电子车票与订单核验" : "Import Ticket & Verify Booking"}
              </h1>
              <p className="text-xs text-[var(--dbx-ink-muted)]">
                {isZh
                  ? "绑定后自动同步股道变更与晚点替代方案"
                  : "Sync live platform & delay alerts"}
              </p>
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
                    ? "留空提交可验证脉搏红字段级与表单级告警提示"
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
                    : "Ticket verification failed. Correct the highlighted fields above."}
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
                      ? "同步电子车票至票夹"
                      : "Sync Ticket to Wallet"}
                </span>
              </DbxButton>

              {!emailErr &&
              !codeErr &&
              bookingCode &&
              activeRef === bookingCode.trim().toUpperCase() ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--dbx-ontime-soft)",
                    color: "var(--dbx-ontime-ink)",
                    borderRadius: "var(--dbx-radius-sm)",
                  }}
                  className="flex items-center gap-2 px-3 py-2 text-xs font-bold"
                >
                  <CheckCircle2 size={15} />
                  <span>
                    {isZh
                      ? `订单 ${activeRef} 已同步至上方电子票夹。`
                      : `Booking ${activeRef} synced to wallet.`}
                  </span>
                </div>
              ) : null}
            </form>
          </DbxCard>
        </div>

        {/* Right: BahnCard Tier Selector + Mobility & Wayfinding Preferences */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          {/* Interactive BahnCard Pass */}
          <DbxCard className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CreditCard size={16} className="text-[var(--dbx-pulse-ink)]" />
                <h2
                  style={{ fontFamily: "var(--dbx-font-display)" }}
                  className="text-base font-extrabold text-[var(--dbx-ink)]"
                >
                  {isZh ? "BahnCard 常旅客通票管理" : "BahnCard Membership & Discounts"}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[var(--dbx-ontime-ink)]">
                <ShieldCheck size={13} />
                {isZh ? "有效期至 12/2027" : "VALID THRU 12/2027"}
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              {(
                [
                  {
                    id: "bc25" as const,
                    title: "BahnCard 25",
                    perk: isZh ? "全票种 25% 折扣" : "25% off all fares",
                    fee: "€62.90/yr",
                  },
                  {
                    id: "bc50" as const,
                    title: "BahnCard 50",
                    perk: isZh ? "Flex 50% · Spar 25%" : "50% Flex · 25% Spar",
                    fee: "€244/yr",
                  },
                  {
                    id: "bc100" as const,
                    title: "BahnCard 100",
                    perk: isZh ? "全德铁路无限畅行" : "Unlimited national rail",
                    fee: "€4,550/yr",
                  },
                ] as const
              ).map((tier) => {
                const active = cardTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setCardTier(tier.id)}
                    style={{
                      backgroundColor: active ? "var(--dbx-bg-hero)" : "var(--dbx-bg-elevated)",
                      color: active ? "var(--dbx-hero-ink)" : "var(--dbx-ink)",
                      borderColor: active ? "var(--dbx-pulse-bar)" : "var(--dbx-border)",
                      borderRadius: "var(--dbx-radius-sm)",
                    }}
                    className="dbx-motion cursor-pointer space-y-1 border border-t-[3px] p-3.5 text-left"
                  >
                    <div className="text-xs font-extrabold">{tier.title}</div>
                    <div className="text-[11px] opacity-80">{tier.perk}</div>
                    <div className="dbx-tabular pt-1 font-mono text-xs font-bold">{tier.fee}</div>
                  </button>
                );
              })}
            </div>
          </DbxCard>

          {/* Passenger Wayfinding, Delay Alerts & Mobilitätsservice */}
          <DbxCard className="space-y-4 p-5">
            <div>
              <h2
                style={{ fontFamily: "var(--dbx-font-display)" }}
                className="text-base font-extrabold text-[var(--dbx-ink)]"
              >
                {isZh
                  ? "旅途提醒与无障碍换乘（Mobilitätsservice）"
                  : "Journey Alerts & Mobilitätsservice Accessibility"}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--dbx-ink-muted)]">
                {isZh
                  ? "设置将同步应用于实时出发大屏、Wagenreihung 选座及联程中转缓冲计算。"
                  : "Applied automatically across departure boards, Wagenreihung guidance, and transfer margins."}
              </p>
            </div>

            <div className="space-y-2.5">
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
                  zhDesc: "发车站台变动时在电子票页以删除线与脉搏红高亮新股道",
                  enDesc: "Highlights changed tracks with strike-through and Pulse Red badge",
                },
                {
                  key: "stepFreeOnly" as const,
                  icon: Accessibility,
                  zhTitle: "优先无障碍电梯换乘路径",
                  enTitle: "Step-Free Elevator Transfers Only",
                  zhDesc: "自动预约登车无障碍斜坡并避开无电梯站台",
                  enDesc: "Pre-books boarding ramps and prioritizes elevator-equipped tracks",
                },
                {
                  key: "quietCarriage" as const,
                  icon: Ticket,
                  zhTitle: "默认首选静音工作车厢 (Ruhebereich)",
                  enTitle: "Prefer Quiet Zone Carriage (Ruhebereich)",
                  zhDesc: "预订 ICE 列车座位时优先分配 A/F 区静音车厢靠窗席",
                  enDesc: "Prioritizes window seats inside quiet-zone ICE carriages",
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

            {/* Minimum Transfer Margin Control */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--dbx-border)] pt-3.5 text-xs">
              <div>
                <div className="font-bold text-[var(--dbx-ink)]">
                  {isZh ? "最短中转换乘缓冲时间" : "Minimum Transfer Buffer"}
                </div>
                <div className="text-[var(--dbx-ink-muted)]">
                  {isZh
                    ? "适合携带大件行李或家庭同行乘客"
                    : "Helpful when travelling with luggage or mobility assistance"}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {([10, 15, 20] as const).map((min) => (
                  <button
                    key={min}
                    type="button"
                    onClick={() => setTransferBuffer(min)}
                    style={{
                      backgroundColor:
                        transferBuffer === min
                          ? "var(--dbx-platform-bg)"
                          : "var(--dbx-bg-elevated)",
                      color:
                        transferBuffer === min
                          ? "var(--dbx-platform-fg)"
                          : "var(--dbx-ink-secondary)",
                      borderColor:
                        transferBuffer === min ? "var(--dbx-platform-bg)" : "var(--dbx-border)",
                      borderRadius: "var(--dbx-radius-sm)",
                    }}
                    className="dbx-tabular dbx-motion cursor-pointer border px-3 py-1 font-mono text-xs font-bold"
                  >
                    {min} min
                  </button>
                ))}
              </div>
            </div>
          </DbxCard>
        </div>
      </div>
    </div>
  );
}
