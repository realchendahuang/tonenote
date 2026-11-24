import { Anchor, CheckCircle2, KeyRound, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  NrtAdmiraltySeal,
  NrtBadge,
  NrtButton,
  NrtChartFrame,
  NrtIcon,
  NrtInput,
  NrtSwitch,
} from "../primitives";

type AuthLocale = "zh" | "en";

export default function MaritimeNauticalAuthAndSettings({
  locale = "zh",
}: {
  locale?: AuthLocale;
}) {
  const isZh = locale === "zh";
  const [certNo, setCertNo] = React.useState("");
  const [bridgeEmail, setBridgeEmail] = React.useState("");
  const [cipher, setCipher] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  const [datum, setDatum] = React.useState<"LAT" | "MLLW" | "WGS84">("LAT");
  const [showSectorArcs, setShowSectorArcs] = React.useState(true);
  const [metricSoundings, setMetricSoundings] = React.useState(true);
  const [saved, setSaved] = React.useState(false);

  const certValid = /^NHO-1842-[A-Z0-9]{2,6}$/i.test(certNo.trim());
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bridgeEmail.trim());
  const cipherValid = cipher.trim().length >= 8;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (certValid && emailValid && cipherValid) {
      setVerified(true);
    } else {
      setVerified(false);
    }
  };

  const fillDemo = () => {
    setCertNo("NHO-1842-M74");
    setBridgeEmail("master@northreach-hydro.example");
    setCipher("rhumb-248-fairway");
    setSubmitted(true);
    setVerified(true);
  };

  return (
    <div className="nrt-root nrt-rhumb-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="nrt-neatline flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <NrtAdmiraltySeal className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="nrt-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--nrt-navy-text)] uppercase">
                CHARTROOM ACCESS · HYDROGRAPHIC DATUM
              </div>
              <h1 className="nrt-serif text-lg font-bold text-[var(--nrt-ink)] sm:text-xl">
                {isZh ? "海图室船长凭照与基准面设定" : "Master Mariner Access & Datum Settings"}
              </h1>
            </div>
          </div>
          <NrtBadge tone={verified ? "kelp" : "signal"}>
            {verified
              ? isZh
                ? "凭照已核验"
                : "COMMISSION VERIFIED"
              : isZh
                ? "待校验登台"
                : "BRIDGE LOCKED"}
          </NrtBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <NrtChartFrame
            chartNo="OFFICER COMMISSION · NHO-1842"
            coords="BRIDGE CREDENTIALS"
            minuteCollar
            title={isZh ? "水文测绘官与船长凭照核验" : "Hydrographer & Master Sign-In"}
            className="lg:col-span-6"
          >
            <form onSubmit={handleVerify} noValidate className="space-y-4">
              <NrtInput
                label={isZh ? "海军部海图凭照号" : "Admiralty Certificate Code"}
                prefix="CERT"
                placeholder="NHO-1842-M74"
                value={certNo}
                onChange={(e) => {
                  setCertNo(e.target.value);
                  setVerified(false);
                }}
                error={
                  submitted && !certValid
                    ? isZh
                      ? "凭照号须匹配 NHO-1842-XXXX（例如 NHO-1842-M74）。"
                      : "Must match NHO-1842-XXXX (e.g. NHO-1842-M74)."
                    : undefined
                }
              />

              <NrtInput
                label={isZh ? "舰桥无线电信箱" : "Bridge Dispatch Email"}
                type="email"
                placeholder="master@northreach-hydro.example"
                value={bridgeEmail}
                onChange={(e) => {
                  setBridgeEmail(e.target.value);
                  setVerified(false);
                }}
                error={
                  submitted && !emailValid
                    ? isZh
                      ? "请输入有效的舰桥电邮地址。"
                      : "Enter a valid bridge email address."
                    : undefined
                }
              />

              <NrtInput
                label={isZh ? "海图柜密电口令" : "Chart Locker Passphrase"}
                type="password"
                placeholder="••••••••••••"
                value={cipher}
                onChange={(e) => {
                  setCipher(e.target.value);
                  setVerified(false);
                }}
                error={
                  submitted && !cipherValid
                    ? isZh
                      ? "密电口令长度不少于 8 位字符。"
                      : "Passphrase must be at least 8 characters."
                    : undefined
                }
              />

              {verified && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 border border-[var(--nrt-kelp)] bg-[var(--nrt-kelp-soft)] p-3 text-xs font-medium text-[var(--nrt-kelp-text)]"
                >
                  <NrtIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                  <span>
                    {isZh
                      ? "船长凭照核验成功：已解锁北岬水文局全部 1:12,500 近岸引航海图与每周航海通告。"
                      : "Commission verified: full Northreach 1:12,500 harbor folios and weekly Notices to Mariners unlocked."}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                <NrtButton type="submit" variant="navy">
                  <NrtIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "核验登台凭照" : "Verify Commission"}</span>
                </NrtButton>
                <NrtButton variant="chart" onClick={fillDemo}>
                  <span>{isZh ? "填入示范凭照" : "Fill Demo Credentials"}</span>
                </NrtButton>
              </div>
            </form>
          </NrtChartFrame>

          <NrtChartFrame
            chartNo="DATUM CALIBRATION · MERCATOR"
            coords={`DATUM ${datum}`}
            band="sandbank"
            minuteCollar
            title={isZh ? "深度基准面与航标显示偏好" : "Chart Datum & Buoyage Preferences"}
            className="lg:col-span-6"
          >
            <div className="space-y-5">
              <div>
                <div className="nrt-mono mb-2 text-[11px] font-semibold tracking-[0.1em] text-[var(--nrt-ink-secondary)] uppercase">
                  {isZh ? "海图垂直深度基准面" : "Vertical Depth Sounding Datum"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["LAT", "MLLW", "WGS84"] as const).map((item) => (
                    <NrtButton
                      key={item}
                      variant={datum === item ? "navy" : "chart"}
                      size="sm"
                      onClick={() => {
                        setDatum(item);
                        setSaved(false);
                      }}
                    >
                      {item}
                    </NrtButton>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-t border-[var(--nrt-border)] pt-4">
                <NrtSwitch
                  checked={metricSoundings}
                  onChange={(v) => {
                    setMetricSoundings(v);
                    setSaved(false);
                  }}
                  label={isZh ? "优先采用公制米水深" : "Metric Sounding Numerals (m)"}
                  description={
                    isZh
                      ? "关闭后自动切换为传统英制噚（Fathoms）与链距刻度。"
                      : "When off, converts soundings to traditional Admiralty fathoms and cables."
                  }
                />
                <NrtSwitch
                  checked={showSectorArcs}
                  onChange={(v) => {
                    setShowSectorArcs(v);
                    setSaved(false);
                  }}
                  label={isZh ? "突出灯塔朱红光弧扇区" : "Highlight Lighthouse Crimson Sectors"}
                  description={
                    isZh
                      ? "在海图上标注闪光周期代码（如 Fl(2) W 10s）与礁石警界线。"
                      : "Render flash characteristic codes and reef danger arcs on all coastal plates."
                  }
                />
              </div>

              {saved && (
                <div
                  role="status"
                  className="border border-[var(--nrt-brass)] bg-[var(--nrt-brass-soft)] p-3 text-xs font-medium text-[var(--nrt-brass-text)]"
                >
                  {isZh
                    ? `海图室校准已保存：基准面 ${datum} · ${metricSoundings ? "公制米" : "英制噚"}。`
                    : `Chartroom calibration saved: Datum ${datum} · ${metricSoundings ? "Metres" : "Fathoms"}.`}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--nrt-border)] pt-4">
                <span className="nrt-mono flex items-center gap-1.5 text-[11px] text-[var(--nrt-ink-muted)]">
                  <NrtIcon icon={SlidersHorizontal} size="xs" />
                  {isZh ? "液浮罗盘阻尼 · 320ms" : "BINNACLE DAMPING · 320ms"}
                </span>
                <NrtButton variant="navy" size="sm" onClick={() => setSaved(true)}>
                  <NrtIcon icon={Anchor} size="xs" />
                  <span>{isZh ? "归档基准设定" : "Save Datum Settings"}</span>
                </NrtButton>
              </div>
            </div>
          </NrtChartFrame>
        </div>
      </div>
    </div>
  );
}
