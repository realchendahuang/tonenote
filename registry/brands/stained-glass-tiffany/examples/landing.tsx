import { Check, Compass, Copy, Flame, Gem, Layers, Sparkles, Sun } from "lucide-react";
import * as React from "react";
import {
  StgBadge,
  StgButton,
  StgIcon,
  StgJewelFilterBar,
  StgLeadedPane,
  StgRosetteDivider,
  StgRosetteMark,
  stgJewelClass,
  type StgJewelId,
  type StgLocale,
} from "../primitives";

interface CommissionPlate {
  id: string;
  code: string;
  jewel: StgJewelId;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  era: string;
  cameSpec: string;
  summary: { zh: string; en: string };
}

const COMMISSIONS: CommissionPlate[] = [
  {
    id: "chartres-north",
    code: "VRR-1215-SAP",
    jewel: "sapphire",
    icon: Gem,
    title: { zh: "沙特尔北翼钴蓝高窗", en: "Chartres North Sapphire Clerestory" },
    era: "c. 1215",
    cameSpec: "6.0 mm H-Came",
    summary: {
      zh: "采用高纯度氧化钴钾玻璃烧制，借 2px 深铅嵌骨在暮光教堂中呈现深邃透亮的宝石蓝。",
      en: "Potash cobalt-oxide panes set inside architectural lead cames for luminous evening sapphire clarity.",
    },
  },
  {
    id: "botanic-cloister",
    code: "VRR-1904-EMR",
    jewel: "emerald",
    icon: Layers,
    title: { zh: "回廊藤蔓祖母绿花窗", en: "Cloister Favrile Emerald Arch" },
    era: "c. 1904",
    cameSpec: "4.5 mm Copper Foil",
    summary: {
      zh: "铁铜复合氧化物熔铸出温润翡翠脉纹，与铅条焊缝构成宁静克制的植物几何节奏。",
      en: "Iron-copper opalescent emerald strata framed in dark solder seams with botanical restraint.",
    },
  },
  {
    id: "tiffany-dome",
    code: "VRR-1895-AMB",
    jewel: "amber",
    icon: Sun,
    title: { zh: "蒂芙尼蜂蜜琥珀穹顶", en: "Tiffany Honey-Amber Conservatory" },
    era: "c. 1895",
    cameSpec: "5.0 mm Flat Came",
    summary: {
      zh: "银染蜂蜜琥珀玻璃在高窗日光下散发暖金光晕，暗色铅字在亮金玻璃面上稳稳超过 8.2:1 对比度。",
      en: "Silver-stained honey-amber glazing radiating warm clerestory gold paired with high-contrast lead ink.",
    },
  },
  {
    id: "sainte-lancet",
    code: "VRR-1248-RBY",
    jewel: "ruby",
    icon: Flame,
    title: { zh: "圣礼拜堂金红尖拱窗", en: "Sainte-Chapelle Flashed Ruby Lancet" },
    era: "c. 1248",
    cameSpec: "6.5 mm Heart Came",
    summary: {
      zh: "套色铜金红宝石玻璃经二次退火而成，在深铅框中释放庄严热烈的礼拜堂红光。",
      en: "Flashed gold-ruby lancet glazing annealed in double layers for deep, legible crimson resonance.",
    },
  },
];

const JEWEL_SWATCH_FILLS: Record<StgJewelId, { bg: string; fg: string; zh: string; en: string }> = {
  sapphire: {
    bg: "var(--stg-sapphire-fill)",
    fg: "var(--stg-on-sapphire)",
    zh: "宝石蓝 · CoO",
    en: "Sapphire · CoO",
  },
  emerald: {
    bg: "var(--stg-emerald-fill)",
    fg: "var(--stg-on-emerald)",
    zh: "祖母绿 · FeO",
    en: "Emerald · FeO",
  },
  amber: {
    bg: "var(--stg-amber-fill)",
    fg: "var(--stg-on-amber)",
    zh: "琥珀金 · AgNO₃",
    en: "Amber · AgNO₃",
  },
  ruby: {
    bg: "var(--stg-ruby-fill)",
    fg: "var(--stg-on-ruby)",
    zh: "红宝石 · AuCl₃",
    en: "Ruby · AuCl₃",
  },
};

export default function StainedGlassTiffanyLanding({ locale = "zh" }: { locale?: StgLocale }) {
  const isZh = locale === "zh";
  const [jewel, setJewel] = React.useState<StgJewelId>("sapphire");
  const [commissionId, setCommissionId] = React.useState<string>("tiffany-dome");
  const [copied, setCopied] = React.useState(false);

  const activeCommission = COMMISSIONS.find((c) => c.id === commissionId) ?? COMMISSIONS[2];
  const restoreCmd = `verriere inspect --archive ${activeCommission.code} --came "${activeCommission.cameSpec}" --spotlight ${jewel}`;

  const handleSelectCommission = (item: CommissionPlate) => {
    setCommissionId(item.id);
    setJewel(item.jewel);
  };

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(restoreCmd).catch(() => undefined);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`stg-root ${stgJewelClass(jewel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Top Studio Gallery Header */}
        <StgLeadedPane showTransom={false}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <StgRosetteMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="stg-display truncate text-[17px] font-bold text-[var(--stg-ink)]">
                  {isZh ? "琉璃彩窗工坊 · Atelier Verrière" : "Atelier Verrière Lumière"}
                </div>
                <div className="stg-mono truncate text-[11px] text-[var(--stg-ink-muted)]">
                  {isZh
                    ? "建筑彩绘铅窗修复与光学复原档案 · EST. 1895"
                    : "ARCHITECTURAL LEADED GLASS RESTORATION STUDIO · EST. 1895"}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <StgBadge tone="emerald">{isZh ? "铅框背光校准中" : "BACKLIT CALIBRATED"}</StgBadge>
              <StgJewelFilterBar value={jewel} onChange={setJewel} locale={locale} />
            </div>
          </div>
        </StgLeadedPane>

        {/* Hero Stage: Gallery Thesis + Architectural Leaded Rose Window Mosaic */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <StgLeadedPane active className="stg-pane-reveal lg:col-span-7">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <StgBadge tone="jewel">TN-BRAND-186 · VRR-1895-CAME</StgBadge>
                <StgBadge tone="amber">
                  {isZh ? "教堂背光暗室 ↔ 石灰岩高窗" : "CATHEDRAL DARK ↔ LIMESTONE LIGHT"}
                </StgBadge>
              </div>

              <div className="space-y-3">
                <h1 className="stg-display text-[28px] leading-[1.15] font-bold text-[var(--stg-ink)] sm:text-[36px]">
                  {isZh
                    ? "以铅条嵌骨框定四色宝石光，重现教堂玫瑰花窗的庄严透光。"
                    : "Frame luminous jewel glass inside crisp dark lead came mullions."}
                </h1>
                <p className="max-w-[56ch] text-[14.5px] leading-[1.7] text-[var(--stg-ink-sub)]">
                  {isZh
                    ? "琉璃彩窗工坊以 #16161A 建筑暗铅嵌骨分割宝石蓝、祖母绿、琥珀金与红宝石四大色格；隔离层级画廊背光静静透亮于文字背后，并可一键切换至日光高窗石灰岩浅色模式。"
                    : "Atelier Verrière partitions sapphire, emerald, honey-amber, and ruby light panes behind crisp #16161A lead came borders—pairing stacking-isolated gallery backlighting with sunlit limestone clerestory clarity."}
                </p>
              </div>

              {/* Commission Quick Selector */}
              <div className="space-y-2">
                <div className="stg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--stg-ink-muted)] uppercase">
                  {isZh
                    ? "点选典藏彩窗图谱以切换聚光色温"
                    : "SELECT ARCHIVE WINDOW TO SHIFT SPOTLIGHT"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {COMMISSIONS.map((item) => (
                    <StgButton
                      key={item.id}
                      variant="outline"
                      size="sm"
                      selected={commissionId === item.id}
                      onClick={() => handleSelectCommission(item)}
                    >
                      <StgIcon icon={item.icon} size="xs" />
                      <span>{isZh ? item.title.zh : item.title.en}</span>
                    </StgButton>
                  ))}
                </div>
              </div>

              {/* Restoration Archive Command Bar */}
              <div className="stg-well flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 overflow-x-auto">
                  <code className="stg-mono block text-[12px] whitespace-nowrap text-[var(--stg-jewel-text)]">
                    $ {restoreCmd}
                  </code>
                </div>
                <StgButton variant="primary" size="sm" onClick={handleCopy} className="shrink-0">
                  <StgIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied
                      ? isZh
                        ? "已复制档案指令"
                        : "Copied"
                      : isZh
                        ? "复制修复指令"
                        : "Copy Command"}
                  </span>
                </StgButton>
              </div>
            </div>
          </StgLeadedPane>

          {/* Right Column: Pure-SVG Architectural Rose Window + 4 Filled Jewel Panes */}
          <div className="min-w-0 lg:col-span-5">
            <StgLeadedPane active>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="stg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--stg-ink-muted)] uppercase">
                    {activeCommission.code} · {activeCommission.era}
                  </span>
                  <StgBadge tone={activeCommission.jewel} filled>
                    {activeCommission.cameSpec}
                  </StgBadge>
                </div>

                {/* Pure-SVG Leaded Rose Window Showcase */}
                <div className="stg-well flex flex-col items-center justify-center p-4">
                  <svg
                    viewBox="0 0 200 200"
                    fill="none"
                    className="h-[184px] w-[184px]"
                    role="img"
                    aria-label={isZh ? "建筑玫瑰花窗结构图" : "Architectural Rose Window Tracery"}
                  >
                    <circle
                      cx="100"
                      cy="100"
                      r="92"
                      fill="var(--stg-bg-card)"
                      stroke="var(--stg-came)"
                      strokeWidth="3.5"
                    />
                    <g transform="translate(100 100)">
                      <path
                        d="M0 0 L-22 -84 A86 86 0 0 1 22 -84 Z"
                        fill="var(--stg-sapphire-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L22 -84 A86 86 0 0 1 62 -62 Z"
                        fill="var(--stg-amber-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L62 -62 A86 86 0 0 1 84 -22 Z"
                        fill="var(--stg-ruby-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L84 -22 A86 86 0 0 1 84 22 Z"
                        fill="var(--stg-emerald-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L84 22 A86 86 0 0 1 62 62 Z"
                        fill="var(--stg-sapphire-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L62 62 A86 86 0 0 1 22 84 Z"
                        fill="var(--stg-amber-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L22 84 A86 86 0 0 1 -22 84 Z"
                        fill="var(--stg-ruby-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L-22 84 A86 86 0 0 1 -62 62 Z"
                        fill="var(--stg-emerald-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L-62 62 A86 86 0 0 1 -84 22 Z"
                        fill="var(--stg-sapphire-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L-84 22 A86 86 0 0 1 -84 -22 Z"
                        fill="var(--stg-amber-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L-84 -22 A86 86 0 0 1 -62 -62 Z"
                        fill="var(--stg-ruby-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L-62 -62 A86 86 0 0 1 -22 -84 Z"
                        fill="var(--stg-emerald-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />

                      {/* Concentric Lead Came Armatures */}
                      <circle r="86" stroke="var(--stg-came)" strokeWidth="3.5" />
                      <circle r="54" stroke="var(--stg-came)" strokeWidth="2.5" />
                      <circle
                        r="26"
                        fill="var(--stg-jewel-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="3"
                        className="stg-backlight-breath"
                      />
                      <circle
                        r="11"
                        fill="var(--stg-bg-card)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.2"
                      />
                      <circle r="4" fill="var(--stg-jewel)" />
                    </g>
                  </svg>
                </div>

                {/* 2x2 Clickable Filled Jewel Panes Framed in Lead Came */}
                <div className="stg-came-grid grid grid-cols-2 gap-[2px] overflow-hidden">
                  {(["sapphire", "emerald", "amber", "ruby"] as const).map((jid) => {
                    const spec = JEWEL_SWATCH_FILLS[jid];
                    const selected = jewel === jid;
                    return (
                      <button
                        key={jid}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setJewel(jid)}
                        style={{ backgroundColor: spec.bg, color: spec.fg }}
                        className="stg-transition flex cursor-pointer items-center justify-between px-3 py-2 text-left text-[11.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--stg-ink)]"
                      >
                        <span className="truncate">{isZh ? spec.zh : spec.en}</span>
                        <span className="stg-mono text-[10px]">{selected ? "●" : "○"}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </StgLeadedPane>
          </div>
        </section>

        <StgRosetteDivider label={isZh ? "四大典藏彩窗修复档案" : "CURATED ARCHIVE PLATES"} />

        {/* Commission Cards */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {COMMISSIONS.map((plate) => {
            const isSelected = plate.id === activeCommission.id;
            return (
              <StgLeadedPane key={plate.id} active={isSelected} jewel={plate.jewel}>
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <StgBadge tone={plate.jewel}>{plate.code}</StgBadge>
                      <StgIcon
                        icon={plate.icon}
                        size="md"
                        className="text-[var(--stg-jewel-text)]"
                      />
                    </div>
                    <h2 className="stg-display text-[16px] font-bold text-[var(--stg-ink)]">
                      {isZh ? plate.title.zh : plate.title.en}
                    </h2>
                    <p className="text-[13px] leading-relaxed text-[var(--stg-ink-sub)]">
                      {isZh ? plate.summary.zh : plate.summary.en}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--stg-border-faint)] pt-3">
                    <span className="stg-mono text-[11.5px] font-semibold text-[var(--stg-ink-muted)]">
                      {plate.cameSpec}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectCommission(plate)}
                      className="stg-transition stg-mono cursor-pointer text-[11.5px] font-semibold text-[var(--stg-jewel-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stg-jewel)]"
                    >
                      {isSelected
                        ? isZh
                          ? "● 当前聚焦"
                          : "● ACTIVE"
                        : isZh
                          ? "检视光格 →"
                          : "INSPECT →"}
                    </button>
                  </div>
                </div>
              </StgLeadedPane>
            );
          })}
        </section>

        {/* Bottom Studio Footer */}
        <StgLeadedPane showTransom={false}>
          <footer className="flex flex-wrap items-center justify-between gap-3 text-[12px]">
            <div className="flex flex-wrap items-center gap-4 text-[var(--stg-ink-sub)]">
              <span className="inline-flex items-center gap-1.5">
                <StgIcon icon={Compass} size="xs" className="text-[var(--stg-sapphire-text)]" />
                <span className="stg-mono">48°26&apos;N 1°29&apos;E</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <StgIcon icon={Sparkles} size="xs" className="text-[var(--stg-amber-text)]" />
                <span>{isZh ? "四色宝石 AA >= 5.11:1" : "4-Jewel AA >= 5.11:1"}</span>
              </span>
            </div>
            <span className="stg-mono text-[var(--stg-ink-muted)]">
              ATELIER VERRIÈRE LUMIÈRE · VRR-1895-CAME
            </span>
          </footer>
        </StgLeadedPane>
      </div>
    </div>
  );
}
