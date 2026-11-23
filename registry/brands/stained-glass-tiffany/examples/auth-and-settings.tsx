import { Check, KeyRound, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  StgBadge,
  StgButton,
  StgIcon,
  StgInput,
  StgJewelFilterBar,
  StgLeadedPane,
  StgRosetteDivider,
  StgRosetteMark,
  StgToggle,
  stgJewelClass,
  type StgJewelId,
  type StgLocale,
} from "../primitives";

export default function StainedGlassTiffanyAuthAndSettings({
  locale = "zh",
}: {
  locale?: StgLocale;
}) {
  const isZh = locale === "zh";
  const [jewel, setJewel] = React.useState<StgJewelId>("sapphire");
  const [glazierId, setGlazierId] = React.useState("ATELIER-MASTER-04");
  const [workshopKey, setWorkshopKey] = React.useState("VRR-1895-CAME");
  const [keyError, setKeyError] = React.useState<string | undefined>(undefined);
  const [unlocked, setUnlocked] = React.useState(false);

  const [galleryBacklight, setGalleryBacklight] = React.useState(true);
  const [cameBevel, setCameBevel] = React.useState(true);
  const [clerestorySync, setClerestorySync] = React.useState(true);
  const [rosetteMotion, setRosetteMotion] = React.useState(true);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = workshopKey.trim();
    if (!cleaned.startsWith("VRR-") || cleaned.length < 10) {
      setUnlocked(false);
      setKeyError(
        isZh
          ? "工坊档案密匙无效：必须以 VRR- 开头且长度不少于 10 位（示例 VRR-1895-CAME）。"
          : "Invalid workshop key: must begin with VRR- and be at least 10 characters (e.g. VRR-1895-CAME)."
      );
      return;
    }
    setKeyError(undefined);
    setUnlocked(true);
  };

  const configSnapshot = JSON.stringify(
    {
      studio: "Atelier Verrière Lumière",
      glazier: glazierId.trim() || "ATELIER-MASTER-04",
      vaultKeyPrefix: "VRR-*",
      activeJewelSpotlight: jewel,
      leadCameMullionHex: "#16161a",
      galleryBacklightIsolation: galleryBacklight,
      leadCameSpecularBevel: cameBevel,
      clerestoryLimestoneLightSync: clerestorySync,
      rosetteBreathAnimation: rosetteMotion,
    },
    null,
    2
  );

  return (
    <div className={`stg-root ${stgJewelClass(jewel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Top Vault Banner */}
        <StgLeadedPane active={galleryBacklight}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <StgRosetteMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="stg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--stg-jewel-text)] uppercase">
                  ATELIER VERRIÈRE · VAULT AUTH & BACKLIGHT CALIBRATION
                </div>
                <h1 className="stg-display text-[22px] font-bold text-[var(--stg-ink)] sm:text-[27px]">
                  {isZh ? "工坊档案密匙与背光校准台" : "Glazier Vault Auth & Light Calibration"}
                </h1>
              </div>
            </div>
            <StgJewelFilterBar value={jewel} onChange={setJewel} locale={locale} />
          </div>
        </StgLeadedPane>

        <StgRosetteDivider label={isZh ? "档案核验与铅框光学配置" : "VAULT ACCESS & CALIBRATION"} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Restoration Vault Access Form */}
          <div className="min-w-0 lg:col-span-6">
            <StgLeadedPane active={unlocked}>
              <form onSubmit={handleVerify} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <StgIcon icon={KeyRound} size="sm" className="text-[var(--stg-jewel-text)]" />
                    <h2 className="stg-display text-[17px] font-bold text-[var(--stg-ink)]">
                      {isZh ? "彩窗修复档案库鉴权" : "Restoration Vault Credentials"}
                    </h2>
                  </div>
                  <StgBadge tone={unlocked ? "emerald" : "muted"}>
                    {unlocked ? (isZh ? "已核验解锁" : "VERIFIED") : isZh ? "待核验" : "LOCKED"}
                  </StgBadge>
                </div>

                <StgInput
                  id="stg-glazier-id"
                  label={isZh ? "主修复师编号" : "Master Glazier ID"}
                  value={glazierId}
                  onChange={(e) => setGlazierId(e.target.value)}
                  helper={
                    isZh
                      ? "签注于每一次铅条焊缝修复与光度采样记录。"
                      : "Stamped onto conservation records and photometry logs."
                  }
                />

                <StgInput
                  id="stg-workshop-key"
                  label={isZh ? "琉璃工坊修复密匙（VRR-*）" : "Atelier Restoration Key (VRR-*)"}
                  value={workshopKey}
                  onChange={(e) => {
                    setWorkshopKey(e.target.value);
                    if (keyError) setKeyError(undefined);
                  }}
                  error={keyError}
                  helper={
                    isZh
                      ? "移除 VRR- 前缀可测试无障碍红宝石告警，或一键填入示范密匙。"
                      : "Remove the VRR- prefix to verify accessible ruby alerts, or load the demo key."
                  }
                />

                {unlocked ? (
                  <div
                    style={{
                      backgroundColor: "var(--stg-emerald-soft)",
                      borderColor: "var(--stg-emerald)",
                      color: "var(--stg-emerald-text)",
                    }}
                    className="flex items-center gap-2 rounded-[var(--stg-radius-ctrl)] border p-3 text-[12.5px] font-semibold"
                  >
                    <StgIcon icon={ShieldCheck} size="sm" />
                    <span>
                      {isZh
                        ? `修复师 ${glazierId} 已通过工坊档案库铅封核验。`
                        : `Glazier ${glazierId} verified for stained-glass archive access.`}
                    </span>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <StgButton type="submit" variant="primary">
                    <StgIcon icon={Check} size="sm" />
                    <span>{isZh ? "核验并开启档案库" : "Verify & Open Vault"}</span>
                  </StgButton>
                  <StgButton
                    variant="emerald"
                    onClick={() => {
                      setWorkshopKey("VRR-1895-CAME");
                      setKeyError(undefined);
                      setUnlocked(true);
                    }}
                  >
                    {isZh ? "填入 VRR-1895-CAME" : "Fill VRR-1895-CAME"}
                  </StgButton>
                  <StgButton
                    variant="outline"
                    onClick={() => {
                      setWorkshopKey("INVALID-00");
                      setUnlocked(false);
                      setKeyError(
                        isZh
                          ? "工坊档案密匙无效：必须以 VRR- 开头且长度不少于 10 位（示例 VRR-1895-CAME）。"
                          : "Invalid workshop key: must begin with VRR- and be at least 10 characters (e.g. VRR-1895-CAME)."
                      );
                    }}
                  >
                    {isZh ? "测试红宝石告警" : "Test Ruby Alert"}
                  </StgButton>
                </div>
              </form>
            </StgLeadedPane>
          </div>

          {/* Right: Optical Preferences & Live Calibration JSON */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <StgLeadedPane>
              <div className="mb-2 flex items-center gap-2">
                <StgIcon icon={Sliders} size="sm" className="text-[var(--stg-amber-text)]" />
                <h2 className="stg-display text-[17px] font-bold text-[var(--stg-ink)]">
                  {isZh ? "教堂画廊背光与铅框偏好" : "Gallery Backlight & Lead Came Controls"}
                </h2>
              </div>

              <div className="divide-y divide-[var(--stg-border-faint)]">
                <StgToggle
                  checked={galleryBacklight}
                  onChange={setGalleryBacklight}
                  label={isZh ? "画廊背光隔离辉光" : "Isolated Gallery Backlight Glow"}
                  description={
                    isZh
                      ? "通过 isolation: isolate 与 z-index: -1 将柔和宝石背光严格锁定在正文之下。"
                      : "Pins radial jewel backlight strictly behind text via isolation: isolate and z-index: -1."
                  }
                />
                <StgToggle
                  checked={cameBevel}
                  onChange={setCameBevel}
                  label={isZh ? "铅条嵌骨玻璃倒角反光" : "Lead Came Glass Bevel Specular"}
                  description={
                    isZh
                      ? "在 2px #16161A 铅条内缘保留 1px 玻璃切面折射高光。"
                      : "Preserves a crisp 1px interior glass bevel along every 2px #16161A lead came border."
                  }
                />
                <StgToggle
                  checked={clerestorySync}
                  onChange={setClerestorySync}
                  label={isZh ? "日光高窗石灰岩双极同步" : "Clerestory Limestone Daylight Sync"}
                  description={
                    isZh
                      ? "切至浅色模式时自动映射为 #F4F1EA 石灰岩与 #FCFBF8 透光玻璃格。"
                      : "Maps light polarity to sunlit #F4F1EA limestone and #FCFBF8 leaded glass panes."
                  }
                />
                <StgToggle
                  checked={rosetteMotion}
                  onChange={setRosetteMotion}
                  label={isZh ? "玫瑰花窗缓息动效" : "Rosette Clerestory Motion"}
                  description={
                    isZh
                      ? "启用 4.6 秒柔和光晕律动并自动遵循 prefers-reduced-motion。"
                      : "Enables calm 4.6s clerestory breathing while automatically respecting reduced motion."
                  }
                />
              </div>
            </StgLeadedPane>

            <StgLeadedPane showTransom={false}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="stg-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--stg-ink-muted)] uppercase">
                  <StgIcon icon={Terminal} size="xs" className="text-[var(--stg-jewel-text)]" />
                  <span>verriere.calibration.json</span>
                </span>
                <StgBadge tone="amber">LIVE JSON</StgBadge>
              </div>
              <div className="stg-well overflow-x-auto p-3">
                <pre className="stg-mono text-[11.5px] leading-[1.65] text-[var(--stg-ink-sub)]">
                  {configSnapshot}
                </pre>
              </div>
            </StgLeadedPane>
          </div>
        </div>
      </div>
    </div>
  );
}
