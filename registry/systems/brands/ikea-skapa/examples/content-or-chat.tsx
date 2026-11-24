import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Package,
  Users,
  Wrench,
} from "lucide-react";
import * as React from "react";
import { IkaAlert, IkaBadge, IkaButton, IkaIcon, NordkubMark } from "../primitives";

interface AssemblyStep {
  num: string;
  title: { zh: string; en: string };
  instruction: { zh: string; en: string };
  partsUsed: string;
  tip: { zh: string; en: string };
}

const STEPS: AssemblyStep[] = [
  {
    num: "01",
    title: { zh: "铺垫保护并清点五金配件", en: "Lay Protective Rug & Count Hardware" },
    instruction: {
      zh: "将两张桦木侧板平铺于柔软地毯或纸箱板上，避免实木贴面刮伤。按右表核对 12 枚木榫、8 枚偏心锁与 1 把 4mm 内六角扳手。",
      en: "Place both birch side uprights flat on a soft rug or flattened carton to protect veneer edges. Verify 12 wooden dowels, 8 cam locks, and one 4mm hex key.",
    },
    partsUsed: "101345 ×12 · 118331 ×8 · 100092 ×1",
    tip: {
      zh: "严禁在裸露地砖上直接拧紧金属件",
      en: "Never tighten fasteners directly over bare tile",
    },
  },
  {
    num: "02",
    title: { zh: "敲入定位木榫并立起左侧框架", en: "Insert Birch Dowels into Side Uprights" },
    instruction: {
      zh: "将 12 枚 101345 实木榫手动旋入两侧立板预钻孔内（无需涂胶），确保外露长度均匀保持在 12 mm。",
      en: "Press all 12 wooden dowels (101345) evenly into pre-drilled side upright bores by hand—no wood glue required—leaving 12 mm exposed.",
    },
    partsUsed: "101345 ×12",
    tip: {
      zh: "木榫遇阻请垂直轻压，切勿斜向敲击",
      en: "Press dowels straight in; avoid angled mallet hits",
    },
  },
  {
    num: "03",
    title: { zh: "装入四层隔板并顺时针锁紧偏心轮", en: "Seat All 4 Shelves & Turn Cam Locks" },
    instruction: {
      zh: "将四块横向层板对准木榫平稳卡入，使用 100092 内六角扳手将 8 枚 118331 偏心轮顺时针旋转 180° 直至听见清脆锁止声。",
      en: "Slide all four horizontal shelves squarely over the dowels, then turn all 8 cam locks (118331) 180° clockwise with the 4mm hex key until seated.",
    },
    partsUsed: "118331 ×8 · 100092 ×1",
    tip: {
      zh: "先轻锁全部 8 处对齐方正，再逐一拧紧",
      en: "Half-turn all 8 locks to square the frame before final tighten",
    },
  },
  {
    num: "04",
    title: { zh: "双人扶正并安装防倾倒墙面角码", en: "Two-Person Lift & Mount Wall Anchors" },
    instruction: {
      zh: "由两人共同平稳扶正书架至目标墙面，使用随箱附带的 2 枚 122410 镀锌角码固定于顶板背侧立柱，完成安全验收。",
      en: "Lift the shelf upright with two people, position flush against the wall, and fasten both galvanized safety brackets (122410) into wall studs.",
    },
    partsUsed: "122410 ×2",
    tip: {
      zh: "按墙体材质（石膏板/混凝土）选用对应膨胀栓",
      en: "Match wall plugs to drywall, wood stud, or masonry",
    },
  },
];

const HARDWARE_PARTS = [
  { code: "101345", qty: "×12", zh: "实木定位木榫 (8×30 mm)", en: "Birch Wood Dowel (8×30 mm)" },
  { code: "118331", qty: "×8", zh: "镀锌偏心锁扣轮", en: "Zinc Cam-Lock Fastener" },
  { code: "100092", qty: "×1", zh: "4mm L 型内六角扳手", en: "4mm L-Shaped Hex Key" },
  { code: "122410", qty: "×2", zh: "防倾倒安全墙面固定码", en: "Anti-Tip Wall Anchor Bracket" },
];

const PACKAGE_BOXES = [
  {
    box: "Box 1 / 2",
    contents: {
      zh: "左右侧立板 + 背部交叉拉杆 + 五金包",
      en: "Left/Right Uprights + Cross Brace + Hardware",
    },
    dims: "152 × 40 × 8 cm",
    weight: "13.4 kg",
  },
  {
    box: "Box 2 / 2",
    contents: { zh: "4 块桦木贴面层板 + 说明书", en: "4 Birch-Veneer Shelf Panels + Manual" },
    dims: "124 × 40 × 9 cm",
    weight: "11.2 kg",
  },
];

function AssemblyDiagramSvg({ stepIndex }: { stepIndex: number }) {
  return (
    <svg
      viewBox="0 0 420 220"
      className="h-auto w-full"
      role="img"
      aria-label={`Flat-pack assembly technical diagram step 0${stepIndex + 1}`}
    >
      {/* Subtle architectural blueprint grid frame */}
      <rect
        x="8"
        y="8"
        width="404"
        height="204"
        fill="var(--ika-bg)"
        stroke="var(--ika-border)"
        strokeWidth="1.5"
      />
      {/* Step Number Stamp Inside Blueprint */}
      <circle cx="36" cy="36" r="16" fill="var(--ika-ink)" />
      <text
        x="36"
        y="41"
        textAnchor="middle"
        fill="var(--ika-bg)"
        fontSize="13"
        fontWeight="800"
        fontFamily="var(--ika-font-mono)"
      >
        0{stepIndex + 1}
      </text>

      {stepIndex === 0 ? (
        /* Step 01: Flat parts laid out on protective rug + hex key + dowel bag */
        <>
          <rect
            x="40"
            y="148"
            width="340"
            height="42"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-muted)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <text
            x="210"
            y="174"
            textAnchor="middle"
            fill="var(--ika-diagram-muted)"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--ika-font-mono)"
          >
            SOFT RUG / FLATTENED CARTON
          </text>
          {/* Two flat side panels */}
          <rect
            x="64"
            y="84"
            width="160"
            height="16"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2"
          />
          <rect
            x="64"
            y="112"
            width="160"
            height="16"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2"
          />
          {/* Hardware kit callout */}
          <rect
            x="266"
            y="58"
            width="102"
            height="72"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-primary)"
            strokeWidth="2"
          />
          <path
            d="M 294 108 L 294 76 L 320 76"
            fill="none"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="4"
            strokeLinecap="square"
          />
          <circle
            cx="342"
            cy="86"
            r="7"
            fill="none"
            stroke="var(--ika-primary)"
            strokeWidth="2.2"
          />
          <line x1="338" y1="86" x2="346" y2="86" stroke="var(--ika-primary)" strokeWidth="2" />
          <text
            x="317"
            y="122"
            textAnchor="middle"
            fill="var(--ika-diagram-stroke)"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--ika-font-mono)"
          >
            100092 ×1 · ×20
          </text>
        </>
      ) : stepIndex === 1 ? (
        /* Step 02: Dowel insertion arrows into side upright */
        <>
          <rect
            x="160"
            y="36"
            width="24"
            height="156"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2.2"
          />
          {[62, 100, 138, 172].map((y) => (
            <g key={y}>
              <rect x="86" y={y - 5} width="26" height="10" rx="2" fill="var(--ika-primary)" />
              <line
                x1="118"
                y1={y}
                x2="152"
                y2={y}
                stroke="var(--ika-primary)"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <polygon points={`154,${y} 146,${y - 4} 146,${y + 4}`} fill="var(--ika-primary)" />
              <circle
                cx="172"
                cy={y}
                r="3.5"
                fill="var(--ika-bg)"
                stroke="var(--ika-diagram-stroke)"
                strokeWidth="1.5"
              />
            </g>
          ))}
          <rect
            x="236"
            y="78"
            width="134"
            height="62"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="1.6"
          />
          <text
            x="303"
            y="104"
            textAnchor="middle"
            fill="var(--ika-diagram-stroke)"
            fontSize="12"
            fontWeight="800"
            fontFamily="var(--ika-font-mono)"
          >
            101345 · ×12
          </text>
          <text
            x="303"
            y="124"
            textAnchor="middle"
            fill="var(--ika-diagram-muted)"
            fontSize="10.5"
            fontFamily="var(--ika-font-mono)"
          >
            12 mm EXPOSED
          </text>
        </>
      ) : stepIndex === 2 ? (
        /* Step 03: Exploded shelves sliding between uprights + 180-deg cam-lock turn */
        <>
          {/* Left & Right uprights */}
          <rect
            x="88"
            y="30"
            width="14"
            height="164"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2"
          />
          <rect
            x="252"
            y="30"
            width="14"
            height="164"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2"
          />
          {/* 4 Shelves seated + highlighted top insertion */}
          {[46, 92, 138, 178].map((y, idx) => (
            <rect
              key={y}
              x="102"
              y={idx === 1 ? y - 6 : y}
              width="150"
              height="10"
              fill={idx === 1 ? "var(--ika-yellow)" : "var(--ika-diagram-fill)"}
              stroke="var(--ika-diagram-stroke)"
              strokeWidth="1.8"
            />
          ))}
          {/* 180 deg clockwise cam lock callout */}
          <circle
            cx="334"
            cy="104"
            r="34"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-primary)"
            strokeWidth="2"
          />
          <circle
            cx="334"
            cy="104"
            r="14"
            fill="var(--ika-bg)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2.2"
          />
          <line
            x1="324"
            y1="104"
            x2="344"
            y2="104"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2.5"
          />
          <path
            d="M 314 82 A 28 28 0 0 1 356 86"
            fill="none"
            stroke="var(--ika-primary)"
            strokeWidth="2.5"
          />
          <text
            x="334"
            y="156"
            textAnchor="middle"
            fill="var(--ika-primary-ink)"
            fontSize="11"
            fontWeight="800"
            fontFamily="var(--ika-font-mono)"
          >
            180° CLICK · ×8
          </text>
        </>
      ) : (
        /* Step 04: Upright finished unit anchored to wall stud */
        <>
          {/* Wall section on right */}
          <rect
            x="300"
            y="24"
            width="44"
            height="172"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-muted)"
            strokeWidth="1.6"
          />
          {[44, 68, 92, 116, 140, 164].map((y) => (
            <line
              key={y}
              x1="306"
              y1={y}
              x2="338"
              y2={y - 12}
              stroke="var(--ika-border-strong)"
              strokeWidth="1.2"
            />
          ))}
          {/* Assembled SOLVIK shelf flush to wall */}
          <rect
            x="148"
            y="38"
            width="148"
            height="156"
            fill="var(--ika-bg)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2.2"
          />
          {[76, 114, 152].map((y) => (
            <line
              key={y}
              x1="148"
              y1={y}
              x2="296"
              y2={y}
              stroke="var(--ika-diagram-stroke)"
              strokeWidth="2"
            />
          ))}
          {/* Highlighted anti-tip L-bracket into wall */}
          <path
            d="M 278 46 L 298 46 L 298 66"
            fill="none"
            stroke="var(--ika-primary)"
            strokeWidth="4.5"
            strokeLinecap="square"
          />
          <line x1="298" y1="56" x2="322" y2="56" stroke="var(--ika-primary)" strokeWidth="3" />
          <rect x="64" y="88" width="66" height="44" fill="var(--ika-yellow)" />
          <text
            x="97"
            y="108"
            textAnchor="middle"
            fill="var(--ika-ink-on-yellow)"
            fontSize="11"
            fontWeight="800"
            fontFamily="var(--ika-font-mono)"
          >
            122410
          </text>
          <text
            x="97"
            y="123"
            textAnchor="middle"
            fill="var(--ika-ink-on-yellow)"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="var(--ika-font-mono)"
          >
            WALL LOCK
          </text>
        </>
      )}
    </svg>
  );
}

export default function IkeaSkapaContent({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [stepIdx, setStepIdx] = React.useState(0);
  const [checkedParts, setCheckedParts] = React.useState<string[]>(["100092"]);

  const step = STEPS[stepIdx];

  const togglePart = (code: string) => {
    setCheckedParts((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ika-bg)",
        color: "var(--ika-ink)",
        fontFamily: "var(--ika-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Manual Top Header */}
        <header
          style={{ borderBottomColor: "var(--ika-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-3">
            <NordkubMark compact />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ color: "var(--ika-primary-ink)" }}
                  className="text-[11px] font-extrabold tracking-[0.08em] uppercase"
                >
                  {isZh ? "平板包装组装说明书" : "FLAT-PACK ASSEMBLY GUIDE"}
                </span>
                <span
                  style={{ color: "var(--ika-ink-muted)", fontFamily: "var(--ika-font-mono)" }}
                  className="ika-tabular text-[11px] font-bold"
                >
                  SOLVIK · 404.812.09
                </span>
              </div>
              <h1 className="text-[22px] leading-tight font-extrabold tracking-[-0.02em] sm:text-[28px]">
                {isZh
                  ? "SOLVIK 四层桦木模块书架（4 步组装）"
                  : "SOLVIK 4-Tier Modular Shelf (4-Step Manual)"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <IkaBadge tone="neutral">
              <IkaIcon icon={Users} size="xs" />
              <span>{isZh ? "建议 2 人协作" : "2 Persons"}</span>
            </IkaBadge>
            <IkaBadge tone="cobalt">
              <IkaIcon icon={Clock} size="xs" />
              <span>{isZh ? "约 20 分钟" : "~20 min"}</span>
            </IkaBadge>
          </div>
        </header>

        {/* Stepper Number Rail (01 - 04) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Assembly steps"
          >
            {STEPS.map((s, idx) => {
              const active = idx === stepIdx;
              const done = idx < stepIdx;
              return (
                <button
                  key={s.num}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStepIdx(idx)}
                  style={{
                    backgroundColor: active
                      ? "var(--ika-primary)"
                      : done
                        ? "var(--ika-success-soft)"
                        : "var(--ika-surface-elevated)",
                    color: active
                      ? "var(--ika-ink-on-primary)"
                      : done
                        ? "var(--ika-success-ink)"
                        : "var(--ika-ink)",
                    borderRadius: "var(--ika-radius-pill)",
                  }}
                  className="ika-ctrl ika-focus inline-flex h-[34px] cursor-pointer items-center gap-2 px-3.5 text-[12px] font-extrabold"
                >
                  <span style={{ fontFamily: "var(--ika-font-mono)" }} className="ika-tabular">
                    {s.num}
                  </span>
                  <span className="hidden sm:inline">
                    {isZh ? s.title.zh.slice(0, 8) : s.title.en.split(" ").slice(0, 2).join(" ")}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <IkaButton
              variant="outline"
              size="sm"
              disabled={stepIdx === 0}
              leftIcon={<IkaIcon icon={ArrowLeft} size="xs" />}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            >
              {isZh ? "上一步" : "Prev"}
            </IkaButton>
            <IkaButton
              variant="primary"
              size="sm"
              disabled={stepIdx === STEPS.length - 1}
              leftIcon={<IkaIcon icon={ArrowRight} size="xs" />}
              onClick={() => setStepIdx((i) => Math.min(STEPS.length - 1, i + 1))}
            >
              {isZh ? "下一步" : "Next"}
            </IkaButton>
          </div>
        </div>

        {/* Main 8/4 Split: Exploded-View Technical Diagram vs Hardware Checklist */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            style={{
              backgroundColor: "var(--ika-surface)",
              borderColor: "var(--ika-border)",
              borderRadius: "var(--ika-radius-sm)",
            }}
            className="min-w-0 space-y-4 border p-4 sm:p-5 lg:col-span-8"
          >
            <AssemblyDiagramSvg stepIndex={stepIdx} />

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[19px] font-extrabold">
                  <span
                    style={{ color: "var(--ika-primary-ink)", fontFamily: "var(--ika-font-mono)" }}
                    className="ika-tabular mr-2"
                  >
                    {step.num}
                  </span>
                  {isZh ? step.title.zh : step.title.en}
                </h2>
                <span
                  style={{
                    backgroundColor: "var(--ika-surface-elevated)",
                    color: "var(--ika-ink-secondary)",
                    fontFamily: "var(--ika-font-mono)",
                    borderRadius: "var(--ika-radius-pill)",
                  }}
                  className="ika-tabular px-2.5 py-0.5 text-[11px] font-bold"
                >
                  {step.partsUsed}
                </span>
              </div>

              <p
                style={{ color: "var(--ika-ink-secondary)" }}
                className="text-[14px] leading-relaxed"
              >
                {isZh ? step.instruction.zh : step.instruction.en}
              </p>

              <div
                style={{
                  backgroundColor: "var(--ika-yellow-soft)",
                  color: "var(--ika-yellow-ink)",
                  borderRadius: "var(--ika-radius-sm)",
                }}
                className="flex items-center gap-2 px-3 py-2 text-[12.5px] font-bold"
              >
                <IkaIcon icon={AlertTriangle} size="sm" />
                <span>{isZh ? step.tip.zh : step.tip.en}</span>
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Interactive Checkable Hardware Bag */}
          <aside className="min-w-0 space-y-4 lg:col-span-4">
            <div
              style={{
                backgroundColor: "var(--ika-surface-card)",
                borderColor: "var(--ika-border)",
                borderRadius: "var(--ika-radius-sm)",
              }}
              className="space-y-3 border p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[12.5px] font-extrabold uppercase">
                  <IkaIcon icon={Wrench} size="sm" />
                  <span>{isZh ? "随箱五金清单" : "INCLUDED HARDWARE"}</span>
                </div>
                <span
                  style={{ color: "var(--ika-primary-ink)", fontFamily: "var(--ika-font-mono)" }}
                  className="ika-tabular text-[11.5px] font-bold"
                >
                  {checkedParts.length}/{HARDWARE_PARTS.length}
                </span>
              </div>

              <div className="space-y-2">
                {HARDWARE_PARTS.map((part) => {
                  const checked = checkedParts.includes(part.code);
                  return (
                    <button
                      key={part.code}
                      type="button"
                      onClick={() => togglePart(part.code)}
                      aria-pressed={checked}
                      style={{
                        backgroundColor: checked ? "var(--ika-success-soft)" : "var(--ika-surface)",
                        borderColor: checked ? "var(--ika-success)" : "var(--ika-border)",
                        borderRadius: "var(--ika-radius-sm)",
                      }}
                      className="ika-ctrl ika-focus flex w-full cursor-pointer items-center justify-between gap-2 border p-2.5 text-left"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          style={{
                            backgroundColor: checked ? "var(--ika-success)" : "var(--ika-bg)",
                            color: checked ? "var(--ika-ink-on-success)" : "var(--ika-ink-muted)",
                            borderColor: checked
                              ? "var(--ika-success)"
                              : "var(--ika-border-strong)",
                            borderRadius: "var(--ika-radius-pill)",
                          }}
                          className="inline-flex h-5 w-5 shrink-0 items-center justify-center border"
                        >
                          {checked ? <IkaIcon icon={Check} size="xs" /> : null}
                        </span>
                        <div className="min-w-0">
                          <div
                            style={{ color: "var(--ika-ink)" }}
                            className={`text-[12.5px] font-bold ${checked ? "line-through opacity-75" : ""}`}
                          >
                            {isZh ? part.zh : part.en}
                          </div>
                          <div
                            style={{
                              color: "var(--ika-ink-muted)",
                              fontFamily: "var(--ika-font-mono)",
                            }}
                            className="ika-tabular text-[11px]"
                          >
                            #{part.code}
                          </div>
                        </div>
                      </div>
                      <span
                        style={{
                          color: checked ? "var(--ika-success-ink)" : "var(--ika-ink)",
                          fontFamily: "var(--ika-font-mono)",
                        }}
                        className="ika-tabular shrink-0 text-[13px] font-extrabold"
                      >
                        {part.qty}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <IkaAlert tone="cobalt" title={isZh ? "免费零配件补发" : "Free Spare Hardware"}>
              {isZh
                ? "如遗失木榫（101345）或偏心轮（118331），可凭零件号免费邮寄补发。"
                : "Missing a dowel (101345) or cam lock (118331)? Order complimentary spare parts by code."}
            </IkaAlert>
          </aside>
        </div>

        {/* Flat-Pack Packaging Dimensions Table (overflow-x-auto) */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2 text-[13px] font-extrabold uppercase">
            <IkaIcon icon={Package} size="sm" />
            <span>
              {isZh ? "平板外箱包装规格（共 2 箱）" : "FLAT-PACK PACKAGING SPECS (2 BOXES)"}
            </span>
          </div>
          <div
            style={{ borderColor: "var(--ika-border)", borderRadius: "var(--ika-radius-sm)" }}
            className="overflow-x-auto border"
          >
            <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--ika-surface-elevated)",
                    borderBottomColor: "var(--ika-border)",
                    color: "var(--ika-ink-muted)",
                  }}
                  className="border-b text-[11px] font-bold uppercase"
                >
                  <th className="px-3 py-2.5">{isZh ? "箱号" : "Package"}</th>
                  <th className="px-3 py-2.5">{isZh ? "箱内组件" : "Contents"}</th>
                  <th className="px-3 py-2.5 text-right">{isZh ? "外箱尺寸" : "Box Dimensions"}</th>
                  <th className="px-3 py-2.5 text-right">{isZh ? "单箱毛重" : "Gross Weight"}</th>
                </tr>
              </thead>
              <tbody>
                {PACKAGE_BOXES.map((row) => (
                  <tr
                    key={row.box}
                    style={{ borderBottomColor: "var(--ika-border)" }}
                    className="border-b last:border-b-0"
                  >
                    <td
                      style={{
                        fontFamily: "var(--ika-font-mono)",
                        color: "var(--ika-primary-ink)",
                      }}
                      className="ika-tabular px-3 py-2.5 font-bold whitespace-nowrap"
                    >
                      {row.box}
                    </td>
                    <td style={{ color: "var(--ika-ink-secondary)" }} className="px-3 py-2.5">
                      {isZh ? row.contents.zh : row.contents.en}
                    </td>
                    <td
                      style={{ fontFamily: "var(--ika-font-mono)" }}
                      className="ika-tabular px-3 py-2.5 text-right font-semibold whitespace-nowrap"
                    >
                      {row.dims}
                    </td>
                    <td
                      style={{ fontFamily: "var(--ika-font-mono)" }}
                      className="ika-tabular px-3 py-2.5 text-right font-bold whitespace-nowrap"
                    >
                      {row.weight}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
