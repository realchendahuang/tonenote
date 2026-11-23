import { CheckCircle2, KeyRound, SlidersHorizontal, Telescope } from "lucide-react";
import * as React from "react";
import {
  CelAstrolabeSeal,
  CelAtlasFrame,
  CelBadge,
  CelButton,
  CelIcon,
  CelInput,
  CelSwitch,
} from "../primitives";

type AuthLocale = "zh" | "en";

export default function AstronomicalAuthAndSettings({ locale = "zh" }: { locale?: AuthLocale }) {
  const isZh = locale === "zh";
  const [charterId, setCharterId] = React.useState("");
  const [obsEmail, setObsEmail] = React.useState("");
  const [cipher, setCipher] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  const [epoch, setEpoch] = React.useState<"J1687" | "J1900" | "J2000">("J1687");
  const [bayerGreek, setBayerGreek] = React.useState(true);
  const [eclipticOverlay, setEclipticOverlay] = React.useState(true);
  const [saved, setSaved] = React.useState(false);

  const charterValid = /^UMO-1687-[A-Z0-9]{2,6}$/i.test(charterId.trim());
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(obsEmail.trim());
  const cipherValid = cipher.trim().length >= 8;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (charterValid && emailValid && cipherValid) {
      setVerified(true);
    } else {
      setVerified(false);
    }
  };

  const fillDemo = () => {
    setCharterId("UMO-1687-H24");
    setObsEmail("astronomer@uranographia.example");
    setCipher("ecliptic-orion-24");
    setSubmitted(true);
    setVerified(true);
  };

  return (
    <div className="cel-root cel-graticule-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="cel-folio flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <CelAstrolabeSeal className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="cel-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--cel-gold-text)] uppercase">
                OBSERVATORY CHARTER · EPOCH CALIBRATION
              </div>
              <h1 className="cel-display text-lg font-bold text-[var(--cel-ink)] sm:text-xl">
                {isZh ? "皇家天文学家印契与历元校准" : "Astronomer Charter & Epoch Calibration"}
              </h1>
            </div>
          </div>
          <CelBadge tone={verified ? "verdigris" : "crimson"}>
            {verified
              ? isZh
                ? "学者印契已核"
                : "CHARTER VERIFIED"
              : isZh
                ? "待校验入穹"
                : "DOME LOCKED"}
          </CelBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <CelAtlasFrame
            plateNo="ROYAL CHARTER · UMO-1687"
            coords="DOME ACCESS"
            title={isZh ? "天文台穹顶学者印契核验" : "Meridian Dome Astronomer Sign-In"}
            className="lg:col-span-6"
          >
            <form onSubmit={handleVerify} noValidate className="space-y-4">
              <CelInput
                label={isZh ? "天文台学者印契号" : "Observatory Charter Code"}
                prefix="UMO"
                placeholder="UMO-1687-H24"
                value={charterId}
                onChange={(e) => {
                  setCharterId(e.target.value);
                  setVerified(false);
                }}
                error={
                  submitted && !charterValid
                    ? isZh
                      ? "印契号须匹配 UMO-1687-XXXX（例如 UMO-1687-H24）。"
                      : "Must match UMO-1687-XXXX (e.g. UMO-1687-H24)."
                    : undefined
                }
              />

              <CelInput
                label={isZh ? "天文台通信电邮" : "Observatory Correspondence Email"}
                type="email"
                placeholder="astronomer@uranographia.example"
                value={obsEmail}
                onChange={(e) => {
                  setObsEmail(e.target.value);
                  setVerified(false);
                }}
                error={
                  submitted && !emailValid
                    ? isZh
                      ? "请输入有效的天文台电子信箱。"
                      : "Enter a valid observatory email address."
                    : undefined
                }
              />

              <CelInput
                label={isZh ? "星图铜版秘库口令" : "Copperplate Vault Passphrase"}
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
                      ? "秘库口令长度须至少 8 位字符。"
                      : "Passphrase must be at least 8 characters."
                    : undefined
                }
              />

              {verified && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 border border-[var(--cel-verdigris)] bg-[var(--cel-verdigris-soft)] p-3 text-xs font-medium text-[var(--cel-verdigris-text)]"
                >
                  <CelIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                  <span>
                    {isZh
                      ? "天文学家印契核验通过：已开放全部 51 幅拜耳铜版星图与子午星盘仪控制权限。"
                      : "Charter verified: full access granted to all 51 Uranometria copperplates and meridian astrolabe controls."}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                <CelButton type="submit" variant="gold">
                  <CelIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "核验学者印契" : "Verify Charter"}</span>
                </CelButton>
                <CelButton variant="folio" onClick={fillDemo}>
                  <span>{isZh ? "填入示范印契" : "Fill Demo Charter"}</span>
                </CelButton>
              </div>
            </form>
          </CelAtlasFrame>

          <CelAtlasFrame
            plateNo="EPHEMERIS CALIBRATION · ASTROLABE"
            coords={`EPOCH ${epoch}`}
            band="ecliptic"
            title={isZh ? "星表历元与铜版投影设定" : "Catalog Epoch & Projection Settings"}
            className="lg:col-span-6"
          >
            <div className="space-y-5">
              <div>
                <div className="cel-mono mb-2 text-[11px] font-semibold tracking-[0.1em] text-[var(--cel-ink-secondary)] uppercase">
                  {isZh ? "星表岁差历元选择" : "Star Catalogue Precession Epoch"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["J1687", "J1900", "J2000"] as const).map((item) => (
                    <CelButton
                      key={item}
                      variant={epoch === item ? "gold" : "folio"}
                      size="sm"
                      onClick={() => {
                        setEpoch(item);
                        setSaved(false);
                      }}
                    >
                      {item}
                    </CelButton>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-t border-[var(--cel-border)] pt-4">
                <CelSwitch
                  checked={bayerGreek}
                  onChange={(v) => {
                    setBayerGreek(v);
                    setSaved(false);
                  }}
                  label={isZh ? "标注拜耳希腊字母星名" : "Display Bayer Greek Star Labels"}
                  description={
                    isZh
                      ? "在星图铜版上显示 α / β / γ 等经典亮度排序前缀。"
                      : "Render classical Alpha, Beta, Gamma brightness prefixes beside plotted stars."
                  }
                />
                <CelSwitch
                  checked={eclipticOverlay}
                  onChange={(v) => {
                    setEclipticOverlay(v);
                    setSaved(false);
                  }}
                  label={isZh ? "叠印 23.5° 黄铜黄道环" : "Overlay 23.5° Brass Ecliptic Ring"}
                  description={
                    isZh
                      ? "在午夜靛蓝星场与陈年羊皮纸视图同步展示黄道倾角刻度。"
                      : "Draw fine brass ecliptic degree arcs across both midnight dark and vellum light modes."
                  }
                />
              </div>

              {saved && (
                <div
                  role="status"
                  className="border border-[var(--cel-gold)] bg-[var(--cel-gold-soft)] p-3 text-xs font-medium text-[var(--cel-gold-text)]"
                >
                  {isZh
                    ? `历元校准已归档：${epoch} · 拜耳希腊星名${bayerGreek ? "开启" : "关闭"}。`
                    : `Epoch calibration saved: ${epoch} · Bayer Greek labels ${bayerGreek ? "ON" : "OFF"}.`}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--cel-border)] pt-4">
                <span className="cel-mono flex items-center gap-1.5 text-[11px] text-[var(--cel-ink-muted)]">
                  <CelIcon icon={SlidersHorizontal} size="xs" />
                  {isZh ? "黄铜星盘缓转 · 340ms" : "ASTROLABE GEAR · 340ms"}
                </span>
                <CelButton variant="gold" size="sm" onClick={() => setSaved(true)}>
                  <CelIcon icon={Telescope} size="xs" />
                  <span>{isZh ? "锁定历元参数" : "Lock Epoch Settings"}</span>
                </CelButton>
              </div>
            </div>
          </CelAtlasFrame>
        </div>
      </div>
    </div>
  );
}
