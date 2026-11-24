import {
  AlertTriangle,
  Bell,
  Calendar,
  Check,
  Crown,
  Lock,
  ShieldCheck,
  Sparkles,
  Wine,
} from "lucide-react";
import * as React from "react";
import {
  DcoBadge,
  DcoButton,
  DcoDivider,
  DcoEmblem,
  DcoFrame,
  DcoIcon,
  DcoInput,
  DcoLoadingBar,
  DcoMark,
  DcoSunburst,
  DcoSwitch,
  type DcoLocale,
} from "../primitives";

interface BoxOption {
  id: string;
  code: string;
  title: { zh: string; en: string };
  seats: { zh: string; en: string };
  tariff: number;
  view: { zh: string; en: string };
}

const THEATER_BOXES: BoxOption[] = [
  {
    id: "royal-center",
    code: "BOX 01 · GRAND TIER",
    title: { zh: "正中皇家包厢", en: "Grand Center Loge" },
    seats: { zh: "4 席丝绒包厢", en: "4 Velvet Seats" },
    tariff: 680,
    view: { zh: "直面金色主幕与乐池指挥台", en: "Direct axis to proscenium & orchestra pit" },
  },
  {
    id: "emerald-wing",
    code: "BOX 04 · EAST LOGE",
    title: { zh: "祖母绿东翼包厢", en: "Emerald East Box" },
    seats: { zh: "2 席私密观演", en: "2 Private Seats" },
    tariff: 440,
    view: { zh: "紧邻中场香槟露台直通廊", en: "Direct doorway to champagne terrace" },
  },
  {
    id: "mezzanine-crest",
    code: "BOX 09 · CROWN BALCONY",
    title: { zh: "穹顶乐声楼座", en: "Crown Acoustic Box" },
    seats: { zh: "6 席贵宾雅座", en: "6 Patron Seats" },
    tariff: 920,
    view: {
      zh: "交响声场黄金焦点与独立衣帽间",
      en: "Prime acoustic sweet spot & private cloakroom",
    },
  },
];

export default function ArtDecoAuthAndSettingsExample({ locale = "zh" }: { locale?: DcoLocale }) {
  const isZh = locale === "zh";

  // Left Column: Grand Theater Box Reservation vs Patron Account Sign-In
  const [panelMode, setPanelMode] = React.useState<"reserve" | "patron">("reserve");
  const [selectedBoxId, setSelectedBoxId] = React.useState("royal-center");
  const [performance, setPerformance] = React.useState<"gala" | "symphony">("gala");
  const [guestName, setGuestName] = React.useState(isZh ? "温斯夫人 · Clara Vance" : "Clara Vance");
  const [guestEmail, setGuestEmail] = React.useState("clara.vance@aurelia-patrons.org");
  const [patronPin, setPatronPin] = React.useState("AURELIA-1928");

  const [errors, setErrors] = React.useState<{
    name?: string;
    email?: string;
    pin?: string;
  }>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [bookingRef, setBookingRef] = React.useState<string | null>(null);

  // Right Column: Hotel Concierge & Patron Benefit Preferences
  const [intermissionChampagne, setIntermissionChampagne] = React.useState(true);
  const [chauffeurDispatch, setChauffeurDispatch] = React.useState(true);
  const [printedProgram, setPrintedProgram] = React.useState(true);
  const [lateCheckout, setLateCheckout] = React.useState(true);
  const [loungePour, setLoungePour] = React.useState<"vintage" | "negroni" | "darjeeling">(
    "vintage"
  );

  const activeBox = THEATER_BOXES.find((b) => b.id === selectedBoxId) ?? THEATER_BOXES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    const emailTrim = guestEmail.trim();

    if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      nextErrors.email = isZh
        ? "请输入有效的贵宾礼宾联系邮箱（如 guest@domain.org）"
        : "Enter a valid concierge contact email (e.g. guest@domain.org)";
    }

    if (panelMode === "reserve") {
      if (guestName.trim().length < 2) {
        nextErrors.name = isZh
          ? "请填写至少 2 个字符的包厢预约贵宾姓名"
          : "Enter the patron name (at least 2 characters)";
      }
    } else if (patronPin.trim().length < 8) {
      nextErrors.pin = isZh
        ? "剧院会员礼遇密码须不少于 8 位字符"
        : "Patron passcode must be at least 8 characters";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setBookingRef(null);
      return;
    }

    setSubmitting(true);
    setBookingRef(null);
    window.setTimeout(() => {
      setSubmitting(false);
      setBookingRef(
        panelMode === "reserve"
          ? `BOX-${selectedBoxId.slice(0, 2).toUpperCase()}-1928`
          : "PATRON-42F-OK"
      );
    }, 520);
  };

  const triggerErrorDemo = () => {
    setBookingRef(null);
    setGuestEmail("clara-invalid");
    if (panelMode === "reserve") {
      setGuestName("");
      setErrors({
        name: isZh ? "预约贵宾姓名不能为空" : "Patron name is required",
        email: isZh ? "邮箱格式无效：请包含 @ 与完整域名" : "Invalid email address format",
      });
    } else {
      setPatronPin("1928");
      setErrors({
        email: isZh ? "邮箱格式无效：请包含 @ 与完整域名" : "Invalid email address format",
        pin: isZh ? "会员礼遇密码不足 8 位，无法核验" : "Passcode too short (min 8 characters)",
      });
    }
  };

  const restoreValidDemo = () => {
    setGuestName(isZh ? "温斯夫人 · Clara Vance" : "Clara Vance");
    setGuestEmail("clara.vance@aurelia-patrons.org");
    setPatronPin("AURELIA-1928");
    setErrors({});
  };

  return (
    <div className="dco-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--dco-border)] pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <DcoMark className="h-9 w-9" />
            <div className="min-w-0">
              <h1
                style={{ fontFamily: "var(--dco-font-display)" }}
                className="truncate text-xl font-semibold tracking-[0.12em] uppercase sm:text-2xl"
              >
                {isZh
                  ? "大剧院包厢礼宾预订与会员礼遇偏好"
                  : "GRAND THEATER BOX RESERVATION & PATRON PREFS"}
              </h1>
              <div className="dco-meta text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                THEATRE AURELIA · CONCIERGE BOX OFFICE &amp; HOTEL DESK
              </div>
            </div>
          </div>

          <DcoBadge tone={bookingRef ? "foil" : "emerald"}>
            <DcoIcon icon={bookingRef ? ShieldCheck : Crown} size="xs" />
            {bookingRef
              ? isZh
                ? `已确认 · ${bookingRef}`
                : `CONFIRMED · ${bookingRef}`
              : activeBox.code}
          </DcoBadge>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT: Theater Box Reservation & Patron Verification */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <DcoFrame
              variant="chamfered"
              eyebrow={
                panelMode === "reserve"
                  ? isZh
                    ? "歌剧院包厢席位预订"
                    : "THEATER BOX CONCIERGE BOOKING"
                  : isZh
                    ? "大饭店尊享会员登录"
                    : "PATRON CIRCLE SIGN-IN"
              }
              className="space-y-5"
            >
              {/* Mode Switch */}
              <div className="grid grid-cols-2 gap-2">
                <DcoButton
                  size="sm"
                  variant={panelMode === "reserve" ? "foil" : "outline"}
                  onClick={() => {
                    setPanelMode("reserve");
                    setErrors({});
                    setBookingRef(null);
                  }}
                >
                  <DcoIcon icon={Calendar} size="xs" />
                  {isZh ? "包厢预订" : "BOOK BOX"}
                </DcoButton>
                <DcoButton
                  size="sm"
                  variant={panelMode === "patron" ? "foil" : "outline"}
                  onClick={() => {
                    setPanelMode("patron");
                    setErrors({});
                    setBookingRef(null);
                  }}
                >
                  <DcoIcon icon={Lock} size="xs" />
                  {isZh ? "会员礼遇登录" : "PATRON LOGIN"}
                </DcoButton>
              </div>

              {/* Box Tier Selector */}
              <div className="grid gap-2.5 sm:grid-cols-3">
                {THEATER_BOXES.map((box) => {
                  const selected = box.id === selectedBoxId;
                  return (
                    <button
                      key={box.id}
                      type="button"
                      onClick={() => {
                        setSelectedBoxId(box.id);
                        setBookingRef(null);
                      }}
                      style={{
                        backgroundColor: selected ? "var(--dco-emerald)" : "var(--dco-surface-alt)",
                        color: selected ? "var(--dco-on-emerald)" : "var(--dco-ink)",
                        borderColor: selected
                          ? "var(--dco-on-emerald-gold)"
                          : "var(--dco-border-subtle)",
                      }}
                      className="dco-focusable flex min-w-0 cursor-pointer flex-col justify-between gap-1.5 border p-3 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dco-gold-hi)]"
                    >
                      <span
                        style={{
                          fontFamily: "var(--dco-font-mono)",
                          color: selected
                            ? "var(--dco-on-emerald-gold-ink)"
                            : "var(--dco-gold-ink)",
                        }}
                        className="truncate text-[9px] font-semibold tracking-wider uppercase"
                      >
                        {box.seats[locale]}
                      </span>
                      <span className="truncate text-xs font-semibold">{box.title[locale]}</span>
                      <span
                        style={{ fontFamily: "var(--dco-font-mono)" }}
                        className="text-xs font-semibold tabular-nums opacity-85"
                      >
                        ${box.tariff}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Live Chrysler Emerald Box Voucher Preview */}
              <div className="dco-emerald-panel dco-chamfer relative overflow-hidden border border-[var(--dco-on-emerald-gold)] p-5">
                <DcoSunburst variant="top" intensity={0.8} />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="dco-meta text-[9px] font-bold text-[var(--dco-on-emerald-gold-ink)]">
                        {performance === "gala"
                          ? isZh
                            ? "周六 20:00 · 秋季歌剧首演夜"
                            : "SAT 20:00 · AUTUMN OPERA PREMIERE"
                          : isZh
                            ? "周日 19:30 · 午夜爵士交响专场"
                            : "SUN 19:30 · MIDNIGHT JAZZ SYMPHONY"}
                      </div>
                      <div
                        style={{ fontFamily: "var(--dco-font-display)" }}
                        className="mt-1 truncate text-base font-semibold tracking-[0.12em] text-[var(--dco-on-emerald)]"
                      >
                        {activeBox.title[locale]}
                      </div>
                      <p className="mt-1 text-[11px] text-[var(--dco-on-emerald-muted)]">
                        {activeBox.view[locale]}
                      </p>
                    </div>
                    <DcoEmblem kind="fan-arch" className="h-10 w-10 shrink-0" />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--dco-on-emerald-border)] pt-3 text-[11px]">
                    <span className="truncate text-[var(--dco-on-emerald-muted)]">
                      {guestName || (isZh ? "待填写预约贵宾" : "Awaiting Guest Name")}
                    </span>
                    <span
                      style={{ fontFamily: "var(--dco-font-mono)" }}
                      className="font-semibold tabular-nums text-[var(--dco-on-emerald-gold-hi)]"
                    >
                      {activeBox.code} · ${activeBox.tariff}
                    </span>
                  </div>
                </div>
              </div>

              {/* Performance Switcher */}
              {panelMode === "reserve" ? (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="dco-meta text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                    ◆ {isZh ? "观演场次" : "PERFORMANCE"}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    <DcoButton
                      size="sm"
                      variant={performance === "gala" ? "foil" : "outline"}
                      onClick={() => setPerformance("gala")}
                    >
                      {isZh ? "周六歌剧首演" : "SAT OPERA"}
                    </DcoButton>
                    <DcoButton
                      size="sm"
                      variant={performance === "symphony" ? "foil" : "outline"}
                      onClick={() => setPerformance("symphony")}
                    >
                      {isZh ? "周日爵士交响" : "SUN SYMPHONY"}
                    </DcoButton>
                  </div>
                </div>
              ) : null}

              {/* Reservation / Patron Form with Real Validation */}
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {panelMode === "reserve" ? (
                  <DcoInput
                    label={isZh ? "包厢预约贵宾姓名" : "PATRON RESERVATION NAME"}
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      setBookingRef(null);
                    }}
                    error={errors.name}
                    placeholder={isZh ? "请输入贵宾姓名" : "Enter full name"}
                  />
                ) : null}

                <DcoInput
                  type="email"
                  label={isZh ? "礼宾确认函接收邮箱" : "CONCIERGE CONFIRMATION EMAIL"}
                  value={guestEmail}
                  onChange={(e) => {
                    setGuestEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    setBookingRef(null);
                  }}
                  error={errors.email}
                  placeholder="clara.vance@aurelia-patrons.org"
                />

                {panelMode === "patron" ? (
                  <DcoInput
                    type="password"
                    label={
                      isZh
                        ? "会员礼遇账户密码（至少 8 位）"
                        : "PATRON CIRCLE PASSCODE (MIN 8 CHARS)"
                    }
                    value={patronPin}
                    onChange={(e) => {
                      setPatronPin(e.target.value);
                      if (errors.pin) setErrors((prev) => ({ ...prev, pin: undefined }));
                      setBookingRef(null);
                    }}
                    error={errors.pin}
                    helper={
                      isZh
                        ? "登录同步您的年度演出包厢优先权与大饭店礼宾偏好。"
                        : "Syncs your seasonal theater priority and hotel concierge dossier."
                    }
                  />
                ) : null}

                {submitting ? (
                  <DcoLoadingBar
                    label={
                      panelMode === "reserve"
                        ? isZh
                          ? "礼宾台正在锁定包厢席位与香槟服务"
                          : "Confirming theater box & intermission table"
                        : isZh
                          ? "正在核验尊享会员档案"
                          : "Verifying Patron Circle credentials"
                    }
                  />
                ) : null}

                <DcoButton
                  type="submit"
                  variant="foil"
                  size="lg"
                  loading={submitting}
                  className="w-full"
                >
                  {!submitting ? <DcoIcon icon={bookingRef ? Check : Crown} size="sm" /> : null}
                  {submitting
                    ? isZh
                      ? "礼宾席位锁席中..."
                      : "PROCESSING RESERVATION..."
                    : panelMode === "reserve"
                      ? isZh
                        ? "确认锁定今夜包厢席位"
                        : "CONFIRM THEATER BOX BOOKING"
                      : isZh
                        ? "核验会员身份并同步礼遇"
                        : "VERIFY PATRON ACCOUNT"}
                </DcoButton>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={triggerErrorDemo}
                    style={{ color: "var(--dco-danger-ink)" }}
                    className="dco-focusable inline-flex cursor-pointer items-center gap-1 font-semibold underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dco-gold-hi)]"
                  >
                    <DcoIcon icon={AlertTriangle} size="xs" />
                    {isZh ? "测试字段校验报错" : "Test validation alert"}
                  </button>
                  {Object.keys(errors).length > 0 ? (
                    <button
                      type="button"
                      onClick={restoreValidDemo}
                      className="dco-focusable cursor-pointer font-semibold text-[var(--dco-gold-ink)] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dco-gold-hi)]"
                    >
                      {isZh ? "恢复有效样例" : "Restore valid input"}
                    </button>
                  ) : null}
                </div>
              </form>

              {bookingRef ? (
                <div className="dco-emerald-panel dco-curtain-enter flex items-start gap-2.5 border border-[var(--dco-on-emerald-gold)] p-3.5 text-xs">
                  <DcoIcon
                    icon={Crown}
                    size="sm"
                    className="mt-0.5 text-[var(--dco-on-emerald-gold-hi)]"
                  />
                  <div className="min-w-0">
                    <div className="dco-meta text-[10px] font-bold text-[var(--dco-on-emerald-gold-ink)]">
                      ◆{" "}
                      {panelMode === "reserve"
                        ? isZh
                          ? `包厢席位已留席 · ${bookingRef}`
                          : `BOX RESERVATION LOCKED · ${bookingRef}`
                        : isZh
                          ? `尊享礼遇档案已同步 · ${bookingRef}`
                          : `PATRON BENEFITS SYNCED · ${bookingRef}`}
                    </div>
                    <p className="mt-1 text-[var(--dco-on-emerald-muted)]">
                      {isZh
                        ? `${guestName}，${activeBox.title.zh} 确认函与中场酒廊安排已发送至 ${guestEmail}。`
                        : `Confirmation for ${activeBox.title.en} and intermission service has been dispatched to ${guestEmail}.`}
                    </p>
                  </div>
                </div>
              ) : null}
            </DcoFrame>
          </div>

          {/* RIGHT: Hotel Concierge & Patron Benefit Preferences */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <DcoFrame
              variant="stepped"
              eyebrow={isZh ? "剧院与大饭店会员礼遇偏好" : "THEATER & HOTEL PATRON BENEFITS"}
              className="space-y-5"
            >
              <div className="space-y-3">
                {[
                  {
                    id: "champagne",
                    title: isZh ? "中场休息专属香槟预留" : "Intermission Champagne Table",
                    desc: isZh
                      ? "第一幕落幕前于东翼露台备好冰镇白中白香槟，免排队直入露台雅座"
                      : "Chilled Blanc de Blancs staged at the East Terrace before the curtain falls",
                    checked: intermissionChampagne,
                    onChange: setIntermissionChampagne,
                  },
                  {
                    id: "chauffeur",
                    title: isZh
                      ? "礼宾专车剧院门廊往返接送"
                      : "Portico-to-Theater Chauffeur Transfer",
                    desc: isZh
                      ? "开演前 20 分钟于酒店大理石门廊发车，散场后直达私属电梯厅"
                      : "Departs the hotel portico 20 minutes prior with private post-curtain pickup",
                    checked: chauffeurDispatch,
                    onChange: setChauffeurDispatch,
                  },
                  {
                    id: "program",
                    title: isZh ? "烫金典藏节目册与望远镜备妥" : "Gilded Libretto & Opera Glasses",
                    desc: isZh
                      ? "入席前在包厢丝绒栏杆旁备好双语烫金剧目册与珍珠母贝观剧镜"
                      : "Bilingual foil-stamped playbill and mother-of-pearl opera glasses staged at your seat",
                    checked: printedProgram,
                    onChange: setPrintedProgram,
                  },
                  {
                    id: "checkout",
                    title: isZh
                      ? "观演次日延迟至 15:00 退房礼遇"
                      : "Next-Day 15:00 Late Suite Departure",
                    desc: isZh
                      ? "凡预订晚场歌剧或爵士专场的会员，次日自动保留延迟退房与早餐入室"
                      : "Complimentary 15:00 checkout and morning in-suite breakfast following evening performances",
                    checked: lateCheckout,
                    onChange: setLateCheckout,
                  },
                ].map((pref, idx) => (
                  <div
                    key={pref.id}
                    className={`flex items-center justify-between gap-3 py-2 ${
                      idx > 0 ? "border-t border-[var(--dco-border-subtle)] pt-3.5" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold sm:text-sm">{pref.title}</div>
                      <div className="mt-0.5 text-[11px] leading-relaxed text-[var(--dco-ink-muted)]">
                        {pref.desc}
                      </div>
                    </div>
                    <DcoSwitch
                      checked={pref.checked}
                      onChange={pref.onChange}
                      ariaLabel={pref.title}
                    />
                  </div>
                ))}
              </div>

              <DcoDivider label={isZh ? "中场酒廊迎宾饮品" : "INTERMISSION POUR"} />

              {/* Intermission Drink Selector */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "vintage", zh: "1996 年份香槟", en: "1996 Vintage Brut" },
                      { id: "negroni", zh: "陈年木桶尼格罗尼", en: "Barrel Negroni" },
                      { id: "darjeeling", zh: "大吉岭初摘冰茶", en: "First-Flush Darjeeling" },
                    ] as const
                  ).map((item) => (
                    <DcoButton
                      key={item.id}
                      size="sm"
                      variant={loungePour === item.id ? "foil" : "outline"}
                      onClick={() => setLoungePour(item.id)}
                    >
                      {isZh ? item.zh : item.en}
                    </DcoButton>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border border-[var(--dco-border-subtle)] bg-[var(--dco-surface-alt)] px-4 py-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[var(--dco-ink-secondary)]">
                    <DcoIcon icon={Bell} size="xs" className="text-[var(--dco-gold-ink)]" />
                    {isZh
                      ? `礼宾部已生效 ${[intermissionChampagne, chauffeurDispatch, printedProgram, lateCheckout].filter(Boolean).length} 项尊享礼遇`
                      : `${[intermissionChampagne, chauffeurDispatch, printedProgram, lateCheckout].filter(Boolean).length} patron privileges active`}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[var(--dco-gold-ink)]">
                    <DcoIcon icon={intermissionChampagne ? Wine : Sparkles} size="xs" />
                    <span
                      style={{ fontFamily: "var(--dco-font-mono)" }}
                      className="text-[11px] font-semibold"
                    >
                      {loungePour.toUpperCase()}
                    </span>
                  </span>
                </div>
              </div>
            </DcoFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
