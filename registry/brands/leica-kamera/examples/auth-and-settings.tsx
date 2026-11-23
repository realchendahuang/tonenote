import { Aperture, Camera, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  LcaBadge,
  LcaBanner,
  LcaButton,
  LcaInput,
  LcaPanel,
  LcaSwitch,
  OptikonMark,
} from "../primitives";

type UserProfileSlot = "USER-1" | "USER-2" | "USER-3";

const PROFILE_SLOTS: Record<UserProfileSlot, { nameZh: string; nameEn: string; spec: string }> = {
  "USER-1": {
    nameZh: "纪实黑白 · 35mm 估焦",
    nameEn: "Street Monochrom · 35mm Zone",
    spec: "f/8 · AUTO ISO 6400 · DNG",
  },
  "USER-2": {
    nameZh: "肖像全开 · 50mm f/1.4",
    nameEn: "Portrait Wide-Open · 50mm f/1.4",
    spec: "f/1.4 · ISO 100 · ELEC SHUTTER",
  },
  "USER-3": {
    nameZh: "建筑低感 · 28mm 支架",
    nameEn: "Architectural Base ISO · 28mm",
    spec: "f/5.6 · ISO 64 · 2S TIMER",
  },
};

export default function LeicaKameraAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [bodySerial, setBodySerial] = React.useState("OPT-M11-5418");
  const [lensCode, setLensCode] = React.useState("50MM-F14-ASPH");
  const [activeSlot, setActiveSlot] = React.useState<UserProfileSlot>("USER-1");
  const [c2paSign, setC2paSign] = React.useState(true);
  const [monoDng, setMonoDng] = React.useState(true);
  const [autoDimBrightline, setAutoDimBrightline] = React.useState(true);
  const [silentShutter, setSilentShutter] = React.useState(false);
  const [registered, setRegistered] = React.useState(false);

  const normalizedSerial = bodySerial.trim().toUpperCase();
  const serialValid = /^OPT-(?:M11|SL3|Q3)-\d{4}$/.test(normalizedSerial);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serialValid) {
      setRegistered(false);
      return;
    }
    setRegistered(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lca-bg)",
        color: "var(--lca-ink)",
        fontFamily: "var(--lca-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--lca-surface)",
          borderColor: "var(--lca-hairline)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <OptikonMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="lca-engraved text-[var(--lca-ink-muted)]">
                CAMERA VAULT · 6-BIT LENS & C2PA SETTINGS
              </div>
              <h1
                style={{ fontFamily: "var(--lca-font-serif)" }}
                className="truncate text-base font-medium text-[var(--lca-ink)] sm:text-lg"
              >
                {isZh
                  ? "机身注册、6-Bit 镜头编码与光学设置"
                  : "Body Registration, 6-Bit Coding & Settings"}
              </h1>
            </div>
          </div>
          <LcaBadge tone="success" dot mono>
            FIRMWARE 2.1.4
          </LcaBadge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Body Registration & 6-Bit Lens Binding */}
          <LcaPanel
            className="lg:col-span-6"
            engravedLabel="01 · WETZLAR BODY REGISTRY & 6-BIT PROFILE"
            header={
              <span className="inline-flex items-center gap-2">
                <Camera size={14} style={{ color: "var(--lca-primary-ink)" }} />
                <span>{isZh ? "机身与卡口镜头档案绑定" : "Body & 6-Bit Lens Registration"}</span>
              </span>
            }
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <LcaInput
                label={isZh ? "顶盖蚀刻机身序列号" : "Top-Plate Engraved Body Serial"}
                value={bodySerial}
                onChange={(e) => {
                  setBodySerial(e.target.value);
                  setRegistered(false);
                }}
                mono
                placeholder="OPT-M11-5418"
                error={
                  serialValid
                    ? undefined
                    : isZh
                      ? "序列号无效：请输入 OPT-M11 / OPT-SL3 / OPT-Q3 开头的编号（如 OPT-M11-5418）"
                      : "Invalid serial: enter OPT-M11 / OPT-SL3 / OPT-Q3 format (e.g. OPT-M11-5418)"
                }
                hint={
                  serialValid
                    ? isZh
                      ? "序列号已通过韦茨拉尔光学档案校验。"
                      : "Verified against Wetzlar optical production ledger."
                    : undefined
                }
              />

              <LcaInput
                label={isZh ? "手动 6-Bit 镜头校正档案" : "Manual 6-Bit Lens Profile"}
                value={lensCode}
                onChange={(e) => setLensCode(e.target.value)}
                mono
                hint={
                  isZh
                    ? "当转接无 6-Bit 触点古董镜头时，将自动写入暗角与微透镜色移补偿。"
                    : "Applies vignetting and color-shift calibration for classic uncoded M lenses."
                }
              />

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <LcaButton type="submit" variant="primary" size="md" disabled={!serialValid}>
                  <ShieldCheck size={14} />
                  <span>{isZh ? "验证并绑定机身" : "Verify & Bind Body"}</span>
                </LcaButton>
                <LcaButton
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => {
                    setBodySerial("OPT-ERR");
                    setRegistered(false);
                  }}
                >
                  {isZh ? "测试错误校验" : "Test Error State"}
                </LcaButton>
              </div>

              {registered ? (
                <LcaBanner
                  tone="success"
                  title={
                    isZh ? `机身 ${normalizedSerial} 已绑定档案` : `Body ${normalizedSerial} Bound`
                  }
                  description={
                    isZh
                      ? `已关联 6-Bit 镜头配置 ${lensCode} 并同步 ${activeSlot} 自定义预设。`
                      : `Linked 6-bit lens profile ${lensCode} and synchronized ${activeSlot} user preset.`
                  }
                />
              ) : null}
            </form>
          </LcaPanel>

          {/* Right: Optical Switches & User Calibration Profiles */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <LcaPanel
              engravedLabel="02 · OPTICAL CAPTURE & PROVENANCE SWITCHES"
              header={
                <span className="inline-flex items-center gap-2">
                  <Sliders size={14} style={{ color: "var(--lca-info-ink)" }} />
                  <span>{isZh ? "拍摄安全与取景器偏好" : "Capture & Viewfinder Preferences"}</span>
                </span>
              }
            >
              <div className="space-y-4">
                <LcaSwitch
                  checked={c2paSign}
                  onChange={setC2paSign}
                  label={isZh ? "硬件级 C2PA 内容真实性签名" : "Hardware C2PA Content Credentials"}
                  description={
                    isZh
                      ? "每次释放快门即在专用安全芯片生成防篡改摄影凭证。"
                      : "Signs every exposure inside the dedicated hardware security enclave."
                  }
                />
                <LcaSwitch
                  checked={monoDng}
                  onChange={setMonoDng}
                  label={isZh ? "纯黑白 DNG 14-Bit 原始底片" : "Monochrom 14-Bit DNG Negative"}
                  description={
                    isZh
                      ? "锁定高宽容度黑白预览曲线并保留完整未压缩暗部动态范围。"
                      : "Locks high-latitude monochrome preview curves with full lossless DNG latitude."
                  }
                />
                <LcaSwitch
                  checked={autoDimBrightline}
                  onChange={setAutoDimBrightline}
                  label={isZh ? "旁轴亮线框环境光自动调光" : "Rangefinder Brightline Auto-Dim"}
                  description={
                    isZh
                      ? "暗夜街拍时自动降低取景框线亮度，避免眼部眩光干扰对焦。"
                      : "Attenuates optical brightlines automatically in low-light night reportage."
                  }
                />
                <LcaSwitch
                  checked={silentShutter}
                  onChange={setSilentShutter}
                  label={
                    isZh ? "静音电子快门（最高 1/16000s）" : "Silent Electronic Shutter (1/16000s)"
                  }
                  description={
                    isZh
                      ? "在音乐厅或画廊空间实现零机械快门声的大光圈拍摄。"
                      : "Enables completely silent wide-open f/1.4 capture in quiet concert or gallery rooms."
                  }
                />
              </div>
            </LcaPanel>

            <LcaPanel
              engravedLabel="03 · USER CALIBRATION PROFILE SLOTS"
              header={
                <span className="inline-flex items-center gap-2">
                  <Aperture size={14} style={{ color: "var(--lca-warning-ink)" }} />
                  <span>{isZh ? "机身自定义参数槽位" : "Camera User Profile Slots"}</span>
                </span>
              }
            >
              <div className="space-y-2">
                {(Object.keys(PROFILE_SLOTS) as UserProfileSlot[]).map((slot) => {
                  const active = activeSlot === slot;
                  const data = PROFILE_SLOTS[slot];
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setActiveSlot(slot)}
                      style={{
                        backgroundColor: active ? "var(--lca-primary-soft)" : "var(--lca-recessed)",
                        borderColor: active ? "var(--lca-primary-border)" : "var(--lca-hairline)",
                        borderRadius: "var(--lca-radius-sm)",
                      }}
                      className="lca-ctrl lca-focus flex w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2.5 text-left"
                    >
                      <div className="min-w-0">
                        <div
                          style={{
                            color: active ? "var(--lca-primary-ink)" : "var(--lca-ink)",
                          }}
                          className="truncate text-xs font-semibold"
                        >
                          {slot} · {isZh ? data.nameZh : data.nameEn}
                        </div>
                        <div
                          style={{ fontFamily: "var(--lca-font-mono)" }}
                          className="lca-tabular mt-0.5 text-[10px] text-[var(--lca-ink-muted)]"
                        >
                          {data.spec}
                        </div>
                      </div>
                      {active ? (
                        <LcaBadge tone="crimson" dot mono>
                          ACTIVE
                        </LcaBadge>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </LcaPanel>
          </div>
        </div>
      </main>
    </div>
  );
}
