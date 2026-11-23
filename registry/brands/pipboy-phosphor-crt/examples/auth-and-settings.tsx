import { Check, KeyRound, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  PpbBadge,
  PpbButton,
  PpbCrtFrame,
  PpbIcon,
  PpbInput,
  PpbToggle,
  PpbTubeSwitcher,
  PpbVaultMark,
  ppbTubeClass,
  type PpbLocale,
  type PpbTubeId,
} from "../primitives";

export default function PipboyPhosphorCrtAuthAndSettings({
  locale = "zh",
}: {
  locale?: PpbLocale;
}) {
  const isZh = locale === "zh";
  const [tube, setTube] = React.useState<PpbTubeId>("p31");
  const [operatorId, setOperatorId] = React.useState("SCOUT-04");
  const [clearanceKey, setClearanceKey] = React.useState("VFM04-NORTH-88");
  const [keyError, setKeyError] = React.useState<string | undefined>(undefined);
  const [verified, setVerified] = React.useState(false);

  const [scanlines, setScanlines] = React.useState(true);
  const [geigerAudio, setGeigerAudio] = React.useState(true);
  const [oliveDaylightSync, setOliveDaylightSync] = React.useState(true);
  const [powerSaver, setPowerSaver] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = clearanceKey.trim();
    if (!trimmed.startsWith("VFM04-") || trimmed.length < 10) {
      setVerified(false);
      setKeyError(
        isZh
          ? "避难所密匙无效：须以 VFM04- 开头且长度不少于 10 位。"
          : "Invalid shelter clearance key: must start with VFM04- and be >= 10 chars."
      );
      return;
    }
    setKeyError(undefined);
    setVerified(true);
  };

  const firmwareConfig = JSON.stringify(
    {
      device: "VAULTFIELD-MARK-IV",
      operator: operatorId.trim() || "SCOUT-04",
      phosphorTube: tube === "p31" ? "JEDEC-P31-GREEN-528nm" : "JEDEC-P3-AMBER-590nm",
      crtScanlines: scanlines,
      geigerClickAudio: geigerAudio,
      oliveManualDaylightSync: oliveDaylightSync,
      lowPowerRaster: powerSaver,
      clearanceVerified: verified,
    },
    null,
    2
  );

  return (
    <div className={`ppb-root ${ppbTubeClass(tube)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <PpbCrtFrame active scanlines={scanlines}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <PpbVaultMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="ppb-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ppb-tube-text)] uppercase">
                  VFM-04 // BUNKER CLEARANCE & CRT CALIBRATION
                </div>
                <h1 className="ppb-display text-[22px] font-bold text-[var(--ppb-ink)] sm:text-[26px]">
                  {isZh ? "避难所密匙核验与荧光管校准" : "Bunker Clearance & CRT Calibration"}
                </h1>
              </div>
            </div>
            <PpbTubeSwitcher tube={tube} onChange={setTube} locale={locale} />
          </div>
        </PpbCrtFrame>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Shelter Clearance Auth Form */}
          <div className="min-w-0 lg:col-span-6">
            <PpbCrtFrame active={verified} scanlines={scanlines}>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <PpbIcon icon={KeyRound} size="sm" className="text-[var(--ppb-tube-text)]" />
                    <h2 className="ppb-display text-[17px] font-bold text-[var(--ppb-ink)]">
                      {isZh ? "04 号气闸通行核验" : "Airlock-04 Clearance Gate"}
                    </h2>
                  </div>
                  <PpbBadge tone={verified ? "phosphor" : "muted"}>
                    {verified ? (isZh ? "已放行" : "GRANTED") : isZh ? "待核验" : "LOCKED"}
                  </PpbBadge>
                </div>

                <PpbInput
                  id="ppb-operator-id"
                  label={isZh ? "外勤员代号" : "FIELD OPERATOR ID"}
                  value={operatorId}
                  onChange={(e) => setOperatorId(e.target.value)}
                  helper={
                    isZh
                      ? "将刻录至本班次盖革记录与物资清单"
                      : "Stamped onto shift dosimetry & supply logs"
                  }
                />

                <PpbInput
                  id="ppb-clearance-key"
                  label={isZh ? "地堡密匙（VFM04-*）" : "BUNKER CLEARANCE KEY (VFM04-*)"}
                  value={clearanceKey}
                  onChange={(e) => {
                    setClearanceKey(e.target.value);
                    if (keyError) setKeyError(undefined);
                  }}
                  error={keyError}
                  helper={
                    isZh
                      ? "修改前缀可触发无障碍告警，或一键填入示范密匙。"
                      : "Edit prefix to verify accessible error alerts, or autofill the sample key."
                  }
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  <PpbButton type="submit" variant="primary">
                    <PpbIcon icon={ShieldCheck} size="xs" />
                    <span>{isZh ? "核验密匙" : "VERIFY KEY"}</span>
                  </PpbButton>
                  <PpbButton
                    variant="outline"
                    onClick={() => {
                      setClearanceKey("VFM04-NORTH-88");
                      setKeyError(undefined);
                    }}
                  >
                    {isZh ? "填入示范密匙" : "FILL DEMO KEY"}
                  </PpbButton>
                  <PpbButton
                    variant="ghost"
                    onClick={() => {
                      setClearanceKey("INVALID");
                      setVerified(false);
                    }}
                  >
                    {isZh ? "测试报错态" : "TEST ERROR"}
                  </PpbButton>
                </div>

                {verified ? (
                  <div
                    role="status"
                    className="ppb-deck flex items-center gap-2 border-[var(--ppb-phosphor)] px-3.5 py-2.5 text-[12.5px] font-medium text-[var(--ppb-phosphor-text)]"
                  >
                    <PpbIcon icon={Check} size="sm" className="shrink-0" />
                    <span>
                      {isZh
                        ? `通行核验通过：欢迎返回 04 号地堡，${operatorId || "SCOUT-04"}。`
                        : `Clearance verified: airlock unlocked for ${operatorId || "SCOUT-04"}.`}
                    </span>
                  </div>
                ) : null}
              </form>
            </PpbCrtFrame>
          </div>

          {/* Right: CRT Calibration Switches & Live JSON */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <PpbCrtFrame scanlines={scanlines}>
              <div className="flex items-center gap-2">
                <PpbIcon icon={Sliders} size="sm" className="text-[var(--ppb-tube-text)]" />
                <h2 className="ppb-display text-[17px] font-bold text-[var(--ppb-ink)]">
                  {isZh ? "显像管与传感器偏好" : "CRT & Dosimeter Preferences"}
                </h2>
              </div>
              <div className="mt-3 space-y-2.5">
                <PpbToggle
                  label={isZh ? "光栅扫描线薄膜" : "Horizontal CRT Scanlines"}
                  description={
                    isZh ? "启用低透明度装饰扫描线纹理" : "Subtle low-alpha phosphor raster film"
                  }
                  checked={scanlines}
                  onChange={setScanlines}
                />
                <PpbToggle
                  label={isZh ? "盖革脉冲音频提示" : "Geiger Click Audio Pulse"}
                  description={
                    isZh
                      ? "剂量超过 2.2 mSv/h 时激活脉冲提示"
                      : "Audible click ticks above 2.2 mSv/h"
                  }
                  checked={geigerAudio}
                  onChange={setGeigerAudio}
                />
                <PpbToggle
                  label={isZh ? "日光橄榄手册自动切换" : "Olive Field-Manual Daylight Sync"}
                  description={
                    isZh
                      ? "强光环境下切换至军用橄榄野战手册浅色态"
                      : "Maps light polarity to daylight olive manual paper"
                  }
                  checked={oliveDaylightSync}
                  onChange={setOliveDaylightSync}
                />
                <PpbToggle
                  label={isZh ? "极低功耗单帧休眠" : "Low-Power Static Raster Mode"}
                  description={
                    isZh
                      ? "降低刷新率以延长同位素电池续航"
                      : "Reduces sweep rate to stretch power cell life"
                  }
                  checked={powerSaver}
                  onChange={setPowerSaver}
                />
              </div>
            </PpbCrtFrame>

            <PpbCrtFrame scanlines={scanlines}>
              <div className="flex items-center gap-2">
                <PpbIcon icon={Terminal} size="sm" className="text-[var(--ppb-tube-text)]" />
                <span className="ppb-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ppb-ink-muted)] uppercase">
                  {isZh ? "实时固件 JSON 映射" : "LIVE FIRMWARE JSON MANIFEST"}
                </span>
              </div>
              <div className="ppb-chamber mt-3 overflow-x-auto p-3.5">
                <pre className="ppb-mono text-[11.5px] leading-[1.6] text-[var(--ppb-ink-sub)]">
                  {firmwareConfig}
                </pre>
              </div>
            </PpbCrtFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
