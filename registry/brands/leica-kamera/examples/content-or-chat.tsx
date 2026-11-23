import { Aperture, BookOpen, Send } from "lucide-react";
import * as React from "react";
import { LcaBadge, LcaButton, LcaDialScale, LcaInput, LcaPanel, OptikonMark } from "../primitives";

interface ApertureDof {
  stop: string;
  nearM: string;
  farM: string;
  hyperfocalM: string;
  characterZh: string;
  characterEn: string;
}

const DOF_TABLE: ApertureDof[] = [
  {
    stop: "f/1.4",
    nearM: "1.91 m",
    farM: "2.10 m",
    hyperfocalM: "59.5 m",
    characterZh: "极浅刀锋焦平面，主体从背景建筑线条中立体浮现，微反差油润克制。",
    characterEn:
      "Razor-thin focal plane lifting the subject cleanly off architectural lines with luminous micro-contrast.",
  },
  {
    stop: "f/2",
    nearM: "1.87 m",
    farM: "2.15 m",
    hyperfocalM: "41.7 m",
    characterZh: "经典纪实黄金光圈，边缘解析力显著抬升同时保留柔和焦外空气感。",
    characterEn:
      "Signature documentary sweet spot elevating corner acuity while maintaining organic atmospheric separation.",
  },
  {
    stop: "f/2.8",
    nearM: "1.82 m",
    farM: "2.22 m",
    hyperfocalM: "29.8 m",
    characterZh: "均衡街拍与肖像景深，双人或走廊纵深关系层次清晰。",
    characterEn:
      "Balanced reportage depth holding multi-plane street geometry cleanly across the 50mm frame.",
  },
  {
    stop: "f/5.6",
    nearM: "1.67 m",
    farM: "2.49 m",
    hyperfocalM: "14.9 m",
    characterZh: "建筑与画廊空间摄影主力档位，全画幅中心至四角呈现均匀锐度。",
    characterEn:
      "Architectural gallery workhorse delivering edge-to-edge uniformity across museum cotton prints.",
  },
  {
    stop: "f/8",
    nearM: "1.56 m",
    farM: "2.79 m",
    hyperfocalM: "10.4 m",
    characterZh: "经典盲拍估焦档位，配合对焦拨杆实现决定性瞬间的零延迟释放。",
    characterEn:
      "Classic zone-focusing aperture pairing tactile focus-tab ergonomics with zero-hesitation shutter release.",
  },
  {
    stop: "f/11",
    nearM: "1.44 m",
    farM: "3.26 m",
    hyperfocalM: "7.6 m",
    characterZh: "大景深城市建筑与宽阔地平线记录，保持高光至暗部线性过渡。",
    characterEn:
      "Deep architectural and coastal horizon clarity preserving linear shadow-to-highlight graduation.",
  },
];

export default function LeicaKameraContent({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [aperture, setAperture] = React.useState("f/2");
  const [noteInput, setNoteInput] = React.useState("");
  const [curatorialNotes, setCuratorialNotes] = React.useState([
    {
      author: "H. Weber · Curator",
      time: "Plate 04",
      text: isZh
        ? "印样选定 310 gsm 博物馆无酸棉纸输出，暗部阴影保留 6% 银盐层次不死黑。"
        : "Selected 310 gsm archival cotton rag print preserving 6% shadow detail without crushed blacks.",
    },
    {
      author: "M. Lin · Archivist",
      time: "Plate 04",
      text: isZh
        ? "核验 6-Bit 50mm f/1.4 ASPH 镜头编码与 C2PA 原始底片哈希完全一致。"
        : "Verified 6-bit 50mm f/1.4 ASPH lens coding against hardware C2PA DNG digest.",
    },
  ]);

  const currentDof = DOF_TABLE.find((d) => d.stop === aperture) ?? DOF_TABLE[1];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = noteInput.trim();
    if (!cleaned) return;
    setCuratorialNotes((prev) => [
      { author: isZh ? "策展评审 · 实时评注" : "Curatorial Desk", time: "Now", text: cleaned },
      ...prev,
    ]);
    setNoteInput("");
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
                ARCHIVAL MONOGRAPH · EDITION NO. 14
              </div>
              <h1
                style={{ fontFamily: "var(--lca-font-serif)" }}
                className="truncate text-base font-medium text-[var(--lca-ink)] sm:text-lg"
              >
                {isZh ? "摄影展览图录与策展光影笔记" : "Exhibition Monograph & Curatorial Notes"}
              </h1>
            </div>
          </div>
          <LcaBadge tone="crimson" mono>
            PLATE 04 · 50MM
          </LcaBadge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Exhibition Monograph Essay & Optical Plate */}
          <article
            style={{
              backgroundColor: "var(--lca-surface)",
              borderColor: "var(--lca-hairline)",
              borderRadius: "var(--lca-radius-md)",
              boxShadow: "var(--lca-shadow-print)",
            }}
            className="min-w-0 space-y-5 border p-5 lg:col-span-7 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="lca-engraved text-[var(--lca-primary-ink)]">
                PLATE 04 / WETZLAR AUTUMN STUDY
              </span>
              <LcaBadge tone="success" mono>
                C2PA VERIFIED
              </LcaBadge>
            </div>

            <div className="space-y-2">
              <h2
                style={{ fontFamily: "var(--lca-font-serif)" }}
                className="text-2xl leading-tight font-medium text-[var(--lca-ink)] sm:text-3xl"
              >
                {isZh
                  ? "静默之光：晨雾中的柱廊与黄铜测距"
                  : "Still Light: Colonnade Shadows in Morning Mist"}
              </h2>
              <p
                style={{ fontFamily: "var(--lca-font-mono)" }}
                className="lca-tabular text-xs text-[var(--lca-ink-muted)]"
              >
                OPT-M11 · 50mm f/1.4 ASPH · {aperture} · 1/1000s · ISO 125 · 2.0 m FOCUS
              </p>
            </div>

            {/* Matted Exhibition Print Frame */}
            <div
              style={{
                backgroundColor: "var(--lca-recessed)",
                borderColor: "var(--lca-hairline)",
                borderRadius: "var(--lca-radius-xs)",
              }}
              className="border p-4"
            >
              <svg
                viewBox="0 0 360 180"
                fill="none"
                className="h-44 w-full"
                style={{ backgroundColor: "var(--lca-hud)" }}
                aria-hidden="true"
              >
                <rect width="360" height="180" fill="var(--lca-hud)" />
                <rect x="34" y="18" width="22" height="144" fill="var(--lca-hud-grid)" />
                <rect x="94" y="18" width="22" height="144" fill="var(--lca-hud-grid)" />
                <rect x="154" y="18" width="22" height="144" fill="var(--lca-hud-grid)" />
                <polygon
                  points="176,18 332,162 176,162"
                  fill="var(--lca-hud-muted)"
                  opacity="0.24"
                />
                <line
                  x1="22"
                  y1="162"
                  x2="338"
                  y2="162"
                  stroke="var(--lca-hud-ink)"
                  strokeWidth="1.4"
                />
                <circle cx="268" cy="54" r="16" stroke="var(--lca-hud-brass)" strokeWidth="1.4" />
              </svg>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[var(--lca-ink-muted)]">
                <span>SILVER-GELATIN ARCHIVAL STUDY</span>
                <span className="lca-tabular">EDITION 04 / 25</span>
              </div>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[var(--lca-ink-secondary)]">
              <p>
                {isZh
                  ? "在清晨七点的韦茨拉尔旧城，斜射阳光穿过石质柱廊在地面切割出锐利的几何明暗。旁轴取景器让摄影师始终看见画框之外正在步入光束的行人，于零迟滞的快门帘幕声中定格构图平衡。"
                  : "At seven in the morning in old Wetzlar, low diagonal sunlight carves crisp tonal planes across the stone colonnade. The optical rangefinder keeps the periphery outside the brightline frame visible, letting the decisive geometry settle without hesitation."}
              </p>
              <p>
                {isZh
                  ? "克制单色画廊界面与手调光圈标尺具有同源哲学：抹去多余指示灯与彩饰，只保留光圈、快门与焦平面距离，让观者的视线完全交付给影像本身的灰阶密度。"
                  : "Austere gallery typography shares the exact ethos of a manual lens barrel: strip away ornamental chrome until only aperture, shutter, and focal plane remain, giving tonal density undivided quiet."}
              </p>
            </div>
          </article>

          {/* Right: Interactive Depth-of-Field Scale & Curatorial Commentary */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <LcaPanel
              engravedLabel="OPTICAL SCALE · 50MM @ 2.0M FOCUS"
              header={
                <span className="inline-flex items-center gap-2">
                  <Aperture size={14} style={{ color: "var(--lca-primary-ink)" }} />
                  <span>{isZh ? "交互式光圈景深标尺" : "Interactive Aperture DoF Scale"}</span>
                </span>
              }
            >
              <div className="space-y-4">
                <LcaDialScale
                  label={isZh ? "切换光圈档位" : "SELECT APERTURE STOP"}
                  stops={DOF_TABLE.map((d) => d.stop)}
                  value={aperture}
                  onChange={setAperture}
                />

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { k: isZh ? "前景深" : "NEAR", v: currentDof.nearM },
                    { k: isZh ? "后景深" : "FAR", v: currentDof.farM },
                    { k: isZh ? "超焦距" : "HYPER", v: currentDof.hyperfocalM },
                  ].map((item) => (
                    <div
                      key={item.k}
                      style={{
                        backgroundColor: "var(--lca-recessed)",
                        borderColor: "var(--lca-hairline)",
                        borderRadius: "var(--lca-radius-xs)",
                      }}
                      className="border p-2.5 text-center"
                    >
                      <div className="lca-engraved text-[var(--lca-ink-muted)]">{item.k}</div>
                      <div
                        style={{ fontFamily: "var(--lca-font-mono)" }}
                        className="lca-tabular mt-1 text-xs font-bold text-[var(--lca-ink)]"
                      >
                        {item.v}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs leading-relaxed text-[var(--lca-ink-secondary)]">
                  {isZh ? currentDof.characterZh : currentDof.characterEn}
                </p>
              </div>
            </LcaPanel>

            <LcaPanel
              engravedLabel="CURATORIAL DESK ANNOTATIONS"
              header={
                <span className="inline-flex items-center gap-2">
                  <BookOpen size={14} style={{ color: "var(--lca-info-ink)" }} />
                  <span>{isZh ? "策展与装裱评注" : "Curatorial & Framing Notes"}</span>
                </span>
              }
            >
              <div className="space-y-3">
                <form onSubmit={handleAddNote} className="flex flex-col gap-2 sm:flex-row">
                  <div className="min-w-0 flex-1">
                    <LcaInput
                      value={noteInput}
                      onChange={(e) => setNoteInput(e.target.value)}
                      placeholder={
                        isZh
                          ? "追加纸基装裱或暗房反差评注..."
                          : "Append paper stock or darkroom note..."
                      }
                      aria-label={isZh ? "新增策展评注" : "Add curatorial note"}
                    />
                  </div>
                  <LcaButton type="submit" variant="primary" size="md">
                    <Send size={13} />
                    <span>{isZh ? "归档" : "Archive"}</span>
                  </LcaButton>
                </form>

                <div className="divide-y divide-[var(--lca-hairline)]">
                  {curatorialNotes.map((entry, idx) => (
                    <div
                      key={`${entry.time}-${idx}`}
                      className="space-y-1 py-2.5 first:pt-1 last:pb-0"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                        <span className="font-semibold text-[var(--lca-ink)]">{entry.author}</span>
                        <span className="text-[var(--lca-ink-muted)]">{entry.time}</span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--lca-ink-secondary)]">
                        {entry.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </LcaPanel>
          </div>
        </div>
      </main>
    </div>
  );
}
