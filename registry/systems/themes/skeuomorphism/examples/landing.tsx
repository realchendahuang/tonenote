import {
  ArrowRight,
  BookOpen,
  Check,
  Disc,
  KeyRound,
  Lock,
  LockOpen,
  Play,
  Sliders,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import * as React from "react";
import {
  SkmAnalogNeedleGauge,
  SkmBinderRings,
  SkmButton,
  SkmChromeToggle,
  SkmCraftMark,
  SkmGlassWell,
  SkmIcon,
  SkmJewelLed,
  SkmMaterialSpecimen,
  SkmRotaryKnob,
  SkmScrewHead,
  SkmWaxStamp,
  type SkmLocale,
  type SkmMaterialKey,
} from "../primitives";

export default function SkeuomorphismLandingExample({ locale = "zh" }: { locale?: SkmLocale }) {
  const isZh = locale === "zh";

  // Interactive Leather Journal Clasp
  const [journalOpen, setJournalOpen] = React.useState(false);

  // Interactive Brushed-Steel Audio Deck Hero Controls
  const [deckPower, setDeckPower] = React.useState(true);
  const [tubeWarmth, setTubeWarmth] = React.useState(true);
  const [muted, setMuted] = React.useState(false);
  const [gain, setGain] = React.useState(70);
  const [resonance, setResonance] = React.useState(55);

  // 4-Material Anatomy Selector
  const [activeMat, setActiveMat] = React.useState<SkmMaterialKey>("leather");

  // Ruled Stationery Reservation State
  const [edition, setEdition] = React.useState<"atelier" | "master">("master");
  const [reserved, setReserved] = React.useState(false);

  const liveVu =
    !deckPower || muted
      ? 4
      : Math.min(98, Math.round(gain * 0.62 + resonance * 0.3 + (tubeWarmth ? 10 : 0)));

  const materialAnatomy: {
    key: SkmMaterialKey;
    title: string;
    spec: string;
    detail: string;
    specimen: "saddle-stitch" | "brushed-bevel" | "ruled-folio" | "glass-dome";
  }[] = [
    {
      key: "leather",
      title: isZh ? "缝线栗棕鞍革" : "Stitched Saddle Leather",
      spec: isZh ? "3.2mm 植鞣头层革" : "3.2mm Full-Grain Hide",
      detail: isZh
        ? "温润油光渐层叠加米白双股虚线缝线与压印烫金字样，赋予顶栏与封面厚重手艺感。"
        : "Burnished chestnut hide finish, inset cream saddle stitching, and gold-foil debossed lettering.",
      specimen: "saddle-stitch",
    },
    {
      key: "steel",
      title: isZh ? "拉丝阳极精钢" : "Brushed Stainless Steel",
      spec: isZh ? "316L 142° 阳极拉丝" : "316L 142° Satin Steel",
      detail: isZh
        ? "定向金属拉丝发丝纹、浅刻凹印铭牌字样与四角开槽机牙螺钉，呈现厚实面板工艺。"
        : "Directional 142° satin grain, fine brushed striations, stamped bevel lettering, and slotted corner screws.",
      specimen: "brushed-bevel",
    },
    {
      key: "paper",
      title: isZh ? "横线棉麻纸张" : "Warm Ruled Ivory Paper",
      spec: isZh ? "120gsm 棉麻横纹纸" : "120gsm Ruled Cotton",
      detail: isZh
        ? "暖白棉质纸面、蓝灰横线与双红页边线，搭配黄铜活页环与四层真实书页叠影。"
        : "Archival cotton sheet with fine slate ruling, double crimson margins, brass rings, and 4-layer page stacks.",
      specimen: "ruled-folio",
    },
    {
      key: "glass",
      title: isZh ? "嵌入式高光玻璃" : "Recessed Glossy Glass",
      spec: isZh ? "4.0mm 烟熏矿石玻璃" : "4.0mm Smoked Mineral Glass",
      detail: isZh
        ? "深邃烟熏黑曜玻璃槽、弧面高光折射层与宝石级琥珀/翠绿发光仪表。"
        : "Deep sunken obsidian well with curved top glare housing illuminated amber & emerald jewel meters.",
      specimen: "glass-dome",
    },
  ];

  const activeAnatomy = materialAnatomy.find((m) => m.key === activeMat) ?? materialAnatomy[0];

  const eqBars = React.useMemo(() => {
    return Array.from({ length: 12 }, (_, idx) => {
      if (!deckPower || muted) return 10;
      const wave = Math.abs(Math.sin((idx + 1) * (0.42 + resonance * 0.008)));
      return Math.max(16, Math.min(95, Math.round(wave * gain + (tubeWarmth ? 14 : 4))));
    });
  }, [deckPower, muted, gain, resonance, tubeWarmth]);

  return (
    <div className="skm-desk min-h-screen w-full min-w-0 overflow-x-hidden px-3 py-5 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Stitched Saddle Leather Top Navigation Bar */}
        <nav className="skm-leather rounded-[14px] p-1.5">
          <div className="skm-leather-stitch flex flex-wrap items-center justify-between gap-3 rounded-[10px] px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <SkmCraftMark className="h-7 w-7 shrink-0 text-[var(--skm-brass-hi)]" />
              <div className="min-w-0">
                <div
                  style={{ fontFamily: "var(--skm-font-display)" }}
                  className="skm-leather-deboss truncate text-sm font-extrabold tracking-tight sm:text-base"
                >
                  Atelier CraftDesk
                </div>
                <div
                  style={{ fontFamily: "var(--skm-font-mono)" }}
                  className="truncate text-[10px] tracking-[0.12em] text-[var(--skm-leather-ink-muted)] uppercase"
                >
                  {isZh ? "经典拟物 · 手工材质工作台" : "PHYSICAL CRAFT WORKBENCH"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{ fontFamily: "var(--skm-font-mono)" }}
                className="hidden items-center gap-1.5 rounded-[6px] border border-white/15 bg-black/30 px-2.5 py-1 text-[10px] font-semibold text-[var(--skm-leather-ink)] sm:inline-flex"
              >
                <SkmJewelLed tone={deckPower ? "emerald" : "off"} size="xs" pulse={deckPower} />
                {isZh ? "工艺编号 NO.030" : "EDITION NO.030"}
              </span>
              <SkmButton size="sm" variant="brass" onClick={() => setReserved(true)}>
                {reserved
                  ? isZh
                    ? "已盖章预留"
                    : "Reserved"
                  : isZh
                    ? "定制工坊套件"
                    : "Reserve Suite"}
                <SkmIcon icon={reserved ? Check : ArrowRight} size="xs" depth="none" />
              </SkmButton>
            </div>
          </div>
        </nav>

        {/* Hero Headline on Brushed Steel Nameplate */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: Interactive Leather-Bound Artisan Journal Cover */}
          <div className="min-w-0 lg:col-span-6">
            <div className="skm-leather h-full rounded-[16px] p-2.5">
              <div className="skm-leather-stitch flex h-full flex-col justify-between gap-5 rounded-[12px] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    style={{ fontFamily: "var(--skm-font-mono)" }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(245,224,190,0.38)] bg-black/30 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-[var(--skm-leather-ink)] uppercase"
                  >
                    <SkmJewelLed tone="amber" size="xs" pulse />
                    {isZh ? "手缝鞍革精装志" : "STITCHED SADDLE FOLIO"}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <SkmScrewHead finish="brass" angle={24} />
                    <SkmScrewHead finish="brass" angle={112} />
                  </div>
                </div>

                <div className="space-y-3">
                  <h1
                    style={{ fontFamily: "var(--skm-font-display)" }}
                    className="skm-leather-deboss text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl"
                  >
                    {isZh
                      ? "让数字界面重获真实器物的重量与温度。"
                      : "Digital tools forged with leather, steel, and archival paper."}
                  </h1>
                  <p className="text-xs leading-relaxed text-[var(--skm-leather-ink-muted)] sm:text-sm">
                    {isZh
                      ? "解开下方黄铜搭扣，立即翻阅内置横线棉纸内页；或转动右侧拉丝精钢音台的黄铜旋钮与镀铬开关，感受真实的实体阻尼与高光反射。"
                      : "Unfasten the brass clasp below to inspect the ruled ivory stationery within, or dial the brushed-steel audio console beside it."}
                  </p>
                </div>

                {/* Interactive Brass Clasp & Peeking Ruled Paper Preview */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <SkmButton variant="brass" size="md" onClick={() => setJournalOpen((o) => !o)}>
                      <SkmIcon icon={journalOpen ? LockOpen : Lock} size="sm" depth="none" />
                      {journalOpen
                        ? isZh
                          ? "扣合黄铜书扣"
                          : "Fasten Brass Clasp"
                        : isZh
                          ? "解开书扣 · 翻开纸页"
                          : "Unfasten Clasp & Open"}
                    </SkmButton>
                    <SkmButton
                      variant="gloss"
                      size="md"
                      led={deckPower ? "emerald" : "off"}
                      onClick={() => setDeckPower((p) => !p)}
                    >
                      <SkmIcon icon={Sparkles} size="sm" depth="none" />
                      {deckPower
                        ? isZh
                          ? "音台通电中"
                          : "Deck Powered"
                        : isZh
                          ? "唤醒模拟音台"
                          : "Wake Audio Deck"}
                    </SkmButton>
                  </div>

                  {/* Revealed Ruled Paper Insert inside Leather Cover */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      journalOpen ? "max-h-64 opacity-100" : "max-h-24 opacity-95"
                    }`}
                  >
                    <div className="skm-paper-ruled rounded-[10px] py-3.5 pr-4 pl-14">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{ fontFamily: "var(--skm-font-paper-title)" }}
                          className="text-sm font-bold text-[var(--skm-paper-ink)] sm:text-base"
                        >
                          {isZh
                            ? "Craftsman's Manifesto · 匠造手记"
                            : "Craftsman's Manifesto · Folio I"}
                        </span>
                        <SkmIcon
                          icon={BookOpen}
                          size="xs"
                          depth="none"
                          className="text-[var(--skm-ruby)]"
                        />
                      </div>
                      <p className="mt-1.5 text-xs leading-6 text-[var(--skm-paper-ink-secondary)]">
                        {journalOpen
                          ? isZh
                            ? "每一处凹印边缘、黄铜滚花刻度与横线纸边叠影，皆遵循工坊传统装帧与模拟音频仪表工序，伴随日间自然光与夜间台灯温润呈现。"
                            : "Every stamped bezel, knurled brass dial, and multi-layered cotton folio follows studio bookbinding and analog mastering craft — balanced from morning skylight to late-night desk lamps."
                          : isZh
                            ? "点击「解开书扣」展开完整横线棉纸手记与工艺说明……"
                            : "Click 'Unfasten Clasp' to unfold the archival ruled ivory sheet inside..."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Brushed-Steel Analog Audio & Control Deck */}
          <div className="min-w-0 lg:col-span-6">
            <div className="skm-steel flex h-full flex-col justify-between gap-5 rounded-[16px] p-4 sm:p-6">
              {/* Bolted Top Faceplate Strip */}
              <div className="flex items-center justify-between gap-2 border-b border-black/15 pb-3">
                <div className="flex items-center gap-2">
                  <SkmScrewHead finish="steel" angle={14} />
                  <span
                    style={{ fontFamily: "var(--skm-font-mono)" }}
                    className="skm-letterpress text-[11px] font-bold tracking-[0.14em] uppercase"
                  >
                    MK-IV BRUSHED STEEL CONSOLE
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <SkmJewelLed tone={deckPower ? "emerald" : "off"} pulse={deckPower} size="sm" />
                  <SkmScrewHead finish="steel" angle={130} />
                </div>
              </div>

              {/* Recessed Smoked Glass VU & Harmonic Spectrum */}
              <SkmGlassWell
                title={isZh ? "嵌入式烟熏玻璃模拟表盘" : "RECESSED SMOKED-GLASS TELEMETRY"}
                status={
                  !deckPower
                    ? isZh
                      ? "断电"
                      : "OFF"
                    : muted
                      ? isZh
                        ? "静音"
                        : "MUTE"
                      : `${liveVu} VU`
                }
                tone={!deckPower ? "off" : muted ? "ruby" : "amber"}
                pulse={deckPower && !muted}
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="min-w-0 sm:col-span-6">
                    <SkmAnalogNeedleGauge value={liveVu} label="WARMTH VU" unit="%" />
                  </div>
                  <div className="min-w-0 flex flex-col justify-between rounded-[8px] border border-white/10 bg-black/40 p-3 sm:col-span-6">
                    <div className="flex items-end justify-between gap-1 h-16">
                      {eqBars.map((h, i) => (
                        <span
                          key={i}
                          style={{
                            height: `${h}%`,
                            background:
                              h > 78
                                ? "linear-gradient(180deg, #ff6b63, #f5a623)"
                                : "linear-gradient(180deg, #f5b342, #26b864)",
                          }}
                          className="flex-1 rounded-t-[2px] transition-all duration-150"
                        />
                      ))}
                    </div>
                    <div
                      style={{ fontFamily: "var(--skm-font-mono)" }}
                      className="mt-2 flex items-center justify-between text-[10px] text-[var(--skm-glass-ink-muted)] tabular-nums"
                    >
                      <span>{tubeWarmth ? "CLASS-A TUBE" : "SOLID STATE"}</span>
                      <span className="text-[var(--skm-amber)]">
                        {gain}dB / {resonance}%
                      </span>
                    </div>
                  </div>
                </div>
              </SkmGlassWell>

              {/* Live Knurled Knobs & Chrome Toggle Switches */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="skm-steel-inset min-w-0 grid grid-cols-2 gap-2 rounded-[12px] p-3 sm:col-span-7">
                  <div className="min-w-0">
                    <SkmRotaryKnob
                      label={isZh ? "黄铜增益" : "GAIN"}
                      value={gain}
                      onChange={setGain}
                      unit="dB"
                      finish="brass"
                      size="sm"
                    />
                  </div>
                  <div className="min-w-0">
                    <SkmRotaryKnob
                      label={isZh ? "精钢共鸣" : "TONE"}
                      value={resonance}
                      onChange={setResonance}
                      unit="%"
                      finish="steel"
                      size="sm"
                    />
                  </div>
                </div>

                <div className="skm-steel-inset min-w-0 flex flex-col justify-between gap-3 rounded-[12px] p-3.5 sm:col-span-5">
                  <SkmChromeToggle
                    checked={deckPower}
                    onChange={setDeckPower}
                    label={isZh ? "主电源" : "Power"}
                    tone="emerald"
                  />
                  <SkmChromeToggle
                    checked={tubeWarmth}
                    onChange={setTubeWarmth}
                    label={isZh ? "电子管" : "Tube"}
                    tone="amber"
                  />
                </div>
              </div>

              {/* Glossy Dark-Bevel Transport Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/15 pt-3">
                <div className="flex flex-wrap items-center gap-2">
                  <SkmButton
                    size="sm"
                    variant="gloss"
                    led={deckPower && !muted ? "emerald" : "off"}
                    onClick={() => {
                      setDeckPower(true);
                      setMuted(false);
                    }}
                  >
                    <SkmIcon icon={Play} size="xs" depth="none" />
                    {isZh ? "试听声场" : "Audition"}
                  </SkmButton>
                  <SkmButton
                    size="sm"
                    variant="steel"
                    pressed={muted}
                    led={muted ? "ruby" : "off"}
                    onClick={() => setMuted((m) => !m)}
                  >
                    <SkmIcon icon={muted ? VolumeX : Volume2} size="xs" depth="embossed" />
                    {muted ? (isZh ? "取消静音" : "Unmute") : isZh ? "静音" : "Mute"}
                  </SkmButton>
                </div>
                <div className="flex items-center gap-1.5">
                  <SkmScrewHead finish="steel" angle={82} size={11} />
                  <SkmScrewHead finish="steel" angle={20} size={11} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Four-Material Craft Anatomy Strip */}
        <section className="skm-steel rounded-[16px] p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                style={{ fontFamily: "var(--skm-font-display)" }}
                className="skm-letterpress text-lg font-bold sm:text-xl"
              >
                {isZh ? "四大真实物理材质解剖" : "Four-Material Craft Anatomy"}
              </h2>
              <p className="text-xs text-[var(--skm-steel-ink-secondary)]">
                {isZh
                  ? "点击任意工艺样本，查看其物理材质构建规范。"
                  : "Select any tactile specimen to inspect its physical construction details."}
              </p>
            </div>
            <span
              style={{ fontFamily: "var(--skm-font-mono)" }}
              className="skm-glass-well rounded-[6px] px-2.5 py-1 text-[10px] font-bold text-[var(--skm-amber)]"
            >
              {activeAnatomy.spec}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {materialAnatomy.map((item) => {
              const selected = item.key === activeMat;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveMat(item.key)}
                  className={`skm-btn flex min-w-0 cursor-pointer items-center gap-3 rounded-[11px] p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)] ${
                    selected ? "skm-btn-gloss" : "skm-btn-steel"
                  }`}
                >
                  <SkmMaterialSpecimen kind={item.specimen} className="h-11 w-11 shrink-0" />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold sm:text-[13px]">{item.title}</div>
                    <div
                      style={{ fontFamily: "var(--skm-font-mono)" }}
                      className="mt-0.5 truncate text-[10px] opacity-75"
                    >
                      {item.spec}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="skm-paper mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[10px] p-4">
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2">
                <SkmJewelLed tone="amber" size="xs" />
                <span className="text-sm font-bold text-[var(--skm-paper-ink)]">
                  {activeAnatomy.title}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--skm-paper-ink-secondary)]">
                {activeAnatomy.detail}
              </p>
            </div>
            <SkmIcon
              icon={Sliders}
              size="md"
              depth="none"
              className="shrink-0 text-[var(--skm-brass-lo)]"
            />
          </div>
        </section>

        {/* Warm Ruled Stationery Edition Reservation Sheet */}
        <section className="relative pt-2">
          <SkmBinderRings count={6} finish="brass" className="relative z-10 -mb-3" />
          <div className="skm-paper-ruled rounded-[14px] py-6 pr-5 pl-14 sm:pr-8 sm:pl-16">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 space-y-2 lg:col-span-7">
                <span
                  style={{ fontFamily: "var(--skm-font-mono)" }}
                  className="text-[10px] font-bold tracking-[0.14em] text-[var(--skm-paper-ink-muted)] uppercase"
                >
                  {isZh ? "工坊手账预约单 · FOLIO ORDER" : "ATELIER EDITION LEDGER"}
                </span>
                <h2
                  style={{ fontFamily: "var(--skm-font-paper-title)" }}
                  className="text-xl font-bold text-[var(--skm-paper-ink)] sm:text-2xl"
                >
                  {isZh
                    ? "Bespoke Craft Suite · 选择您的桌面工艺套件"
                    : "Bespoke Craft Suite · Select Your Workbench Edition"}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--skm-paper-ink-secondary)] sm:text-sm">
                  {isZh
                    ? "包含手缝马鞍革护套、MK-IV 拉丝精钢声学前级、120gsm 横线棉纸手账簿与黄铜校调套件。"
                    : "Includes the hand-stitched saddle leather cover, MK-IV brushed-steel audio console, ruled cotton folio, and brass calibration kit."}
                </p>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  {(
                    [
                      {
                        id: "atelier",
                        name: isZh ? "工坊标准版 · 手账 + 音台" : "Atelier Core · Folio & Deck",
                        icon: Disc,
                      },
                      {
                        id: "master",
                        name: isZh ? "大师全套包 · 含完整机架" : "Master Suite · Full Studio Rack",
                        icon: KeyRound,
                      },
                    ] as const
                  ).map((opt) => (
                    <SkmButton
                      key={opt.id}
                      size="sm"
                      variant={edition === opt.id ? "leather" : "steel"}
                      pressed={edition === opt.id}
                      onClick={() => setEdition(opt.id)}
                    >
                      <SkmIcon icon={opt.icon} size="xs" depth="none" />
                      {opt.name}
                    </SkmButton>
                  ))}
                </div>
              </div>

              <div className="min-w-0 flex flex-col items-start gap-3 border-t border-[var(--skm-paper-border)] pt-4 lg:col-span-5 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                <div className="flex items-center gap-2">
                  <SkmWaxStamp
                    stamped={reserved}
                    label={
                      reserved
                        ? isZh
                          ? "火漆已签章"
                          : "WAX SEALED"
                        : isZh
                          ? "待盖火漆章"
                          : "STAMP TO RESERVE"
                    }
                    onClick={() => setReserved((r) => !r)}
                  />
                </div>
                <p className="text-xs text-[var(--skm-paper-ink-muted)] lg:text-right">
                  {reserved
                    ? isZh
                      ? `已签发「${edition === "master" ? "大师全套包" : "工坊标准版"}」工艺档案编号 #030-A。`
                      : `Issued craft docket #030-A for the ${edition === "master" ? "Master Suite" : "Atelier Core"}.`
                    : isZh
                      ? "点击火漆印章或按钮，立即在棉纸账页加盖确认印记。"
                      : "Stamp the crimson wax seal to log your bespoke studio reservation."}
                </p>
                <SkmButton
                  variant={reserved ? "gloss" : "brass"}
                  size="md"
                  led={reserved ? "emerald" : "amber"}
                  onClick={() => setReserved((r) => !r)}
                >
                  {reserved
                    ? isZh
                      ? "撤销签章"
                      : "Lift Seal"
                    : isZh
                      ? "加盖火漆 · 启用套件"
                      : "Apply Wax Seal"}
                </SkmButton>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
