import { Crosshair, RotateCcw, Stamp } from "lucide-react";
import * as React from "react";
import {
  BdyBadge,
  BdyButton,
  BdyCaptionPlaque,
  BdyGalleryFrame,
  BdyIcon,
  BdyInput,
  BdyPrintPlate,
  BdyRegistrationBar,
  type BdyPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface EditionRecord {
  id: string;
  code: string;
  colorway: "cobalt" | "vermilion" | "canary" | "magenta";
  proofState: "numbered" | "ap" | "sold";
  plate: BdyPlateId;
  title: { zh: string; en: string };
  passes: string;
  lpi: string;
  stock: string;
  edition: string;
  price: string;
}

const EDITIONS: EditionRecord[] = [
  {
    id: "e1",
    code: "MSG-64-01",
    colorway: "cobalt",
    proofState: "numbered",
    plate: "brushstroke-ribbon",
    title: { zh: "巨幅钴蓝笔触四号", en: "Cobalt Brushstroke No. 4" },
    passes: "4-SCREEN",
    lpi: "45° · 10PX",
    stock: "310 GSM Rag",
    edition: "ED. 14/50",
    price: "$2,400",
  },
  {
    id: "e2",
    code: "MSG-64-04",
    colorway: "vermilion",
    proofState: "numbered",
    plate: "soup-vessel-pop",
    title: { zh: "朱红锡罐波普静物", en: "Vermilion Pop Vessel Study" },
    passes: "4-SCREEN",
    lpi: "45° · 8PX",
    stock: "310 GSM Rag",
    edition: "ED. 22/50",
    price: "$2,100",
  },
  {
    id: "e3",
    code: "MSG-64-07",
    colorway: "canary",
    proofState: "ap",
    plate: "telephone-burst",
    title: { zh: "金丝雀拨盘电话试印", en: "Canary Rotary Dial Proof" },
    passes: "3-SCREEN",
    lpi: "45° · 14PX",
    stock: "350 GSM Cotton",
    edition: "AP 02/05",
    price: "$3,600",
  },
  {
    id: "e4",
    code: "MSG-64-09",
    colorway: "cobalt",
    proofState: "sold",
    plate: "sunglasses-reflection",
    title: { zh: "摩登墨镜倒影丝网版", en: "Mod Sunglasses Reflection" },
    passes: "4-SCREEN",
    lpi: "45° · 10PX",
    stock: "300 GSM Bristol",
    edition: "ED. 50/50",
    price: "SOLD OUT",
  },
  {
    id: "e5",
    code: "MSG-64-12",
    colorway: "magenta",
    proofState: "ap",
    plate: "cmyk-quad-grid",
    title: { zh: "四格套色变体联屏", en: "Quad Colorway Serialized Print" },
    passes: "5-SCREEN",
    lpi: "45° · 12PX",
    stock: "350 GSM Cotton",
    edition: "AP 03/10",
    price: "$4,200",
  },
  {
    id: "e6",
    code: "MSG-64-16",
    colorway: "canary",
    proofState: "numbered",
    plate: "gallery-star-callout",
    title: { zh: "1964 纽约开幕星芒海报", en: "1964 Opening Star Medallion" },
    passes: "3-SCREEN",
    lpi: "45° · 14PX",
    stock: "280 GSM Poster",
    edition: "ED. 31/75",
    price: "$1,450",
  },
];

export default function PopArtBendayWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [colorFilter, setColorFilter] = React.useState<string>("ALL");
  const [proofFilter, setProofFilter] = React.useState<string>("ALL");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(EDITIONS[0].id);

  const filtered = EDITIONS.filter((item) => {
    if (colorFilter !== "ALL" && item.colorway !== colorFilter) return false;
    if (proofFilter !== "ALL" && item.proofState !== proofFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${item.code} ${item.title.zh} ${item.title.en} ${item.edition} ${item.colorway} ${item.passes}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const active = filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? EDITIONS[0];

  const proofBadge = (state: EditionRecord["proofState"]) => {
    if (state === "ap")
      return { label: isZh ? "艺术家试印" : "ARTIST PROOF", tone: "canary" as const };
    if (state === "sold")
      return { label: isZh ? "已售罄" : "SOLD OUT", tone: "vermilion" as const };
    return { label: isZh ? "签名版次" : "NUMBERED", tone: "kelly" as const };
  };

  const resetFilters = () => {
    setColorFilter("ALL");
    setProofFilter("ALL");
    setQuery("");
  };

  return (
    <div className="bdy-root bdy-benday-ink min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Edition Filter Controls */}
        <BdyGalleryFrame
          edition="SILKSCREEN EDITION VAULT · MSG-64"
          screen="PROOFING LEDGER"
          title={isZh ? "丝网版次库与四色校样台账" : "Silkscreen Edition Vault & Proof Ledger"}
          band="canary"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <BdyInput
                label={isZh ? "检索版次号、标题或印次" : "Search Catalog Code, Title, Passes"}
                prefix="FIND"
                placeholder={
                  isZh ? "如 MSG-64-07 / 钴蓝 / AP..." : "e.g. MSG-64-12 / Cobalt / AP..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="min-w-0 space-y-2 md:col-span-7">
              <div className="text-xs font-bold text-[var(--bdy-ink)] uppercase">
                {isZh ? "按主色域与版次状态筛选" : "Filter by Primary Colorway & Proof State"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "ALL", zh: "全部色系", en: "All Colorways", v: "ink" as const },
                    { id: "cobalt", zh: "主钴蓝", en: "Cobalt", v: "cobalt" as const },
                    { id: "vermilion", zh: "波普朱红", en: "Vermilion", v: "vermilion" as const },
                    { id: "canary", zh: "金丝雀黄", en: "Canary", v: "canary" as const },
                    { id: "magenta", zh: "丝网品红", en: "Magenta", v: "magenta" as const },
                  ] as const
                ).map((cw) => (
                  <BdyButton
                    key={cw.id}
                    size="sm"
                    variant={colorFilter === cw.id ? cw.v : "gallery"}
                    onClick={() => setColorFilter(cw.id)}
                  >
                    {isZh ? cw.zh : cw.en}
                  </BdyButton>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "ALL", zh: "全部状态", en: "All Proofs" },
                    { id: "numbered", zh: "签名版次", en: "Numbered" },
                    { id: "ap", zh: "艺术家试印 (AP)", en: "Artist Proof" },
                    { id: "sold", zh: "已售罄", en: "Sold Out" },
                  ] as const
                ).map((st) => (
                  <BdyButton
                    key={st.id}
                    size="sm"
                    variant={proofFilter === st.id ? "ink" : "gallery"}
                    onClick={() => setProofFilter(st.id)}
                  >
                    {isZh ? st.zh : st.en}
                  </BdyButton>
                ))}
              </div>
            </div>
          </div>
        </BdyGalleryFrame>

        {/* Ledger Table + Framed Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <BdyGalleryFrame
            edition={`SHOWING ${filtered.length} OF ${EDITIONS.length} EDITIONS`}
            screen="OVERFLOW-X-AUTO SAFE"
            title={isZh ? "丝网版画套色台账" : "Serigraph Proofing Ledger"}
            band="white"
            className="lg:col-span-8"
          >
            {filtered.length === 0 ? (
              <div
                style={{ borderColor: "var(--bdy-border-strong)" }}
                className="bdy-recess bdy-benday-cobalt flex flex-col items-center justify-center border-[3px] border-dashed px-4 py-10 text-center"
              >
                <div
                  style={{
                    backgroundColor: "var(--bdy-bg-elevated)",
                    borderColor: "var(--bdy-border-strong)",
                    boxShadow: "var(--bdy-shadow-control)",
                  }}
                  className="max-w-sm border-2 p-5"
                >
                  <div className="flex justify-center text-[var(--bdy-cobalt-text)]">
                    <BdyIcon icon={Crosshair} size="lg" />
                  </div>
                  <div className="bdy-display mt-2 text-base font-black text-[var(--bdy-ink)] uppercase">
                    {isZh ? "当前筛选无匹配版次" : "No Matching Editions in Vault"}
                  </div>
                  <p className="mt-1 text-xs text-[var(--bdy-ink-secondary)]">
                    {isZh
                      ? "请重置主色域或版次状态，以恢复全部 1964 年丝网库存。"
                      : "Reset colorway or proof status filters to restore all 1964 silkscreen editions."}
                  </p>
                  <div className="mt-4">
                    <BdyButton variant="cobalt" size="sm" onClick={resetFilters}>
                      <BdyIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "一键重置版次筛选" : "Reset Vault Filters"}</span>
                    </BdyButton>
                  </div>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--bdy-bg-surface)",
                        borderBottomColor: "var(--bdy-border-strong)",
                      }}
                      className="bdy-mono border-b-[3px] text-[10px] font-bold tracking-[0.08em] text-[var(--bdy-ink)] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "编号" : "Code"}</th>
                      <th className="px-3 py-2.5">{isZh ? "作品标题" : "Title"}</th>
                      <th className="px-3 py-2.5">{isZh ? "网版 / 网目" : "Screens / Pitch"}</th>
                      <th className="px-3 py-2.5">{isZh ? "版次 / 估价" : "Edition"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-[var(--bdy-border)]">
                    {filtered.map((item) => {
                      const selected = item.id === active.id;
                      const badge = proofBadge(item.proofState);
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          style={{
                            backgroundColor: selected ? "var(--bdy-bg-canary)" : "transparent",
                          }}
                          className="bdy-transition cursor-pointer"
                        >
                          <td className="bdy-mono px-3 py-3 font-bold text-[var(--bdy-cobalt-text)]">
                            {item.code}
                          </td>
                          <td className="px-3 py-3">
                            <div className="bdy-display text-sm font-black text-[var(--bdy-ink)] uppercase">
                              {isZh ? item.title.zh : item.title.en}
                            </div>
                            <div className="bdy-mono text-[10px] text-[var(--bdy-ink-muted)]">
                              {item.stock}
                            </div>
                          </td>
                          <td className="bdy-mono px-3 py-3 text-[11px] font-semibold text-[var(--bdy-ink-secondary)]">
                            <div>{item.passes}</div>
                            <div className="text-[10px] text-[var(--bdy-ink-muted)]">
                              {item.lpi}
                            </div>
                          </td>
                          <td className="bdy-mono px-3 py-3 text-[11px] font-bold text-[var(--bdy-ink)]">
                            <div>{item.edition}</div>
                            <div className="text-[10px] text-[var(--bdy-vermilion-text)]">
                              {item.price}
                            </div>
                          </td>
                          <td className="px-3 py-3">
                            <BdyBadge tone={badge.tone}>{badge.label}</BdyBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </BdyGalleryFrame>

          {/* Framed Print Inspector */}
          <BdyGalleryFrame
            edition={active.code}
            screen={active.passes}
            title={isZh ? "当前选中丝网样张" : "Selected Edition Proof"}
            band="cobalt"
            className="lg:col-span-4"
          >
            <div className="space-y-4">
              <BdyPrintPlate plate={active.plate} className="h-44 w-full" />
              <BdyCaptionPlaque
                catalogCode={active.code}
                title={isZh ? active.title.zh : active.title.en}
                year="1964"
                medium={`${active.passes} · ${active.stock}`}
                dimensions={`${active.lpi} · ${active.price}`}
                edition={active.edition}
              />
              <BdyRegistrationBar edition={active.edition} pitchLabel={active.lpi} />
              <BdyButton variant="canary" size="sm" className="w-full" onClick={resetFilters}>
                <BdyIcon icon={Stamp} size="xs" />
                <span>{isZh ? "查看全部版次" : "Inspect Full Vault"}</span>
              </BdyButton>
            </div>
          </BdyGalleryFrame>
        </div>
      </div>
    </div>
  );
}
