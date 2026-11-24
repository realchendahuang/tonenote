import {
  AlertCircle,
  BookOpen,
  Calendar,
  Check,
  Leaf,
  Lock,
  Mail,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  ZenActionButton,
  ZenBreathLoader,
  ZenCinnabarSeal,
  ZenField,
  ZenIcon,
  ZenInkDivider,
  ZenLatticeFrame,
  ZenVesselMark,
  type ZenSealRelief,
} from "../primitives";

type Locale = "zh" | "en";
type SolarTermCadence = "solar-term" | "seasonal" | "monograph";
type ReadingMeasure = "spacious" | "classic";

interface CraftStream {
  id: string;
  seal: string;
  title: { zh: string; en: string };
  note: { zh: string; en: string };
}

const CRAFT_STREAMS: CraftStream[] = [
  {
    id: "celadon",
    seal: "青瓷",
    title: { zh: "汝窑天青茶器", en: "Celadon Tea Vessels" },
    note: {
      zh: "新出窑口手造公道杯、茶洗与开片记录",
      en: "Small-batch kiln firings, tea pitchers & crackle studies",
    },
  },
  {
    id: "incense",
    seal: "沉香",
    title: { zh: "合香与铜炉", en: "Incense & Bronze Censers" },
    note: {
      zh: "节气合香方笺、隔火熏香与宋式炉器",
      en: "Seasonal incense blends & cast-bronze burners",
    },
  },
  {
    id: "scroll",
    seal: "书笺",
    title: { zh: "手造纸与装帧", en: "Handmade Paper & Bindings" },
    note: {
      zh: "桑皮宣纸样册、线装刊物与茶席布艺",
      en: "Mulberry paper folios, stitched journals & linen cloths",
    },
  },
];

export default function NeoOrientalAuthAndSettingsExample({ locale = "zh" }: { locale?: Locale }) {
  const isZh = locale === "zh";

  // Left Panel: Tea Vessel Curation Subscription vs Collector Account Sign-In
  const [activeTab, setActiveTab] = React.useState<"subscribe" | "account">("subscribe");
  const [subscriberName, setSubscriberName] = React.useState(isZh ? "林清晏" : "Lin Qingyan");
  const [email, setEmail] = React.useState("qingyan@shanshui-tea.org");
  const [selectedStreamId, setSelectedStreamId] = React.useState("celadon");
  const [accountKey, setAccountKey] = React.useState("SONG-KILN-26");

  const [errors, setErrors] = React.useState<{
    name?: string;
    email?: string;
    key?: string;
  }>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [confirmedNote, setConfirmedNote] = React.useState<string | null>(null);
  const [stampCounter, setStampCounter] = React.useState(1);

  // Right Panel: Solar-Term Dispatch & Reading Typography Preferences
  const [cadence, setCadence] = React.useState<SolarTermCadence>("solar-term");
  const [measure, setMeasure] = React.useState<ReadingMeasure>("spacious");
  const [sealRelief, setSealRelief] = React.useState<ZenSealRelief>("yin");
  const [paperFiber, setPaperFiber] = React.useState(true);
  const [verticalIndex, setVerticalIndex] = React.useState(true);
  const [gentleTransitions, setGentleTransitions] = React.useState(true);

  const activeStream =
    CRAFT_STREAMS.find((item) => item.id === selectedStreamId) ?? CRAFT_STREAMS[0];

  const cadenceOptions: { id: SolarTermCadence; title: string; detail: string; freq: string }[] = [
    {
      id: "solar-term",
      title: isZh ? "节气双周刊" : "Solar-Term Dispatch",
      detail: isZh
        ? "每逢二十四节气清晨寄出茶器与风物笔记"
        : "Delivered each solar term with kiln & tea dispatches",
      freq: isZh ? "24 期 / 年" : "24 / YR",
    },
    {
      id: "seasonal",
      title: isZh ? "四季器物季刊" : "Quarterly Craft Folio",
      detail: isZh
        ? "春夏秋冬四次精选出窑器物与长文专著"
        : "Four seasonal monographs & curated vessel releases",
      freq: isZh ? "4 期 / 年" : "4 / YR",
    },
    {
      id: "monograph",
      title: isZh ? "仅重要窑变特刊" : "Major Kiln Editions Only",
      detail: isZh
        ? "仅在限量茶器展陈或纸本特刊发售前提醒"
        : "Quiet notices reserved for limited ceramic editions",
      freq: isZh ? "不定期" : "RARE",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    const emailTrim = email.trim();

    if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      nextErrors.email = isZh
        ? "请输入有效的收件邮箱地址（如 name@studio.org）"
        : "Enter a valid delivery email address (e.g. name@studio.org)";
    }

    if (activeTab === "subscribe") {
      if (subscriberName.trim().length < 2) {
        nextErrors.name = isZh
          ? "请填写至少 2 个字的收件称谓或字号"
          : "Enter a recipient name of at least 2 characters";
      }
    } else if (accountKey.trim().length < 8) {
      nextErrors.key = isZh
        ? "藏家书房口令须不少于 8 位字符"
        : "Collector passcode must be at least 8 characters";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setConfirmedNote(null);
      return;
    }

    setSubmitting(true);
    setConfirmedNote(null);
    window.setTimeout(() => {
      setSubmitting(false);
      setStampCounter((c) => c + 1);
      setConfirmedNote(
        activeTab === "subscribe"
          ? isZh
            ? `已为「${subscriberName.trim()}」订阅《${activeStream.title.zh}》节气刊物，首期将于谷雨寄往 ${emailTrim}。`
            : `Subscribed ${subscriberName.trim()} to ${activeStream.title.en}; next dispatch arrives at ${emailTrim}.`
          : isZh
            ? `藏家账户 ${emailTrim} 已验证，阅读排印与节气订阅偏好已同步。`
            : `Collector account ${emailTrim} verified; reading typography and dispatch preferences synced.`
      );
    }, 560);
  };

  const triggerErrorDemo = () => {
    setConfirmedNote(null);
    setEmail("qingyan-at-studio");
    if (activeTab === "subscribe") {
      setSubscriberName("林");
      setErrors({
        name: isZh ? "称谓过短，请填写完整姓名或雅号" : "Recipient name is too short",
        email: isZh ? "邮箱格式有误，请检查 @ 与域名" : "Invalid email address format",
      });
    } else {
      setAccountKey("1234");
      setErrors({
        email: isZh ? "邮箱格式有误，请检查 @ 与域名" : "Invalid email address format",
        key: isZh ? "口令不足 8 位，无法验证藏家档案" : "Passcode must be at least 8 characters",
      });
    }
  };

  const restoreValidDemo = () => {
    setSubscriberName(isZh ? "林清晏" : "Lin Qingyan");
    setEmail("qingyan@shanshui-tea.org");
    setAccountKey("SONG-KILN-26");
    setErrors({});
  };

  const activeCadence = cadenceOptions.find((c) => c.id === cadence) ?? cadenceOptions[0];

  return (
    <div
      className={[
        paperFiber ? "zen-paper" : "zen-paper-plain",
        "min-h-full w-full px-4 py-6 sm:px-6 lg:px-10",
      ].join(" ")}
    >
      <div className="mx-auto max-w-5xl space-y-7">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--zen-rule)] pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <ZenVesselMark className="h-6 w-6 shrink-0 text-[var(--zen-ink)]" />
            <div className="min-w-0">
              <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--zen-ink-wash)] uppercase">
                VESSEL CURATION · SOLAR-TERM DISPATCH &amp; READING PREFS
              </div>
              <h1
                style={{ fontFamily: "var(--zen-font-display)" }}
                className="truncate text-xl font-normal tracking-[0.04em] text-[var(--zen-ink)] sm:text-2xl"
              >
                {isZh
                  ? "茶器策展订阅、节气刊物与展读排印偏好"
                  : "Tea Vessel Curation, Solar-Term Dispatch & Reading Prefs"}
              </h1>
            </div>
          </div>

          <span className="font-mono text-[11px] text-[var(--zen-celadon-ink)] tabular-nums">
            {confirmedNote
              ? isZh
                ? "状态：已登记入册"
                : "STATUS: REGISTERED"
              : `${activeCadence.freq} · ${activeStream.seal}`}
          </span>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Tea Vessel Curation Subscription / Collector Sign-In */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <ZenLatticeFrame variant="double" className="space-y-5 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3 border-b border-[var(--zen-rule)] pb-3.5">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--zen-ink-wash)] uppercase">
                    {activeTab === "subscribe"
                      ? isZh
                        ? "清欢器物志 · 节气订阅"
                        : "SOLAR-TERM FOLIO SUBSCRIPTION"
                      : isZh
                        ? "藏家书房 · 账户同步"
                        : "COLLECTOR ARCHIVE SIGN-IN"}
                  </div>
                  <h2
                    style={{ fontFamily: "var(--zen-font-display)" }}
                    className="mt-1 text-xl text-[var(--zen-ink)]"
                  >
                    {activeTab === "subscribe"
                      ? isZh
                        ? "订阅节气器物专笺"
                        : "Subscribe to Seasonal Dispatches"
                      : isZh
                        ? "登录藏家书房账户"
                        : "Collector Account Access"}
                  </h2>
                </div>
                <ZenCinnabarSeal
                  text={activeStream.seal}
                  relief={sealRelief}
                  size="md"
                  imprintKey={stampCounter}
                />
              </div>

              {/* Mode Switch */}
              <div className="grid grid-cols-2 gap-2">
                <ZenActionButton
                  variant={activeTab === "subscribe" ? "ink" : "paper"}
                  size="sm"
                  onClick={() => {
                    setActiveTab("subscribe");
                    setErrors({});
                    setConfirmedNote(null);
                  }}
                >
                  <ZenIcon icon={Mail} size="xs" />
                  {isZh ? "节气订阅" : "Subscribe"}
                </ZenActionButton>
                <ZenActionButton
                  variant={activeTab === "account" ? "ink" : "paper"}
                  size="sm"
                  onClick={() => {
                    setActiveTab("account");
                    setErrors({});
                    setConfirmedNote(null);
                  }}
                >
                  <ZenIcon icon={Lock} size="xs" />
                  {isZh ? "藏家登录" : "Sign In"}
                </ZenActionButton>
              </div>

              {/* Live Folio Dispatch Preview Slip */}
              <div className="border border-[var(--zen-rule)] bg-[var(--zen-bg)] p-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--zen-ink-wash)] tabular-nums">
                  <span>{isZh ? "下期节气：谷雨 · 06" : "NEXT ISSUE: GRAIN RAIN · 06"}</span>
                  <span>{activeCadence.freq}</span>
                </div>
                <div className="my-3.5 border-y border-[var(--zen-rule-soft)] py-3">
                  <div className="text-[10px] tracking-[0.14em] text-[var(--zen-ink-wash)]">
                    {isZh ? "选定策展专题" : "CURATED FOCUS"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--zen-font-display)" }}
                    className="mt-1 truncate text-xl text-[var(--zen-ink)]"
                  >
                    {activeStream.title[locale]}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[var(--zen-ink-secondary)]">
                    {activeStream.note[locale]}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[var(--zen-ink-wash)]">
                  <span className="inline-flex items-center gap-1">
                    <ZenIcon icon={Calendar} size="xs" />
                    {activeCadence.title}
                  </span>
                  <span className="text-[var(--zen-celadon-ink)]">
                    {measure === "spacious"
                      ? isZh
                        ? "宽行留白版"
                        : "Spacious Measure"
                      : isZh
                        ? "经典书卷版"
                        : "Classic Folio"}
                  </span>
                </div>
              </div>

              {/* Subscription / Account Form */}
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                {activeTab === "subscribe" ? (
                  <ZenField
                    label={isZh ? "收件称谓或字号" : "Recipient Name"}
                    value={subscriberName}
                    onChange={(e) => {
                      setSubscriberName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    error={errors.name}
                    placeholder={isZh ? "输入你的称谓" : "Enter your name"}
                  />
                ) : null}

                <ZenField
                  type="email"
                  label={isZh ? "刊物投递 / 书房邮箱" : "Dispatch / Account Email"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  error={errors.email}
                  placeholder="qingyan@shanshui-tea.org"
                />

                {activeTab === "account" ? (
                  <ZenField
                    type="password"
                    label={isZh ? "书房藏家口令（至少 8 位）" : "Collector Passcode (min 8 chars)"}
                    value={accountKey}
                    onChange={(e) => {
                      setAccountKey(e.target.value);
                      if (errors.key) setErrors((prev) => ({ ...prev, key: undefined }));
                    }}
                    error={errors.key}
                    helper={
                      isZh
                        ? "用于同步已收藏窑口器物、批注笔记与节气邮寄地址。"
                        : "Syncs your saved vessels, marginalia notes, and dispatch preferences."
                    }
                  />
                ) : null}

                {submitting ? (
                  <ZenBreathLoader
                    label={
                      activeTab === "subscribe"
                        ? isZh
                          ? "正在登记节气投递名录"
                          : "Recording solar-term subscription"
                        : isZh
                          ? "正在核验藏家书房档案"
                          : "Verifying collector studio profile"
                    }
                  />
                ) : null}

                <ZenActionButton
                  type="submit"
                  variant="seal"
                  size="lg"
                  loading={submitting}
                  className="w-full"
                >
                  {!submitting ? (
                    <ZenIcon icon={confirmedNote ? Check : Sparkles} size="sm" />
                  ) : null}
                  {submitting
                    ? isZh
                      ? "墨韵同步中..."
                      : "Syncing..."
                    : activeTab === "subscribe"
                      ? isZh
                        ? "确认订阅节气器物志"
                        : "Confirm Solar-Term Subscription"
                      : isZh
                        ? "登录并同步排印偏好"
                        : "Sign In & Sync Preferences"}
                </ZenActionButton>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={triggerErrorDemo}
                    className="inline-flex cursor-pointer items-center gap-1 text-[var(--zen-seal-ink)] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zen-seal)]"
                  >
                    <ZenIcon icon={AlertCircle} size="xs" />
                    {isZh ? "测试字段校验报错" : "Test validation alert"}
                  </button>
                  {Object.keys(errors).length > 0 ? (
                    <button
                      type="button"
                      onClick={restoreValidDemo}
                      className="cursor-pointer text-[var(--zen-celadon-ink)] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zen-seal)]"
                    >
                      {isZh ? "恢复有效样例" : "Restore valid fields"}
                    </button>
                  ) : null}
                </div>
              </form>

              {confirmedNote ? (
                <div className="zen-ink-breath border border-[var(--zen-celadon-rule)] bg-[var(--zen-celadon-tint)] p-3 text-xs leading-relaxed text-[var(--zen-ink)]">
                  {confirmedNote}
                </div>
              ) : null}
            </ZenLatticeFrame>
          </div>

          {/* Right Column: Curated Streams, Solar-Term Cadence & Reading Typography Preferences */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <ZenLatticeFrame variant="single" className="space-y-6 p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[var(--zen-rule)] pb-3.5">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--zen-ink-wash)] uppercase">
                    CURATION STREAMS &amp; READING TYPOGRAPHY
                  </div>
                  <h2
                    style={{ fontFamily: "var(--zen-font-display)" }}
                    className="mt-1 text-xl text-[var(--zen-ink)]"
                  >
                    {isZh
                      ? "策展主题、节气推送与阅读排印偏好"
                      : "Curation Topics, Dispatch & Reading Preferences"}
                  </h2>
                </div>
                <ZenIcon
                  icon={SlidersHorizontal}
                  size="sm"
                  className="text-[var(--zen-ink-wash)]"
                />
              </div>

              {/* Tea Vessel & Craft Topic Picker */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--zen-ink)]">
                  <ZenIcon icon={Leaf} size="xs" />
                  {isZh ? "首选器物策展方向" : "Primary Craft Curation Stream"}
                </div>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {CRAFT_STREAMS.map((stream) => {
                    const active = selectedStreamId === stream.id;
                    return (
                      <button
                        key={stream.id}
                        type="button"
                        onClick={() => {
                          setSelectedStreamId(stream.id);
                          setStampCounter((c) => c + 1);
                        }}
                        className={[
                          "zen-btn min-w-0 cursor-pointer border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zen-seal)]",
                          active
                            ? "border-[var(--zen-ink)] bg-[var(--zen-bg-silk)]"
                            : "border-[var(--zen-rule)] bg-[var(--zen-bg)]/60 hover:border-[var(--zen-rule-strong)]",
                        ].join(" ")}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="truncate text-xs font-medium text-[var(--zen-ink)]">
                            {stream.title[locale]}
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-[var(--zen-seal-ink)]">
                            {stream.seal}
                          </span>
                        </div>
                        <div className="mt-1.5 text-[11px] leading-snug text-[var(--zen-ink-wash)]">
                          {stream.note[locale]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Solar-Term Dispatch Schedule */}
              <div className="space-y-2.5 border-t border-[var(--zen-rule)] pt-5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--zen-ink)]">
                  <ZenIcon icon={BookOpen} size="xs" />
                  {isZh ? "节气刊物寄送频次" : "Solar-Term Dispatch Cadence"}
                </div>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {cadenceOptions.map((opt) => {
                    const active = cadence === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCadence(opt.id)}
                        className={[
                          "zen-btn min-w-0 cursor-pointer border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zen-seal)]",
                          active
                            ? "border-[var(--zen-celadon)] bg-[var(--zen-celadon-tint)]"
                            : "border-[var(--zen-rule)] bg-[var(--zen-bg)]/60 hover:border-[var(--zen-rule-strong)]",
                        ].join(" ")}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="truncate text-xs font-medium text-[var(--zen-ink)]">
                            {opt.title}
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-[var(--zen-celadon-ink)] tabular-nums">
                            {opt.freq}
                          </span>
                        </div>
                        <div className="mt-1.5 text-[11px] leading-snug text-[var(--zen-ink-wash)]">
                          {opt.detail}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Reading Measure & Colophon Seal Style */}
              <div className="grid gap-4 border-t border-[var(--zen-rule)] pt-5 sm:grid-cols-2">
                <div className="min-w-0 space-y-2">
                  <div className="text-xs font-medium text-[var(--zen-ink)]">
                    {isZh ? "专著长文行距节奏" : "Monograph Line Rhythm"}
                  </div>
                  <div className="flex gap-2">
                    {(["spacious", "classic"] as ReadingMeasure[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setMeasure(mode)}
                        className={[
                          "zen-btn flex-1 cursor-pointer border px-3 py-2 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zen-seal)]",
                          measure === mode
                            ? "border-[var(--zen-ink)] bg-[var(--zen-ink)] text-[var(--zen-on-ink)]"
                            : "border-[var(--zen-rule)] text-[var(--zen-ink-secondary)] hover:border-[var(--zen-rule-strong)]",
                        ].join(" ")}
                      >
                        {mode === "spacious"
                          ? isZh
                            ? "疏朗宽行"
                            : "Spacious"
                          : isZh
                            ? "典雅紧凑"
                            : "Classic"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 space-y-2">
                  <div className="text-xs font-medium text-[var(--zen-ink)]">
                    {isZh ? "刊末落款钤印风格" : "Colophon Chop Style"}
                  </div>
                  <div className="flex gap-2">
                    {(["yin", "yang"] as ZenSealRelief[]).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          setSealRelief(r);
                          setStampCounter((c) => c + 1);
                        }}
                        className={[
                          "zen-btn flex-1 cursor-pointer border px-3 py-2 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zen-seal)]",
                          sealRelief === r
                            ? "border-[var(--zen-seal)] bg-[var(--zen-seal-tint)] text-[var(--zen-seal-ink)]"
                            : "border-[var(--zen-rule)] text-[var(--zen-ink-secondary)] hover:border-[var(--zen-rule-strong)]",
                        ].join(" ")}
                      >
                        {r === "yin"
                          ? isZh
                            ? "朱砂阴文"
                            : "Yin Intaglio"
                          : isZh
                            ? "朱砂阳文"
                            : "Yang Relief"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Reading Surface Preferences */}
              <div className="divide-y divide-[var(--zen-rule-soft)] border-t border-[var(--zen-rule)] pt-2">
                {[
                  {
                    label: isZh ? "启用柔和宣纸纤维底纹" : "Subtle Xuan Paper Fiber Surface",
                    desc: isZh
                      ? "在阅读页面呈现温润的原浆纸面肌理，可实时开关对比。"
                      : "Layers soft hand-laid paper warmth beneath articles (live preview).",
                    checked: paperFiber,
                    onToggle: () => setPaperFiber((v) => !v),
                  },
                  {
                    label: isZh ? "宽屏启用古籍竖排目录" : "Vertical Chapter Margin Index",
                    desc: isZh
                      ? "在桌面端以卷轴式竖排索引呈现章节号，小屏自动切换为横排栏。"
                      : "Displays chapter numerals vertically on wide displays and horizontally on phones.",
                    checked: verticalIndex,
                    onToggle: () => setVerticalIndex((v) => !v),
                  },
                  {
                    label: isZh ? "静谧渐现翻页节奏" : "Unhurried Contemplative Transitions",
                    desc: isZh
                      ? "切换节气篇章与展陈图录时采用柔和淡入节奏，减少视觉打扰。"
                      : "Uses calm, unhurried fades when turning monograph chapters and vessel folios.",
                    checked: gentleTransitions,
                    onToggle: () => setGentleTransitions((v) => !v),
                  },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 py-3.5">
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[var(--zen-ink)]">{row.label}</div>
                      <div className="mt-0.5 text-[11px] text-[var(--zen-ink-wash)]">
                        {row.desc}
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={row.checked}
                      aria-label={row.label}
                      onClick={row.onToggle}
                      className={[
                        "zen-btn relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zen-seal)]",
                        row.checked
                          ? "border-[var(--zen-celadon)] bg-[var(--zen-celadon-tint)]"
                          : "border-[var(--zen-rule-strong)] bg-[var(--zen-bg)]",
                      ].join(" ")}
                    >
                      <span
                        style={{
                          transform: row.checked ? "translateX(20px)" : "translateX(0)",
                          backgroundColor: row.checked
                            ? "var(--zen-celadon)"
                            : "var(--zen-ink-wash)",
                          transition: "transform var(--zen-dur-seal) var(--zen-ease-breath)",
                        }}
                        className="block h-4 w-4"
                      />
                    </button>
                  </div>
                ))}
              </div>

              {/* Live Typography & Dispatch Summary */}
              <div className="zen-silk flex flex-wrap items-center justify-between gap-2 px-4 py-3 font-mono text-[11px] text-[var(--zen-ink-secondary)] tabular-nums">
                <span>
                  {activeStream.seal} · {activeCadence.freq} · {measure.toUpperCase()}
                </span>
                <span style={{ color: "var(--zen-gold-ink)" }}>
                  {verticalIndex ? "INDEX:VERTICAL" : "INDEX:HORIZONTAL"} ·{" "}
                  {paperFiber ? "PAPER:GRAIN" : "PAPER:PLAIN"}
                </span>
              </div>
            </ZenLatticeFrame>
          </div>
        </div>

        <ZenInkDivider label={isZh ? "清欢器物 · 顺时而读" : "SEASONAL CURATION & QUIET READING"} />
      </div>
    </div>
  );
}
