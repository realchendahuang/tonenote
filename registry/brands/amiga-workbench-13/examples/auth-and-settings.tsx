import { Check, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  AmgAccentPicker,
  AmgBadge,
  AmgButton,
  AmgIcon,
  AmgInput,
  AmgScreenBar,
  AmgToggle,
  AmgWindow,
  amgAccentClass,
  type AmgAccentId,
  type AmgLocale,
} from "../primitives";

export default function AmigaKickstartAuthSettings({ locale = "zh" }: { locale?: AmgLocale }) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<AmgAccentId>("orange");
  const [volumeName, setVolumeName] = React.useState("");
  const [romChecksum, setRomChecksum] = React.useState("");
  const [volErr, setVolErr] = React.useState("");
  const [romErr, setRomErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  const [palTiming, setPalTiming] = React.useState(false);
  const [floppyClick, setFloppyClick] = React.useState(true);
  const [interlace, setInterlace] = React.useState(false);
  const [fastRamBoost, setFastRamBoost] = React.useState(true);

  const fillDemo = () => {
    setVolumeName("DF0:CopperBench1.3");
    setRomChecksum("KS13-34005-C4F0F55F");
    setVolErr("");
    setRomErr("");
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    let ok = true;
    if (!volumeName.trim() || !volumeName.includes(":")) {
      setVolErr(
        isZh
          ? "请输入带设备冒号的合法卷标（如 DF0:CopperBench1.3）。"
          : "Enter a valid AmigaDOS device volume containing a colon (e.g. DF0:CopperBench1.3)."
      );
      ok = false;
    } else {
      setVolErr("");
    }
    if (!romChecksum.trim().startsWith("KS13-") || romChecksum.trim().length < 14) {
      setRomErr(
        isZh
          ? "Kickstart 1.3 校验码必须以 KS13- 开头且不少于 14 位。"
          : "Kickstart 1.3 checksum must start with KS13- (14+ characters)."
      );
      ok = false;
    } else {
      setRomErr("");
    }
    if (!ok) {
      setVerified(false);
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setVerified(true);
    }, 450);
  };

  const configPreview = [
    "; DEVS:system-configuration (232 bytes)",
    `VIDEO_STANDARD   = ${palTiming ? "PAL_50HZ_640x256" : "NTSC_60HZ_640x200"}`,
    `INTERLACE_MODE   = ${interlace ? "ON_640x400" : "OFF_NON_INTERLACED"}`,
    `FLOPPY_NO_CLICK  = ${floppyClick ? "ENABLED_QUIET" : "LEGACY_STEP_CLICK"}`,
    `FAST_RAM_512K    = ${fastRamBoost ? "MOUNTED_AT_C00000" : "CHIP_ONLY"}`,
    `WORKBENCH_ACCENT = ${accent.toUpperCase()}`,
    `ROM_CHECKSUM_OK  = ${verified ? "VERIFIED_34.5" : "PENDING"}`,
  ].join("\n");

  return (
    <div className={`amg-root ${amgAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <AmgScreenBar
        locale={locale}
        freeMemory={fastRamBoost ? "412,680" : "248,912"}
        rightSlot={<AmgAccentPicker value={accent} onChange={setAccent} locale={locale} />}
      />

      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--amg-border-strong)] pb-4">
          <div className="min-w-0 space-y-1.5">
            <AmgBadge tone="orange">KICKSTART v34.5 · PREFERENCES</AmgBadge>
            <h1 className="amg-display text-2xl font-bold text-[var(--amg-ink)]">
              {isZh ? "Kickstart 1.3 校验与工作台偏好" : "Kickstart 1.3 & Workbench Preferences"}
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 6 Columns: Kickstart ROM Verification Form */}
          <div className="min-w-0 lg:col-span-6">
            <AmgWindow
              title={isZh ? "Kickstart 1.3 ROM 挂载核验" : "Kickstart 1.3 ROM & Volume Mount"}
              statusText={
                verified
                  ? isZh
                    ? "状态：ROM 校验通过 · DF0: 就绪"
                    : "STATUS: ROM VERIFIED · DF0: READY"
                  : isZh
                    ? "状态：等待软盘插入与校验"
                    : "STATUS: WAITING FOR BOOT DISK"
              }
            >
              <form onSubmit={handleVerify} className="space-y-4" noValidate>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="amg-mono flex items-center gap-1.5 text-xs font-bold text-[var(--amg-ink)]">
                    <AmgIcon icon={KeyRound} size="sm" />
                    {isZh ? "启动软盘与 ROM 校验" : "Boot Disk & ROM Checksum"}
                  </span>
                  <AmgButton size="sm" variant="tray" onClick={fillDemo}>
                    <AmgIcon icon={Sparkles} size="xs" />
                    {isZh ? "填入演示凭据" : "Fill Demo Disk"}
                  </AmgButton>
                </div>

                <AmgInput
                  label={isZh ? "启动软盘卷标" : "Boot Volume Label"}
                  placeholder="DF0:CopperBench1.3"
                  value={volumeName}
                  onChange={(e) => setVolumeName(e.target.value)}
                  error={volErr}
                />

                <AmgInput
                  label={isZh ? "Kickstart 1.3 校验码 (KS13-*)" : "Kickstart 1.3 Checksum (KS13-*)"}
                  placeholder="KS13-34005-C4F0F55F"
                  value={romChecksum}
                  onChange={(e) => setRomChecksum(e.target.value)}
                  error={romErr}
                />

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <AmgButton type="submit" variant="accent" loading={loading}>
                    <AmgIcon icon={ShieldCheck} size="xs" />
                    {loading
                      ? isZh
                        ? "正在寻道校验..."
                        : "Seeking Track 0..."
                      : isZh
                        ? "校验并挂载 DF0:"
                        : "Verify & Mount DF0:"}
                  </AmgButton>
                  {verified ? (
                    <AmgBadge tone="green">
                      <AmgIcon icon={Check} size="xs" />
                      {isZh ? "ROM 34.5 校验通过" : "ROM 34.5 Verified"}
                    </AmgBadge>
                  ) : null}
                </div>
              </form>
            </AmgWindow>
          </div>

          {/* Right 6 Columns: 1985 Workbench Preferences & Live Config Dump */}
          <div className="min-w-0 lg:col-span-6">
            <AmgWindow
              title={isZh ? "Preferences · 硬件与显示偏好" : "Preferences · Display & Hardware"}
              statusText="DEVS:system-configuration"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--amg-ink)]">
                  <AmgIcon icon={Sliders} size="sm" />
                  <span className="amg-mono">
                    {isZh ? "实时写入 DEVS:system-configuration" : "Live DEVS:system-configuration"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <AmgToggle
                    checked={palTiming}
                    onChange={setPalTiming}
                    label={isZh ? "PAL 50Hz 扫描制式" : "PAL 50Hz Video"}
                    hint={isZh ? "关闭时为 NTSC 60Hz" : "NTSC 60Hz when off"}
                  />
                  <AmgToggle
                    checked={interlace}
                    onChange={setInterlace}
                    label={isZh ? "隔行扫描 640×400" : "Interlace 640×400"}
                    hint={isZh ? "加倍垂直清晰度" : "Double vertical lines"}
                  />
                  <AmgToggle
                    checked={floppyClick}
                    onChange={setFloppyClick}
                    label={isZh ? "空驱静音 (NoClick)" : "Floppy NoClick"}
                    hint={isZh ? "抑制 DF0: 空盘寻道声" : "Quiet empty DF0: seek"}
                  />
                  <AmgToggle
                    checked={fastRamBoost}
                    onChange={setFastRamBoost}
                    label={isZh ? "512K Fast RAM 扩展" : "512K Fast Expansion"}
                    hint={isZh ? "总可用内存翻倍" : "Doubles free memory"}
                  />
                </div>

                <div className="amg-recess overflow-x-auto p-3.5">
                  <pre className="amg-mono min-w-[300px] text-xs leading-relaxed text-[var(--amg-ink-sub)]">
                    {configPreview}
                  </pre>
                </div>
              </div>
            </AmgWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
