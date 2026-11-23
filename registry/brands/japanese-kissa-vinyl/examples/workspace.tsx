import { Disc3, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  KsaBadge,
  KsaButton,
  KsaIcon,
  KsaInput,
  KsaObiSwitcher,
  KsaSleeveCard,
  KsaTabs,
  ksaObiClass,
  type KsaBadgeTone,
  type KsaLocale,
  type KsaObiTone,
} from "../primitives";

type GenreFilter = "all" | "hard-bop" | "modal" | "wa-jazz";

interface VinylRecordEntry {
  id: string;
  catalog: string;
  title: { zh: string; en: string };
  artist: string;
  genre: "hard-bop" | "modal" | "wa-jazz";
  pressing: string;
  rpm: "33⅓" | "45";
  obiText: { zh: string; en: string };
  obiTone: KsaObiTone;
  badgeTone: KsaBadgeTone;
  grade: string;
  linerNote: { zh: string; en: string };
}

const CATALOG: VinylRecordEntry[] = [
  {
    id: "lp-1",
    catalog: "KSA-7401",
    title: { zh: "神保町深夜四重奏", en: "Jinbocho Midnight Quartet" },
    artist: "Kenji Morita Quartet",
    genre: "hard-bop",
    pressing: "1974 · Tokyo Mono",
    rpm: "33⅓",
    obiText: { zh: "初回藍染帯 · ¥2,300", en: "FIRST AIZOME OBI · ¥2,300" },
    obiTone: "indigo",
    badgeTone: "indigo",
    grade: "NM / OBI",
    linerNote: {
      zh: "厚磅 180g 日版初回压片，附八页活字棉纸乐评折页与原始蓝染竖排侧标。",
      en: "Heavyweight 180g Japanese first pressing complete with rag-paper liner booklet and aizome obi.",
    },
  },
  {
    id: "lp-2",
    catalog: "KSA-7412",
    title: { zh: "雨夜蓝调与深焙手冲", en: "Rainy Counter & Dark Roast" },
    artist: "Haruka Sato Trio",
    genre: "modal",
    pressing: "1976 · Stereo",
    rpm: "33⅓",
    obiText: { zh: "琥珀推薦盤 · ¥2,500", en: "AMBER SALON PICK · ¥2,500" },
    obiTone: "amber",
    badgeTone: "amber",
    grade: "NM / OBI",
    linerNote: {
      zh: "以温和调式钢琴贯穿 B 面二十分钟长曲，低噪静谧如雨夜灯影。",
      en: "A twenty-minute modal piano suite spanning Side B with whisper-quiet Japanese virgin vinyl.",
    },
  },
  {
    id: "lp-3",
    catalog: "KSA-7419",
    title: { zh: "尺八与低音提琴二重奏", en: "Bamboo Flute & Upright Bass" },
    artist: "Ryohei Kudo Ensemble",
    genre: "wa-jazz",
    pressing: "1977 · Gatefold",
    rpm: "33⅓",
    obiText: { zh: "和爵士名盤 · 雙折封套", en: "WA-JAZZ ARCHIVE · GATEFOLD" },
    obiTone: "indigo",
    badgeTone: "moss",
    grade: "EX+ / OBI",
    linerNote: {
      zh: "将邦乐呼吸留白融入东京现代爵士编曲，双折麻纹封套保存完好。",
      en: "Blends traditional Japanese ma spacing with resonant Tokyo acoustic double-bass acoustics.",
    },
  },
  {
    id: "lp-4",
    catalog: "KSA-7428",
    title: { zh: "青山一号室实况录音", en: "Live at Aoyama Studio One" },
    artist: "Tatsuya Noda Sextet",
    genre: "hard-bop",
    pressing: "1979 · Direct 45",
    rpm: "45",
    obiText: { zh: "四十五轉直刻 · 限定版", en: "45 RPM DIRECT CUT · LTD" },
    obiTone: "amber",
    badgeTone: "vermilion",
    grade: "MINT / OBI",
    linerNote: {
      zh: "限量编号直刻 45 转 12 寸盘，号角与鼓组瞬态直逼现场木厅。",
      en: "Numbered 45 RPM direct-cut 12-inch pressing preserving live horn and cymbal transients.",
    },
  },
  {
    id: "lp-5",
    catalog: "KSA-7435",
    title: { zh: "冬夜赤坂独奏会", en: "Winter Recital in Akasaka" },
    artist: "Mina Fujimoto",
    genre: "wa-jazz",
    pressing: "1981 · Half-Speed",
    rpm: "33⅓",
    obiText: { zh: "半速刻盤 · 棉紙內頁", en: "HALF-SPEED MASTER · RAG INSERT" },
    obiTone: "indigo",
    badgeTone: "indigo",
    grade: "NM / OBI",
    linerNote: {
      zh: "半速母盘精刻独奏钢琴，在号角箱低音量下依然呈现细腻泛音层次。",
      en: "Half-speed mastered solo piano capturing delicate wooden overtones even at late-night volume.",
    },
  },
];

export default function JapaneseKissaVinylWorkspace({ locale = "zh" }: { locale?: KsaLocale }) {
  const isZh = locale === "zh";
  const [obiTone, setObiTone] = React.useState<KsaObiTone>("amber");
  const [genre, setGenre] = React.useState<GenreFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("lp-1");

  const filtered = CATALOG.filter((item) => {
    const matchGenre = genre === "all" || item.genre === genre;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.catalog.toLowerCase().includes(q) ||
      item.artist.toLowerCase().includes(q) ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q);
    return matchGenre && matchQuery;
  });

  const activeLp = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? CATALOG[0];

  const resetFilters = () => {
    setGenre("all");
    setQuery("");
  };

  return (
    <div className={`ksa-root ${ksaObiClass(obiTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-9">
        <KsaSleeveCard active>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 space-y-1">
              <div className="ksa-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ksa-obi-text)] uppercase">
                KISSA HIBIKI · JAPANESE OBI PRESSING VAULT
              </div>
              <h1 className="ksa-display text-[22px] font-bold text-[var(--ksa-ink)] sm:text-[26px]">
                {isZh ? "日版黑胶侧标与压片版次档案" : "Vinyl Obi & Japanese Pressing Catalog"}
              </h1>
            </div>
            <KsaObiSwitcher tone={obiTone} onChange={setObiTone} locale={locale} />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-5">
              <KsaInput
                id="ksa-catalog-search"
                label={
                  isZh ? "检索唱片号 / 乐手 / 专辑名" : "Search catalog code, artist, or LP title"
                }
                placeholder={
                  isZh ? "如 KSA-7401、Morita、神保町..." : "e.g. KSA-7401, Morita, Jinbocho..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="min-w-0 md:col-span-7">
              <KsaTabs
                ariaLabel={isZh ? "按爵士流派筛选" : "Filter by jazz style"}
                value={genre}
                onChange={setGenre}
                items={[
                  { value: "all", label: isZh ? "全部典藏" : "All LPs", count: CATALOG.length },
                  {
                    value: "hard-bop",
                    label: isZh ? "硬波普" : "Hard Bop",
                    count: CATALOG.filter((c) => c.genre === "hard-bop").length,
                  },
                  {
                    value: "modal",
                    label: isZh ? "调式爵士" : "Modal",
                    count: CATALOG.filter((c) => c.genre === "modal").length,
                  },
                  {
                    value: "wa-jazz",
                    label: isZh ? "和爵士" : "Wa-Jazz",
                    count: CATALOG.filter((c) => c.genre === "wa-jazz").length,
                  },
                ]}
              />
            </div>
          </div>
        </KsaSleeveCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Pressing Catalog Table */}
          <div className="min-w-0 lg:col-span-8">
            <KsaSleeveCard>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <KsaIcon icon={Search} size="sm" className="text-[var(--ksa-obi-text)]" />
                  <h2 className="ksa-display text-[16px] font-bold text-[var(--ksa-ink)]">
                    {isZh
                      ? `在库黑胶盘面（${filtered.length}）`
                      : `Cataloged Pressings (${filtered.length})`}
                  </h2>
                </div>
                {(query || genre !== "all") && (
                  <KsaButton variant="outline" size="sm" onClick={resetFilters}>
                    <KsaIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置检索" : "Reset"}</span>
                  </KsaButton>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="ksa-recess flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <KsaIcon icon={Disc3} size="lg" className="text-[var(--ksa-obi-text)]" />
                  <div className="text-[14px] font-semibold text-[var(--ksa-ink)]">
                    {isZh ? "唱片架当前未找到匹配压片" : "No pressings matched on this shelf"}
                  </div>
                  <p className="max-w-[38ch] text-[12.5px] text-[var(--ksa-ink-muted)]">
                    {isZh
                      ? "清空关键词或切回全部典藏即可重新检阅完整日版侧标目录。"
                      : "Clear the filter query or return to All LPs to inspect the full vinyl archive."}
                  </p>
                  <KsaButton variant="primary" size="sm" onClick={resetFilters}>
                    {isZh ? "恢复完整唱片架" : "Restore Full Shelf"}
                  </KsaButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[var(--ksa-border)] text-[11px] font-semibold tracking-[0.08em] text-[var(--ksa-ink-muted)] uppercase">
                        <th className="py-2.5 pr-3">{isZh ? "编号" : "Cat No."}</th>
                        <th className="py-2.5 pr-3">{isZh ? "专辑与乐手" : "Title & Artist"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "压片版次" : "Pressing"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "转速" : "RPM"}</th>
                        <th className="py-2.5 text-right">{isZh ? "品相" : "Grade"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => {
                        const isSelected = item.id === activeLp.id;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedId(item.id)}
                            className={`ksa-transition cursor-pointer border-b border-[var(--ksa-border-faint)] ${
                              isSelected
                                ? "bg-[var(--ksa-bg-active)]"
                                : "bg-transparent hover:bg-[var(--ksa-bg-surface)]"
                            }`}
                          >
                            <td className="ksa-mono py-3 pr-3 font-semibold text-[var(--ksa-obi-text)]">
                              {item.catalog}
                            </td>
                            <td className="py-3 pr-3">
                              <div className="ksa-display font-bold text-[var(--ksa-ink)]">
                                {isZh ? item.title.zh : item.title.en}
                              </div>
                              <div className="text-[11.5px] text-[var(--ksa-ink-muted)]">
                                {item.artist}
                              </div>
                            </td>
                            <td className="ksa-mono py-3 pr-3 text-[12px] text-[var(--ksa-ink-sub)]">
                              {item.pressing}
                            </td>
                            <td className="ksa-mono py-3 pr-3 font-semibold text-[var(--ksa-indigo-text)]">
                              {item.rpm}
                            </td>
                            <td className="py-3 text-right">
                              <KsaBadge tone={item.badgeTone}>{item.grade}</KsaBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </KsaSleeveCard>
          </div>

          {/* Right: Selected Sleeve Inspector with Authentic Vertical Obi-Strip */}
          <div className="min-w-0 lg:col-span-4">
            <KsaSleeveCard
              active
              obiLabel={isZh ? activeLp.obiText.zh : activeLp.obiText.en}
              obiCode={activeLp.catalog}
              obiTone={activeLp.obiTone}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <KsaBadge tone={activeLp.badgeTone}>{activeLp.grade}</KsaBadge>
                  <span className="ksa-mono text-[11px] font-semibold text-[var(--ksa-ink-muted)]">
                    {activeLp.rpm} RPM
                  </span>
                </div>

                <div>
                  <h3 className="ksa-display text-[19px] font-bold text-[var(--ksa-ink)]">
                    {isZh ? activeLp.title.zh : activeLp.title.en}
                  </h3>
                  <div className="ksa-mono mt-0.5 text-[12px] text-[var(--ksa-obi-text)]">
                    {activeLp.artist}
                  </div>
                </div>

                <div className="ksa-recess space-y-1.5 p-3">
                  <div className="ksa-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--ksa-ink-muted)] uppercase">
                    {isZh ? "棉纸内页手记" : "LINER-NOTE EXCERPT"}
                  </div>
                  <p className="text-[13px] leading-relaxed text-[var(--ksa-ink-sub)]">
                    {isZh ? activeLp.linerNote.zh : activeLp.linerNote.en}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="ksa-plinth p-2.5">
                    <div className="ksa-mono text-[10px] text-[var(--ksa-ink-muted)]">
                      {isZh ? "版次年份" : "PRESSING"}
                    </div>
                    <div className="ksa-mono mt-0.5 text-[12px] font-semibold text-[var(--ksa-ink)]">
                      {activeLp.pressing}
                    </div>
                  </div>
                  <div className="ksa-plinth p-2.5">
                    <div className="ksa-mono text-[10px] text-[var(--ksa-ink-muted)]">
                      {isZh ? "侧标色系" : "OBI BAND"}
                    </div>
                    <div className="ksa-mono mt-0.5 text-[12px] font-semibold text-[var(--ksa-obi-text)]">
                      {activeLp.obiTone === "indigo"
                        ? isZh
                          ? "蓝染靛青"
                          : "Aizome"
                        : isZh
                          ? "琥珀暖金"
                          : "Amber"}
                    </div>
                  </div>
                </div>

                <KsaButton
                  variant="primary"
                  className="w-full"
                  onClick={() => setObiTone(activeLp.obiTone)}
                >
                  <KsaIcon icon={Disc3} size="sm" />
                  <span>{isZh ? "同步此唱片侧标色" : "Match Sleeve Obi Tone"}</span>
                </KsaButton>
              </div>
            </KsaSleeveCard>
          </div>
        </div>
      </div>
    </div>
  );
}
