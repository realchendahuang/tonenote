import {
  Aperture,
  Bluetooth,
  Camera,
  CheckCircle2,
  HardDrive,
  ShieldCheck,
  Sliders,
  Smartphone,
  Wifi,
} from "lucide-react";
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
type DngResolution = "60MP" | "36MP" | "18MP";
type FilmLook = "standard" | "monochrom-hc" | "selenium" | "chrome";
type FotosLinkMode = "wifi-5g" | "bluetooth" | "usbc-mfi";

interface RegisteredGear {
  serial: string;
  kind: "body" | "lens";
  model: string;
  coding: string;
  year: string;
  warranty: string;
}

const INITIAL_INVENTORY: RegisteredGear[] = [
  {
    serial: "OPT-M11-5418",
    kind: "body",
    model: "M11 Black Paint Brass",
    coding: "64GB Internal · FW 2.1.4",
    year: "2025",
    warranty: "Wetzlar 2028",
  },
  {
    serial: "OPT-M11-5812",
    kind: "body",
    model: "M11 Monochrom",
    coding: "256GB Internal · FW 2.1.4",
    year: "2026",
    warranty: "Wetzlar 2029",
  },
  {
    serial: "LNS-50F14-4920",
    kind: "lens",
    model: "Summilux-M 1:1.4/50 ASPH.",
    coding: "6-Bit Code #11728",
    year: "2024",
    warranty: "Certified",
  },
  {
    serial: "LNS-35F20-4819",
    kind: "lens",
    model: "APO-Summicron-M 1:2/35 ASPH.",
    coding: "6-Bit Code #11699",
    year: "2025",
    warranty: "Certified",
  },
];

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

  // Equipment registry state
  const [inventory, setInventory] = React.useState<RegisteredGear[]>(INITIAL_INVENTORY);
  const [bodySerial, setBodySerial] = React.useState("OPT-M11-5418");
  const [lensCode, setLensCode] = React.useState("50MM-F14-ASPH");
  const [registered, setRegistered] = React.useState(false);

  // Leica FOTOS pairing state
  const [fotosConnected, setFotosConnected] = React.useState(true);
  const [fotosLinkMode, setFotosLinkMode] = React.useState<FotosLinkMode>("wifi-5g");
  const [autoGeotag, setAutoGeotag] = React.useState(true);
  const [bgTransfer, setBgTransfer] = React.useState(true);

  // DNG / Monochrom & Optical capture preferences
  const [dngRes, setDngRes] = React.useState<DngResolution>("60MP");
  const [filmLook, setFilmLook] = React.useState<FilmLook>("monochrom-hc");
  const [activeSlot, setActiveSlot] = React.useState<UserProfileSlot>("USER-1");
  const [c2paSign, setC2paSign] = React.useState(true);
  const [monoDng, setMonoDng] = React.useState(true);
  const [autoDimBrightline, setAutoDimBrightline] = React.useState(true);
  const [silentShutter, setSilentShutter] = React.useState(false);

  const normalizedSerial = bodySerial.trim().toUpperCase();
  const serialValid = /^OPT-(?:M11|SL3|Q3)-\d{4}$/.test(normalizedSerial);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serialValid) {
      setRegistered(false);
      return;
    }
    setInventory((prev) => {
      if (prev.some((g) => g.serial === normalizedSerial)) return prev;
      return [
        {
          serial: normalizedSerial,
          kind: "body",
          model: normalizedSerial.includes("SL3")
            ? "SL3 Full-Frame Mirrorless"
            : normalizedSerial.includes("Q3")
              ? "Q3 Summilux 28 ASPH."
              : "M11 Rangefinder Body",
          coding: `6-Bit ${lensCode.trim() || "AUTO"}`,
          year: "2026",
          warranty: "Wetzlar Active",
        },
        ...prev,
      ];
    });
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
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <OptikonMark className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <div className="lca-engraved text-[var(--lca-ink-muted)]">
                LEICA FOTOS · CAMERA VAULT & EXIF PROFILES
              </div>
              <h1
                style={{ fontFamily: "var(--lca-font-serif)" }}
                className="truncate text-base font-medium text-[var(--lca-ink)] sm:text-lg"
              >
                {isZh
                  ? "Leica FOTOS 配对、机身器材库与 DNG 设定"
                  : "Leica FOTOS Pairing, Equipment Vault & DNG Profiles"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <LcaBadge tone={fotosConnected ? "success" : "neutral"} dot mono>
              {fotosConnected ? "FOTOS LINKED" : "FOTOS IDLE"}
            </LcaBadge>
            <LcaBadge tone="neutral" mono>
              FW 2.1.4
            </LcaBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Top Row: Leica FOTOS Pairing Console */}
        <LcaPanel
          engravedLabel="01 · LEICA FOTOS WIRELESS & MFi DIRECT LINK"
          header={
            <span className="inline-flex items-center gap-2">
              <Smartphone size={14} style={{ color: "var(--lca-primary-ink)" }} />
              <span>
                {isZh
                  ? "Leica FOTOS 移动端直连与实时取景"
                  : "Leica FOTOS Mobile Pairing & Live View"}
              </span>
            </span>
          }
        >
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="min-w-0 space-y-3 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-sm font-semibold text-[var(--lca-ink)]">
                    {normalizedSerial || "OPT-M11-5418"} · iPhone 16 Pro
                  </div>
                  <div className="text-xs text-[var(--lca-ink-secondary)]">
                    {fotosConnected
                      ? isZh
                        ? "已建立低延迟直连：支持 0.45m 近摄实时取景、DNG 后台传输与 GPS 地理坐标写入。"
                        : "Low-latency link active: supports 0.45m close-focus Live View, background DNG transfer, and GPS tagging."
                      : isZh
                        ? "无线连接已暂停，开启后自动唤醒蓝牙低功耗握手。"
                        : "Wireless bridge paused. Reconnect to resume BLE wake and 5GHz Wi-Fi transfer."}
                  </div>
                </div>
                <LcaButton
                  variant={fotosConnected ? "outline" : "primary"}
                  size="sm"
                  onClick={() => setFotosConnected((v) => !v)}
                >
                  {fotosConnected
                    ? isZh
                      ? "断开连接"
                      : "Disconnect"
                    : isZh
                      ? "重新连接 FOTOS"
                      : "Reconnect FOTOS"}
                </LcaButton>
              </div>

              {/* Connection transport selector */}
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    {
                      id: "wifi-5g",
                      icon: <Wifi size={13} />,
                      label: "Wi-Fi 5GHz",
                      speed: "42 MB/s",
                    },
                    {
                      id: "usbc-mfi",
                      icon: <HardDrive size={13} />,
                      label: "USB-C MFi",
                      speed: "115 MB/s",
                    },
                    {
                      id: "bluetooth",
                      icon: <Bluetooth size={13} />,
                      label: "BLE Wake",
                      speed: "GPS + Ctrl",
                    },
                  ] as const
                ).map((mode) => {
                  const active = fotosLinkMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setFotosLinkMode(mode.id)}
                      style={{
                        backgroundColor: active ? "var(--lca-primary-soft)" : "var(--lca-recessed)",
                        borderColor: active ? "var(--lca-primary-border)" : "var(--lca-hairline)",
                        borderRadius: "var(--lca-radius-sm)",
                      }}
                      className="lca-ctrl lca-focus flex min-w-0 cursor-pointer flex-col gap-1 border px-3 py-2 text-left"
                    >
                      <span
                        style={{ color: active ? "var(--lca-primary-ink)" : "var(--lca-ink)" }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold"
                      >
                        {mode.icon}
                        <span className="truncate">{mode.label}</span>
                      </span>
                      <span
                        style={{ fontFamily: "var(--lca-font-mono)" }}
                        className="lca-tabular text-[10px] text-[var(--lca-ink-muted)]"
                      >
                        {mode.speed}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Storage, Battery & FOTOS Auto Switches */}
            <div className="min-w-0 space-y-3 lg:col-span-5">
              <div
                style={{
                  backgroundColor: "var(--lca-recessed)",
                  borderColor: "var(--lca-hairline)",
                  borderRadius: "var(--lca-radius-sm)",
                }}
                className="grid grid-cols-2 gap-3 border p-3"
              >
                <div>
                  <div className="lca-engraved text-[var(--lca-ink-muted)]">
                    {isZh ? "机身内置存储" : "INTERNAL 64GB"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--lca-font-mono)" }}
                    className="lca-tabular mt-1 text-xs font-bold text-[var(--lca-ink)]"
                  >
                    41.2 GB {isZh ? "可用" : "FREE"}
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--lca-hairline)]">
                    <div className="h-full w-[36%] bg-[var(--lca-primary)]" />
                  </div>
                </div>
                <div>
                  <div className="lca-engraved text-[var(--lca-ink-muted)]">
                    {isZh ? "BP-SCL7 电池" : "BP-SCL7 BATTERY"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--lca-font-mono)" }}
                    className="lca-tabular mt-1 text-xs font-bold text-[var(--lca-ink)]"
                  >
                    84% · 590 {isZh ? "张" : "SHOTS"}
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--lca-hairline)]">
                    <div className="h-full w-[84%] bg-[var(--lca-success-ink)]" />
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <LcaSwitch
                  checked={autoGeotag}
                  onChange={setAutoGeotag}
                  label={isZh ? "自动同步移动设备 GPS 坐标" : "Automatic Mobile GPS Geotagging"}
                />
                <LcaSwitch
                  checked={bgTransfer}
                  onChange={setBgTransfer}
                  label={isZh ? "后台自动导入 DNG 原片至相册" : "Background DNG Transfer to FOTOS"}
                />
              </div>
            </div>
          </div>
        </LcaPanel>

        {/* Bottom 2-Column Main Settings Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Body Registration Form + Registered M-Body & Lens Serial Inventory */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <LcaPanel
              engravedLabel="02 · WETZLAR BODY REGISTRY & 6-BIT LENS CODING"
              header={
                <span className="inline-flex items-center gap-2">
                  <Camera size={14} style={{ color: "var(--lca-primary-ink)" }} />
                  <span>
                    {isZh ? "登记新机身与 6-Bit 镜头配置" : "Register Body & 6-Bit Lens Profile"}
                  </span>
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
                      ? "转接经典无触点 M 卡口镜头时，自动写入暗角与边缘色移光学补偿。"
                      : "Applies vignetting and color-shift calibration for uncoded vintage M lenses."
                  }
                />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <LcaButton type="submit" variant="primary" size="md" disabled={!serialValid}>
                    <ShieldCheck size={14} />
                    <span>{isZh ? "验证并写入器材库" : "Verify & Register Gear"}</span>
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
                    {isZh ? "模拟无效编号" : "Test Invalid Serial"}
                  </LcaButton>
                </div>

                {registered ? (
                  <LcaBanner
                    tone="success"
                    title={
                      isZh
                        ? `机身 ${normalizedSerial} 已绑定档案`
                        : `Body ${normalizedSerial} Registered`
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

            {/* Registered M-Body & Lens Serial Inventory */}
            <LcaPanel
              engravedLabel={`03 · REGISTERED EQUIPMENT VAULT (${inventory.length} UNITS)`}
              header={
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={14} style={{ color: "var(--lca-success-ink)" }} />
                  <span>
                    {isZh ? "已登记机身与 M 镜头序列号档案" : "Registered M-Body & Lens Serials"}
                  </span>
                </span>
              }
            >
              <div className="divide-y divide-[var(--lca-hairline)]">
                {inventory.map((gear) => (
                  <div
                    key={gear.serial}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          style={{ fontFamily: "var(--lca-font-mono)" }}
                          className="lca-tabular text-xs font-bold text-[var(--lca-ink)]"
                        >
                          {gear.serial}
                        </span>
                        <LcaBadge tone={gear.kind === "body" ? "crimson" : "brass"} mono>
                          {gear.kind === "body" ? "BODY" : "M-LENS"}
                        </LcaBadge>
                      </div>
                      <div className="truncate text-xs font-medium text-[var(--lca-ink-secondary)]">
                        {gear.model}
                      </div>
                      <div
                        style={{ fontFamily: "var(--lca-font-mono)" }}
                        className="text-[10px] text-[var(--lca-ink-muted)]"
                      >
                        {gear.coding} · {gear.year}
                      </div>
                    </div>
                    <LcaBadge tone="success" mono>
                      {gear.warranty}
                    </LcaBadge>
                  </div>
                ))}
              </div>
            </LcaPanel>
          </div>

          {/* Right: Triple-Resolution DNG, Monochrom Looks, Switches & User Profile Slots */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <LcaPanel
              engravedLabel="04 · TRIPLE-RESOLUTION DNG & MONOCHROM PROFILE"
              header={
                <span className="inline-flex items-center gap-2">
                  <Aperture size={14} style={{ color: "var(--lca-primary-ink)" }} />
                  <span>
                    {isZh ? "三重分辨率 DNG 与影调曲线" : "Triple-Resolution DNG & Film Looks"}
                  </span>
                </span>
              }
            >
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="lca-engraved text-[var(--lca-ink-muted)]">
                    {isZh ? "14-BIT 无损 DNG 像素输出" : "14-BIT LOSSLESS DNG RESOLUTION"}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "60MP", sub: "14-bit · 75MB" },
                        { id: "36MP", sub: "14-bit · 44MB" },
                        { id: "18MP", sub: "14-bit · 22MB" },
                      ] as const
                    ).map((r) => {
                      const active = dngRes === r.id;
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setDngRes(r.id)}
                          style={{
                            backgroundColor: active ? "var(--lca-primary)" : "var(--lca-recessed)",
                            color: active ? "var(--lca-on-primary)" : "var(--lca-ink)",
                            borderColor: active ? "var(--lca-primary)" : "var(--lca-hairline)",
                            borderRadius: "var(--lca-radius-sm)",
                          }}
                          className="lca-ctrl lca-focus cursor-pointer border px-2.5 py-2 text-left"
                        >
                          <div
                            style={{ fontFamily: "var(--lca-font-mono)" }}
                            className="lca-tabular text-xs font-bold"
                          >
                            {r.id}
                          </div>
                          <div
                            style={{
                              fontFamily: "var(--lca-font-mono)",
                              opacity: active ? 0.85 : 0.7,
                            }}
                            className="text-[10px]"
                          >
                            {r.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="lca-engraved text-[var(--lca-ink-muted)]">
                    {isZh ? "LEICA LOOKS 机内影调预设" : "LEICA LOOKS COLOR & B&W CURVE"}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: "monochrom-hc", zh: "高反差黑白 HC", en: "Monochrom HC Deep" },
                        { id: "chrome", zh: "经典反转片 Chrome", en: "Classic Chrome" },
                        { id: "selenium", zh: "硒调银盐 Selenium", en: "Selenium Toning" },
                        { id: "standard", zh: "自然标准 Standard", en: "Natural Standard" },
                      ] as const
                    ).map((look) => {
                      const active = filmLook === look.id;
                      return (
                        <button
                          key={look.id}
                          type="button"
                          onClick={() => setFilmLook(look.id)}
                          style={{
                            backgroundColor: active
                              ? "var(--lca-primary-soft)"
                              : "var(--lca-recessed)",
                            borderColor: active
                              ? "var(--lca-primary-border)"
                              : "var(--lca-hairline)",
                            color: active ? "var(--lca-primary-ink)" : "var(--lca-ink-secondary)",
                            borderRadius: "var(--lca-radius-sm)",
                          }}
                          className="lca-ctrl lca-focus cursor-pointer truncate border px-3 py-2 text-left text-xs font-medium"
                        >
                          {isZh ? look.zh : look.en}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </LcaPanel>

            <LcaPanel
              engravedLabel="05 · OPTICAL CAPTURE & PROVENANCE SWITCHES"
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
                      : "Locks high-latitude monochrome preview curves with lossless DNG latitude."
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
                      : "Enables silent wide-open f/1.4 capture in quiet concert or gallery rooms."
                  }
                />
              </div>
            </LcaPanel>

            <LcaPanel
              engravedLabel="06 · USER CALIBRATION PROFILE SLOTS"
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
