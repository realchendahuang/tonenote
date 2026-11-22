import * as React from "react";
import { BookOpen, Check, Feather, Filter, Flame, Plus, Search, Stamp } from "lucide-react";
import {
  ZenActionButton,
  ZenCinnabarSeal,
  ZenIcon,
  ZenLatticeFrame,
  ZenSpecimenGlyph,
  ZenVesselMark,
  type ZenSpecimenKind,
} from "../primitives";

type Locale = "zh" | "en";
type CategoryKey = "all" | "ceramic" | "tea" | "incense";
type LedgerTab = "profile" | "provenance" | "care";

interface ArchiveItem {
  id: string;
  code: string;
  category: Exclude<CategoryKey, "all">;
  specimen: ZenSpecimenKind;
  seal: string;
  firingTemp: string;
  year: string;
  condition: number;
  zh: {
    name: string;
    origin: string;
    glaze: string;
    summary: string;
    provenance: string[];
    care: string;
    notes: string[];
    sensory: { label: string; score: number }[];
  };
  en: {
    name: string;
    origin: string;
    glaze: string;
    summary: string;
    provenance: string[];
    care: string;
    notes: string[];
    sensory: { label: string; score: number }[];
  };
}

const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    id: "ru-lotus",
    code: "SONG-014",
    category: "ceramic",
    specimen: "celadon-vase",
    seal: "汝瓷",
    firingTemp: "1280°C",
    year: "1108",
    condition: 96,
    zh: {
      name: "天青釉长颈胆瓶",
      origin: "河南宝丰 · 汝窑系研究样本",
      glaze: "玛瑙入釉 · 蟹爪开片",
      summary: "溜肩细颈，足底留三枚芝麻支钉痕，柔和天青釉光不刺目，适合冬枝插梅与静案陈设。",
      provenance: [
        "1984 · 苏州吴门私家书斋旧藏入册",
        "2009 · 江南古瓷特展第 14 号展品",
        "2025 · 清欢器物馆恒湿甲库收录",
      ],
      care: "以软鹿皮轻拭浮尘，避免冷热骤变；存放湿度维持 48%–55% RH。",
      notes: ["雨过天青", "冰裂细纹", "温润如玉", "素雅"],
      sensory: [
        { label: "釉面清韵", score: 94 },
        { label: "胎骨轻盈", score: 86 },
        { label: "开片肌理", score: 91 },
        { label: "留白气度", score: 98 },
      ],
    },
    en: {
      name: "Celadon Long-Neck Bottle Vase",
      origin: "Baofeng Kiln · Ru-Ware Study",
      glaze: "Agate-Ground Celadon · Fine Ice Crackle",
      summary:
        "Sloping shoulders with three sesame spur marks on the foot; matte sky-blue sheen ideal for a single plum branch.",
      provenance: [
        "1984 · Cataloged in Suzhou private study archive",
        "2009 · Exhibited as Folio No. 14, Jiangnan Ceramics Survey",
        "2025 · Accessioned into Qinghuan Climate Vault A",
      ],
      care: "Dust gently with chamois leather; avoid thermal shock and maintain 48%–55% RH.",
      notes: ["After-Rain Blue", "Ice Crackle", "Jade Matte", "Stillness"],
      sensory: [
        { label: "Glaze Clarity", score: 94 },
        { label: "Body Poise", score: 86 },
        { label: "Crackle Patina", score: 91 },
        { label: "Spatial Calm", score: 98 },
      ],
    },
  },
  {
    id: "jian-bowl",
    code: "SONG-029",
    category: "tea",
    specimen: "tea-bowl",
    seal: "建盏",
    firingTemp: "1320°C",
    year: "1142",
    condition: 92,
    zh: {
      name: "兔毫黑釉束口茶盏",
      origin: "福建建阳 · 水吉窑系",
      glaze: "铁系结晶 · 银丝兔毫",
      summary: "厚胎蓄温，束口防点茶击拂外溢；乌黑釉面浮现细密银毫，最宜衬托宋代点茶白沫。",
      provenance: [
        "1996 · 武夷山茶寮旧传茶器",
        "2018 · 闽北茶事特展器物著录",
        "2026 · 清欢茶席常态陈列",
      ],
      care: "使用后以 70°C 清水漂净自然阴干，切忌使用化学洗剂破坏茶釉包浆。",
      notes: ["点茶蓄温", "铁胎沉稳", "银毫细丝", "茶沫分明"],
      sensory: [
        { label: "蓄温沉厚", score: 96 },
        { label: "釉变层次", score: 89 },
        { label: "握持手感", score: 92 },
        { label: "茶汤显色", score: 95 },
      ],
    },
    en: {
      name: "Hare's Fur Black Tea Bowl",
      origin: "Jianyang · Shuiji Kiln Tradition",
      glaze: "Iron-Crystalline · Silver Hare's Fur",
      summary:
        "Thick iron-rich body engineered to retain heat during whisked tea preparation; dark streaks elevate white tea foam.",
      provenance: [
        "1996 · Passed down from Wuyi mountain tea atelier",
        "2018 · Published in Northern Fujian Tea Vessel Monograph",
        "2026 · Permanent tea-table rotation at Qinghuan",
      ],
      care: "Rinse with 70°C pure water and air dry; never use detergent so natural tea patina matures.",
      notes: ["Heat Retention", "Iron Clay", "Silver Streaks", "Foam Contrast"],
      sensory: [
        { label: "Thermal Depth", score: 96 },
        { label: "Kiln Patina", score: 89 },
        { label: "Hand Balance", score: 92 },
        { label: "Liquor Contrast", score: 95 },
      ],
    },
  },
  {
    id: "agarwood-coil",
    code: "INC-007",
    category: "incense",
    specimen: "incense-coil",
    seal: "沉韵",
    firingTemp: "180°C",
    year: "2024",
    condition: 100,
    zh: {
      name: "惠安水沉细盘香 · 岁寒版",
      origin: "手工制香 · 楠木粘粉和合",
      glaze: "无化学助燃 · 燃时约 90 分",
      summary: "初燃微带清凉薄荷气，中段转入甘甜蜜韵，尾调留淡淡松烟与木质清气，极宜夜读抄经。",
      provenance: [
        "2024 · 谷雨采料，荫干窖藏十八月",
        "2025 · 试香十次定方，编号岁寒第七批",
        "2026 · 书房与茶室日常用香",
      ],
      care: "置入紫砂或桐木盒避光密封，陈放越久燥气越退、蜜韵越醇。",
      notes: ["清凉前调", "蜜甜沉香", "松烟尾韵", "宜静读"],
      sensory: [
        { label: "前调清雅", score: 90 },
        { label: "沉香厚度", score: 93 },
        { label: "回甘绵长", score: 95 },
        { label: "烟气柔细", score: 88 },
      ],
    },
    en: {
      name: "Hoi An Agarwood Fine Coil · Winter",
      origin: "Hand-Rolled · Natural Nanmu Binder",
      glaze: "Zero Accelerants · 90 Min Burn",
      summary:
        "Opens with cool herbal brightness, deepens into honeyed resin, and finishes in crisp pine-wood stillness.",
      provenance: [
        "2024 · Harvested at Grain Rain, cellar-rested 18 months",
        "2025 · Tenth blending trial finalized as Winter Batch #07",
        "2026 · House study and evening reading incense",
      ],
      care: "Store in dark paulownia box away from sunlight; aging softens sharpness into honeyed depth.",
      notes: ["Cool Opening", "Honeyed Resin", "Pine Finish", "Reading Hour"],
      sensory: [
        { label: "Clarity", score: 90 },
        { label: "Resin Depth", score: 93 },
        { label: "Aftertaste", score: 95 },
        { label: "Smoke Finesse", score: 88 },
      ],
    },
  },
  {
    id: "inkstone-she",
    code: "STD-019",
    category: "ceramic",
    specimen: "inkstone-moon",
    seal: "歙砚",
    firingTemp: "RAW",
    year: "1892",
    condition: 94,
    zh: {
      name: "眉纹歙石素面淌池砚",
      origin: "皖南龙尾山 · 素面无繁雕",
      glaze: "天然细罗纹 · 发墨如油",
      summary: "弃绝繁缛龙凤浮雕，仅以一池素凹纳水，研松烟墨细腻无声，宛如夜色止水。",
      provenance: [
        "1892 · 徽州文房旧藏，原配紫檀素盖",
        "2014 · 现代东方文房巡展展品",
        "2025 · 典藏档案室文房部收录",
      ],
      care: "用毕即以清水洗净残墨，防宿墨干结损及细密石锋。",
      notes: ["发墨细腻", "素面无雕", "止水微光", "文房清供"],
      sensory: [
        { label: "发墨润度", score: 97 },
        { label: "石质致密", score: 93 },
        { label: "形制极简", score: 99 },
        { label: "蓄墨保水", score: 91 },
      ],
    },
    en: {
      name: "Plain She-Slate Inkstone",
      origin: "Longwei Quarry · Uncarved Minimal Form",
      glaze: "Fine Natural Grain · Velvety Grind",
      summary:
        "Stripped of ornate carvings; a single sloped reservoir holds clear water and grinds pine ink silently.",
      provenance: [
        "1892 · Huizhou scholar's studio with original plain lid",
        "2014 · Featured in Modern East-Asian Desk Exhibition",
        "2025 · Accessioned into Study Implements Wing",
      ],
      care: "Rinse clean immediately after grinding so dried ink never dulls the microscopic stone tooth.",
      notes: ["Silky Grind", "Uncarved Form", "Still Pool", "Scholar Desk"],
      sensory: [
        { label: "Ink Smoothness", score: 97 },
        { label: "Slate Density", score: 93 },
        { label: "Minimal Form", score: 99 },
        { label: "Water Hold", score: 91 },
      ],
    },
  },
];

export default function NeoOrientalWorkspaceExample({ locale = "zh" }: { locale?: Locale }) {
  const isZh = locale === "zh";
  const [category, setCategory] = React.useState<CategoryKey>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(ARCHIVE_ITEMS[0].id);
  const [tab, setTab] = React.useState<LedgerTab>("profile");
  const [draftNote, setDraftNote] = React.useState("");
  const [curatorLog, setCuratorLog] = React.useState<
    Record<string, { date: string; text: string }[]>
  >({
    "ru-lotus": [
      {
        date: "2026.03.18",
        text: isZh
          ? "午后北窗漫射光下复核开片，釉光清静无瑕。"
          : "Re-inspected ice crackle under north afternoon light; glaze remains serene.",
      },
    ],
  });

  const filtered = React.useMemo(() => {
    return ARCHIVE_ITEMS.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!query.trim()) return true;
      const q = query.trim().toLowerCase();
      const text = `${item.code} ${item[locale].name} ${item[locale].origin}`.toLowerCase();
      return text.includes(q);
    });
  }, [category, query, locale]);

  const activeItem =
    ARCHIVE_ITEMS.find((i) => i.id === selectedId) ?? filtered[0] ?? ARCHIVE_ITEMS[0];
  const itemText = activeItem[locale];
  const itemLogs = curatorLog[activeItem.id] ?? [];

  const appendCuratorNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftNote.trim();
    if (!cleaned) return;
    setCuratorLog((prev) => ({
      ...prev,
      [activeItem.id]: [
        { date: "2026.04.12", text: cleaned },
        ...(prev[activeItem.id] ?? []),
      ],
    }));
    setDraftNote("");
  };

  const categories: { id: CategoryKey; label: string }[] = [
    { id: "all", label: isZh ? "全部" : "All" },
    { id: "ceramic", label: isZh ? "瓷砚" : "Ceramics" },
    { id: "tea", label: isZh ? "茶器" : "Tea Ware" },
    { id: "incense", label: isZh ? "香道" : "Incense" },
  ];

  return (
    <div className="zen-paper min-h-full w-full px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Archive Ledger Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--zen-rule)] pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <ZenVesselMark className="h-6 w-6 shrink-0 text-[var(--zen-ink)]" />
            <div className="min-w-0">
              <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--zen-ink-wash)] uppercase">
                CURATOR ARCHIVE · FOLIO IV
              </div>
              <h1
                style={{ fontFamily: "var(--zen-font-display)" }}
                className="truncate text-xl font-normal tracking-[0.04em] text-[var(--zen-ink)] sm:text-2xl"
              >
                {isZh ? "策展人器物与香道典藏录" : "Curator's Ceramic & Incense Archive"}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right font-mono text-[10px] text-[var(--zen-ink-wash)] tabular-nums">
              <div>{isZh ? "恒湿库房 · 52% RH" : "VAULT · 52% RH"}</div>
              <div>{isZh ? `在册 ${ARCHIVE_ITEMS.length} 件` : `${ARCHIVE_ITEMS.length} FOLIOS`}</div>
            </div>
            <ZenCinnabarSeal text={isZh ? "鉴藏" : "鉴藏"} relief="yang" size="sm" />
          </div>
        </header>

        {/* 3-Zone Minimalist Archival Grid (every grid child carries min-w-0) */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Column: Minimalist Catalog Index */}
          <ZenLatticeFrame variant="single" className="min-w-0 space-y-4 p-4 lg:col-span-3">
            <div className="flex items-center justify-between border-b border-[var(--zen-rule)] pb-2.5">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--zen-ink-wash)] uppercase">
                {isZh ? "典藏目录" : "CATALOG INDEX"}
              </span>
              <ZenIcon icon={Filter} size="xs" className="text-[var(--zen-ink-wash)]" />
            </div>

            <div className="relative">
              <ZenIcon
                icon={Search}
                size="xs"
                className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--zen-ink-wash)]"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "检索编号或窑口..." : "Search code or kiln..."}
                className="w-full border border-[var(--zen-rule)] bg-[var(--zen-bg)] py-1.5 pr-3 pl-8 text-xs text-[var(--zen-ink)] placeholder:text-[var(--zen-ink-wash)] focus:border-[var(--zen-ink)] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={[
                    "zen-btn border px-2 py-1 text-[11px]",
                    category === cat.id
                      ? "border-[var(--zen-ink)] bg-[var(--zen-ink)] text-[var(--zen-on-ink)]"
                      : "border-[var(--zen-rule)] text-[var(--zen-ink-wash)] hover:text-[var(--zen-ink)]",
                  ].join(" ")}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="divide-y divide-[var(--zen-rule-soft)] border-t border-[var(--zen-rule)]">
              {filtered.map((item) => {
                const selected = item.id === activeItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={[
                      "zen-btn flex w-full min-w-0 items-center justify-between gap-2.5 px-2 py-3 text-left",
                      selected
                        ? "bg-[var(--zen-bg-silk)] text-[var(--zen-ink)]"
                        : "text-[var(--zen-ink-secondary)] hover:bg-[var(--zen-bg-silk)]/50",
                    ].join(" ")}
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-[var(--zen-ink-wash)] tabular-nums">
                        {item.code}
                      </div>
                      <div className="mt-0.5 truncate text-xs font-medium text-[var(--zen-ink)]">
                        {item[locale].name}
                      </div>
                    </div>
                    {selected ? (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--zen-seal)]" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </ZenLatticeFrame>

          {/* Center Column: Provenance Ledger Sheet */}
          <ZenLatticeFrame variant="double" className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-start justify-between gap-3 border-b border-[var(--zen-rule)] pb-4">
              <div className="min-w-0 space-y-1">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--zen-celadon-ink)] tabular-nums">
                  {activeItem.code} · {activeItem.year}
                </div>
                <h2
                  style={{ fontFamily: "var(--zen-font-display)" }}
                  className="text-2xl font-normal text-[var(--zen-ink)]"
                >
                  {itemText.name}
                </h2>
                <div className="text-xs text-[var(--zen-ink-wash)]">{itemText.origin}</div>
              </div>
              <ZenCinnabarSeal
                text={activeItem.seal}
                relief="yin"
                size="md"
                imprintKey={ARCHIVE_ITEMS.findIndex((i) => i.id === activeItem.id)}
              />
            </div>

            {/* Framed Minimalist Artifact Specimen */}
            <div className="flex flex-wrap items-center justify-between gap-4 border border-[var(--zen-rule)] bg-[var(--zen-bg)]/80 p-4">
              <ZenSpecimenGlyph kind={activeItem.specimen} className="h-16 w-16 shrink-0" />
              <div className="grid min-w-0 flex-1 grid-cols-2 gap-3 text-xs">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-[var(--zen-ink-wash)]">
                    {isZh ? "釉色 / 工艺" : "GLAZE / CRAFT"}
                  </div>
                  <div className="mt-0.5 truncate font-medium text-[var(--zen-ink)]">
                    {itemText.glaze}
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-[var(--zen-ink-wash)]">
                    {isZh ? "窑温 / 品相" : "KILN / CONDITION"}
                  </div>
                  <div className="mt-0.5 font-mono font-medium text-[var(--zen-ink)] tabular-nums">
                    {activeItem.firingTemp} · {activeItem.condition}%
                  </div>
                </div>
              </div>
            </div>

            {/* Ledger Inspection Tabs */}
            <div className="flex border-b border-[var(--zen-rule)] text-xs">
              {(
                [
                  { id: "profile", label: isZh ? "器物志" : "Profile" },
                  { id: "provenance", label: isZh ? "流传序" : "Provenance" },
                  { id: "care", label: isZh ? "养护记" : "Conservation" },
                ] as { id: LedgerTab; label: string }[]
              ).map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setTab(entry.id)}
                  className={[
                    "zen-btn -mb-px border-b px-3.5 py-2",
                    tab === entry.id
                      ? "border-[var(--zen-ink)] font-medium text-[var(--zen-ink)]"
                      : "border-transparent text-[var(--zen-ink-wash)] hover:text-[var(--zen-ink)]",
                  ].join(" ")}
                >
                  {entry.label}
                </button>
              ))}
            </div>

            <div key={`${activeItem.id}-${tab}`} className="zen-ink-breath min-h-[120px]">
              {tab === "profile" ? (
                <div className="space-y-4">
                  <p className="text-sm leading-[1.9] text-[var(--zen-ink-secondary)]">
                    {itemText.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {itemText.notes.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[var(--zen-rule)] bg-[var(--zen-bg-silk)] px-2.5 py-0.5 text-[11px] text-[var(--zen-ink-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : tab === "provenance" ? (
                <ol className="space-y-3">
                  {itemText.provenance.map((line, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs leading-[1.75]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--zen-gold)]" />
                      <span className="text-[var(--zen-ink-secondary)]">{line}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="zen-quote-wash p-4 text-xs leading-[1.85] text-[var(--zen-ink-secondary)]">
                  <div className="mb-1 flex items-center gap-1.5 font-medium text-[var(--zen-ink)]">
                    <ZenIcon icon={BookOpen} size="xs" />
                    {isZh ? "馆藏养护细则" : "Archival Handling Protocol"}
                  </div>
                  {itemText.care}
                </div>
              )}
            </div>
          </ZenLatticeFrame>

          {/* Right Column: Sensory Tasting Balance & Stamped Curator Notes */}
          <ZenLatticeFrame variant="single" className="min-w-0 space-y-5 p-4 sm:p-5 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[var(--zen-rule)] pb-2.5">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--zen-ink-wash)] uppercase">
                {isZh ? "品鉴与风味笔记" : "TASTING & SENSORY LEDGER"}
              </span>
              <ZenIcon icon={Flame} size="xs" className="text-[var(--zen-celadon-ink)]" />
            </div>

            {/* Hairline Sensory Meters */}
            <div className="space-y-3">
              {itemText.sensory.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--zen-ink-secondary)]">{metric.label}</span>
                    <span className="font-mono text-[11px] text-[var(--zen-ink)] tabular-nums">
                      {metric.score}
                    </span>
                  </div>
                  <div className="h-[3px] w-full bg-[var(--zen-bg-inset)]">
                    <div
                      style={{
                        width: `${metric.score}%`,
                        backgroundColor: "var(--zen-celadon)",
                        transition: "width var(--zen-dur-breath) var(--zen-ease-breath)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Live Curator Annotation Composer */}
            <form
              onSubmit={appendCuratorNote}
              className="space-y-2.5 border-t border-[var(--zen-rule)] pt-4"
            >
              <label
                htmlFor="zen-curator-note"
                className="flex items-center gap-1.5 text-xs font-medium text-[var(--zen-ink)]"
              >
                <ZenIcon icon={Feather} size="xs" />
                {isZh ? "增补策展题跋" : "Append Curator Marginalia"}
              </label>
              <textarea
                id="zen-curator-note"
                rows={2}
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                placeholder={
                  isZh
                    ? "记下今日光影、茶汤回甘或香韵感受..."
                    : "Record light, glaze tone, or tea aftertaste..."
                }
                className="w-full resize-none border border-[var(--zen-rule)] bg-[var(--zen-bg)] p-2.5 text-xs leading-relaxed text-[var(--zen-ink)] placeholder:text-[var(--zen-ink-wash)] focus:border-[var(--zen-ink)] focus:outline-none"
              />
              <ZenActionButton type="submit" variant="ink" size="sm" className="w-full">
                <ZenIcon icon={Plus} size="xs" />
                {isZh ? "落墨并钤印归档" : "Stamp & Archive Note"}
              </ZenActionButton>
            </form>

            {/* Stamped Curator Entries */}
            <div className="space-y-2.5 border-t border-[var(--zen-rule)] pt-3">
              <div className="flex items-center justify-between text-[10px] tracking-[0.14em] text-[var(--zen-ink-wash)] uppercase">
                <span>{isZh ? "近期题跋" : "RECENT ANNOTATIONS"}</span>
                <span className="inline-flex items-center gap-1 text-[var(--zen-celadon-ink)]">
                  <ZenIcon icon={Check} size="xs" />
                  {itemLogs.length}
                </span>
              </div>
              {itemLogs.length === 0 ? (
                <div className="border border-dashed border-[var(--zen-rule)] p-3 text-center text-xs text-[var(--zen-ink-wash)]">
                  {isZh ? "此器尚无今日题跋，请执笔留记。" : "No notes recorded yet for this vessel."}
                </div>
              ) : (
                <div className="space-y-2">
                  {itemLogs.slice(0, 3).map((entry, idx) => (
                    <div
                      key={`${entry.date}-${idx}`}
                      className="zen-silk space-y-1 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--zen-ink-wash)] tabular-nums">
                        <span>{entry.date}</span>
                        <span className="inline-flex items-center gap-1 text-[var(--zen-seal-ink)]">
                          <ZenIcon icon={Stamp} size="xs" />
                          {isZh ? "已验印" : "STAMPED"}
                        </span>
                      </div>
                      <p className="leading-[1.75] text-[var(--zen-ink-secondary)]">
                        {entry.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </ZenLatticeFrame>
        </div>
      </div>
    </div>
  );
}
