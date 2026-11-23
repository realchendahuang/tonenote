import { CheckCircle2, Compass, KeyRound, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  TpoBadge,
  TpoButton,
  TpoIcon,
  TpoInput,
  TpoMapFrame,
  TpoScaleBar,
  TpoSurveyMark,
  TpoSwitch,
} from "../primitives";

type SettingsLocale = "zh" | "en";

export default function TopographicAuthAndSettings({ locale = "zh" }: { locale?: SettingsLocale }) {
  const isZh = locale === "zh";

  // Surveyor credential form state
  const [badgeId, setBadgeId] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [cipher, setCipher] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [authenticated, setAuthenticated] = React.useState(false);

  // Sheet calibration preferences
  const [datum, setDatum] = React.useState<"WGS 84" | "CH1903+" | "NAD83">("CH1903+");
  const [scaleUnit, setScaleUnit] = React.useState<"metric" | "imperial">("metric");
  const [hypsometricTints, setHypsometricTints] = React.useState(true);
  const [magneticTicks, setMagneticTicks] = React.useState(true);

  const badgeValid = /^MTB-\d{4}$/i.test(badgeId.trim());
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const cipherValid = cipher.trim().length >= 8;

  const badgeError =
    submitted && !badgeValid
      ? isZh
        ? "测绘证号格式需为 MTB-XXXX（如 MTB-4712）。"
        : "Surveyor ID must match MTB-XXXX (e.g. MTB-4712)."
      : undefined;

  const emailError =
    submitted && !emailValid
      ? isZh
        ? "请输入有效的测绘院电子邮箱地址。"
        : "Enter a valid bureau email address."
      : undefined;

  const cipherError =
    submitted && !cipherValid
      ? isZh
        ? "外业加密口令至少需要 8 位字符。"
        : "Field cipher must be at least 8 characters."
      : undefined;

  const fillDemo = () => {
    setBadgeId("MTB-4712");
    setEmail("clara.meier@meridian-survey.example");
    setCipher("Imhof-1965-Alps");
    setSubmitted(false);
    setAuthenticated(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (badgeValid && emailValid && cipherValid) {
      setAuthenticated(true);
    } else {
      setAuthenticated(false);
    }
  };

  return (
    <div className="tpo-root tpo-graticule-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="tpo-neatline flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <TpoSurveyMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="tpo-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--tpo-sepia-text)] uppercase">
                MERIDIAN TOPOGRAPHIC BUREAU · FIELD ACCESS
              </div>
              <h1 className="tpo-serif text-2xl font-bold text-[var(--tpo-ink)]">
                {isZh ? "测绘员凭证与图廓校准" : "Surveyor Credentials & Sheet Calibration"}
              </h1>
            </div>
          </div>
          <TpoBadge tone={authenticated ? "pine" : "sepia"}>
            {authenticated
              ? isZh
                ? "测绘许可已核验"
                : "CLEARANCE VERIFIED"
              : isZh
                ? "等待基准核验"
                : "AWAITING VERIFICATION"}
          </TpoBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Surveyor Auth Form */}
          <TpoMapFrame
            sheetNo="CREDENTIAL LEDGER · MTB-47"
            coords="TLS · GEODETIC CLEARANCE"
            title={isZh ? "测绘员身份核验" : "Geodetic Surveyor Sign-In"}
            band="parchment"
            rulerTicks
            className="lg:col-span-6"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <TpoInput
                label={isZh ? "测绘员编号" : "Surveyor License ID"}
                prefix="ID"
                placeholder="MTB-4712"
                value={badgeId}
                onChange={(e) => setBadgeId(e.target.value)}
                error={badgeError}
              />
              <TpoInput
                label={isZh ? "局域电子邮箱" : "Bureau Email"}
                type="email"
                placeholder="surveyor@meridian-survey.example"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailError}
              />
              <TpoInput
                label={isZh ? "外业加密口令" : "Field Cipher"}
                type="password"
                placeholder="••••••••••••"
                value={cipher}
                onChange={(e) => setCipher(e.target.value)}
                error={cipherError}
                hint={
                  isZh
                    ? "口令用于解锁高分辨率 1:10,000 水准点原图。"
                    : "Unlocks high-resolution 1:10,000 benchmark source plates."
                }
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <TpoButton type="submit" variant="hydro">
                  <TpoIcon icon={KeyRound} size="sm" />
                  <span>{isZh ? "核验测绘凭证" : "Verify Credentials"}</span>
                </TpoButton>
                <TpoButton type="button" variant="sheet" onClick={fillDemo}>
                  <TpoIcon icon={ShieldCheck} size="sm" />
                  <span>{isZh ? "填入示范凭证" : "Fill Demo Credentials"}</span>
                </TpoButton>
              </div>

              {authenticated && (
                <div
                  role="status"
                  style={{
                    borderColor: "var(--tpo-pine)",
                    backgroundColor: "var(--tpo-pine-soft)",
                  }}
                  className="flex items-start gap-2.5 border p-3 text-xs text-[var(--tpo-pine-text)]"
                >
                  <TpoIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                  <div className="min-w-0">
                    <div className="tpo-mono font-semibold uppercase">
                      {isZh
                        ? `测绘员 ${badgeId.toUpperCase()} 核验通过`
                        : `SURVEYOR ${badgeId.toUpperCase()} AUTHENTICATED`}
                    </div>
                    <p className="mt-0.5 text-[var(--tpo-ink-secondary)]">
                      {isZh
                        ? "已挂载 CH1903+ 精密水准点档案与夜间测绘战术图幅权限。"
                        : "Mounted CH1903+ precision benchmark archives and night-survey quadrangle access."}
                    </p>
                  </div>
                </div>
              )}
            </form>
          </TpoMapFrame>

          {/* Sheet Calibration Preferences */}
          <TpoMapFrame
            sheetNo="SHEET COLLAR PREFERENCES"
            coords={`${datum} · ${scaleUnit.toUpperCase()}`}
            title={isZh ? "大地基准面与图幅偏好" : "Coordinate Datum & Sheet Preferences"}
            band="lowland"
            className="lg:col-span-6"
          >
            <div className="space-y-5">
              {/* Coordinate Datum Selector */}
              <div className="space-y-2">
                <div className="tpo-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--tpo-ink-secondary)] uppercase">
                  {isZh ? "大地参考基准面 (GEODETIC DATUM)" : "Geodetic Coordinate Datum"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["WGS 84", "CH1903+", "NAD83"] as const).map((d) => (
                    <TpoButton
                      key={d}
                      size="sm"
                      variant={datum === d ? "hydro" : "sheet"}
                      onClick={() => setDatum(d)}
                    >
                      {d}
                    </TpoButton>
                  ))}
                </div>
              </div>

              {/* Scale Bar Unit */}
              <div className="space-y-2 border-t border-[var(--tpo-border)] pt-4">
                <div className="tpo-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--tpo-ink-secondary)] uppercase">
                  {isZh ? "图解比例尺单位" : "Graphic Scale Bar Units"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <TpoButton
                    size="sm"
                    variant={scaleUnit === "metric" ? "pine" : "sheet"}
                    onClick={() => setScaleUnit("metric")}
                  >
                    {isZh ? "公制 (米 / 公里)" : "Metric (m / km)"}
                  </TpoButton>
                  <TpoButton
                    size="sm"
                    variant={scaleUnit === "imperial" ? "pine" : "sheet"}
                    onClick={() => setScaleUnit("imperial")}
                  >
                    {isZh ? "英制 (英尺 / 英里)" : "Imperial (ft / mi)"}
                  </TpoButton>
                </div>
              </div>

              {/* Layer Preferences */}
              <div className="space-y-3.5 border-t border-[var(--tpo-border)] pt-4">
                <TpoSwitch
                  checked={hypsometricTints}
                  onChange={setHypsometricTints}
                  label={isZh ? "启用伊姆霍夫高程分层设色" : "Enable Imhof Hypsometric Tints"}
                  description={
                    isZh
                      ? "在低地、山脊与冰川带之间应用低饱和自然高程色阶。"
                      : "Applies gentle valley-sage to glacier-blue elevation bands."
                  }
                />
                <TpoSwitch
                  checked={magneticTicks}
                  onChange={setMagneticTicks}
                  label={
                    isZh ? "在图廓边栏打印磁偏角刻度" : "Print Magnetic Declination Collar Ticks"
                  }
                  description={
                    isZh
                      ? "导出图幅时自动附加 +3.4°E 磁北修正角与年变率注记。"
                      : "Appends +3.4°E magnetic declination ticks and annual drift notes."
                  }
                />
              </div>

              {/* Live Collar Preview */}
              <div
                style={{ borderColor: "var(--tpo-border)" }}
                className="tpo-recess space-y-3 border p-3.5"
              >
                <div className="tpo-mono flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold text-[var(--tpo-ink-secondary)]">
                  <span className="flex items-center gap-1.5">
                    <TpoIcon icon={Compass} size="xs" />
                    <span>{isZh ? "当前校准预览" : "ACTIVE COLLAR PREVIEW"}</span>
                  </span>
                  <span className="text-[var(--tpo-sepia-text)]">{datum}</span>
                </div>
                {hypsometricTints && (
                  <div className="tpo-hypsometric-bar h-2.5 w-full border border-[var(--tpo-border-strong)]" />
                )}
                <TpoScaleBar scaleLabel="1:25,000" unit={scaleUnit} />
                {magneticTicks && (
                  <div className="tpo-mono text-[10px] text-[var(--tpo-ink-muted)]">
                    MAG NORTH +3.4°E · GRID CONVERGENCE +0°18&apos; · {datum}
                  </div>
                )}
              </div>
            </div>
          </TpoMapFrame>
        </div>
      </div>
    </div>
  );
}
