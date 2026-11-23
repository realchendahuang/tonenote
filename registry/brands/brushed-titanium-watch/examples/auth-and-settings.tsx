import { Check, KeyRound, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  TtnBadge,
  TtnButton,
  TtnCalibreMark,
  TtnIcon,
  TtnInput,
  TtnToggle,
  TtnWatchCase,
  type TtnLocale,
} from "../primitives";

export default function BrushedTitaniumWatchAuthAndSettings({
  locale = "zh",
}: {
  locale?: TtnLocale;
}) {
  const isZh = locale === "zh";
  const [watchmakerId, setWatchmakerId] = React.useState("MAITRE-VDT-07");
  const [benchKey, setBenchKey] = React.useState("CHR-28800-TI5");
  const [keyError, setKeyError] = React.useState<string | undefined>(undefined);
  const [authorized, setAuthorized] = React.useState(false);

  const [brushedGrain, setBrushedGrain] = React.useState(true);
  const [sapphireAr, setSapphireAr] = React.useState(true);
  const [lumeX1Boost, setLumeX1Boost] = React.useState(true);
  const [sixPosAutoLog, setSixPosAutoLog] = React.useState(false);

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = benchKey.trim();
    if (!cleaned.startsWith("CHR-") || cleaned.length < 10) {
      setAuthorized(false);
      setKeyError(
        isZh
          ? "工坊密钥无效：必须以 CHR- 开头且长度不少于 10 位。"
          : "Invalid chronometer bench key: must start with CHR- and be at least 10 characters."
      );
      return;
    }
    setKeyError(undefined);
    setAuthorized(true);
  };

  const calibrationJson = JSON.stringify(
    {
      atelier: "ATELIER CALIBRE-V",
      location: "Val-de-Travers, CH",
      watchmaker: watchmakerId.trim() || "MAITRE-VDT-07",
      benchKeyVerified: authorized,
      caseAlloy: "Ti-6Al-4V Grade-5",
      surfaceOptics: {
        directionalBrushedGrain: brushedGrain,
        doubleArSapphireGlint: sapphireAr,
        superLumiNovaGradeX1: lumeX1Boost,
      },
      coscSixPositionAutoLog: sixPosAutoLog,
    },
    null,
    2
  );

  return (
    <div className="ttn-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Header Watch Case */}
        <TtnWatchCase
          active
          calibreCode="ATELIER CALIBRE-V · BENCH ACCESS & OPTICS CALIBRATION"
          showScrews
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <TtnCalibreMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <h1 className="ttn-display text-[22px] font-bold text-[var(--ttn-ink)] sm:text-[26px]">
                  {isZh
                    ? "制表师工坊密钥与表镜光学设置"
                    : "Master Watchmaker Access & Optics Calibration"}
                </h1>
                <p className="mt-0.5 text-[13px] text-[var(--ttn-ink-sub)]">
                  {isZh
                    ? "核验 CHR-* 天文台检校席位密钥，并实时定制五级钛拉丝纹理与蓝宝石光学偏好。"
                    : "Verify CHR-* chronometer bench credentials and configure brushed Grade-5 titanium and sapphire optics."}
                </p>
              </div>
            </div>
            <TtnBadge tone={authorized ? "lume" : "titanium"}>
              {authorized ? (isZh ? "工位已解锁" : "BENCH UNLOCKED") : isZh ? "待核验" : "LOCKED"}
            </TtnBadge>
          </div>
        </TtnWatchCase>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Watchmaker Bench Key Verification Form */}
          <div className="min-w-0 lg:col-span-6">
            <TtnWatchCase
              active={authorized}
              calibreCode="CHRONOMETER BENCH AUTHENTICATION"
              showScrews
            >
              <form onSubmit={handleAuthorize} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <TtnIcon icon={KeyRound} size="sm" className="text-[var(--ttn-lume-text)]" />
                    <h2 className="ttn-display text-[17px] font-bold text-[var(--ttn-ink)]">
                      {isZh ? "天文台检校席位鉴权" : "Chronometer Bench Key Access"}
                    </h2>
                  </div>
                  <TtnBadge tone={authorized ? "lume" : "gold"}>
                    {authorized ? (isZh ? "已认证" : "VERIFIED") : "CHR-*"}
                  </TtnBadge>
                </div>

                <TtnInput
                  id="ttn-watchmaker-id"
                  label={isZh ? "制表师工坊编号" : "Master Watchmaker ID"}
                  value={watchmakerId}
                  onChange={(e) => setWatchmakerId(e.target.value)}
                  helper={
                    isZh
                      ? "将镌刻于 COSC 六方位检校单与导出 JSON 签名头。"
                      : "Engraved onto six-position COSC certificates and JSON profile headers."
                  }
                />

                <TtnInput
                  id="ttn-bench-key"
                  label={isZh ? "天文台检校密钥（CHR-*）" : "Chronometer Bench Key (CHR-*)"}
                  value={benchKey}
                  onChange={(e) => {
                    setBenchKey(e.target.value);
                    if (keyError) setKeyError(undefined);
                  }}
                  error={keyError}
                  helper={
                    isZh
                      ? "移除 CHR- 前缀可测试红宝石无障碍报错，或一键填入示范密钥。"
                      : "Remove the CHR- prefix to test accessible ruby alerts, or autofill a demo key."
                  }
                />

                {authorized ? (
                  <div className="ttn-brushed-plate flex items-center gap-2 p-3 text-[12.5px] font-medium text-[var(--ttn-lume-text)]">
                    <TtnIcon icon={ShieldCheck} size="sm" />
                    <span>
                      {isZh
                        ? `制表师 ${watchmakerId} 已接入瓦尔工坊六方位校表席位。`
                        : `Watchmaker ${watchmakerId} authorized for Val-de-Travers COSC bench control.`}
                    </span>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <TtnButton type="submit" variant="primary">
                    <TtnIcon icon={Check} size="sm" />
                    <span>{isZh ? "核验并解锁工位" : "Verify & Unlock Bench"}</span>
                  </TtnButton>
                  <TtnButton
                    variant="outline"
                    onClick={() => {
                      setBenchKey("CHR-36000-COSC");
                      setKeyError(undefined);
                      setAuthorized(true);
                    }}
                  >
                    {isZh ? "填入示范密钥" : "Fill Demo Key"}
                  </TtnButton>
                  <TtnButton
                    variant="ghost"
                    onClick={() => {
                      setBenchKey("BAD-KEY");
                      setAuthorized(false);
                      setKeyError(
                        isZh
                          ? "工坊密钥无效：必须以 CHR- 开头且长度不少于 10 位。"
                          : "Invalid chronometer bench key: must start with CHR- and be at least 10 characters."
                      );
                    }}
                  >
                    {isZh ? "触发报错示例" : "Test Error"}
                  </TtnButton>
                </div>
              </form>
            </TtnWatchCase>
          </div>

          {/* Right: Surface Optics Calibration Toggles + Live JSON Config */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <TtnWatchCase calibreCode="METALLIC & SAPPHIRE OPTICS PREFERENCES">
              <div className="mb-2 flex items-center gap-2">
                <TtnIcon icon={Sliders} size="sm" className="text-[var(--ttn-sapphire-text)]" />
                <h2 className="ttn-display text-[17px] font-bold text-[var(--ttn-ink)]">
                  {isZh ? "拉丝钛金与光学镀膜偏好" : "Titanium Finish & Optical Preferences"}
                </h2>
              </div>

              <div className="divide-y divide-[var(--ttn-border-faint)]">
                <TtnToggle
                  checked={brushedGrain}
                  onChange={setBrushedGrain}
                  label={isZh ? "五级钛方向性拉丝肌理" : "Directional Grade-5 Brushed Grain"}
                  description={
                    isZh
                      ? "在隔离底层投射微发丝拉丝金属纹，绝不遮挡文字与交互热区。"
                      : "Renders isolated satin metallic hairline texture strictly behind foreground text."
                  }
                />
                <TtnToggle
                  checked={sapphireAr}
                  onChange={setSapphireAr}
                  label={isZh ? "蓝宝石双面防眩光棱边" : "Double-AR Sapphire Bezel Glint"}
                  description={
                    isZh
                      ? "为计时副盘与表圈保留 1px 钻石倒角高光与低饱和烤蓝折射。"
                      : "Maintains 1px diamond chamfer rim lighting and crisp AR sapphire arc sheen."
                  }
                />
                <TtnToggle
                  checked={lumeX1Boost}
                  onChange={setLumeX1Boost}
                  label={
                    isZh ? "Super-LumiNova Grade X1 夜光增强" : "Super-LumiNova Grade X1 Boost"
                  }
                  description={
                    isZh
                      ? "暗室保持夜光青高对比读数，白昼喷砂银盘自动映射深邃矿物青。"
                      : "Locks high-contrast Grade X1 teal markers in dark mode and mineral teal in light mode."
                  }
                />
                <TtnToggle
                  checked={sixPosAutoLog}
                  onChange={setSixPosAutoLog}
                  label={isZh ? "六方位走时自动归档" : "Auto-Archive Six-Position Telemetry"}
                  description={
                    isZh
                      ? "每次采样后自动写入 DU/DD/CU/CD/CL/CR 温度补偿记录。"
                      : "Logs thermal-compensated DU/DD/CU/CD/CL/CR deviation snapshots automatically."
                  }
                />
              </div>
            </TtnWatchCase>

            <TtnWatchCase calibreCode="LIVE BENCH CONFIGURATION PROFILE">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="ttn-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ttn-ink-muted)] uppercase">
                  <TtnIcon icon={Terminal} size="xs" className="text-[var(--ttn-lume-text)]" />
                  <span>calibre-v.bench.json</span>
                </span>
                <TtnBadge tone="sapphire">LIVE JSON</TtnBadge>
              </div>
              <div className="ttn-subdial-well overflow-x-auto p-3">
                <pre className="ttn-mono text-[11.5px] leading-[1.65] text-[var(--ttn-ink-sub)]">
                  {calibrationJson}
                </pre>
              </div>
            </TtnWatchCase>
          </div>
        </div>
      </div>
    </div>
  );
}
