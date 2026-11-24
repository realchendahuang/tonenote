import {
  Bluetooth,
  Car,
  Flame,
  Lock,
  Minus,
  Music2,
  Pause,
  Play,
  Plus,
  Radio,
  ShieldCheck,
  Smartphone,
  Speaker,
  Sun,
  Thermometer,
  Unlock,
  Volume2,
  Wifi,
  Wind,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  HyperSquircleMark,
  MiBadge,
  MiButton,
  MiCard,
  MiControlTile,
  MiDeviceCard,
  MiIcon,
} from "../primitives";

export default function XiaomiHyperOSWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // HyperConnect Human x Car x Home device states
  const [phoneRelay, setPhoneRelay] = React.useState(true);
  const [su7Climate, setSu7Climate] = React.useState(true);
  const [su7Locked, setSu7Locked] = React.useState(true);
  const [acOn, setAcOn] = React.useState(true);
  const [acTemp, setAcTemp] = React.useState(23);
  const [speakerPlaying, setSpeakerPlaying] = React.useState(true);

  // Alive Control Center frosted tiles
  const [ctrl, setCtrl] = React.useState({
    wifi: true,
    bluetooth: true,
    hyperLink: true,
    hotspot: false,
    nightLight: false,
    dnd: false,
  });
  const [brightness, setBrightness] = React.useState(76);
  const [volume, setVolume] = React.useState(58);

  const toggleCtrl = (key: keyof typeof ctrl) => {
    setCtrl((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeDeviceCount = [phoneRelay, su7Climate, acOn, speakerPlaying].filter(Boolean).length;

  return (
    <div
      className="mi-alive-bg min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        color: "var(--mi-ink)",
        fontFamily: "var(--mi-font-sans)",
      }}
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top HyperConnect Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <HyperSquircleMark className="h-10 w-10" />
            <div>
              <h1
                className="text-[20px] font-bold tracking-[-0.02em]"
                style={{ fontFamily: "var(--mi-font-display)", color: "var(--mi-ink-display)" }}
              >
                {isZh ? "澎湃智联 · 人车家全生态控制中心" : "HyperConnect · Alive Control Hub"}
              </h1>
              <p className="text-[13px]" style={{ color: "var(--mi-ink-muted)" }}>
                {isZh
                  ? "统一管理随身手机、小米 SU7 智能座舱、米家空调与全屋声场设备"
                  : "Live control across Phone, Xiaomi SU7 Max, Mijia Smart AC, and Sound Pro"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <MiBadge tone="orange">
              <MiIcon icon={Radio} size="xs" />
              {isZh ? `${activeDeviceCount} / 4 设备活跃` : `${activeDeviceCount} / 4 Active`}
            </MiBadge>
            <MiButton
              variant="primary"
              size="sm"
              onClick={() => {
                setPhoneRelay(true);
                setSu7Climate(true);
                setAcOn(true);
                setSpeakerPlaying(true);
              }}
            >
              {isZh ? "启动回家全场景" : "Arrive Home Scene"}
            </MiButton>
          </div>
        </header>

        {/* Main 12-Col Layout: HyperConnect Device Grid (7) + Alive Control Center (5) */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Human x Car x Home 4 Flagship Device Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {/* 1. Phone */}
            <MiDeviceCard
              name="Xiaomi 15 Ultra"
              category={isZh ? "随身主设备" : "Primary Phone"}
              status={phoneRelay ? (isZh ? "妙享桌面流转中" : "App Relay Active") : isZh ? "本地模式" : "Local"}
              metric="92% · 5G"
              active={phoneRelay}
              accent="blue"
              icon={Smartphone}
              onToggle={() => setPhoneRelay((v) => !v)}
            >
              <MiBadge tone={phoneRelay ? "blue" : "neutral"}>
                {phoneRelay ? (isZh ? "剪贴板同步" : "Synced") : isZh ? "已暂停" : "Paused"}
              </MiBadge>
            </MiDeviceCard>

            {/* 2. Car SU7 Max */}
            <MiDeviceCard
              name="Xiaomi SU7 Max"
              category={isZh ? "智能座舱 · 银河灰" : "Smart EV · Galaxy Gray"}
              status={
                su7Climate
                  ? isZh
                    ? "座舱 22°C 备车中"
                    : "Cabin 22°C Ready"
                  : isZh
                    ? "驻车待命"
                    : "Parked"
              }
              metric="688 km"
              active={su7Climate}
              accent="orange"
              icon={Car}
              onToggle={() => setSu7Climate((v) => !v)}
            >
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSu7Locked((l) => !l)}
                  className="mi-control inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 text-[11.5px] font-medium focus-visible:outline-none"
                  style={{
                    borderRadius: "var(--mi-radius-pill)",
                    backgroundColor: su7Locked ? "var(--mi-bg-subtle)" : "var(--mi-primary-soft)",
                    color: su7Locked ? "var(--mi-ink-secondary)" : "var(--mi-primary-text)",
                  }}
                >
                  <MiIcon icon={su7Locked ? Lock : Unlock} size="xs" />
                  <span>{su7Locked ? (isZh ? "已落锁" : "Locked") : isZh ? "已解锁" : "Unlocked"}</span>
                </button>
              </div>
            </MiDeviceCard>

            {/* 3. Home AC */}
            <MiDeviceCard
              name={isZh ? "米家新风空调 Pro" : "Mijia Fresh Air AC"}
              category={isZh ? "客厅 · 自动柔风" : "Living Room · Eco"}
              status={acOn ? (isZh ? "运行中 · 湿度 46%" : "Cooling · RH 46%") : isZh ? "已关机" : "Standby"}
              metric={`${acTemp.toFixed(1)}°C`}
              active={acOn}
              accent="blue"
              icon={Thermometer}
              onToggle={() => setAcOn((v) => !v)}
            >
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={isZh ? "降低温度" : "Decrease temperature"}
                  onClick={() => setAcTemp((t) => Math.max(16, t - 1))}
                  className="mi-control flex h-7.5 w-7.5 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none"
                  style={{
                    backgroundColor: "var(--mi-bg-subtle)",
                    color: "var(--mi-ink)",
                  }}
                >
                  <MiIcon icon={Minus} size="xs" />
                </button>
                <button
                  type="button"
                  aria-label={isZh ? "升高温度" : "Increase temperature"}
                  onClick={() => setAcTemp((t) => Math.min(30, t + 1))}
                  className="mi-control flex h-7.5 w-7.5 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none"
                  style={{
                    backgroundColor: "var(--mi-bg-subtle)",
                    color: "var(--mi-ink)",
                  }}
                >
                  <MiIcon icon={Plus} size="xs" />
                </button>
              </div>
            </MiDeviceCard>

            {/* 4. Smart Speaker */}
            <MiDeviceCard
              name="Xiaomi Sound Pro"
              category={isZh ? "客厅声场 · 立体声" : "Spatial Stereo Pair"}
              status={
                speakerPlaying
                  ? isZh
                    ? "正在播放 · 无损音频"
                    : "Playing · Lossless"
                  : isZh
                    ? "已暂停"
                    : "Paused"
              }
              metric={speakerPlaying ? "03:14" : "--:--"}
              active={speakerPlaying}
              accent="orange"
              icon={Speaker}
              onToggle={() => setSpeakerPlaying((v) => !v)}
            >
              <button
                type="button"
                aria-label={speakerPlaying ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}
                onClick={() => setSpeakerPlaying((v) => !v)}
                className="mi-control inline-flex cursor-pointer items-center gap-1.5 px-3 py-1 text-[11.5px] font-medium focus-visible:outline-none"
                style={{
                  borderRadius: "var(--mi-radius-pill)",
                  backgroundColor: "var(--mi-primary-soft)",
                  color: "var(--mi-primary-text)",
                }}
              >
                <MiIcon icon={speakerPlaying ? Pause : Play} size="xs" />
                <span>{speakerPlaying ? (isZh ? "暂停" : "Pause") : isZh ? "续播" : "Play"}</span>
              </button>
            </MiDeviceCard>

            {/* Ecosystem Telemetry Banner spanning 2 cols */}
            <MiCard elevated className="sm:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "var(--mi-primary-soft)",
                      color: "var(--mi-primary-text)",
                    }}
                  >
                    <MiIcon icon={Flame} size="md" />
                  </span>
                  <div>
                    <div className="text-[14.5px] font-semibold" style={{ color: "var(--mi-ink)" }}>
                      {isZh ? "SU7 车手互联 · 导航与音乐无缝接力" : "SU7 Cockpit Handoff Active"}
                    </div>
                    <div className="text-[12.5px]" style={{ color: "var(--mi-ink-muted)" }}>
                      {isZh
                        ? "手机复制的地址已自动同步至中控大屏，上车即刻沿推荐路线出发"
                        : "Copied destination automatically synced to SU7 center screen for immediate departure"}
                    </div>
                  </div>
                </div>
                <MiBadge tone="success">{isZh ? "低延迟已连接" : "Connected"}</MiBadge>
              </div>
            </MiCard>
          </div>

          {/* Right: Alive Control Center Frosted Panel */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <MiCard glass className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[15px] font-semibold" style={{ color: "var(--mi-ink)" }}>
                    {isZh ? "灵动控制中心" : "Alive Control Center"}
                  </h2>
                  <p className="text-[12px]" style={{ color: "var(--mi-ink-muted)" }}>
                    {isZh ? "磨砂瓷片 · 即时响应" : "Frosted tiles · Instant state"}
                  </p>
                </div>
                <MiBadge tone="blue">Alive UI</MiBadge>
              </div>

              {/* 2x3 Frosted Control Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                <MiControlTile
                  active={ctrl.wifi}
                  onClick={() => toggleCtrl("wifi")}
                  icon={Wifi}
                  label="WLAN"
                  sublabel={ctrl.wifi ? "Mi-6E Home" : isZh ? "已关闭" : "Off"}
                />
                <MiControlTile
                  active={ctrl.bluetooth}
                  onClick={() => toggleCtrl("bluetooth")}
                  icon={Bluetooth}
                  label={isZh ? "蓝牙" : "Bluetooth"}
                  sublabel={ctrl.bluetooth ? "Sound Pro" : isZh ? "关闭" : "Off"}
                />
                <MiControlTile
                  active={ctrl.hyperLink}
                  onClick={() => toggleCtrl("hyperLink")}
                  icon={Zap}
                  label={isZh ? "澎湃互联" : "HyperLink"}
                  sublabel={ctrl.hyperLink ? "SU7 + Pad" : isZh ? "未开启" : "Off"}
                  accent="orange"
                />
                <MiControlTile
                  active={ctrl.hotspot}
                  onClick={() => toggleCtrl("hotspot")}
                  icon={Wind}
                  label={isZh ? "车机热点" : "Car Hotspot"}
                  sublabel={ctrl.hotspot ? "5GHz" : isZh ? "待命" : "Idle"}
                />
                <MiControlTile
                  active={ctrl.nightLight}
                  onClick={() => toggleCtrl("nightLight")}
                  icon={Sun}
                  label={isZh ? "节律护眼" : "TrueTone"}
                  sublabel={ctrl.nightLight ? (isZh ? "已开启" : "On") : isZh ? "关闭" : "Off"}
                  accent="orange"
                />
                <MiControlTile
                  active={ctrl.dnd}
                  onClick={() => toggleCtrl("dnd")}
                  icon={ShieldCheck}
                  label={isZh ? "专注勿扰" : "Focus"}
                  sublabel={ctrl.dnd ? (isZh ? "开启中" : "Active") : isZh ? "关闭" : "Off"}
                />
              </div>

              {/* Pill Range Sliders for Brightness & Volume */}
              <div className="space-y-3 pt-1">
                <label className="block space-y-1.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: "var(--mi-ink)" }}>
                      <MiIcon icon={Sun} size="xs" />
                      {isZh ? "屏幕亮度" : "Brightness"}
                    </span>
                    <span className="mi-tabular font-mono" style={{ color: "var(--mi-ink-muted)" }}>
                      {brightness}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="h-2.5 w-full cursor-pointer accent-[#2b73ff]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: "var(--mi-ink)" }}>
                      <MiIcon icon={Volume2} size="xs" />
                      {isZh ? "空间音量" : "Spatial Volume"}
                    </span>
                    <span className="mi-tabular font-mono" style={{ color: "var(--mi-ink-muted)" }}>
                      {volume}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="h-2.5 w-full cursor-pointer accent-[#e05a00]"
                  />
                </label>
              </div>
            </MiCard>

            {/* Media Capsule Card */}
            <MiCard className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center"
                  style={{
                    borderRadius: "var(--mi-radius-md)",
                    backgroundColor: "var(--mi-primary-soft)",
                    color: "var(--mi-primary-text)",
                  }}
                >
                  <MiIcon icon={Music2} size="md" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[13.5px] font-semibold" style={{ color: "var(--mi-ink)" }}>
                    {isZh ? "妙播 · 夜间驾驶歌单" : "Mi Cast · Night Drive"}
                  </div>
                  <div className="truncate text-[12px]" style={{ color: "var(--mi-ink-muted)" }}>
                    {speakerPlaying
                      ? isZh
                        ? "已流转至 Xiaomi Sound Pro"
                        : "Streaming to Sound Pro"
                      : isZh
                        ? "等待投送至音箱或 SU7"
                        : "Ready to cast to Speaker or SU7"}
                  </div>
                </div>
              </div>
              <MiButton variant="soft" size="sm" onClick={() => setSpeakerPlaying((v) => !v)}>
                {speakerPlaying ? (isZh ? "切回手机" : "Phone") : isZh ? "投送音箱" : "Cast"}
              </MiButton>
            </MiCard>
          </div>
        </div>
      </div>
    </div>
  );
}
