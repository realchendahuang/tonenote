import { Bell, Box, CheckCircle2, KeyRound, Lock, MapPin, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  HelvetiaParcelMark,
  SWP_LOCKERS,
  SwpBadge,
  SwpButton,
  SwpCard,
  SwpIcon,
  SwpNotice,
  SwpSwitch,
  SwpTextField,
} from "../primitives";

export default function SwissPostAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  // Account Sign-In Form with Validation
  const [email, setEmail] = React.useState("lukas.meyer@helvetia-studio.ch");
  const [postalCode, setPostalCode] = React.useState("CH-8001");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [postalError, setPostalError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Preferred 24/7 Locker & Delivery Preferences
  const [preferredLocker, setPreferredLocker] = React.useState(SWP_LOCKERS[0].id);
  const [prefs, setPrefs] = React.useState({
    smsLockerCode: true,
    customsPrepayAlert: true,
    ecoElectricPriority: true,
    neighborDrop: false,
  });

  const togglePref = (key: keyof typeof prefs) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError(
        isZh
          ? "请输入有效的收件通知邮箱（例：name@domain.ch）。"
          : "Enter a valid notification email (e.g. name@domain.ch)."
      );
      valid = false;
    } else {
      setEmailError(null);
    }

    if (!/^CH-\d{4}$/.test(postalCode.trim())) {
      setPostalError(
        isZh
          ? "请输入标准瑞士 4 位邮编格式（例：CH-8001 或 CH-3011）。"
          : "Enter a valid Swiss 4-digit postal code (e.g. CH-8001 or CH-3011)."
      );
      valid = false;
    } else {
      setPostalError(null);
    }

    if (!valid) return;

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSignedIn(true);
    }, 360);
  };

  const prefItems: {
    key: keyof typeof prefs;
    title: { zh: string; en: string };
    desc: { zh: string; en: string };
  }[] = [
    {
      key: "smsLockerCode",
      title: { zh: "自提柜入柜即时短信取件码", en: "Instant MyBox Locker QR & SMS" },
      desc: {
        zh: "包裹存入 MyBox 24/7 后 10 秒内推送开柜码",
        en: "Pushes locker pickup PIN within 10 seconds of deposit",
      },
    },
    {
      key: "customsPrepayAlert",
      title: { zh: "8.1% 进口清关预缴提醒", en: "8.1% Swiss Customs Prepay Alerts" },
      desc: {
        zh: "跨境件抵达 Basel SBB 口岸前自动推送电子关税账单",
        en: "Sends digital CHF duty invoice before Basel SBB border arrival",
      },
    },
    {
      key: "ecoElectricPriority",
      title: { zh: "电动邮车低碳班次优先", en: "Electric Fleet Low-Carbon Priority" },
      desc: {
        zh: "优先并入城市零排放电动派送车波次",
        en: "Prioritizes zero-emission electric urban delivery waves",
      },
    },
    {
      key: "neighborDrop",
      title: { zh: "允许同楼宇邻里代收", en: "Authorize Building Neighbor Drop" },
      desc: {
        zh: "本人不在家时允许投递至登记门牌内的受信邻居",
        en: "Permits drop-off with verified neighbors in your building",
      },
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--swp-bg-canvas)",
        color: "var(--swp-ink)",
        fontFamily: "var(--swp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-12">
        {/* Left: Validated Helvetia Parcel Account Login */}
        <section className="min-w-0 space-y-5 lg:col-span-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <HelvetiaParcelMark className="h-8 w-8" />
              <SwpBadge tone="yellow">HELVETIA ID</SwpBadge>
            </div>
            <h1 className="text-2xl font-black tracking-[-0.02em]">
              {isZh ? "速递账户验证与地址绑定" : "Helvetia Parcel Account Sign-In"}
            </h1>
            <p
              style={{ color: "var(--swp-ink-secondary)" }}
              className="text-xs leading-relaxed sm:text-sm"
            >
              {isZh
                ? "登录后可一键管理全境 24/7 自提柜默认站点、查看跨境报关电子发票并接收实时派送提醒。"
                : "Sign in to bind your default 24/7 MyBox locker, pay CHF customs invoices online, and sync live delivery alerts."}
            </p>
          </div>

          <SwpCard accentTop elevated className="space-y-5 p-5 sm:p-6">
            {signedIn ? (
              <div className="swp-scan-slide space-y-4">
                <SwpNotice
                  tone="success"
                  title={isZh ? "瑞士速递账户已验证登录" : "Helvetia Parcel Session Verified"}
                >
                  {isZh
                    ? `已连接收件邮箱 ${email}（主收件邮区 ${postalCode}）。`
                    : `Connected to ${email} for primary postal district ${postalCode}.`}
                </SwpNotice>
                <SwpButton variant="outline" onClick={() => setSignedIn(false)} className="w-full">
                  <SwpIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "切换账户或重新校验" : "Switch Account"}</span>
                </SwpButton>
              </div>
            ) : (
              <form onSubmit={handleLogin} noValidate className="space-y-4">
                <SwpTextField
                  id="swp-auth-email"
                  type="email"
                  label={isZh ? "收件通知邮箱" : "Notification Email"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder="name@domain.ch"
                  error={emailError}
                  hint={
                    isZh
                      ? "用于接收电子清关单与自提柜开柜码"
                      : "Receives digital customs receipts & MyBox codes"
                  }
                />

                <SwpTextField
                  id="swp-auth-postal"
                  label={isZh ? "瑞士默认收件邮编 (CH-PLZ)" : "Default Swiss Postal Code (CH-PLZ)"}
                  value={postalCode}
                  onChange={(e) => {
                    setPostalCode(e.target.value.toUpperCase());
                    if (postalError) setPostalError(null);
                  }}
                  placeholder="CH-8001"
                  error={postalError}
                  hint={
                    isZh
                      ? "格式：CH- 加 4 位瑞士邮政编码（如 CH-8001、CH-3011）"
                      : "Format: CH- followed by 4 digits (e.g. CH-8001, CH-3011)"
                  }
                />

                <SwpButton type="submit" variant="yellow" loading={loading} className="w-full">
                  <SwpIcon icon={Lock} size="xs" />
                  <span>
                    {loading
                      ? isZh
                        ? "正在验证瑞士邮编与账户…"
                        : "Verifying postal account…"
                      : isZh
                        ? "验证并登录速递账户"
                        : "Verify & Sign In"}
                  </span>
                </SwpButton>
              </form>
            )}
          </SwpCard>
        </section>

        {/* Right: Default MyBox Locker & Delivery Preferences */}
        <section className="min-w-0 space-y-5 lg:col-span-7">
          <SwpCard className="space-y-4 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <SwpIcon icon={Box} size="md" />
                <h2 className="text-base font-black">
                  {isZh ? "默认 24/7 自提柜收件点" : "Preferred 24/7 MyBox Locker"}
                </h2>
              </div>
              <SwpBadge tone="yellow">DEFAULT PIN</SwpBadge>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {SWP_LOCKERS.map((site) => {
                const active = site.id === preferredLocker;
                return (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => setPreferredLocker(site.id)}
                    style={{
                      backgroundColor: active ? "var(--swp-yellow)" : "var(--swp-bg-subtle)",
                      color: active ? "var(--swp-ink-on-yellow)" : "var(--swp-ink)",
                      borderColor: active ? "#050505" : "var(--swp-border)",
                      borderRadius: "var(--swp-radius-sm)",
                    }}
                    className="swp-snap flex min-w-0 cursor-pointer flex-col gap-1 border-2 p-3.5 text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-black">{site.code}</span>
                      {active ? (
                        <span className="rounded-[2px] bg-[#050505] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#ffcc00]">
                          ACTIVE
                        </span>
                      ) : null}
                    </div>
                    <div className="truncate text-xs font-extrabold">{site.station[locale]}</div>
                    <div
                      style={{
                        color: active ? "var(--swp-ink-on-yellow-sub)" : "var(--swp-ink-muted)",
                      }}
                      className="flex items-center gap-1 font-mono text-[11px] font-bold"
                    >
                      <MapPin size={11} />
                      <span>
                        {site.postal} · {site.city[locale]}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </SwpCard>

          <SwpCard className="space-y-4 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <SwpIcon icon={Bell} size="md" />
                <h2 className="text-base font-black">
                  {isZh ? "清关提醒与环保投递偏好" : "Customs Alerts & Delivery Preferences"}
                </h2>
              </div>
              <SwpBadge tone="success" dot>
                {isZh ? "即时同步" : "SYNCED"}
              </SwpBadge>
            </div>

            <div className="divide-y divide-[var(--swp-border-subtle)]">
              {prefItems.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold">{item.title[locale]}</div>
                    <div style={{ color: "var(--swp-ink-muted)" }} className="text-xs">
                      {item.desc[locale]}
                    </div>
                  </div>
                  <SwpSwitch
                    checked={prefs[item.key]}
                    onChange={() => togglePref(item.key)}
                    ariaLabel={item.title[locale]}
                  />
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--swp-bg-subtle)",
                borderColor: "var(--swp-border)",
                borderRadius: "var(--swp-radius-sm)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 border p-3.5 text-xs"
            >
              <span className="inline-flex items-center gap-1.5 font-bold">
                <SwpIcon icon={ShieldCheck} size="sm" className="text-[var(--swp-success)]" />
                <span>
                  {isZh
                    ? "已认证主收件地址：Bahnhofstrasse 42, CH-8001 Zürich"
                    : "Verified Home: Bahnhofstrasse 42, CH-8001 Zürich"}
                </span>
              </span>
              <span
                style={{ color: "var(--swp-success-ink)" }}
                className="inline-flex items-center gap-1 font-mono font-extrabold"
              >
                <CheckCircle2 size={13} />
                <span>VERIFIED</span>
              </span>
            </div>
          </SwpCard>
        </section>
      </div>
    </div>
  );
}
