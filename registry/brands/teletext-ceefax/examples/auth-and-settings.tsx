import { Antenna, Check, KeyRound, Radio, ShieldCheck, SlidersHorizontal, Tv } from "lucide-react";
import * as React from "react";
import {
  TtxBadge,
  TtxButton,
  TtxFastextBar,
  TtxHeaderBar,
  TtxIcon,
  TtxInput,
  TtxMosaicBanner,
  TtxToggle,
  type TtxLocale,
} from "../primitives";

interface StationErrors {
  email?: string;
  callsign?: string;
  txKey?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CALLSIGN_RE = /^TX-[A-Z0-9-]{3,}$/i;

export default function TeletextCeefaxAuthAndSettings({ locale = "zh" }: { locale?: TtxLocale }) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("editor@telefax800.tv");
  const [callsign, setCallsign] = React.useState("TX-LDN-800");
  const [txKey, setTxKey] = React.useState("");
  const [errors, setErrors] = React.useState<StationErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [authorized, setAuthorized] = React.useState(false);

  // Decoder & CRT Broadcast Preferences
  const [scanlines, setScanlines] = React.useState(true);
  const [doubleHeight, setDoubleHeight] = React.useState(true);
  const [autoSubtitles, setAutoSubtitles] = React.useState(true);
  const [regionFeed, setRegionFeed] = React.useState<"LDN" | "MAN" | "EDI" | "BEL">("LDN");
  const [carouselSec, setCarouselSec] = React.useState<"5S" | "10S" | "HOLD">("5S");

  const validate = (): StationErrors => {
    const next: StationErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的编播电子邮箱（如 editor@telefax800.tv）。"
        : "ENTER A VALID BROADCAST EDITOR EMAIL (E.G. EDITOR@TELEFAX800.TV).";
    }
    if (!CALLSIGN_RE.test(callsign.trim())) {
      next.callsign = isZh
        ? "发射台呼号须以 TX- 开头并包含至少 3 位字符（如 TX-LDN-800）。"
        : "STATION CALLSIGN MUST START WITH TX- AND 3+ CHARS (E.G. TX-LDN-800).";
    }
    if (txKey.trim().length < 6) {
      next.txKey = isZh
        ? "请输入至少 6 位播控上行密钥以解锁编播台。"
        : "ENTER AT LEAST 6 CHARACTERS FOR YOUR UPLINK TRANSMISSION KEY.";
    }
    return next;
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setAuthorized(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setAuthorized(true);
    }, 300);
  };

  const fillDemoKey = () => {
    setEmail("editor@telefax800.tv");
    setCallsign("TX-LDN-800");
    setTxKey("PAL-50HZ-800");
    setErrors({});
  };

  return (
    <div
      className={`ttx-root min-h-full w-full overflow-x-hidden ${scanlines ? "ttx-scanlines" : ""}`}
    >
      <TtxHeaderBar
        pageNumber="600"
        sectionLabel={isZh ? "P600 解码器调谐与播控核验" : "P600 DECODER & UPLINK AUTH"}
        locale={locale}
      />

      <main className="mx-auto max-w-6xl space-y-4 p-3 sm:p-5">
        <TtxMosaicBanner
          title={isZh ? "P600 解码器调谐与编播授权" : "P600 DECODER TUNING & TX KEY"}
          subtitle={
            isZh
              ? "TX-* 发射台身份核验 · CRT 扫描线调谐 · P888 字幕叠加 · 区域信号源选择"
              : "TX-* STATION CALLSIGN AUTH · CRT SCANLINES · P888 SUBTITLES · REGIONAL VBI FEED"
          }
          pageCode="P600"
          tone="blue"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Station Callsign Auth Form */}
          <section
            style={{
              backgroundColor: "var(--ttx-bg-surface)",
              borderColor: "var(--ttx-rule-strong)",
            }}
            className="min-w-0 space-y-3 border-2 p-4 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--ttx-rule)] pb-2">
              <span className="ttx-pixel text-xs font-bold text-[var(--ttx-yellow)]">
                {isZh ? "编播人员上行密钥登录" : "BROADCASTER UPLINK SIGN-IN"}
              </span>
              <TtxBadge tone={authorized ? "green" : "magenta"}>
                {authorized ? (isZh ? "已授权 ON-AIR" : "ON-AIR") : isZh ? "待核验" : "LOCKED"}
              </TtxBadge>
            </div>

            <form onSubmit={handleSignIn} noValidate className="space-y-3">
              <TtxInput
                label={isZh ? "编播室邮箱 EDITOR EMAIL" : "EDITOR EMAIL"}
                prefixCode="MAIL"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />

              <TtxInput
                label={isZh ? "发射台呼号 STATION CALLSIGN" : "STATION CALLSIGN"}
                prefixCode="TX"
                value={callsign}
                onChange={(e) => setCallsign(e.target.value)}
                error={errors.callsign}
                hint={
                  isZh
                    ? "格式：TX-区域-台号（如 TX-LDN-800）"
                    : "FORMAT: TX-HUB-NUM (E.G. TX-LDN-800)"
                }
              />

              <TtxInput
                label={
                  isZh ? "上行密钥 TRANSMISSION KEY (6+ CHARS)" : "TRANSMISSION KEY (6+ CHARS)"
                }
                prefixCode="KEY"
                type="password"
                value={txKey}
                onChange={(e) => setTxKey(e.target.value)}
                error={errors.txKey}
                placeholder={isZh ? "输入 6 位以上编播密钥..." : "Enter 6+ char uplink key..."}
              />

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <TtxButton type="submit" variant="yellow" loading={submitting}>
                  <TtxIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "核验并接入播控台" : "AUTHORIZE UPLINK"}</span>
                </TtxButton>
                <TtxButton variant="cyan" onClick={fillDemoKey}>
                  <span>{isZh ? "填入演示密钥" : "FILL DEMO KEY"}</span>
                </TtxButton>
                {authorized ? (
                  <TtxButton
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setAuthorized(false);
                      setTxKey("");
                    }}
                  >
                    {isZh ? "断开上行" : "SIGN OUT"}
                  </TtxButton>
                ) : null}
              </div>

              {authorized ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--ttx-green-soft)",
                    borderColor: "var(--ttx-green-fill)",
                  }}
                  className="ttx-mono flex items-start gap-2 border-2 p-3 text-xs font-bold text-[var(--ttx-green)]"
                >
                  <TtxIcon icon={ShieldCheck} size="sm" className="mt-0.5" />
                  <div>
                    <div>
                      {isZh
                        ? `发射台 ${callsign.toUpperCase()} 上行校验通过，已解锁 P100–P888 编辑权限。`
                        : `STATION ${callsign.toUpperCase()} VERIFIED — P100-P888 CAROUSEL UNLOCKED.`}
                    </div>
                    <div className="mt-0.5 text-[11px] opacity-90">{email}</div>
                  </div>
                </div>
              ) : null}
            </form>
          </section>

          {/* Right: Decoder Tuning & Live P600 Transmission Card */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <section
              style={{
                backgroundColor: "var(--ttx-bg-surface)",
                borderColor: "var(--ttx-rule-strong)",
              }}
              className="space-y-3 border-2 p-4"
            >
              <div className="flex items-center justify-between border-b-2 border-[var(--ttx-rule)] pb-2">
                <span className="ttx-pixel text-xs font-bold text-[var(--ttx-yellow)]">
                  {isZh ? "电视解码器硬件调谐" : "DECODER HARDWARE TUNING"}
                </span>
                <TtxIcon icon={SlidersHorizontal} size="sm" className="text-[var(--ttx-cyan)]" />
              </div>

              <div>
                <div className="ttx-mono mb-1.5 text-[11px] font-bold uppercase text-[var(--ttx-cyan)]">
                  {isZh ? "区域发射站信号源 REGIONAL FEED" : "REGIONAL TRANSMITTER FEED"}
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {(["LDN", "MAN", "EDI", "BEL"] as const).map((hub) => (
                    <TtxButton
                      key={hub}
                      variant={regionFeed === hub ? "green" : "outline"}
                      size="sm"
                      onClick={() => setRegionFeed(hub)}
                    >
                      {hub}
                    </TtxButton>
                  ))}
                </div>
              </div>

              <div>
                <div className="ttx-mono mb-1.5 text-[11px] font-bold uppercase text-[var(--ttx-cyan)]">
                  {isZh ? "子页轮播驻留时长 CAROUSEL HOLD" : "SUBPAGE CAROUSEL CADENCE"}
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["5S", "10S", "HOLD"] as const).map((speed) => (
                    <TtxButton
                      key={speed}
                      variant={carouselSec === speed ? "yellow" : "outline"}
                      size="sm"
                      onClick={() => setCarouselSec(speed)}
                    >
                      {speed}
                    </TtxButton>
                  ))}
                </div>
              </div>

              <TtxToggle
                checked={scanlines}
                onChange={setScanlines}
                label={isZh ? "CRT 隔行扫描线光栅" : "CRT Horizontal Scanlines"}
              />
              <TtxToggle
                checked={doubleHeight}
                onChange={setDoubleHeight}
                label={isZh ? "双倍高马赛克主标题" : "Double-Height Mosaic Titles"}
              />
              <TtxToggle
                checked={autoSubtitles}
                onChange={setAutoSubtitles}
                label={isZh ? "默认叠加 P888 隐藏字幕" : "Auto-Overlay P888 Subtitles"}
              />
            </section>

            {/* Live P600 Transmission Status Plate */}
            <section
              style={{
                backgroundColor: "var(--ttx-bg)",
                borderColor: "var(--ttx-yellow-fill)",
              }}
              className="ttx-mono space-y-2 border-2 p-3.5 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ttx-rule)] pb-2">
                <span className="ttx-pixel inline-flex items-center gap-1.5 font-bold text-[var(--ttx-yellow)]">
                  <TtxIcon icon={Tv} size="xs" />
                  <span>{callsign.trim().toUpperCase() || "TX-STANDBY"}</span>
                </span>
                <TtxBadge tone={authorized ? "green" : "yellow"}>
                  {authorized ? "TX ACTIVE" : "MONITOR ONLY"}
                </TtxBadge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div>
                  <span className="block text-[var(--ttx-cyan)]">{isZh ? "发射区" : "HUB"}</span>
                  <strong className="text-[var(--ttx-ink)]">{regionFeed} · PAL 50HZ</strong>
                </div>
                <div>
                  <span className="block text-[var(--ttx-cyan)]">
                    {isZh ? "轮播周期" : "CAROUSEL"}
                  </span>
                  <strong className="text-[var(--ttx-green)]">{carouselSec}</strong>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-[var(--ttx-ink-secondary)]">
                <span className="inline-flex items-center gap-1">
                  <TtxIcon icon={Check} size="xs" className="text-[var(--ttx-green)]" />
                  <span>SCANLINES: {scanlines ? "ON" : "OFF"}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <TtxIcon icon={Antenna} size="xs" className="text-[var(--ttx-cyan)]" />
                  <span>P888: {autoSubtitles ? "AUTO" : "MANUAL"}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <TtxIcon icon={Radio} size="xs" className="text-[var(--ttx-magenta)]" />
                  <span>2X HDR: {doubleHeight ? "ON" : "OFF"}</span>
                </span>
              </div>
            </section>
          </div>
        </div>

        <TtxFastextBar
          red={{ label: isZh ? "填演示键" : "DEMO KEY", page: "KEY", onClick: fillDemoKey }}
          green={{
            label: isZh ? "切换伦敦" : "FEED LDN",
            page: "LDN",
            onClick: () => setRegionFeed("LDN"),
          }}
          yellow={{
            label: isZh ? "开关光栅" : "SCANLINE",
            page: "CRT",
            onClick: () => setScanlines((s) => !s),
          }}
          blue={{
            label: isZh ? "切换字幕" : "P888 SUB",
            page: "888",
            onClick: () => setAutoSubtitles((s) => !s),
          }}
        />
      </main>
    </div>
  );
}
