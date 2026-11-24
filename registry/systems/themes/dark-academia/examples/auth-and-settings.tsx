import {
  AlertCircle,
  BookMarked,
  BookOpen,
  CalendarClock,
  Check,
  FileText,
  LampDesk,
  Library,
  Quote,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";
import {
  AcademiaBadge,
  AcademiaBrassToggle,
  AcademiaButton,
  AcademiaCrestMark,
  AcademiaField,
  AcademiaIcon,
  AcademiaLoadingBar,
  AcademiaOrnamentalRule,
  AcademiaRomanTabs,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type CitationFormat = "chicago" | "mla" | "bibtex";

interface ActiveLoan {
  id: string;
  callNumber: string;
  title: { zh: string; en: string };
  dueDate: string;
  renewed: boolean;
}

const INITIAL_LOANS: ActiveLoan[] = [
  {
    id: "loan-1",
    callNumber: "MS. 408.B",
    title: {
      zh: "星盘历算与黄道十二宫注疏（校注影印本）",
      en: "Treatise on the Brass Astrolabe (Annotated Facsimile)",
    },
    dueDate: "2026-12-08",
    renewed: false,
  },
  {
    id: "loan-2",
    callNumber: "MS. 219.F",
    title: { zh: "修道院抄本学与古典拉丁韵律考", en: "Monastic Scriptoria & Classical Prosody" },
    dueDate: "2026-12-14",
    renewed: false,
  },
];

export default function DarkAcademiaAuthAndSettings({
  locale = "zh",
}: {
  locale?: SettingsLocale;
}) {
  const isZh = locale === "zh";

  // Left Column: University Research Library Lending Account & Closed-Stack Borrowing Slip
  const [panelTab, setPanelTab] = React.useState<"account" | "borrow">("account");
  const [eduEmail, setEduEmail] = React.useState("e.vance@aurelian-inst.edu");
  const [borrowerCard, setBorrowerCard] = React.useState("LIB-2026-047");
  const [accountPin, setAccountPin] = React.useState("STACK-WEST-88");
  const [callNumber, setCallNumber] = React.useState("MS. 774.A");
  const [readingWing, setReadingWing] = React.useState<
    "west-vault" | "north-gallery" | "pine-rotunda"
  >("west-vault");

  const [errors, setErrors] = React.useState<{
    email?: string;
    card?: string;
    pin?: string;
    callNo?: string;
  }>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [statusNotice, setStatusNotice] = React.useState<string | null>(null);

  // Right Column: Active Loans & Marginalia Annotation Preferences
  const [loans, setLoans] = React.useState<ActiveLoan[]>(INITIAL_LOANS);
  const [citationFmt, setCitationFmt] = React.useState<CitationFormat>("chicago");
  const [autoExpandFootnotes, setAutoExpandFootnotes] = React.useState(true);
  const [saveMarginaliaDrafts, setSaveMarginaliaDrafts] = React.useState(true);
  const [romanIndices, setRomanIndices] = React.useState(true);
  const [dueReminders, setDueReminders] = React.useState(true);

  const WING_LABELS = {
    "west-vault": { zh: "西翼善本阅览席", en: "West Rare Reading Desk" },
    "north-gallery": { zh: "北廊语文学书库", en: "North Philology Stacks" },
    "pine-rotunda": { zh: "松木圆厅借阅台", en: "Pine Rotunda Lending Desk" },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    const emailTrim = eduEmail.trim();

    if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      nextErrors.email = isZh
        ? "请输入有效的大学或研究院邮箱（如 scholar@inst.edu）"
        : "Enter a valid university or institute email address";
    }

    if (panelTab === "account") {
      if (!/^LIB-\d{4}-\d{3}$/i.test(borrowerCard.trim())) {
        nextErrors.card = isZh
          ? "借书证号格式应为 LIB-YYYY-NNN（例如 LIB-2026-047）"
          : "Library card format must be LIB-YYYY-NNN (e.g. LIB-2026-047)";
      }
      if (accountPin.trim().length < 8) {
        nextErrors.pin = isZh
          ? "文献借阅账户口令不少于 8 位字符"
          : "Library account passphrase must be at least 8 characters";
      }
    } else if (!/^(MS\.|CODEX)\s*[A-Z0-9.]+$/i.test(callNumber.trim())) {
      nextErrors.callNo = isZh
        ? "索书号须以 MS. 或 CODEX 开头（例如 MS. 774.A）"
        : "Call number must start with MS. or CODEX (e.g. MS. 774.A)";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusNotice(null);
      return;
    }

    setSubmitting(true);
    setStatusNotice(null);
    window.setTimeout(() => {
      setSubmitting(false);
      if (panelTab === "account") {
        setStatusNotice(
          isZh
            ? `借阅账户 ${borrowerCard.toUpperCase()} 已登录，当前可用闭架借阅额度：${12 - loans.length} 册。`
            : `Borrower account ${borrowerCard.toUpperCase()} verified. Remaining stack allowance: ${12 - loans.length} volumes.`
        );
      } else {
        const cleanCode = callNumber.trim().toUpperCase();
        setLoans((prev) =>
          prev.some((l) => l.callNumber === cleanCode)
            ? prev
            : [
                {
                  id: `loan-${Date.now()}`,
                  callNumber: cleanCode,
                  title: {
                    zh: `闭架调卷文献 · ${cleanCode}`,
                    en: `Closed-Stack Folio · ${cleanCode}`,
                  },
                  dueDate: "2026-12-22",
                  renewed: false,
                },
                ...prev,
              ]
        );
        setStatusNotice(
          isZh
            ? `调卷单 ${cleanCode} 已派发至${WING_LABELS[readingWing].zh}，预计 15 分钟备妥取书。`
            : `Call slip ${cleanCode} dispatched to ${WING_LABELS[readingWing].en}; ready in ~15 minutes.`
        );
      }
    }, 520);
  };

  const handleRenew = (id: string) => {
    setLoans((prev) =>
      prev.map((loan) =>
        loan.id === id && !loan.renewed ? { ...loan, dueDate: "2026-12-28", renewed: true } : loan
      )
    );
  };

  const triggerErrorDemo = () => {
    setStatusNotice(null);
    setEduEmail("scholar-invalid");
    if (panelTab === "account") {
      setBorrowerCard("047");
      setAccountPin("1234");
      setErrors({
        email: isZh ? "邮箱格式无效：缺少 @ 与院校域名" : "Invalid institute email format",
        card: isZh ? "借书证号格式错误：应为 LIB-2026-047" : "Expected format LIB-YYYY-NNN",
        pin: isZh ? "口令过短（须至少 8 位字符）" : "Passphrase too short (min 8 chars)",
      });
    } else {
      setCallNumber("774");
      setErrors({
        email: isZh ? "邮箱格式无效：缺少 @ 与院校域名" : "Invalid institute email format",
        callNo: isZh
          ? "索书号缺少馆藏前缀（如 MS. 774.A）"
          : "Missing shelf prefix (e.g. MS. 774.A)",
      });
    }
  };

  const restoreValidDemo = () => {
    setEduEmail("e.vance@aurelian-inst.edu");
    setBorrowerCard("LIB-2026-047");
    setAccountPin("STACK-WEST-88");
    setCallNumber("MS. 774.A");
    setErrors({});
  };

  return (
    <div className="aca-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-10">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <AcademiaBadge tone="pine">
                <AcademiaIcon icon={Library} size="xs" />
                <span>{isZh ? "大学研究院图书馆 · 借阅部" : "INSTITUTE RESEARCH LIBRARY"}</span>
              </AcademiaBadge>
              <AcademiaBadge tone={statusNotice ? "oxblood" : "brass"}>
                <AcademiaIcon icon={statusNotice ? ShieldCheck : BookMarked} size="xs" />
                <span>
                  {isZh ? `在借 ${loans.length} / 12 册` : `ACTIVE LOANS ${loans.length} / 12`}
                </span>
              </AcademiaBadge>
            </div>
            <span className="aca-mono text-[11px] text-[var(--aca-ink-muted)]">
              AURELIAN INSTITUTE · LENDING &amp; MARGINALIA
            </span>
          </div>

          <h1 className="aca-serif text-3xl font-semibold text-[var(--aca-ink)] sm:text-4xl">
            {isZh
              ? "研究院文献借阅账户与注释批注偏好"
              : "Research Library Lending Account & Marginalia Preferences"}
          </h1>
          <AcademiaOrnamentalRule numeral="BIBLIOTHECA" className="mt-5" />
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column (6): Borrower Account Sign-In & Closed-Stack Borrowing Slip */}
          <section
            style={{
              borderColor: "var(--aca-rule-strong)",
              backgroundColor: "var(--aca-bg-elevated)",
              borderRadius: "var(--aca-radius-card)",
            }}
            className="min-w-0 border p-6 sm:p-7 lg:col-span-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                  {panelTab === "account"
                    ? isZh
                      ? "SECTIO I · 文献借阅账户"
                      : "SECTIO I · BORROWER ACCOUNT"
                    : isZh
                      ? "SECTIO I · 闭架书库调卷单"
                      : "SECTIO I · CLOSED-STACK CALL SLIP"}
                </span>
                <h2 className="aca-serif mt-1 text-2xl font-semibold text-[var(--aca-ink)]">
                  {panelTab === "account"
                    ? isZh
                      ? "研究员借阅账户登录"
                      : "Researcher Library Sign-In"
                    : isZh
                      ? "提报闭架孤本调阅单"
                      : "Submit Closed-Stack Request"}
                </h2>
              </div>
              <AcademiaCrestMark className="h-9 w-9 shrink-0 text-[var(--aca-brass-text)]" />
            </div>

            <div className="mb-5">
              <AcademiaRomanTabs
                value={panelTab}
                onChange={(next) => {
                  setPanelTab(next);
                  setErrors({});
                  setStatusNotice(null);
                }}
                options={[
                  { value: "account", roman: "I", label: isZh ? "借阅账户" : "Borrower Login" },
                  { value: "borrow", roman: "II", label: isZh ? "闭架调卷" : "Stack Call Slip" },
                ]}
              />
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <AcademiaField
                type="email"
                label={isZh ? "研究院学术邮箱" : "INSTITUTE EMAIL"}
                value={eduEmail}
                onChange={(e) => {
                  setEduEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  setStatusNotice(null);
                }}
                error={errors.email}
                placeholder="e.vance@aurelian-inst.edu"
              />

              {panelTab === "account" ? (
                <>
                  <AcademiaField
                    label={
                      isZh ? "图书馆借书证编号（LIB-YYYY-NNN）" : "BORROWER CARD ID (LIB-YYYY-NNN)"
                    }
                    value={borrowerCard}
                    onChange={(e) => {
                      setBorrowerCard(e.target.value);
                      if (errors.card) setErrors((prev) => ({ ...prev, card: undefined }));
                      setStatusNotice(null);
                    }}
                    error={errors.card}
                    className="aca-mono text-xs"
                  />
                  <AcademiaField
                    type="password"
                    label={
                      isZh ? "借阅系统账户口令（至少 8 位）" : "LENDING PASSPHRASE (MIN 8 CHARS)"
                    }
                    value={accountPin}
                    onChange={(e) => {
                      setAccountPin(e.target.value);
                      if (errors.pin) setErrors((prev) => ({ ...prev, pin: undefined }));
                      setStatusNotice(null);
                    }}
                    error={errors.pin}
                    helper={
                      isZh
                        ? "登录同步您的跨校区借书额度、待取调卷单与云端行间批注。"
                        : "Syncs your stack loan allowance, pending call slips, and marginalia drafts."
                    }
                  />
                </>
              ) : (
                <>
                  <AcademiaField
                    label={
                      isZh ? "文献索书号（如 MS. 774.A）" : "SHELF CALL NUMBER (E.G. MS. 774.A)"
                    }
                    value={callNumber}
                    onChange={(e) => {
                      setCallNumber(e.target.value);
                      if (errors.callNo) setErrors((prev) => ({ ...prev, callNo: undefined }));
                      setStatusNotice(null);
                    }}
                    error={errors.callNo}
                    className="aca-mono text-xs"
                  />
                  <div className="pt-1">
                    <div className="aca-smallcaps mb-2 text-[10px] text-[var(--aca-ink-muted)]">
                      {isZh ? "指定取书阅览区" : "PICKUP READING DESK"}
                    </div>
                    <AcademiaRomanTabs
                      value={readingWing}
                      onChange={setReadingWing}
                      options={[
                        {
                          value: "west-vault",
                          roman: "I",
                          label: isZh ? "西翼善本席" : "West Vault",
                        },
                        {
                          value: "north-gallery",
                          roman: "II",
                          label: isZh ? "北廊书库" : "North Stacks",
                        },
                        {
                          value: "pine-rotunda",
                          roman: "III",
                          label: isZh ? "松木圆厅" : "Pine Rotunda",
                        },
                      ]}
                    />
                  </div>
                </>
              )}

              {submitting ? (
                <AcademiaLoadingBar
                  label={
                    panelTab === "account"
                      ? isZh
                        ? "正在核验大学研究院借阅资格"
                        : "Checking institute borrower privileges"
                      : isZh
                        ? "正在向闭架库房派发调卷请求"
                        : "Dispatching call slip to closed stacks"
                  }
                />
              ) : null}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <AcademiaButton type="submit" variant="brass" loading={submitting}>
                  {!submitting ? (
                    <AcademiaIcon
                      icon={statusNotice ? Check : panelTab === "account" ? BookOpen : FileText}
                      size="xs"
                    />
                  ) : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "调档校验中..."
                        : "Verifying..."
                      : panelTab === "account"
                        ? isZh
                          ? "登录借阅与批注账户"
                          : "Sign In to Lending Desk"
                        : isZh
                          ? "提交闭架文献调卷单"
                          : "Dispatch Stack Call Slip"}
                  </span>
                </AcademiaButton>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                <button
                  type="button"
                  onClick={triggerErrorDemo}
                  className="inline-flex cursor-pointer items-center gap-1 text-[var(--aca-oxblood-text)] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aca-brass)]"
                >
                  <AcademiaIcon icon={AlertCircle} size="xs" />
                  {isZh ? "测试字段校验报错" : "Test validation alert"}
                </button>
                {Object.keys(errors).length > 0 ? (
                  <button
                    type="button"
                    onClick={restoreValidDemo}
                    className="cursor-pointer text-[var(--aca-brass-text)] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aca-brass)]"
                  >
                    {isZh ? "恢复有效样例" : "Restore valid input"}
                  </button>
                ) : null}
              </div>
            </form>

            {statusNotice ? (
              <div className="aca-pine-panel aca-folio-settle mt-5 rounded-[2px] border p-4 text-xs leading-relaxed">
                <div className="inline-flex items-start gap-2 font-medium">
                  <AcademiaIcon
                    icon={ShieldCheck}
                    size="xs"
                    className="mt-0.5 text-[var(--aca-brass-text)]"
                  />
                  <span>{statusNotice}</span>
                </div>
              </div>
            ) : null}
          </section>

          {/* Right Column (6): Active Stack Loans + Marginalia & Annotation Preferences */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            {/* Active Borrowed Volumes */}
            <section
              style={{
                borderColor: "var(--aca-brass)",
                backgroundColor: "var(--aca-bg-elevated)",
                borderRadius: "var(--aca-radius-card)",
              }}
              className="aca-folio-frame p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                    {isZh ? "SECTIO II · 当前在借典籍" : "SECTIO II · ACTIVE STACK LOANS"}
                  </span>
                  <h2 className="aca-serif mt-0.5 text-xl font-semibold text-[var(--aca-ink)]">
                    {isZh ? "在借书目与一键续借" : "Checked-Out Volumes & Renewals"}
                  </h2>
                </div>
                <AcademiaIcon
                  icon={CalendarClock}
                  size="md"
                  className="text-[var(--aca-brass-text)]"
                />
              </div>

              <div style={{ borderColor: "var(--aca-rule)" }} className="divide-y border-t">
                {loans.map((loan) => (
                  <div
                    key={loan.id}
                    style={{ borderColor: "var(--aca-rule-faint)" }}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="aca-mono text-[11px] font-semibold text-[var(--aca-oxblood-text)]">
                          {loan.callNumber}
                        </span>
                        <span className="aca-mono text-[10px] text-[var(--aca-ink-muted)]">
                          {isZh ? `应还：${loan.dueDate}` : `DUE: ${loan.dueDate}`}
                        </span>
                      </div>
                      <div className="aca-serif mt-0.5 truncate text-sm font-semibold text-[var(--aca-ink)]">
                        {loan.title[locale]}
                      </div>
                    </div>
                    <AcademiaButton
                      size="sm"
                      variant={loan.renewed ? "vellum" : "pine"}
                      disabled={loan.renewed}
                      onClick={() => handleRenew(loan.id)}
                    >
                      <AcademiaIcon icon={loan.renewed ? Check : RefreshCw} size="xs" />
                      <span>
                        {loan.renewed
                          ? isZh
                            ? "已续借 14 天"
                            : "Renewed +14d"
                          : isZh
                            ? "续借 14 天"
                            : "Renew +14d"}
                      </span>
                    </AcademiaButton>
                  </div>
                ))}
              </div>
            </section>

            {/* Marginalia & Citation Preferences */}
            <section
              style={{
                borderColor: "var(--aca-rule-strong)",
                backgroundColor: "var(--aca-bg-surface)",
                borderRadius: "var(--aca-radius-card)",
              }}
              className="border p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                    {isZh
                      ? "SECTIO III · 注释与批注偏好"
                      : "SECTIO III · MARGINALIA & CITATION PREFS"}
                  </span>
                  <h2 className="aca-serif mt-1 text-xl font-semibold text-[var(--aca-ink)]">
                    {isZh ? "引文格式、边注与借期提醒" : "Citation Style, Footnotes & Alerts"}
                  </h2>
                </div>
                <AcademiaIcon icon={LampDesk} size="md" className="text-[var(--aca-brass-text)]" />
              </div>

              {/* Citation Export Format */}
              <div className="mb-4 space-y-2">
                <div className="aca-smallcaps flex items-center gap-1.5 text-[10px] text-[var(--aca-ink-muted)]">
                  <AcademiaIcon icon={Quote} size="xs" />
                  <span>{isZh ? "默认文献引注导出格式" : "DEFAULT CITATION EXPORT FORMAT"}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "chicago", label: "Chicago 17th" },
                      { id: "mla", label: "MLA 9th" },
                      { id: "bibtex", label: "BibTeX" },
                    ] as const
                  ).map((fmt) => (
                    <AcademiaButton
                      key={fmt.id}
                      size="sm"
                      variant={citationFmt === fmt.id ? "brass" : "vellum"}
                      onClick={() => setCitationFmt(fmt.id)}
                    >
                      {fmt.label}
                    </AcademiaButton>
                  ))}
                </div>
              </div>

              <div style={{ borderColor: "var(--aca-rule)" }} className="divide-y border-t">
                {[
                  {
                    title: isZh ? "阅读手稿时默认展开侧边脚注" : "Auto-Expand Margin Footnotes",
                    desc: isZh
                      ? "在正文右侧同步展示拉丁引注与异文校勘条。"
                      : "Keep scholarly margin citations visible alongside treatise prose.",
                    checked: autoExpandFootnotes,
                    onChange: setAutoExpandFootnotes,
                  },
                  {
                    title: isZh ? "自动同步私人行间批注草稿" : "Sync Private Marginalia Drafts",
                    desc: isZh
                      ? "将手稿页边笔记实时保存至研究员个人书斋档案。"
                      : "Automatically preserve personal margin notes across study sessions.",
                    checked: saveMarginaliaDrafts,
                    onChange: setSaveMarginaliaDrafts,
                  },
                  {
                    title: isZh ? "目录与章节保留罗马数字卷次" : "Roman Numeral Volume Indexing",
                    desc: isZh
                      ? "在索引卡抽屉与长篇论著章目前采用 I · II · III 编号。"
                      : "Prefix card-catalog drawers and treatise sections with Roman numerals.",
                    checked: romanIndices,
                    onChange: setRomanIndices,
                  },
                  {
                    title: isZh ? "还书到期前 3 天学术邮箱提醒" : "3-Day Return Due Email Notice",
                    desc: isZh
                      ? "在闭架借阅临近归还期时发送续借直达链接。"
                      : "Send a one-click renewal notice three days before stack volumes are due.",
                    checked: dueReminders,
                    onChange: setDueReminders,
                  },
                ].map((pref) => (
                  <div
                    key={pref.title}
                    style={{ borderColor: "var(--aca-rule-faint)" }}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[var(--aca-ink)]">{pref.title}</div>
                      <div className="mt-0.5 text-xs text-[var(--aca-ink-muted)]">{pref.desc}</div>
                    </div>
                    <AcademiaBrassToggle
                      checked={pref.checked}
                      onChange={pref.onChange}
                      ariaLabel={pref.title}
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
