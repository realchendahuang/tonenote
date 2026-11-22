import * as React from "react";
import {
  CheckCircle2,
  Plus,
  Radio,
  Send,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  VrgButton,
  VrgScorecard,
  VrgSectionHeader,
  VrgShell,
  VrgSlashBadge,
  VrgSlashBar,
  VrgStoryStream,
  type VrgLocale,
  type VrgScorecardData,
  type VrgStreamItem,
} from "../primitives";

interface DevicePreset {
  id: string;
  name: string;
  categoryZh: string;
  categoryEn: string;
  price: string;
  subScores: { design: number; perf: number; battery: number; software: number };
  goodZh: string[];
  goodEn: string[];
  badZh: string[];
  badEn: string[];
}

const PRESETS: DevicePreset[] = [
  {
    id: "kino-fold",
    name: "KINO FOLD 6 PRO",
    categoryZh: "折叠旗舰",
    categoryEn: "FOLDABLE",
    price: "$1,499",
    subScores: { design: 9.0, perf: 8.5, battery: 8.5, software: 8.0 },
    goodZh: [
      "展开厚度仅 4.3mm，配钛合金零缝隙铰链",
      "内外双 120Hz LTPO 屏幕亮度一致无偏色",
      "桌面级多窗分屏手势稳定顺滑",
    ],
    goodEn: [
      "4.3mm unfolded chassis with zero-gap titanium hinge",
      "Matched 120Hz LTPO displays with balanced calibration",
      "Reliable multi-window split gestures for heavy travel",
    ],
    badZh: [
      "长焦夜景解析力落后同价位直板影像旗舰",
      "标配包装盒未附带 45W 快充适配器",
    ],
    badEn: [
      "Low-light telephoto trails traditional slab flagships",
      "No 45W charging brick included in the retail box",
    ],
  },
  {
    id: "neko-anc",
    name: "NEKO STUDIO ANC",
    categoryZh: "无线耳机",
    categoryEn: "AUDIO",
    price: "$379",
    subScores: { design: 9.0, perf: 9.5, battery: 9.0, software: 8.5 },
    goodZh: [
      "48 小时连续降噪续航，USB-C 无损直连零延迟",
      "金属物理阻尼音量旋钮，盲操手感极佳",
      "耳罩支持磁吸免工具快速更换",
    ],
    goodEn: [
      "48-hour ANC endurance plus lossless USB-C DAC mode",
      "Tactile knurled aluminum dial beats touch gestures",
      "Magnetic snap-on ear cushions replace in seconds",
    ],
    badZh: [
      "便携收纳包体积偏大，不易塞进扁平通勤包",
      "多设备蓝牙切换偶尔需要 2 秒缓冲",
    ],
    badEn: [
      "Hardshell carry case takes up generous backpack space",
      "Multipoint Bluetooth handoff takes roughly two seconds",
    ],
  },
  {
    id: "helios-x",
    name: "HELIOS HANDHELD X",
    categoryZh: "便携掌机",
    categoryEn: "GAMING",
    price: "$699",
    subScores: { design: 8.0, perf: 8.0, battery: 6.5, software: 7.5 },
    goodZh: [
      "7.4 英寸 HDR 120Hz OLED 屏幕观感出众",
      "霍尔摇杆与微动肩键零漂移、回弹利落",
    ],
    goodEn: [
      "7.4-inch 120Hz HDR OLED pops across dark indie scenes",
      "Hall-effect sticks and crisp micro-switch bumpers",
    ],
    badZh: [
      "28W 满功耗运行 3A 大作续航不足 2 小时",
      "高负载下顶部出风口风扇高频声较明显",
    ],
    badEn: [
      "Under 2 hours battery life at full 28W AAA wattage",
      "Noticeable fan pitch under sustained peak load",
    ],
  },
];

export default function VergeWorkspaceExample({
  locale = "zh",
}: {
  locale?: VrgLocale;
}) {
  const isZh = locale === "zh";
  const [presetId, setPresetId] = React.useState<string>(PRESETS[0].id);
  const activePreset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const [scores, setScores] = React.useState(activePreset.subScores);
  const [extraGood, setExtraGood] = React.useState<string[]>([]);
  const [newGoodText, setNewGoodText] = React.useState("");
  const [quickHeadline, setQuickHeadline] = React.useState("");
  const [quickBeat, setQuickBeat] = React.useState<"AI" | "GEAR" | "POLICY">("GEAR");
  const [publishedBanner, setPublishedBanner] = React.useState(false);

  const [stream, setStream] = React.useState<VrgStreamItem[]>([
    {
      id: "desk-1",
      time: "12:04 PM",
      category: isZh ? "评测室" : "REVIEW LAB",
      categoryKey: "gear",
      tone: "mint",
      headline: isZh
        ? "Kino Fold 6 电池循环实测完成：8.5 分计分卡准备解禁"
        : "Kino Fold 6 battery rundown complete: 8.5 scorecard queued for embargo lift",
      blurb: isZh
        ? "视频连续播放 14 小时 18 分钟，较上代提升 21%。"
        : "Clocked 14h 18m video playback, up 21% over last year's chassis.",
      author: "DESK // LAB",
      likes: 42,
    },
    {
      id: "desk-2",
      time: "11:20 AM",
      category: "AI",
      categoryKey: "ai",
      tone: "uv",
      headline: isZh
        ? "端侧代码模型量化对比表已同步至专题页"
        : "Quantized local coding model comparison table synced to feature deck",
      blurb: isZh
        ? "已补充 4-bit 与 8-bit 精度在 16GB 统一内存上的吞吐差异。"
        : "Added 4-bit vs 8-bit throughput curves on 16GB unified memory.",
      author: "DESK // AI",
      likes: 29,
    },
  ]);

  const handleSelectPreset = (preset: DevicePreset) => {
    setPresetId(preset.id);
    setScores(preset.subScores);
    setExtraGood([]);
  };

  const avgScore =
    Math.round(
      ((scores.design + scores.perf + scores.battery + scores.software) / 4) * 2
    ) / 2;

  const scorecardData: VrgScorecardData = {
    productName: activePreset.name,
    category: isZh ? activePreset.categoryZh : activePreset.categoryEn,
    score: avgScore,
    price: activePreset.price,
    verdict:
      avgScore >= 8.5
        ? isZh
          ? "编辑部一致认可的高水准产品，可直接授予编辑精选徽章并同步头版评测条。"
          : "Consensus newsroom standout — cleared for Editors' Choice badge and frontpage strip."
        : avgScore >= 7.5
          ? isZh
            ? "综合表现稳健且特色鲜明，建议在正文中明确说明续航或价格取舍。"
            : "Strong overall performer — highlight clear battery or price trade-offs in the deck."
          : isZh
            ? "存在明显短板，需补充固件更新追踪与替代机型选购建议。"
            : "Notable trade-offs detected — pair with firmware follow-up and buyer alternatives.",
    goodStuff: [
      ...(isZh ? activePreset.goodZh : activePreset.goodEn),
      ...extraGood,
    ],
    badStuff: isZh ? activePreset.badZh : activePreset.badEn,
    testedNote: isZh
      ? `编辑台实时演算 · 设计 ${scores.design.toFixed(1)} / 性能 ${scores.perf.toFixed(1)} / 续航 ${scores.battery.toFixed(1)}`
      : `LIVE DESK CALC · DESIGN ${scores.design.toFixed(1)} / PERF ${scores.perf.toFixed(1)} / BATT ${scores.battery.toFixed(1)}`,
  };

  const handlePublishQuickPost = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickHeadline.trim();
    if (!trimmed) return;
    const entry: VrgStreamItem = {
      id: `live-${Date.now()}`,
      time: "JUST NOW",
      category: quickBeat,
      categoryKey: quickBeat.toLowerCase(),
      tone: quickBeat === "AI" ? "uv" : quickBeat === "POLICY" ? "magenta" : "mint",
      headline: trimmed,
      blurb: isZh
        ? `由编辑台直接推送至实时 Story Stream（关联设备：${activePreset.name}）。`
        : `Dispatched live from the newsroom desk (linked review: ${activePreset.name}).`,
      author: "YOU // EDITOR",
      likes: 1,
      linkLabel: isZh ? "刚刚发布" : "LIVE NOW",
    };
    setStream((prev) => [entry, ...prev]);
    setQuickHeadline("");
    setPublishedBanner(true);
    window.setTimeout(() => setPublishedBanner(false), 1800);
  };

  const handleAddGood = (e: React.FormEvent) => {
    e.preventDefault();
    const val = newGoodText.trim();
    if (!val) return;
    setExtraGood((prev) => [...prev, val]);
    setNewGoodText("");
  };

  const metrics: {
    key: keyof typeof scores;
    label: string;
  }[] = [
    { key: "design", label: isZh ? "工业设计" : "INDUSTRIAL DESIGN" },
    { key: "perf", label: isZh ? "性能与散热" : "PERFORMANCE" },
    { key: "battery", label: isZh ? "续航表现" : "BATTERY LIFE" },
    { key: "software", label: isZh ? "软件与生态" : "SOFTWARE" },
  ];

  return (
    <VrgShell>
      <VrgSlashBar height={5} />

      <div className="mx-auto max-w-[1280px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Desk Masthead */}
        <VrgSectionHeader
          title={isZh ? "编辑台与计分卡工坊" : "NEWSROOM & SCORECARD DESK"}
          deck={
            isZh
              ? "实时推送 Story Stream 快讯并动态校准 10 分制硬件评测卡"
              : "Dispatch live Story Stream notes and calibrate 10-point hardware scorecards"
          }
          accent="mint"
          rightSlot={
            <VrgSlashBadge tone="live">
              <Radio size={12} strokeWidth={2} />
              <span>{isZh ? "解禁倒计时 01:14" : "EMBARGO T-01:14"}</span>
            </VrgSlashBadge>
          }
        />

        {/* Workspace 12-Col Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column (7 cols): Interactive Scorecard Builder */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            {/* Device Preset Tabs */}
            <div
              style={{
                backgroundColor: "var(--vrg-surface)",
                borderColor: "var(--vrg-border)",
              }}
              className="min-w-0 space-y-4 rounded-[2px] border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="vrg-mono inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[var(--vrg-mint-text)]">
                  <SlidersHorizontal size={13} strokeWidth={2} />
                  <span>{isZh ? "选择在审硬件样机" : "SELECT REVIEW UNIT"}</span>
                </span>
                <span className="vrg-mono text-[11px] font-bold uppercase text-[var(--vrg-ink-muted)]">
                  {isZh ? "0.5 步进自动汇总" : "AUTO 0.5-PT ROLLUP"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {PRESETS.map((p) => {
                  const active = p.id === activePreset.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectPreset(p)}
                      style={{
                        backgroundColor: active
                          ? "var(--vrg-mint)"
                          : "var(--vrg-bg)",
                        color: active
                          ? "var(--vrg-mint-ink)"
                          : "var(--vrg-ink)",
                        borderColor: active
                          ? "var(--vrg-mint)"
                          : "var(--vrg-border)",
                      }}
                      className="min-w-0 cursor-pointer rounded-[2px] border p-2.5 text-left"
                    >
                      <div className="vrg-mono text-[10px] font-bold uppercase opacity-80">
                        {isZh ? p.categoryZh : p.categoryEn} · {p.price}
                      </div>
                      <div className="vrg-display truncate text-base font-bold uppercase">
                        {p.name}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Sub-Score Calibration Sliders */}
              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                {metrics.map((m) => (
                  <div
                    key={m.key}
                    style={{
                      backgroundColor: "var(--vrg-bg)",
                      borderColor: "var(--vrg-border)",
                    }}
                    className="min-w-0 rounded-[2px] border p-3"
                  >
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <label
                        htmlFor={`vrg-sub-${m.key}`}
                        className="vrg-mono font-bold uppercase text-[var(--vrg-ink-secondary)]"
                      >
                        {m.label}
                      </label>
                      <span className="vrg-mono font-bold text-[var(--vrg-mint-text)]">
                        {scores[m.key].toFixed(1)}
                      </span>
                    </div>
                    <input
                      id={`vrg-sub-${m.key}`}
                      type="range"
                      min={4}
                      max={10}
                      step={0.5}
                      value={scores[m.key]}
                      onChange={(e) =>
                        setScores((prev) => ({
                          ...prev,
                          [m.key]: Number(e.target.value),
                        }))
                      }
                      style={{ accentColor: "var(--vrg-uv)" }}
                      className="w-full cursor-pointer"
                    />
                  </div>
                ))}
              </div>

              {/* Append a Good Stuff Bullet */}
              <form
                onSubmit={handleAddGood}
                className="flex flex-wrap items-center gap-2 pt-1"
              >
                <input
                  type="text"
                  value={newGoodText}
                  onChange={(e) => setNewGoodText(e.target.value)}
                  placeholder={
                    isZh
                      ? "补充一条实验室亮点（如：Wi-Fi 7 吞吐稳定）..."
                      : "Add a lab highlight (e.g. rock-solid Wi-Fi 7 speed)..."
                  }
                  style={{
                    backgroundColor: "var(--vrg-bg)",
                    borderColor: "var(--vrg-border)",
                    color: "var(--vrg-ink)",
                  }}
                  className="min-w-0 flex-1 rounded-[2px] border px-3 py-1.5 text-xs outline-none focus:border-[var(--vrg-mint)]"
                />
                <VrgButton type="submit" size="sm" variant="uv">
                  <Plus size={12} strokeWidth={2} />
                  <span>{isZh ? "加入优点" : "ADD PRO"}</span>
                </VrgButton>
              </form>
            </div>

            {/* Live Computed Hardware Review Scorecard */}
            <VrgScorecard data={scorecardData} locale={locale} />
          </div>

          {/* Right Column (5 cols): Live Story Stream Composer & Rail */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <form
              onSubmit={handlePublishQuickPost}
              style={{
                backgroundColor: "var(--vrg-surface)",
                borderColor: "var(--vrg-border-strong)",
              }}
              className="min-w-0 space-y-3 rounded-[2px] border-2 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="vrg-display text-lg font-bold uppercase text-[var(--vrg-ink)]">
                  {isZh ? "快讯推流器 / QUICK POST" : "DISPATCH / QUICK POST"}
                </span>
                <div className="flex items-center gap-1">
                  {(["GEAR", "AI", "POLICY"] as const).map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setQuickBeat(b)}
                      style={{
                        backgroundColor:
                          quickBeat === b ? "var(--vrg-uv)" : "transparent",
                        color:
                          quickBeat === b
                            ? "var(--vrg-uv-ink)"
                            : "var(--vrg-ink-muted)",
                        borderColor:
                          quickBeat === b
                            ? "var(--vrg-uv)"
                            : "var(--vrg-border)",
                      }}
                      className="vrg-mono cursor-pointer rounded-[2px] border px-2 py-0.5 text-[10px] font-bold uppercase"
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={2}
                value={quickHeadline}
                onChange={(e) => setQuickHeadline(e.target.value)}
                placeholder={
                  isZh
                    ? "输入快讯标题并直接推送至右侧 Story Stream 纵轨..."
                    : "Write a sharp breaking blurb to push onto the live Story Stream..."
                }
                style={{
                  backgroundColor: "var(--vrg-bg)",
                  borderColor: "var(--vrg-border)",
                  color: "var(--vrg-ink)",
                }}
                className="w-full resize-none rounded-[2px] border p-2.5 text-xs outline-none focus:border-[var(--vrg-mint)]"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                {publishedBanner ? (
                  <span
                    style={{ color: "var(--vrg-mint-text)" }}
                    className="vrg-mono inline-flex items-center gap-1.5 text-[11px] font-bold uppercase"
                  >
                    <CheckCircle2 size={13} strokeWidth={2} />
                    <span>{isZh ? "已上线时间轴" : "PUSHED TO STREAM"}</span>
                  </span>
                ) : (
                  <span className="vrg-mono inline-flex items-center gap-1.5 text-[11px] uppercase text-[var(--vrg-ink-muted)]">
                    <Sparkles size={12} strokeWidth={2} />
                    <span>{isZh ? "实时同步头版" : "SYNCS TO FRONTPAGE"}</span>
                  </span>
                )}
                <VrgButton type="submit" size="sm" variant="mint">
                  <Send size={12} strokeWidth={2} />
                  <span>{isZh ? "推送快讯" : "PUSH TO WIRE"}</span>
                </VrgButton>
              </div>
            </form>

            <VrgStoryStream
              items={stream}
              locale={locale}
              title={isZh ? "编辑室实时发稿轨" : "LIVE WIRE QUEUE"}
            />
          </div>
        </div>
      </div>
    </VrgShell>
  );
}
