import {
  Check,
  Feather,
  Flower2,
  Frame,
  Layers,
  Palette,
  RotateCcw,
  Sparkles,
  Stamp,
} from "lucide-react";
import * as React from "react";
import {
  NvuBadge,
  NvuBotanicalEmblem,
  NvuButton,
  NvuIcon,
  NvuInput,
  NvuLithoSpecimen,
  NvuTabs,
  NvuToggle,
  NvuWhiplashDivider,
  NvuWhiplashFrame,
  type NvuFrameArchStyle,
  type NvuLithoLayers,
  type NvuLithoMotif,
  type NvuLocale,
} from "../primitives";

interface PressLogEntry {
  id: string;
  timestamp: string;
  spec: string;
  note: string | { zh: string; en: string };
}

const ARCH_LABELS: Record<NvuFrameArchStyle, { zh: string; en: string }> = {
  "mucha-halo": { zh: "穆夏圆环拱门", en: "Mucha Halo Arch" },
  "guimard-arch": { zh: "巴黎铁艺穹顶", en: "Guimard Ironwork" },
  "secession-vine": { zh: "分离派卷草框", en: "Secession Vine" },
};

const MOTIF_LABELS: Record<NvuLithoMotif, { zh: string; en: string; french: string }> = {
  "iris-dawn": { zh: "晨曦鸢尾", en: "Iris of Dawn", french: "L’Iris de l’Aurore" },
  "lily-halo": { zh: "金环百合", en: "Haloed Lily", french: "Le Lys Doré" },
  "wisteria-arch": { zh: "紫藤花廊", en: "Wisteria Bower", french: "Glycine du Soir" },
  "poppy-vine": { zh: "秋藤虞美人", en: "Autumn Poppy", french: "Pavot d’Automne" },
};

export default function ArtNouveauPosterPress({ locale = "zh" }: { locale?: NvuLocale }) {
  const isZh = locale === "zh";

  const [motif, setMotif] = React.useState<NvuLithoMotif>("iris-dawn");
  const [frameStyle, setFrameStyle] = React.useState<NvuFrameArchStyle>("mucha-halo");
  const [layers, setLayers] = React.useState<Required<NvuLithoLayers>>({
    keyline: true,
    sage: true,
    ochre: true,
    terracotta: true,
    goldLeaf: true,
  });

  const [posterHeading, setPosterHeading] = React.useState("SALON DES FLEURS");
  const [posterSubtitle, setPosterSubtitle] = React.useState("PARIS · MDCCCXCVIII");
  const [pulling, setPulling] = React.useState(false);
  const [pullCount, setPullCount] = React.useState(14);
  const [customNote, setCustomNote] = React.useState("");
  const [pressLogs, setPressLogs] = React.useState<PressLogEntry[]>([
    {
      id: "log-1",
      timestamp: "14:20",
      spec: "PL. 14/60 · 5 STONES",
      note: {
        zh: "晨曦鸢尾 + 穆夏圆环拱门，鼠尾草与赤陶套印饱满，手工扫 24K 金箔定稿。",
        en: "Iris of Dawn inside Mucha Halo Arch — clean sage/terracotta register finished with 24K gold dust.",
      },
    },
    {
      id: "log-2",
      timestamp: "11:05",
      spec: "PL. 13/60 · 4 STONES",
      note: {
        zh: "关闭烫金层检视纯矿石色阶，暖象牙棉纸纤维透墨自然。",
        en: "Pulled without gold leaf to inspect mineral pigment translucency over warm ivory cotton rag.",
      },
    },
  ]);

  const activeLayerCount = Object.values(layers).filter(Boolean).length;

  const toggleLayer = (key: keyof Required<NvuLithoLayers>) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetPress = () => {
    setMotif("iris-dawn");
    setFrameStyle("mucha-halo");
    setLayers({
      keyline: true,
      sage: true,
      ochre: true,
      terracotta: true,
      goldLeaf: true,
    });
    setPosterHeading("SALON DES FLEURS");
    setPosterSubtitle("PARIS · MDCCCXCVIII");
  };

  const handlePullProof = () => {
    setPulling(true);
    window.setTimeout(() => {
      const nextNum = pullCount + 1;
      setPullCount(nextNum);
      const now = new Date();
      const stamp = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const archName = isZh ? ARCH_LABELS[frameStyle].zh : ARCH_LABELS[frameStyle].en;
      const motifName = isZh ? MOTIF_LABELS[motif].zh : MOTIF_LABELS[motif].en;
      const summary =
        customNote.trim() ||
        (isZh
          ? `压印《${posterHeading || MOTIF_LABELS[motif].french}》：${motifName} × ${archName}（启用 ${activeLayerCount}/5 层石版油墨）。`
          : `Pulled "${posterHeading || MOTIF_LABELS[motif].french}": ${motifName} × ${archName} (${activeLayerCount}/5 active separation passes).`);

      setPressLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          timestamp: stamp,
          spec: `PL. ${nextNum}/60 · ${activeLayerCount} PASSES`,
          note: summary,
        },
        ...prev,
      ]);
      setCustomNote("");
      setPulling(false);
    }, 340);
  };

  const separationRows: Array<{
    key: keyof Required<NvuLithoLayers>;
    stone: string;
    swatch: string;
    label: { zh: string; en: string };
    desc: { zh: string; en: string };
  }> = [
    {
      key: "keyline",
      stone: "STONE I",
      swatch: "var(--nvu-ink)",
      label: { zh: "铁胆棕黑勾线版", en: "Sepia Iron-Gall Keyline" },
      desc: { zh: "主轮廓与鞭梢拱门细笔线条", en: "Primary lithographic outline & arch contour" },
    },
    {
      key: "sage",
      stone: "STONE II",
      swatch: "var(--nvu-sage)",
      label: { zh: "鼠尾草绿植物底版", en: "Botanical Sage Ground & Stems" },
      desc: {
        zh: "花茎叶脉与柔润拱窗背景洗色",
        en: "Organic vine stems & translucent canopy wash",
      },
    },
    {
      key: "ochre",
      stone: "STONE III",
      swatch: "var(--nvu-ochre)",
      label: { zh: "古赭金光环版", en: "Antique Ochre Halo Plate" },
      desc: { zh: "日轮背光与花蕊暖金色调", en: "Luminous halo medallion & warm stamen infill" },
    },
    {
      key: "terracotta",
      stone: "STONE IV",
      swatch: "var(--nvu-terracotta)",
      label: { zh: "威尼斯赤陶花瓣版", en: "Venetian Terracotta Petals" },
      desc: { zh: "花卉核心主色与暖陶点彩", en: "Signature floral petals & botanical wax accents" },
    },
    {
      key: "goldLeaf",
      stone: "PASS V",
      swatch: "var(--nvu-ochre-text)",
      label: { zh: "24K 手工扫金星点层", en: "24K Hand-Burnished Gold Leaf" },
      desc: {
        zh: "虚线光环星饰与拱脚藤蔓流光",
        en: "Dashed gilt aura, corner starlets & base flourish",
      },
    },
  ];

  return (
    <div className="nvu-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Header */}
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <NvuBotanicalEmblem className="h-9 w-9 shrink-0 text-[var(--nvu-ink)]" />
            <div className="min-w-0">
              <div className="nvu-engraved text-[10px] font-semibold text-[var(--nvu-ochre-text)]">
                {isZh
                  ? "ATELIER FLORÉAL · 石版分色与海报构图印台"
                  : "ATELIER FLORÉAL · COLOR-SEPARATION LITHOGRAPH PRESS"}
              </div>
              <h1 className="nvu-display mt-0.5 text-2xl font-semibold text-[var(--nvu-ink)] sm:text-3xl">
                {isZh
                  ? "美好年代海报与植物纹章分色工坊"
                  : "Belle Époque Poster & Botanical Crest Compositor"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NvuBadge tone="sage">
              <NvuIcon icon={Layers} size="xs" />
              <span>
                {isZh
                  ? `启用 ${activeLayerCount} / 5 印层`
                  : `${activeLayerCount} / 5 PASSES ACTIVE`}
              </span>
            </NvuBadge>
            <NvuButton size="sm" variant="vellum" onClick={resetPress}>
              <NvuIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "恢复默认套色" : "Reset Press"}</span>
            </NvuButton>
          </div>
        </header>

        {/* Main 2-Column Compositor: Left Controls + Right Live Framed Specimen */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Motif, Arch Frame, Pigment Separation Switches */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <NvuWhiplashFrame
              variant="cartouche"
              accent="sage"
              eyebrow={isZh ? "步骤一 · 选择拱框与植物母题" : "STEP I · ARCH MOTIF & FLORA SUBJECT"}
            >
              <div className="space-y-5">
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--nvu-ink)]">
                    <NvuIcon icon={Frame} size="xs" className="text-[var(--nvu-ochre-text)]" />
                    <span>{isZh ? "鞭梢拱框结构" : "Whiplash Arch Architecture"}</span>
                  </div>
                  <NvuTabs
                    ariaLabel={isZh ? "选择拱框风格" : "Select whiplash arch style"}
                    value={frameStyle}
                    onChange={setFrameStyle}
                    options={[
                      { value: "mucha-halo", label: isZh ? "穆夏圆环拱" : "Mucha Halo" },
                      { value: "guimard-arch", label: isZh ? "巴黎铁艺穹" : "Guimard Arch" },
                      { value: "secession-vine", label: isZh ? "分离派卷草" : "Secession Vine" },
                    ]}
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--nvu-ink)]">
                    <NvuIcon icon={Flower2} size="xs" className="text-[var(--nvu-sage-text)]" />
                    <span>{isZh ? "植物石版纹章母题" : "Botanical Lithograph Motif"}</span>
                  </div>
                  <NvuTabs
                    ariaLabel={isZh ? "选择花卉母题" : "Select botanical motif"}
                    value={motif}
                    onChange={setMotif}
                    options={[
                      { value: "iris-dawn", label: isZh ? "晨曦鸢尾" : "Iris" },
                      { value: "lily-halo", label: isZh ? "金环百合" : "Lily" },
                      { value: "wisteria-arch", label: isZh ? "紫藤花廊" : "Wisteria" },
                      { value: "poppy-vine", label: isZh ? "秋藤虞美人" : "Poppy" },
                    ]}
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <NvuInput
                    label={isZh ? "海报铭牌主标题" : "POSTER CARTOUCHE HEADING"}
                    value={posterHeading}
                    onChange={(e) => setPosterHeading(e.target.value)}
                    placeholder="SALON DES FLEURS"
                  />
                  <NvuInput
                    label={isZh ? "展期 / 版次副题" : "EXHIBITION SUBTITLE"}
                    value={posterSubtitle}
                    onChange={(e) => setPosterSubtitle(e.target.value)}
                    placeholder="PARIS · MDCCCXCVIII"
                  />
                </div>
              </div>
            </NvuWhiplashFrame>

            {/* Color Separation Ink Stone Toggle Deck */}
            <NvuWhiplashFrame
              variant="cartouche"
              accent="ochre"
              eyebrow={
                isZh ? "步骤二 · 五层石版分色与金箔控制" : "STEP II · COLOR-SEPARATION INK STONES"
              }
            >
              <div className="space-y-3.5">
                {separationRows.map((row) => (
                  <div
                    key={row.key}
                    style={{
                      backgroundColor: layers[row.key]
                        ? "var(--nvu-bg-surface)"
                        : "var(--nvu-bg-elevated)",
                      borderColor: layers[row.key]
                        ? "var(--nvu-rule-strong)"
                        : "var(--nvu-rule-faint)",
                    }}
                    className="nvu-transition flex min-w-0 items-center gap-3 rounded-[12px] border px-3.5 py-2.5"
                  >
                    <span
                      style={{
                        backgroundColor: row.swatch,
                        borderColor: "var(--nvu-rule-strong)",
                      }}
                      className="h-5 w-5 shrink-0 rounded-full border"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <NvuToggle
                        checked={layers[row.key]}
                        onChange={() => toggleLayer(row.key)}
                        label={`${row.stone} · ${isZh ? row.label.zh : row.label.en}`}
                        description={isZh ? row.desc.zh : row.desc.en}
                      />
                    </div>
                  </div>
                ))}

                <div
                  style={{ borderColor: "var(--nvu-rule-faint)" }}
                  className="space-y-3 border-t pt-4"
                >
                  <NvuInput
                    label={isZh ? "本次压印版画师手记（可选）" : "PRINTMAKER PRESS NOTE (OPTIONAL)"}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder={
                      isZh
                        ? "例如：减淡鼠尾草底墨 10%，凸显赤陶花瓣层次…"
                        : "e.g. Thinned sage stone by 10% so terracotta petals glow..."
                    }
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-1.5 text-xs text-[var(--nvu-ink-muted)]">
                      <NvuIcon icon={Palette} size="xs" className="text-[var(--nvu-ochre-text)]" />
                      <span>
                        {isZh
                          ? `下一张印样编号：PL. ${pullCount + 1}/60`
                          : `Next proof pull: PL. ${pullCount + 1}/60`}
                      </span>
                    </div>
                    <NvuButton
                      variant="sage"
                      loading={pulling}
                      disabled={activeLayerCount === 0}
                      onClick={handlePullProof}
                    >
                      <NvuIcon icon={Stamp} size="xs" />
                      <span>
                        {pulling
                          ? isZh
                            ? "滚筒压印中…"
                            : "Pulling Impression..."
                          : isZh
                            ? "滚筒压印并记录校样"
                            : "Pull Lithograph Proof"}
                      </span>
                    </NvuButton>
                  </div>
                </div>
              </div>
            </NvuWhiplashFrame>
          </div>

          {/* Right Column: Live Framed Poster Specimen + Printmaker's Notes */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <NvuWhiplashFrame
              variant="arch"
              accent="ochre"
              eyebrow={isZh ? "实时石版成稿预览 · LIVE SPECIMEN" : "LIVE LITHOGRAPH SPECIMEN"}
              footerNote={`EDITION ${pullCount} / 60 · ${activeLayerCount} STONES`}
            >
              <div className="space-y-4">
                <div className="mx-auto max-w-[300px]">
                  <NvuLithoSpecimen
                    motif={motif}
                    frameStyle={frameStyle}
                    layers={layers}
                    editionCode={`PL. ${pullCount} · ${MOTIF_LABELS[motif].french.toUpperCase()}`}
                  />
                </div>

                {/* Live Belle Époque Poster Cartouche Typography */}
                <div
                  style={{
                    backgroundColor: "var(--nvu-bg-surface)",
                    borderColor: "var(--nvu-rule-strong)",
                  }}
                  className="rounded-[14px] border px-4 py-3.5 text-center"
                >
                  <div className="nvu-display text-2xl leading-tight font-semibold tracking-[0.04em] text-[var(--nvu-ink)]">
                    {posterHeading.trim() || MOTIF_LABELS[motif].french}
                  </div>
                  <div className="nvu-engraved mt-1 text-[10px] font-semibold text-[var(--nvu-ochre-text)]">
                    {posterSubtitle.trim() || "ATELIER FLORÉAL · PARIS"}
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
                    {layers.keyline ? <NvuBadge tone="vellum">KEYLINE</NvuBadge> : null}
                    {layers.sage ? <NvuBadge tone="sage">SAGE</NvuBadge> : null}
                    {layers.ochre ? <NvuBadge tone="ochre">OCHRE</NvuBadge> : null}
                    {layers.terracotta ? <NvuBadge tone="terracotta">TERRACOTTA</NvuBadge> : null}
                    {layers.goldLeaf ? (
                      <NvuBadge tone="ochre">
                        <NvuIcon icon={Sparkles} size="xs" />
                        <span>24K</span>
                      </NvuBadge>
                    ) : null}
                    {activeLayerCount === 0 ? (
                      <span className="text-xs italic text-[var(--nvu-ink-muted)]">
                        {isZh
                          ? "空白暖象牙棉纸（尚未着墨）"
                          : "Blank ivory cotton rag (no inked stones)"}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </NvuWhiplashFrame>

            {/* Printmaker's Separation Log */}
            <div
              style={{
                backgroundColor: "var(--nvu-bg-elevated)",
                borderColor: "var(--nvu-rule-strong)",
              }}
              className="rounded-[16px] border p-5"
            >
              <NvuWhiplashDivider
                label={isZh ? "版画师印台手记 · PRESS LOG" : "PRINTMAKER’S PRESS NOTES"}
                className="mb-4"
              />
              <div className="space-y-3">
                {pressLogs.map((entry) => (
                  <div
                    key={entry.id}
                    style={{
                      backgroundColor: "var(--nvu-bg-surface)",
                      borderColor: "var(--nvu-rule-faint)",
                    }}
                    className="rounded-[12px] border p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--nvu-sage-text)]">
                        <NvuIcon icon={Feather} size="xs" />
                        <span className="nvu-mono">{entry.spec}</span>
                      </span>
                      <span className="nvu-mono inline-flex items-center gap-1 text-[10px] text-[var(--nvu-ink-muted)]">
                        <NvuIcon icon={Check} size="xs" />
                        <span>{entry.timestamp}</span>
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--nvu-ink-secondary)]">
                      {typeof entry.note === "string"
                        ? entry.note
                        : isZh
                          ? entry.note.zh
                          : entry.note.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
