import { RotateCcw, Stamp } from "lucide-react";
import * as React from "react";
import {
  PspBadge,
  PspBookletFrame,
  PspButton,
  PspConsularSeal,
  PspIcon,
  PspInput,
  PspMrzBand,
  PspSwitch,
  PspVisaStamp,
  type PspStampShape,
  type PspStampTone,
} from "../primitives";

type StudioLocale = "zh" | "en";

interface StampedEntry {
  id: string;
  shape: PspStampShape;
  tone: PspStampTone;
  port: string;
  date: string;
  code: string;
  tilt: number;
}

const INITIAL_STAMPS: StampedEntry[] = [
  {
    id: "init-1",
    shape: "oval-entry",
    tone: "teal",
    port: "AUREA INTL",
    date: "18 APR 1962",
    code: "ADMITTED · AIR",
    tilt: -6,
  },
  {
    id: "init-2",
    shape: "octagon-transit",
    tone: "burgundy",
    port: "GENEVA RAIL",
    date: "04 JUN 1962",
    code: "CONSULAR · 72H",
    tilt: 5,
  },
];

export default function VintagePassportStampStudio({ locale = "zh" }: { locale?: StudioLocale }) {
  const isZh = locale === "zh";
  const [surname, setSurname] = React.useState("TONENOTE");
  const [givenName, setGivenName] = React.useState("AUREA CONSUL");
  const [portInput, setPortInput] = React.useState("PORT VERONA");
  const [tone, setTone] = React.useState<PspStampTone>("teal");
  const [shape, setShape] = React.useState<PspStampShape>("oval-entry");
  const [tilt, setTilt] = React.useState(-5);
  const [perforated, setPerforated] = React.useState(true);
  const [stamps, setStamps] = React.useState<StampedEntry[]>(INITIAL_STAMPS);

  const strikeStamp = () => {
    const portClean = (portInput.trim() || "AUREA PORT").toUpperCase().slice(0, 14);
    const nextStamp: StampedEntry = {
      id: `st-${Date.now()}`,
      shape,
      tone,
      port: portClean,
      date: "14 NOV 1962",
      code:
        tone === "burgundy"
          ? "CONSULAR · UTO"
          : tone === "cobalt"
            ? "MARITIME · OK"
            : tone === "ochre"
              ? "PAR AVION · 09"
              : "ADMITTED · UTO",
      tilt,
    };
    setStamps((prev) => [...prev.slice(-3), nextStamp]);
  };

  return (
    <div className="psp-root psp-guilloche-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="psp-booklet flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <PspConsularSeal className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="psp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--psp-teal-text)] uppercase">
                CONSULAR STAMP STUDIO · LIVE MRZ ENCODER
              </div>
              <h1 className="psp-serif text-lg font-bold text-[var(--psp-ink)] sm:text-xl">
                {isZh ? "签证戳盖印与 MRZ 机读码工作台" : "Visa Stamp & MRZ Booklet Studio"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <PspBadge tone="teal">
              {stamps.length} {isZh ? "枚在页戳印" : "STAMPS ON PAGE"}
            </PspBadge>
            <PspBadge tone="burgundy">P&lt;UTO</PspBadge>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Ink-Pad & MRZ Controls */}
          <PspBookletFrame
            pageNo="INK-PAD DESK · CUSTOMIZE"
            code="UTO-1962"
            title={isZh ? "配置印泥色、戳形与持证人机读码" : "Configure Ink Pad, Stamp & MRZ"}
            className="lg:col-span-5"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <PspInput
                  label={isZh ? "持证人姓氏 (MRZ)" : "Surname (MRZ)"}
                  value={surname}
                  onChange={(e) => setSurname(e.target.value)}
                />
                <PspInput
                  label={isZh ? "持证人名 (MRZ)" : "Given Name (MRZ)"}
                  value={givenName}
                  onChange={(e) => setGivenName(e.target.value)}
                />
              </div>

              <PspInput
                label={isZh ? "口岸名称（将压印在戳记中）" : "Port Legend on Stamp"}
                prefix="PORT"
                value={portInput}
                onChange={(e) => setPortInput(e.target.value)}
              />

              {/* Ink Pad Selector */}
              <div>
                <div className="psp-mono mb-2 text-[11px] font-semibold text-[var(--psp-ink-secondary)] uppercase">
                  {isZh ? "选择口岸印泥颜色" : "SELECT INK-PAD PIGMENT"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["teal", "burgundy", "cobalt", "ochre"] as const).map((item) => (
                    <PspButton
                      key={item}
                      variant={tone === item ? item : "paper"}
                      size="sm"
                      onClick={() => setTone(item)}
                    >
                      {item === "teal"
                        ? isZh
                          ? "印泥青"
                          : "TEAL"
                        : item === "burgundy"
                          ? isZh
                            ? "外交酒红"
                            : "BURGUNDY"
                          : item === "cobalt"
                            ? isZh
                              ? "海关靛蓝"
                              : "COBALT"
                            : isZh
                              ? "烫金赭石"
                              : "OCHRE"}
                    </PspButton>
                  ))}
                </div>
              </div>

              {/* Stamp Geometry Selector */}
              <div>
                <div className="psp-mono mb-2 text-[11px] font-semibold text-[var(--psp-ink-secondary)] uppercase">
                  {isZh ? "口岸戳记几何外形" : "STAMP FRAME GEOMETRY"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "oval-entry", zh: "椭圆入境", en: "OVAL ENTRY" },
                      { id: "octagon-transit", zh: "八角过境", en: "OCTAGON" },
                      { id: "diamond-maritime", zh: "海港菱戳", en: "MARITIME" },
                      { id: "rect-diplomatic", zh: "外交矩形", en: "DIPLOMATIC" },
                    ] as const
                  ).map((opt) => (
                    <PspButton
                      key={opt.id}
                      variant={shape === opt.id ? "ink" : "paper"}
                      size="sm"
                      onClick={() => setShape(opt.id)}
                    >
                      {isZh ? opt.zh : opt.en}
                    </PspButton>
                  ))}
                </div>
              </div>

              {/* Hand-stamp tilt angle */}
              <div>
                <div className="psp-mono mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[var(--psp-ink-secondary)]">
                  <span>{isZh ? "手盖倾斜角" : "HAND-STAMP TILT"}</span>
                  <span className="text-[var(--psp-teal-text)]">{tilt}°</span>
                </div>
                <input
                  type="range"
                  min={-12}
                  max={12}
                  step={1}
                  value={tilt}
                  onChange={(e) => setTilt(Number(e.target.value))}
                  aria-label={isZh ? "调节手盖倾斜角" : "Adjust rubber stamp tilt angle"}
                  className="w-full accent-[var(--psp-teal)]"
                />
              </div>

              <div className="border border-[var(--psp-border)] bg-[var(--psp-bg-surface)] p-3">
                <PspSwitch
                  checked={perforated}
                  onChange={setPerforated}
                  label={isZh ? "显示签证页邮票齿孔" : "Perforated Visa Page Frame"}
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <PspButton variant={tone} onClick={strikeStamp}>
                  <PspIcon icon={Stamp} size="xs" />
                  <span>{isZh ? "盖印至签证页" : "Strike Stamp on Page"}</span>
                </PspButton>
                <PspButton variant="paper" onClick={() => setStamps(INITIAL_STAMPS)}>
                  <PspIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "复位内页" : "Reset Page"}</span>
                </PspButton>
              </div>
            </div>
          </PspBookletFrame>

          {/* Right: Live Perforated Passport Visa Page & Live MRZ Band */}
          <PspBookletFrame
            pageNo="LIVE VISA SPREAD · PAGE 14–15"
            code="REPUBLIC OF AUREA"
            perforated={perforated}
            className="lg:col-span-7"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--psp-border)] pb-3">
                <div>
                  <div className="psp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--psp-ink-muted)] uppercase">
                    {isZh ? "持证人全名" : "BEARER FULL NAME"}
                  </div>
                  <div className="psp-serif text-lg font-bold text-[var(--psp-ink)]">
                    {(surname || "TONENOTE").toUpperCase()}, {(givenName || "AUREA").toUpperCase()}
                  </div>
                </div>
                <PspBadge tone="ochre">VALID · 1962–1972</PspBadge>
              </div>

              {/* Stamped Visa Canvas */}
              <div className="psp-recess grid min-h-[260px] grid-cols-1 place-items-center gap-4 border border-[var(--psp-border)] p-5 sm:grid-cols-2">
                {stamps.map((st) => (
                  <PspVisaStamp
                    key={st.id}
                    shape={st.shape}
                    tone={st.tone}
                    port={st.port}
                    date={st.date}
                    code={st.code}
                    tilt={st.tilt}
                    className="psp-stamp-press h-28 w-44"
                  />
                ))}
              </div>

              {/* Live Encoded MRZ Optical Band */}
              <div className="overflow-hidden border border-[var(--psp-border-strong)]">
                <div className="psp-mono flex items-center justify-between border-b border-[var(--psp-border)] bg-[var(--psp-bg-surface)] px-3 py-1.5 text-[10px] font-semibold text-[var(--psp-ink-muted)]">
                  <span>ICAO OPTICAL MACHINE-READABLE ZONE</span>
                  <span className="text-[var(--psp-teal-text)]">44 × 2 CHARS</span>
                </div>
                <PspMrzBand surname={surname} givenName={givenName} passportNo="TN1891962" />
              </div>
            </div>
          </PspBookletFrame>
        </div>
      </div>
    </div>
  );
}
