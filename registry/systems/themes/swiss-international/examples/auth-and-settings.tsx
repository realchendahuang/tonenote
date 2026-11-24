import { ArrowRight, Calendar, Check, Globe, Ticket } from "lucide-react";
import * as React from "react";
import {
  SwissButton,
  SwissCallout,
  SwissField,
  SwissIcon,
  SwissIndexBadge,
  SwissLoadingBar,
  SwissMark,
  SwissRuleSwitch,
  SwissSegmentedTabs,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type ProgramSlot = "10:00" | "14:00" | "17:30";
type GuideLang = "DE" | "EN" | "ZH";
type DinGuide = "A4" | "A5" | "A1";
type GridColumns = "6" | "8" | "12";

const PROGRAM_PASSES = [
  {
    id: "main" as const,
    code: "HALL A · 01",
    zh: "国际主义平面双年展通票",
    en: "Typographic Biennial Day Pass",
    price: "CHF 22",
  },
  {
    id: "lecture" as const,
    code: "AUDITORIUM · 02",
    zh: "通票 + 晚间网格设计专题讲座",
    en: "Day Pass + Evening Grid Symposium",
    price: "CHF 38",
  },
];

export default function SwissTicketingPreferencesExample({
  locale = "zh",
}: {
  locale?: SettingsLocale;
}) {
  const isZh = locale === "zh";

  // Exhibition Ticketing Booking State
  const [passId, setPassId] = React.useState<"main" | "lecture">("main");
  const [slot, setSlot] = React.useState<ProgramSlot>("14:00");
  const [visitorName, setVisitorName] = React.useState(isZh ? "林见山" : "Lukas Weber");
  const [visitorEmail, setVisitorEmail] = React.useState("lukas.weber@zurich-design.ch");
  const [nameError, setNameError] = React.useState<string | null>(null);
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [bookingState, setBookingState] = React.useState<"idle" | "loading" | "confirmed">("idle");

  // Exhibition Guide, Grid & Language Preferences
  const [guideLang, setGuideLang] = React.useState<GuideLang>(isZh ? "ZH" : "EN");
  const [dinGuide, setDinGuide] = React.useState<DinGuide>("A5");
  const [gridColumns, setGridColumns] = React.useState<GridColumns>("12");
  const [showColumnRules, setShowColumnRules] = React.useState(true);
  const [audioTranscript, setAudioTranscript] = React.useState(true);
  const [tabularSchedules, setTabularSchedules] = React.useState(true);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  const activePass = PROGRAM_PASSES.find((p) => p.id === passId) ?? PROGRAM_PASSES[0];

  const DIN_MAP: Record<DinGuide, string> = {
    A5: "148 × 210 MM · POCKET GUIDE",
    A4: "210 × 297 MM · GALLERY FOLIO",
    A1: "594 × 841 MM · FOLDED POSTER",
  };

  const handleBookTicket = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    if (visitorName.trim().length < 2) {
      setNameError(
        isZh
          ? "请填写至少 2 个字符的参观者姓名。"
          : "Enter a visitor name with at least 2 characters."
      );
      hasErr = true;
    } else {
      setNameError(null);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitorEmail.trim())) {
      setEmailError(
        isZh
          ? "请输入有效的电子票接收邮箱（如 name@domain.ch）。"
          : "Enter a valid email address for ticket delivery (e.g. name@domain.ch)."
      );
      hasErr = true;
    } else {
      setEmailError(null);
    }

    if (hasErr) {
      setBookingState("idle");
      return;
    }

    setBookingState("loading");
    window.setTimeout(() => {
      setBookingState("confirmed");
    }, 520);
  };

  const simulateValidationError = () => {
    setVisitorName("");
    setVisitorEmail("bad-email");
    setNameError(
      isZh
        ? "请填写至少 2 个字符的参观者姓名。"
        : "Enter a visitor name with at least 2 characters."
    );
    setEmailError(
      isZh
        ? "请输入有效的电子票接收邮箱（如 name@domain.ch）。"
        : "Enter a valid email address for ticket delivery (e.g. name@domain.ch)."
    );
    setBookingState("idle");
  };

  return (
    <div className="sws-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8">
        {/* Exhibition Masthead */}
        <header
          style={{ borderColor: "var(--sws-rule)" }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-t-2 border-b-2 py-4"
        >
          <div className="flex items-center gap-3">
            <SwissMark className="h-6 w-6" />
            <div>
              <h1 className="text-base font-black uppercase tracking-[-0.02em] sm:text-lg">
                {isZh
                  ? "苏黎世双年展票务预订与导览偏好"
                  : "KUNSTHALLE ZÜRICH · TICKETING & GUIDE PREFERENCES"}
              </h1>
              <div className="sws-mono text-[10px] uppercase text-[var(--sws-ink-muted)]">
                LIMMATSTRASSE 270 · OCT 14 — DEC 20 · PROGRAM BOOKING
              </div>
            </div>
          </div>
          <SwissIndexBadge
            index={
              bookingState === "confirmed"
                ? isZh
                  ? "已出票 // ZH-0412"
                  : "ISSUED // ZH-0412"
                : `${slot} · ${activePass.price}`
            }
            tone={bookingState === "confirmed" ? "cobalt" : "red"}
          />
        </header>

        {/* Asymmetrical 5 : 7 Architectural Split */}
        <div
          style={{ borderColor: "var(--sws-rule)" }}
          className="grid grid-cols-1 border-2 lg:grid-cols-12"
        >
          {/* Left 5-Col: Exhibition Time-Slot Ticket Reservation */}
          <section
            style={{
              borderColor: "var(--sws-rule)",
              backgroundColor: "var(--sws-bg-elevated)",
            }}
            className="flex min-w-0 flex-col justify-between border-b p-6 lg:col-span-5 lg:border-r lg:border-b-0"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <SwissIndexBadge index="01 TICKETS" tone="red" />
                <SwissIcon icon={Ticket} size="sm" />
              </div>
              <h2 className="sws-display text-2xl font-black uppercase tracking-[-0.03em]">
                {isZh ? "分时段展演门票预订" : "TIMED EXHIBITION ENTRY"}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--sws-ink-secondary)]">
                {isZh
                  ? "选择展厅入场时段并填写接收邮箱，系统将即时生成带编号的电子入场券与导览册领取码。"
                  : "Reserve an exhibition entry window to receive your numbered digital pass and gallery guide voucher."}
              </p>

              {/* Pass Tier Picker */}
              <div className="mt-5 space-y-2">
                {PROGRAM_PASSES.map((p) => {
                  const active = p.id === passId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPassId(p.id);
                        setBookingState("idle");
                      }}
                      style={{
                        borderColor: active ? "var(--sws-red)" : "var(--sws-rule)",
                        backgroundColor: active ? "var(--sws-ink)" : "var(--sws-bg)",
                        color: active ? "var(--sws-bg)" : "var(--sws-ink)",
                      }}
                      className="sws-snap flex w-full cursor-pointer items-center justify-between gap-2 border-[1.5px] px-3.5 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sws-red)]"
                    >
                      <div className="min-w-0">
                        <div className="sws-mono text-[10px] uppercase opacity-75">{p.code}</div>
                        <div className="mt-0.5 text-xs font-bold">{isZh ? p.zh : p.en}</div>
                      </div>
                      <span className="sws-mono shrink-0 text-xs font-bold">{p.price}</span>
                    </button>
                  );
                })}
              </div>

              {/* Entry Slot Tabs */}
              <div className="mt-4 space-y-1.5">
                <div className="sws-mono flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--sws-ink-muted)]">
                  <SwissIcon icon={Calendar} size="xs" />
                  <span>{isZh ? "入场时段 / ENTRY SLOT" : "ENTRY TIME SLOT"}</span>
                </div>
                <SwissSegmentedTabs
                  value={slot}
                  onChange={(v) => {
                    setSlot(v as ProgramSlot);
                    setBookingState("idle");
                  }}
                  options={[
                    { value: "10:00", label: "10:00 AM" },
                    { value: "14:00", label: "14:00 PM" },
                    { value: "17:30", label: "17:30 LATE" },
                  ]}
                />
              </div>

              <form onSubmit={handleBookTicket} noValidate className="mt-5 space-y-4">
                <SwissField
                  id="sws-visitor-name"
                  label={isZh ? "参观者姓名 / VISITOR NAME" : "VISITOR FULL NAME"}
                  value={visitorName}
                  error={nameError}
                  onChange={(e) => {
                    setVisitorName(e.target.value);
                    if (nameError) setNameError(null);
                    setBookingState("idle");
                  }}
                />

                <SwissField
                  id="sws-visitor-email"
                  type="email"
                  label={isZh ? "电子票接收邮箱 / TICKET EMAIL" : "TICKET DELIVERY EMAIL"}
                  value={visitorEmail}
                  error={emailError}
                  onChange={(e) => {
                    setVisitorEmail(e.target.value);
                    if (emailError) setEmailError(null);
                    setBookingState("idle");
                  }}
                />

                {bookingState === "loading" ? (
                  <SwissLoadingBar
                    label={isZh ? "正在核验场次余票并生成编号…" : "ALLOCATING TIMED ENTRY PASS…"}
                  />
                ) : null}

                {bookingState === "confirmed" ? (
                  <div className="sws-index-shift">
                    <SwissCallout
                      code="PASS #0412"
                      title={isZh ? "展演电子票已签发" : "Exhibition Pass Issued"}
                      accent="cobalt"
                    >
                      {isZh
                        ? `${visitorName} · ${slot} 入场 · ${activePass.zh}（${guideLang} 语导览册）已发送至 ${visitorEmail}。`
                        : `${visitorName} · ${slot} entry · ${activePass.en} (${guideLang} guide) dispatched to ${visitorEmail}.`}
                    </SwissCallout>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <SwissButton
                    type="submit"
                    variant="signal"
                    loading={bookingState === "loading"}
                    className="flex-1"
                  >
                    <SwissIcon icon={bookingState === "confirmed" ? Check : ArrowRight} size="xs" />
                    <span>
                      {bookingState === "loading"
                        ? isZh
                          ? "签发中…"
                          : "ISSUING…"
                        : bookingState === "confirmed"
                          ? isZh
                            ? "重新发送电子票"
                            : "RE-SEND TICKET"
                          : isZh
                            ? `确认预订 · ${activePass.price}`
                            : `RESERVE PASS · ${activePass.price}`}
                    </span>
                  </SwissButton>

                  <SwissButton
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={simulateValidationError}
                  >
                    {isZh ? "校验测试" : "TEST ERR"}
                  </SwissButton>
                </div>
              </form>
            </div>

            <div
              style={{ borderColor: "var(--sws-rule-subtle)" }}
              className="sws-mono mt-6 border-t pt-3 text-[10px] uppercase text-[var(--sws-ink-muted)]"
            >
              {isZh
                ? "免预约改签：开场前 2 小时内可免费调整场次"
                : "FLEXIBLE ENTRY: RESCHEDULE FREE UP TO 2 HOURS BEFORE SLOT"}
            </div>
          </section>

          {/* Right 7-Col: Exhibition Program Language & Grid Reading Preferences */}
          <section className="flex min-w-0 flex-col justify-between p-6 lg:col-span-7">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <SwissIndexBadge index="02 PROGRAM & GRID PREFS" tone="ink" />
                <SwissIcon icon={Globe} size="sm" />
              </div>

              {/* Catalog Language Edition */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="sws-mono text-[11px] font-bold uppercase tracking-[0.08em]">
                    {isZh ? "展册与导览语言 / GUIDE LANGUAGE" : "EXHIBITION GUIDE LANGUAGE"}
                  </span>
                  <span className="sws-mono text-[11px] text-[var(--sws-red)]">
                    EDITION · {guideLang}
                  </span>
                </div>
                <SwissSegmentedTabs
                  value={guideLang}
                  onChange={(v) => setGuideLang(v as GuideLang)}
                  options={[
                    { value: "DE", label: "DEUTSCH (DE)" },
                    { value: "EN", label: "ENGLISH (EN)" },
                    { value: "ZH", label: "简体中文 (ZH)" },
                  ]}
                />
              </div>

              {/* DIN Program Brochure Size & Modular Grid Density */}
              <div
                style={{ borderColor: "var(--sws-rule-subtle)" }}
                className="grid grid-cols-1 gap-5 border-t pt-5 sm:grid-cols-2"
              >
                <div className="space-y-2">
                  <span className="sws-mono block text-[11px] font-bold uppercase tracking-[0.08em]">
                    {isZh ? "纸质展册开本 / BROCHURE DIN" : "PRINTED PROGRAM FORMAT"}
                  </span>
                  <SwissSegmentedTabs
                    value={dinGuide}
                    onChange={(v) => setDinGuide(v as DinGuide)}
                    options={[
                      { value: "A5", label: "DIN A5" },
                      { value: "A4", label: "DIN A4" },
                      { value: "A1", label: "DIN A1" },
                    ]}
                  />
                  <div className="sws-mono text-[10px] text-[var(--sws-ink-muted)]">
                    {DIN_MAP[dinGuide]}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="sws-mono block text-[11px] font-bold uppercase tracking-[0.08em]">
                    {isZh ? "数字目录栏数 / CATALOG GRID" : "DIGITAL CATALOG COLUMNS"}
                  </span>
                  <SwissSegmentedTabs
                    value={gridColumns}
                    onChange={(v) => setGridColumns(v as GridColumns)}
                    options={[
                      { value: "6", label: "6-COL" },
                      { value: "8", label: "8-COL" },
                      { value: "12", label: "12-COL" },
                    ]}
                  />
                  <div className="sws-mono text-[10px] text-[var(--sws-ink-muted)]">
                    {isZh
                      ? `当前排期表按 ${gridColumns} 栏对齐`
                      : `Schedules aligned on ${gridColumns}-column grid`}
                  </div>
                </div>
              </div>

              {/* Mechanical [0/1] Reading & Accessibility Toggles */}
              <div
                style={{ borderColor: "var(--sws-rule-subtle)" }}
                className="divide-y divide-[var(--sws-rule-subtle)] border-t border-b"
              >
                {[
                  {
                    label: isZh ? "显示展期辅助网格参考线" : "Display Schedule Grid Guides",
                    desc: isZh
                      ? "在展演排期与馆藏清单中显示细分割标尺，便于跨栏检索时间与展厅。"
                      : "Show fine dividing rules across exhibition timetables for quick cross-hall scanning.",
                    checked: showColumnRules,
                    onChange: setShowColumnRules,
                  },
                  {
                    label: isZh ? "同步开启语音导览逐字稿" : "Enable Audio Tour Transcripts",
                    desc: isZh
                      ? "扫码收听策展人解说时自动展开双语文字稿与展品编号索引。"
                      : "Display synchronized bilingual transcripts and catalog numbers during audio tours.",
                    checked: audioTranscript,
                    onChange: setAudioTranscript,
                  },
                  {
                    label: isZh ? "场次时间表等宽数字对齐" : "Tabular Timetable Numerals",
                    desc: isZh
                      ? "保持场次时刻、展厅编号与票价纵向对齐，方便快速比对。"
                      : "Keep start times, gallery hall codes, and ticket rates vertically aligned.",
                    checked: tabularSchedules,
                    onChange: setTabularSchedules,
                  },
                  {
                    label: isZh ? "精简页面切换动效" : "Reduce Interface Transitions",
                    desc: isZh
                      ? "切换展期标签与票务面板时直接瞬时呈现，减少视觉位移。"
                      : "Snap instantly between program panels and booking steps without transitions.",
                    checked: reducedMotion,
                    onChange: setReducedMotion,
                  },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 py-3.5">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[var(--sws-ink)]">{row.label}</div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--sws-ink-muted)]">
                        {row.desc}
                      </p>
                    </div>
                    <SwissRuleSwitch
                      checked={row.checked}
                      onChange={row.onChange}
                      ariaLabel={row.label}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Live Program Pass Summary Bar */}
            <div className="mt-6 space-y-2">
              <div
                style={{ backgroundColor: "var(--sws-rule)" }}
                className="sws-rule-reveal h-[2px] w-full"
              />
              <div
                style={{
                  borderColor: "var(--sws-rule)",
                  backgroundColor: "var(--sws-bg-surface)",
                }}
                className="sws-mono grid grid-cols-2 gap-3 border p-4 text-[11px] sm:grid-cols-4"
              >
                <div>
                  <div className="text-[9px] text-[var(--sws-ink-muted)]">SLOT</div>
                  <div className="mt-0.5 font-bold">{slot}</div>
                </div>
                <div>
                  <div className="text-[9px] text-[var(--sws-ink-muted)]">GUIDE</div>
                  <div className="mt-0.5 font-bold">
                    {guideLang} · {dinGuide}
                  </div>
                </div>
                <div>
                  <div className="text-[9px] text-[var(--sws-ink-muted)]">GRID</div>
                  <div className="mt-0.5 font-bold">{gridColumns} COL</div>
                </div>
                <div>
                  <div className="text-[9px] text-[var(--sws-ink-muted)]">STATUS</div>
                  <div className="mt-0.5 font-bold text-[var(--sws-red)]">
                    {bookingState === "confirmed" ? "CONFIRMED" : "READY"}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
