import {
  Check,
  KeyRound,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
  Terminal,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  BbgBadge,
  BbgButton,
  BbgIcon,
  BbgInput,
  BbgPanel,
  BbgTabs,
  BbgToggle,
  QuantWireMark,
  type BbgLocale,
} from "../primitives";

interface SeatFormErrors {
  email?: string;
  seatId?: string;
  token?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SEAT_ID_RE = /^QW-[A-Z0-9-]{4,}$/i;

export default function BloombergQuantAuthAndSettings({ locale = "zh" }: { locale?: BbgLocale }) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("desk.lead@quantwire.io");
  const [seatId, setSeatId] = React.useState("QW-NY4-073");
  const [token, setToken] = React.useState("");
  const [errors, setErrors] = React.useState<SeatFormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [authenticated, setAuthenticated] = React.useState(false);

  // Trading Floor Preferences
  const [precision, setPrecision] = React.useState<"2" | "4">("4");
  const [convention, setConvention] = React.useState<"us" | "apac">("us");
  const [fatFingerGuard, setFatFingerGuard] = React.useState(true);
  const [killSwitchDisconnect, setKillSwitchDisconnect] = React.useState(true);
  const [audioAlerts, setAudioAlerts] = React.useState(false);

  const validate = (): SeatFormErrors => {
    const next: SeatFormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的机构邮箱（例如 trader@quantwire.io）。"
        : "ENTER A VALID INSTITUTIONAL EMAIL (E.G. TRADER@QUANTWIRE.IO).";
    }
    if (!SEAT_ID_RE.test(seatId.trim())) {
      next.seatId = isZh
        ? "终端席位号须以 QW- 开头并包含至少 4 位字符（如 QW-NY4-073）。"
        : "SEAT ID MUST START WITH QW- FOLLOWED BY AT LEAST 4 CHARS (E.G. QW-NY4-073).";
    }
    if (token.trim().length < 6) {
      next.token = isZh
        ? "请输入至少 6 位 B-Unit 动态硬件令牌口令。"
        : "ENTER AT LEAST 6 CHARACTERS FOR YOUR HARDWARE TOKEN PIN.";
    }
    return next;
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setAuthenticated(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setAuthenticated(true);
    }, 300);
  };

  const fillDemoSeat = () => {
    setEmail("desk.lead@quantwire.io");
    setSeatId("QW-NY4-073");
    setToken("884219");
    setErrors({});
  };

  return (
    <div className="bbg-root min-h-full w-full overflow-x-hidden p-3 sm:p-5">
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Header */}
        <header
          style={{
            backgroundColor: "var(--bbg-bg-panel)",
            borderColor: "var(--bbg-rule-strong)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <QuantWireMark className="h-6 w-6 shrink-0" />
            <div className="bbg-mono flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.08em] uppercase">
              <span>{isZh ? "终端席位鉴权与工作站偏好" : "SEAT AUTH & WORKSTATION PREFS"}</span>
              <BbgBadge tone="amber">B-UNIT / PREF &lt;GO&gt;</BbgBadge>
            </div>
          </div>
          <BbgBadge tone={authenticated ? "bid" : "muted"}>
            <BbgIcon icon={authenticated ? ShieldCheck : Lock} size="xs" />
            <span>
              {authenticated
                ? isZh
                  ? "席位已激活"
                  : "SEAT UNLOCKED"
                : isZh
                  ? "等待硬件令牌校验"
                  : "AWAITING TOKEN"}
            </span>
          </BbgBadge>
        </header>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Hardware Seat Authentication Form */}
          <BbgPanel
            code="AUTH 01"
            title={isZh ? "量脉终端硬件令牌登录" : "QUANTWIRE B-UNIT SEAT SIGN-IN"}
            accentHeader
            className="lg:col-span-6"
          >
            <form onSubmit={handleAuth} noValidate className="space-y-3">
              <BbgInput
                label={isZh ? "机构电子邮箱 INSTITUTIONAL EMAIL" : "INSTITUTIONAL EMAIL"}
                prefixCode="MAIL"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />

              <BbgInput
                label={isZh ? "终端席位编号 SEAT ID" : "TERMINAL SEAT ID"}
                prefixCode="SEAT"
                value={seatId}
                onChange={(e) => setSeatId(e.target.value)}
                error={errors.seatId}
                hint={
                  isZh
                    ? "格式：QW-区域-编号（如 QW-NY4-073）"
                    : "FORMAT: QW-REGION-NUM (E.G. QW-NY4-073)"
                }
              />

              <BbgInput
                label={isZh ? "动态硬件令牌 PIN (6+ CHARS)" : "HARDWARE TOKEN PIN (6+ CHARS)"}
                prefixCode="PIN"
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                error={errors.token}
                placeholder={isZh ? "输入 6 位动态口令..." : "Enter 6-digit B-Unit code..."}
              />

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <BbgButton type="submit" variant="go" loading={submitting}>
                  <BbgIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "核验席位并登录 <GO>" : "AUTHENTICATE SEAT <GO>"}</span>
                </BbgButton>
                <BbgButton variant="outline" onClick={fillDemoSeat}>
                  <span>{isZh ? "填入演示令牌" : "FILL DEMO TOKEN"}</span>
                </BbgButton>
                {authenticated ? (
                  <BbgButton
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setAuthenticated(false);
                      setToken("");
                    }}
                  >
                    {isZh ? "锁定席位" : "LOCK"}
                  </BbgButton>
                ) : null}
              </div>

              {authenticated ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--bbg-bid-soft)",
                    borderColor: "var(--bbg-bid)",
                  }}
                  className="bbg-mono flex items-start gap-2 border p-2.5 text-[11px] text-[var(--bbg-bid-text)]"
                >
                  <BbgIcon icon={UserCheck} size="sm" className="mt-0.5" />
                  <div>
                    <div className="font-bold">
                      {isZh
                        ? `席位 ${seatId.toUpperCase()} 核验通过 · DMA 下单权限已解锁`
                        : `SEAT ${seatId.toUpperCase()} VERIFIED · DMA ROUTING ENABLED`}
                    </div>
                    <div className="mt-0.5 text-[10px] opacity-90">{email}</div>
                  </div>
                </div>
              ) : null}
            </form>
          </BbgPanel>

          {/* Right: Desk Display Preferences & Live License Card */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <BbgPanel
              code="PREF 02"
              title={isZh ? "交易台盘面与风控参数" : "DESK TELEMETRY & RISK PREFERENCES"}
              rightSlot={<BbgIcon icon={SlidersHorizontal} size="sm" />}
            >
              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <div className="bbg-mono mb-1.5 text-[10px] font-bold uppercase text-[var(--bbg-ink-muted)]">
                      {isZh ? "报价小数精度" : "QUOTE PRECISION"}
                    </div>
                    <BbgTabs
                      value={precision}
                      onChange={setPrecision}
                      items={[
                        { id: "2", label: "0.01 (2DP)" },
                        { id: "4", label: "0.0001 (4DP)" },
                      ]}
                    />
                  </div>

                  <div>
                    <div className="bbg-mono mb-1.5 text-[10px] font-bold uppercase text-[var(--bbg-ink-muted)]">
                      {isZh ? "涨跌色系惯例" : "DELTA COLOR SCHEME"}
                    </div>
                    <BbgTabs
                      value={convention}
                      onChange={setConvention}
                      items={[
                        { id: "us", label: isZh ? "美盘绿涨" : "US GREEN-UP" },
                        { id: "apac", label: isZh ? "亚太红涨" : "APAC RED-UP" },
                      ]}
                    />
                  </div>
                </div>

                <BbgToggle
                  checked={fatFingerGuard}
                  onChange={setFatFingerGuard}
                  label={isZh ? "胖手指限价偏离拦截 (±2.5%)" : "Fat-Finger Price Collar (±2.5%)"}
                  description={
                    isZh
                      ? "下单价格偏离盘口中间价超限时自动阻断路由"
                      : "Blocks DMA execution when limit deviates beyond collar"
                  }
                />

                <BbgToggle
                  checked={killSwitchDisconnect}
                  onChange={setKillSwitchDisconnect}
                  label={
                    isZh
                      ? "断线自动撤单保护 (Cancel-on-Disconnect)"
                      : "Cancel-on-Disconnect Kill Switch"
                  }
                  description={
                    isZh
                      ? "心跳中断超过 500ms 即刻撤销全部未成交挂单"
                      : "Cancels all resting orders if heartbeat lapses > 500ms"
                  }
                />

                <BbgToggle
                  checked={audioAlerts}
                  onChange={setAudioAlerts}
                  label={isZh ? "闪讯与熔断声音告警" : "Audible Wire & Collar Chime"}
                />
              </div>
            </BbgPanel>

            {/* Live Seat Telemetry License Plate */}
            <BbgPanel
              code="LIC 03"
              title={isZh ? "实时席位配置快照" : "LIVE SEAT PROFILE SNAPSHOT"}
            >
              <div
                style={{
                  backgroundColor: "var(--bbg-bg-cmd)",
                  borderColor: "var(--bbg-rule-strong)",
                }}
                className="bbg-mono space-y-2 border p-3 text-[11px]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--bbg-rule)] pb-2">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[var(--bbg-amber-text)]">
                    <BbgIcon icon={Terminal} size="xs" />
                    <span>{seatId.trim().toUpperCase() || "QW-UNASSIGNED"}</span>
                  </span>
                  <BbgBadge tone={authenticated ? "bid" : "amber"}>
                    {authenticated ? "VERIFIED" : "STANDBY"}
                  </BbgBadge>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div>
                    <span className="block text-[var(--bbg-ink-muted)]">
                      {isZh ? "报价格式示例" : "SAMPLE QUOTE"}
                    </span>
                    <strong className="text-[var(--bbg-ink)]">
                      US10Y {precision === "4" ? "4.2860%" : "4.29%"}
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[var(--bbg-ink-muted)]">
                      {isZh ? "上涨标识色" : "UPTICK COLOR"}
                    </span>
                    <strong
                      className={
                        convention === "us"
                          ? "text-[var(--bbg-bid-text)]"
                          : "text-[var(--bbg-ask-text)]"
                      }
                    >
                      {convention === "us" ? "+0.48% EMERALD" : "+0.48% CRIMSON"}
                    </strong>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-[var(--bbg-ink-secondary)]">
                  <span className="inline-flex items-center gap-1">
                    <BbgIcon icon={Check} size="xs" className="text-[var(--bbg-bid-text)]" />
                    <span>COLLAR: {fatFingerGuard ? "ACTIVE" : "OFF"}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BbgIcon icon={Check} size="xs" className="text-[var(--bbg-bid-text)]" />
                    <span>COD: {killSwitchDisconnect ? "ARMED" : "OFF"}</span>
                  </span>
                </div>
              </div>
            </BbgPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
