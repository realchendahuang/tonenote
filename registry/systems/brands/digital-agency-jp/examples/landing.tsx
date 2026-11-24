import {
  ArrowRight,
  Baby,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Globe,
  Home,
  MapPin,
  Phone,
  ReceiptText,
  Search,
  ShieldAlert,
} from "lucide-react";
import * as React from "react";
import {
  CivicDeskMark,
  DjpBanner,
  DjpBreadcrumb,
  DjpButton,
  DjpCard,
  DjpDisclosure,
  DjpEmergencyBanner,
  DjpIcon,
  DjpTag,
} from "../primitives";

interface ServiceItem {
  id: string;
  category: "certificate" | "moving" | "family" | "tax" | "safety" | "card";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  jpSub: string;
  desc: { zh: string; en: string };
  processingTime: { zh: string; en: string };
  channel: { zh: string; en: string };
  fee: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "residency",
    category: "certificate",
    icon: FileText,
    title: { zh: "住民票电子副本（居民登记证明）", en: "Resident Registration Certificate" },
    jpSub: "住民票の写し",
    desc: {
      zh: "通过我的编号卡（My Number）在线核验身份，即时签发带防伪电子印章的住民票副本，适用于入学、租房及银行手续。",
      en: "Verify your Digital Citizen Card online to issue a sealed resident registration certificate for schooling, housing, or banking.",
    },
    processingTime: { zh: "即时签发（约 3 分钟）", en: "Instant (~3 min)" },
    channel: { zh: "在线 PDF / 便利店终端", en: "Online PDF / Kiosk" },
    fee: "¥300",
  },
  {
    id: "relocation",
    category: "moving",
    icon: Home,
    title: { zh: "跨区迁出与迁入一站式申报", en: "Moving & Address Relocation Filing" },
    jpSub: "転出届・転入予約",
    desc: {
      zh: "搬家时无需前往原区役所排队，在线提交迁出申报并直接预约未来市新辖区窗口的迁入受理时段。",
      en: "Submit your move-out notice online without visiting your previous ward office and reserve a move-in appointment at your new district.",
    },
    processingTime: { zh: "1–2 个工作日", en: "1–2 business days" },
    channel: { zh: "在线提交 + 窗口确认", en: "Online + Ward Desk" },
    fee: "¥0",
  },
  {
    id: "childcare",
    category: "family",
    icon: Baby,
    title: { zh: "儿童补贴与保育园入园申请", en: "Childcare Allowance & Nursery Filing" },
    jpSub: "児童手当・保育所申請",
    desc: {
      zh: "新生儿出生登记后一站式申领儿童医疗补助、保育园入园评估与月度育儿津贴，支持上传在职证明。",
      en: "Apply for pediatric medical support, municipal nursery enrollment, and monthly family allowances in one guided application.",
    },
    processingTime: { zh: "5 个工作日", en: "5 business days" },
    channel: { zh: "全流程在线受理", en: "100% Online Filing" },
    fee: "¥0",
  },
  {
    id: "tax-cert",
    category: "tax",
    icon: ReceiptText,
    title: { zh: "住民税课税 / 纳税证明签发", en: "Municipal Tax & Income Certificate" },
    jpSub: "課税・納税証明書",
    desc: {
      zh: "查询近 3 个财政年度的个人住民税明细，并直接导出可用于住房贷款审核、奖学金或签证续签的电子证明。",
      en: "Retrieve municipal tax records for the past 3 fiscal years and export signed PDFs for mortgages, scholarships, or visa renewals.",
    },
    processingTime: { zh: "即时签发", en: "Instant issue" },
    channel: { zh: "在线 PDF / 邮寄", en: "Online PDF / Mail" },
    fee: "¥200",
  },
  {
    id: "disaster",
    category: "safety",
    icon: ShieldAlert,
    title: { zh: "防灾避难所与家庭安全联络登记", en: "Disaster Shelter & Household Alerts" },
    jpSub: "防災避難所・安否登録",
    desc: {
      zh: "绑定居住片区与需要优先协助的家庭成员，接收多语种地震/台风预警并查询附近避难所的实时空位与无障碍设施。",
      en: "Register household members for multilingual earthquake and typhoon bulletins and inspect real-time accessible shelter capacity.",
    },
    processingTime: { zh: "实时生效", en: "Active immediately" },
    channel: { zh: "短信 / 邮件 / 语音播报", en: "SMS / Email / Voice" },
    fee: "¥0",
  },
  {
    id: "mynumber-card",
    category: "card",
    icon: CreditCard,
    title: { zh: "数字市民卡电子证书更新预约", en: "Digital Citizen Card Certificate Renewal" },
    jpSub: "電子証明書の更新",
    desc: {
      zh: "当电子签名或用户验证证书临近 5 年有效期时，在线核对通知书并预约各区市民中心快速更新窗口。",
      en: "Check expiration notices for your 5-year digital signature certificate and book an express renewal slot at your local ward office.",
    },
    processingTime: { zh: "当日窗口 15 分钟", en: "15 min at desk" },
    channel: { zh: "在线预约 + 区役所办理", en: "Online Booking" },
    fee: "¥0",
  },
];

const WARD_STATUS = [
  {
    id: "central",
    ward: { zh: "中央区役所本厅", en: "Central Ward Hall" },
    jp: "中央区役所",
    wait: { zh: "约 8 分钟（3 人等候）", en: "~8 min (3 waiting)" },
    shelter: { zh: "平常运用 · 14 处指定避难所就绪", en: "Normal · 14 shelters ready" },
    statusTone: "success" as const,
  },
  {
    id: "minato",
    ward: { zh: "港区海滨政务支所", en: "Minato Harbor Branch" },
    jp: "港区支所",
    wait: { zh: "约 14 分钟（7 人等候）", en: "~14 min (7 waiting)" },
    shelter: { zh: "平常运用 · 9 处海啸高地避难所就绪", en: "Normal · 9 tsunami shelters ready" },
    statusTone: "info" as const,
  },
  {
    id: "aoba",
    ward: { zh: "青叶区市民服务中心", en: "Aoba Citizen Center" },
    jp: "青葉区センター",
    wait: { zh: "约 5 分钟（1 人等候）", en: "~5 min (1 waiting)" },
    shelter: { zh: "平常运用 · 11 处福祉避难所就绪", en: "Normal · 11 welfare shelters ready" },
    statusTone: "success" as const,
  },
];

const MUNICIPAL_NOTICES = [
  {
    date: "2026-04-19",
    tag: { zh: "手续", en: "Filing" },
    tone: "info" as const,
    title: {
      zh: "令和 8 年度住民票与税证明全天候便利店打印费用减免 ¥100",
      en: "FY2026 convenience-store printing fee reduced by ¥100 for resident & tax certificates",
    },
  },
  {
    date: "2026-04-17",
    tag: { zh: "防灾", en: "Safety" },
    tone: "warning" as const,
    title: {
      zh: "4 月 25 日（周六）10:00 未来市全区地震避难所通信演练公告",
      en: "Citywide earthquake shelter communication drill scheduled for Saturday, April 25 at 10:00 JST",
    },
  },
  {
    date: "2026-04-12",
    tag: { zh: "育儿", en: "Family" },
    tone: "success" as const,
    title: {
      zh: "2026 年秋季公立保育园入园一次募集在线受理日程公布",
      en: "Autumn 2026 municipal nursery first-round online enrollment schedule published",
    },
  },
];

/**
 * Vector civic spot graphic representing digital municipal procedures
 * (citizen card, electronic verification seal, and shelter map marker).
 */
function MiraiCivicSpotSvg() {
  return (
    <svg viewBox="0 0 260 154" fill="none" className="h-auto w-full" aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="258"
        height="152"
        rx="10"
        fill="var(--djp-bg-card)"
        stroke="var(--djp-border)"
        strokeWidth="1.5"
      />
      {/* Top municipal header strip */}
      <rect x="1" y="1" width="258" height="26" rx="10" fill="var(--djp-blue-soft)" />
      <rect x="1" y="16" width="258" height="11" fill="var(--djp-blue-soft)" />
      <circle cx="18" cy="14" r="4.5" fill="var(--djp-blue)" />
      <rect x="30" y="11" width="76" height="6" rx="3" fill="var(--djp-blue)" fillOpacity="0.85" />
      <rect x="206" y="10" width="38" height="8" rx="3" fill="var(--djp-focus-yellow)" />

      {/* Left: Digital Citizen Card illustration */}
      <rect
        x="16"
        y="40"
        width="124"
        height="76"
        rx="7"
        fill="var(--djp-bg-subtle)"
        stroke="var(--djp-border-strong)"
        strokeWidth="1.25"
      />
      <rect
        x="25"
        y="50"
        width="28"
        height="32"
        rx="4"
        fill="var(--djp-blue-soft)"
        stroke="var(--djp-blue)"
        strokeWidth="1.2"
      />
      <circle cx="39" cy="61" r="5" fill="var(--djp-blue)" />
      <path
        d="M31 76 C31 71 47 71 47 76"
        stroke="var(--djp-blue)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect x="61" y="52" width="66" height="6" rx="2.5" fill="var(--djp-ink)" fillOpacity="0.85" />
      <rect
        x="61"
        y="64"
        width="48"
        height="5"
        rx="2"
        fill="var(--djp-ink-muted)"
        fillOpacity="0.65"
      />
      <rect
        x="61"
        y="74"
        width="58"
        height="5"
        rx="2"
        fill="var(--djp-ink-muted)"
        fillOpacity="0.45"
      />
      {/* Gold IC chip */}
      <rect
        x="25"
        y="92"
        width="20"
        height="14"
        rx="2.5"
        fill="var(--djp-focus-yellow)"
        stroke="var(--djp-focus-black)"
        strokeWidth="1.2"
      />
      <line x1="35" y1="92" x2="35" y2="106" stroke="var(--djp-focus-black)" strokeWidth="0.9" />
      <line x1="25" y1="99" x2="45" y2="99" stroke="var(--djp-focus-black)" strokeWidth="0.9" />
      <rect x="53" y="96" width="74" height="6" rx="2" fill="var(--djp-blue)" fillOpacity="0.22" />

      {/* Right: Sealed Certificate + Ward Shelter Pin */}
      <rect
        x="152"
        y="40"
        width="92"
        height="48"
        rx="7"
        fill="var(--djp-bg-card)"
        stroke="var(--djp-blue)"
        strokeWidth="1.5"
      />
      <rect x="162" y="50" width="44" height="5" rx="2" fill="var(--djp-ink)" fillOpacity="0.8" />
      <rect
        x="162"
        y="60"
        width="36"
        height="4.5"
        rx="2"
        fill="var(--djp-ink-muted)"
        fillOpacity="0.55"
      />
      <rect
        x="162"
        y="70"
        width="28"
        height="4.5"
        rx="2"
        fill="var(--djp-ink-muted)"
        fillOpacity="0.4"
      />
      <circle
        cx="224"
        cy="64"
        r="11"
        fill="var(--djp-success-soft)"
        stroke="var(--djp-success)"
        strokeWidth="1.5"
      />
      <path
        d="M219 64 L222.5 67.5 L229.5 60.5"
        stroke="var(--djp-success)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bottom status bar inside SVG */}
      <rect x="152" y="96" width="92" height="20" rx="5" fill="var(--djp-blue)" />
      <rect x="166" y="103" width="64" height="6" rx="2.5" fill="var(--djp-ink-on-blue)" />

      {/* Ground divider + step indicator dots */}
      <line x1="16" y1="132" x2="244" y2="132" stroke="var(--djp-border-subtle)" strokeWidth="1" />
      <circle cx="24" cy="142" r="3" fill="var(--djp-success)" />
      <rect
        x="33"
        y="139.5"
        width="62"
        height="5"
        rx="2"
        fill="var(--djp-ink-muted)"
        fillOpacity="0.55"
      />
      <rect
        x="184"
        y="139.5"
        width="60"
        height="5"
        rx="2"
        fill="var(--djp-blue)"
        fillOpacity="0.55"
      />
    </svg>
  );
}

export default function DigitalAgencyJpLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [activeNav, setActiveNav] = React.useState<
    "services" | "mynumber" | "disaster" | "notices"
  >("services");
  const [selectedServiceId, setSelectedServiceId] = React.useState<string>("residency");
  const [noticeDismissed, setNoticeDismissed] = React.useState(false);
  const [largeText, setLargeText] = React.useState(false);

  const normalized = query.trim().toLowerCase();
  const filteredServices = SERVICES.filter((svc) => {
    if (!normalized) return true;
    return (
      svc.title.zh.toLowerCase().includes(normalized) ||
      svc.title.en.toLowerCase().includes(normalized) ||
      svc.jpSub.toLowerCase().includes(normalized) ||
      svc.desc.zh.toLowerCase().includes(normalized) ||
      svc.desc.en.toLowerCase().includes(normalized)
    );
  });

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];

  const quickKeywords = isZh
    ? ["住民票", "迁入", "育儿", "住民税", "防灾", "电子证书"]
    : ["Resident", "Moving", "Childcare", "Tax", "Disaster", "Renewal"];

  const navItems = [
    { id: "services" as const, zh: "手续与申办", en: "Procedures" },
    { id: "mynumber" as const, zh: "数字市民卡", en: "Digital ID" },
    { id: "disaster" as const, zh: "防灾与避难所", en: "Disaster Safety" },
    { id: "notices" as const, zh: "市政公告", en: "Official Notices" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--djp-bg-canvas)",
        color: "var(--djp-ink)",
        fontFamily: "var(--djp-font-sans)",
      }}
      className={`djp-body min-h-full w-full overflow-x-hidden ${largeText ? "text-[16px]" : ""}`}
    >
      {/* Top Municipal Utility Strip */}
      <div
        style={{
          backgroundColor: "var(--djp-bg-subtle)",
          borderColor: "var(--djp-border)",
        }}
        className="border-b px-4 py-2 sm:px-6 lg:px-10"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-semibold text-[var(--djp-ink-secondary)]">
            <DjpIcon icon={Building2} size="xs" className="text-[var(--djp-blue)]" />
            <span>
              {isZh
                ? "mirai-city.lg.example · 未来市デジタル窓口（未来市官方在线行政门户）"
                : "mirai-city.lg.example · Official Mirai Municipal Digital Portal"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 font-medium text-[var(--djp-ink-muted)]">
              <DjpIcon icon={Globe} size="xs" />
              <span>日本語 / 中文 / EN</span>
            </span>
            <span style={{ color: "var(--djp-border-strong)" }} aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setLargeText((v) => !v)}
              style={{
                backgroundColor: largeText ? "var(--djp-blue)" : "var(--djp-bg-card)",
                color: largeText ? "var(--djp-ink-on-blue)" : "var(--djp-ink)",
                borderColor: largeText ? "var(--djp-blue)" : "var(--djp-border-strong)",
                borderRadius: "var(--djp-radius-sm)",
              }}
              className="djp-focus cursor-pointer border px-2 py-0.5 text-[11px] font-bold"
            >
              {largeText
                ? isZh
                  ? "字号：大字"
                  : "Text: Large"
                : isZh
                  ? "字号：标准"
                  : "Text: Standard"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Municipal Header & Primary <nav> */}
      <header
        style={{
          backgroundColor: "var(--djp-bg-card)",
          borderColor: "var(--djp-border)",
        }}
        className="border-b px-4 py-3.5 sm:px-6 lg:px-10"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <CivicDeskMark className="h-9 w-9" />
              <div className="min-w-0">
                <div className="text-base leading-tight font-extrabold tracking-[-0.01em]">
                  {isZh ? "未来市デジタル窓口" : "Mirai Municipal Digital Desk"}
                </div>
                <div style={{ color: "var(--djp-ink-muted)" }} className="text-xs">
                  {isZh
                    ? "未来市在线政务大厅 · 住民手续与防灾服务"
                    : "未来市デジタル窓口 · Citizen Procedures & Safety"}
                </div>
              </div>
            </div>
          </div>

          <nav
            aria-label={isZh ? "主导航" : "Primary navigation"}
            className="flex flex-wrap items-center gap-1"
          >
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  aria-current={active ? "page" : undefined}
                  style={{
                    backgroundColor: active ? "var(--djp-blue-soft)" : "transparent",
                    color: active ? "var(--djp-blue)" : "var(--djp-ink)",
                    borderColor: active ? "var(--djp-blue)" : "transparent",
                    borderRadius: "var(--djp-radius-sm)",
                  }}
                  className="djp-focus cursor-pointer border-b-2 px-3 py-2 text-xs font-bold hover:bg-[var(--djp-bg-hover)] sm:text-sm"
                >
                  {isZh ? item.zh : item.en}
                </button>
              );
            })}
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <DjpButton variant="secondary" size="sm">
              {isZh ? "查询办件进度" : "Track Filing"}
            </DjpButton>
            <DjpButton variant="primary" size="sm">
              <span>{isZh ? "市民卡登录" : "Citizen Sign In"}</span>
              <DjpIcon icon={ArrowRight} size="xs" />
            </DjpButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-7 px-4 py-6 sm:px-6 lg:px-10">
        {/* Official Breadcrumb Trail */}
        <DjpBreadcrumb
          ariaLabel={isZh ? "当前位置" : "Breadcrumb"}
          items={[
            { label: isZh ? "未来市首页" : "Mirai Home" },
            { label: isZh ? "在线行政大厅" : "Digital Services" },
            {
              label:
                navItems.find((n) => n.id === activeNav)?.[locale] ??
                (isZh ? "手续与申办" : "Procedures"),
            },
          ]}
        />

        {/* Official Municipal Emergency / Disaster Drill Banner */}
        <DjpEmergencyBanner
          badge={isZh ? "防灾安全通知" : "DISASTER PREPAREDNESS"}
          timestamp="2026-04-19 09:00 JST · 告示第42号"
          title={
            isZh
              ? "未来市全区 34 处指定避难所平常运用中 · 4 月 25 日将开展通信演练"
              : "All 34 Mirai Municipal Shelters Operating Normally · Citywide Drill April 25"
          }
          action={
            <DjpButton
              variant="secondary"
              size="sm"
              onClick={() => setQuery(isZh ? "防灾" : "Disaster")}
            >
              <DjpIcon icon={MapPin} size="xs" />
              <span>{isZh ? "查看避难所登记" : "Shelter Registry"}</span>
            </DjpButton>
          }
        >
          {isZh
            ? "各区公民馆与中小学避难所的应急电源及无障碍坡道已完成春季点检。您可提前在线登记家庭紧急联络人与支援需求。"
            : "Spring inspections of emergency generators and step-free entrances across all 34 ward shelters are complete. Register household emergency contacts online."}
        </DjpEmergencyBanner>

        {/* Dismissible Service Announcement Banner */}
        {!noticeDismissed ? (
          <DjpBanner
            tone="info"
            title={
              isZh
                ? "住民票与课税证明 24 小时在线签发已全面开放"
                : "24/7 Online Resident & Municipal Tax Certificate Issuance Open"
            }
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <p className="min-w-0">
                {isZh
                  ? "使用智能手机 NFC 感应数字市民卡或已绑定通行密钥即可直接申领，手续费较区役所窗口减免 ¥100。"
                  : "Verify with smartphone NFC or a registered Passkey to request official certificates anytime and save ¥100 over counter issuance."}
              </p>
              <DjpButton
                variant="tertiary"
                size="sm"
                onClick={() => setNoticeDismissed(true)}
                className="self-start sm:self-center"
              >
                {isZh ? "关闭提示" : "Dismiss"}
              </DjpButton>
            </div>
          </DjpBanner>
        ) : null}

        {/* Hero & Portal Search Section */}
        <section
          style={{
            backgroundColor: "var(--djp-bg-subtle)",
            borderColor: "var(--djp-border)",
            borderRadius: "var(--djp-radius-lg)",
          }}
          className="border p-5 sm:p-8"
        >
          <div className="grid gap-7 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <DjpTag tone="info">
                  {isZh ? "未来市在线政务一网通办" : "Mirai Municipal One-Stop Portal"}
                </DjpTag>
                <span
                  style={{ color: "var(--djp-ink-muted)", fontFamily: "var(--djp-font-mono)" }}
                  className="djp-tabular text-xs font-semibold"
                >
                  24H / 365D
                </span>
              </div>
              <h1
                style={{ lineHeight: "var(--djp-leading-heading)", color: "var(--djp-ink)" }}
                className="text-2xl font-extrabold tracking-[-0.02em] sm:text-4xl"
              >
                {isZh
                  ? "无需往返区役所窗口，一步查清、在线办妥日常居民手续。"
                  : "Complete everyday municipal procedures online with clear upfront guidance."}
              </h1>
              <p style={{ color: "var(--djp-ink-secondary)" }} className="text-sm sm:text-base">
                {isZh
                  ? "涵盖住民票副本、跨区搬迁登记、儿童补贴申领、住民税证明与防灾避难所查询。每项手续均提前标明所需材料、办理时长与费用。"
                  : "Access resident certificates, address relocation, childcare allowances, municipal tax records, and disaster shelter directories—with fees and processing times shown upfront."}
              </p>

              {/* Portal Search Input */}
              <div className="space-y-2.5 pt-1">
                <label htmlFor="djp-portal-search" className="block text-xs font-bold">
                  {isZh
                    ? "按手续名称、生活事件或关键词检索"
                    : "Search procedures, certificates, or life events"}
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="relative min-w-0 flex-1">
                    <Search
                      size={16}
                      strokeWidth={2}
                      style={{ color: "var(--djp-ink-muted)" }}
                      className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="djp-portal-search"
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={
                        isZh
                          ? "例：住民票、搬家迁入、儿童补贴、住民税…"
                          : "e.g. Resident certificate, moving, childcare, tax…"
                      }
                      style={{
                        backgroundColor: "var(--djp-bg-card)",
                        borderColor: "var(--djp-border-strong)",
                        borderRadius: "var(--djp-radius-md)",
                        color: "var(--djp-ink)",
                      }}
                      className="djp-focus min-h-[46px] w-full border pr-3.5 pl-10 text-sm font-medium outline-none"
                    />
                  </div>
                  {query ? (
                    <DjpButton variant="secondary" onClick={() => setQuery("")}>
                      {isZh ? "清除条件" : "Clear"}
                    </DjpButton>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span style={{ color: "var(--djp-ink-muted)" }} className="text-xs font-semibold">
                    {isZh ? "高频检索：" : "Frequent searches:"}
                  </span>
                  {quickKeywords.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setQuery(kw)}
                      style={{
                        backgroundColor: "var(--djp-bg-card)",
                        borderColor: "var(--djp-border)",
                        color: "var(--djp-link)",
                        borderRadius: "var(--djp-radius-sm)",
                      }}
                      className="djp-focus cursor-pointer border px-2.5 py-1 text-xs font-bold underline-offset-2 hover:underline"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Spot Vector Graphic + Selected Procedure Summary Card */}
            <DjpCard elevated className="space-y-4 p-5 lg:col-span-5">
              <MiraiCivicSpotSvg />

              <div className="flex items-center justify-between gap-2">
                <DjpTag tone="success">{isZh ? "选定手续要点" : "Selected Procedure"}</DjpTag>
                <span
                  style={{ fontFamily: "var(--djp-font-mono)", color: "var(--djp-blue)" }}
                  className="djp-tabular text-xs font-extrabold"
                >
                  {selectedService.fee}
                </span>
              </div>

              <div className="space-y-1">
                <h2 className="text-base leading-snug font-extrabold">
                  {selectedService.title[locale]}
                </h2>
                <p style={{ color: "var(--djp-ink-secondary)" }} className="text-xs">
                  {selectedService.desc[locale]}
                </p>
              </div>

              <div
                style={{
                  backgroundColor: "var(--djp-bg-subtle)",
                  borderRadius: "var(--djp-radius-md)",
                }}
                className="djp-tabular space-y-1.5 p-3 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span style={{ color: "var(--djp-ink-muted)" }}>
                    {isZh ? "预计办理时长" : "Processing time"}
                  </span>
                  <span className="font-bold">{selectedService.processingTime[locale]}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span style={{ color: "var(--djp-ink-muted)" }}>
                    {isZh ? "交付与受理渠道" : "Delivery channel"}
                  </span>
                  <span
                    style={{ color: "var(--djp-success-ink)" }}
                    className="inline-flex items-center gap-1 font-bold"
                  >
                    <DjpIcon icon={CheckCircle2} size="xs" />
                    <span>{selectedService.channel[locale]}</span>
                  </span>
                </div>
              </div>

              <DjpButton variant="primary" className="w-full">
                <span>{isZh ? "开始在线申办此手续" : "Start Online Application"}</span>
                <DjpIcon icon={ArrowRight} size="xs" />
              </DjpButton>
            </DjpCard>
          </div>
        </section>

        {/* Structured Life-Event Service Directory */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl font-extrabold">
                {isZh ? "按生活场景办理居民手续" : "Resident Services by Life Event"}
              </h2>
              <p style={{ color: "var(--djp-ink-secondary)" }} className="text-sm">
                {isZh
                  ? "选择下方任意业务卡片即可在上方查看所需材料、费用与预计办结时间。"
                  : "Select any municipal service below to inspect fees, delivery channels, and expected turnaround."}
              </p>
            </div>
            <span
              style={{ color: "var(--djp-ink-muted)" }}
              className="djp-tabular text-xs font-bold"
            >
              {isZh
                ? `共显示 ${filteredServices.length} / ${SERVICES.length} 项服务`
                : `Showing ${filteredServices.length} of ${SERVICES.length} services`}
            </span>
          </div>

          {filteredServices.length === 0 ? (
            <DjpCard subtle className="space-y-3 p-6 text-center">
              <p className="text-sm font-bold">
                {isZh
                  ? `未找到与「${query}」匹配的居民手续。`
                  : `No resident services matched "${query}".`}
              </p>
              <p style={{ color: "var(--djp-ink-secondary)" }} className="text-xs">
                {isZh
                  ? "建议尝试简短关键词（如「住民票」「搬家」「税」「防灾」），或恢复全部服务目录。"
                  : "Try shorter keywords such as resident, moving, tax, or disaster, or restore the complete catalog."}
              </p>
              <div className="pt-1">
                <DjpButton variant="secondary" size="sm" onClick={() => setQuery("")}>
                  {isZh ? "恢复全部服务目录" : "Show All Services"}
                </DjpButton>
              </div>
            </DjpCard>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((svc) => {
                const isSelected = svc.id === selectedService.id;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setSelectedServiceId(svc.id)}
                    style={{
                      backgroundColor: isSelected ? "var(--djp-blue-soft)" : "var(--djp-bg-card)",
                      borderColor: isSelected ? "var(--djp-blue)" : "var(--djp-border)",
                      borderRadius: "var(--djp-radius-lg)",
                    }}
                    className="djp-focus flex min-w-0 cursor-pointer flex-col justify-between gap-4 border-2 p-5 text-left"
                  >
                    <div className="min-w-0 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{
                            backgroundColor: isSelected
                              ? "var(--djp-blue)"
                              : "var(--djp-bg-subtle)",
                            color: isSelected ? "var(--djp-ink-on-blue)" : "var(--djp-blue)",
                            borderRadius: "var(--djp-radius-md)",
                          }}
                          className="inline-flex h-10 w-10 items-center justify-center"
                        >
                          <DjpIcon icon={svc.icon} size="md" />
                        </span>
                        <div className="text-right">
                          <span
                            style={{
                              fontFamily: "var(--djp-font-mono)",
                              color: "var(--djp-ink)",
                            }}
                            className="djp-tabular block text-xs font-extrabold"
                          >
                            {svc.fee}
                          </span>
                          <span
                            style={{ color: "var(--djp-ink-muted)" }}
                            className="block text-[11px] font-medium"
                          >
                            {svc.jpSub}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-base leading-snug font-extrabold">
                          {svc.title[locale]}
                        </h3>
                        <p
                          style={{ color: "var(--djp-ink-secondary)" }}
                          className="text-xs sm:text-sm"
                        >
                          {svc.desc[locale]}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{ borderColor: "var(--djp-border-subtle)" }}
                      className="flex items-center justify-between gap-2 border-t pt-3 text-xs font-bold"
                    >
                      <span style={{ color: "var(--djp-ink-muted)" }}>
                        {svc.processingTime[locale]}
                      </span>
                      <span
                        style={{ color: "var(--djp-link)" }}
                        className="inline-flex items-center gap-1"
                      >
                        <span>{isZh ? "查看办理要点" : "View guide"}</span>
                        <DjpIcon icon={ArrowRight} size="xs" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Ward Counter Congestion, Shelter Readiness & Official Bulletins */}
        <section className="grid gap-5 lg:grid-cols-12">
          {/* Left: Ward Desk & Disaster Shelter Status */}
          <DjpCard subtle className="space-y-4 p-5 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <DjpIcon icon={MapPin} size="md" className="text-[var(--djp-blue)]" />
                <h2 className="text-base font-extrabold">
                  {isZh ? "各区役所窗口与避难所实况" : "Ward Counter & Shelter Status"}
                </h2>
              </div>
              <span
                style={{ color: "var(--djp-ink-muted)", fontFamily: "var(--djp-font-mono)" }}
                className="djp-tabular text-[11px] font-semibold"
              >
                10:15 JST
              </span>
            </div>

            <div className="space-y-2.5">
              {WARD_STATUS.map((w) => (
                <div
                  key={w.id}
                  style={{
                    backgroundColor: "var(--djp-bg-card)",
                    borderColor: "var(--djp-border)",
                    borderRadius: "var(--djp-radius-md)",
                  }}
                  className="space-y-1.5 border p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-extrabold">{w.ward[locale]}</span>
                    <DjpTag tone={w.statusTone}>{w.jp}</DjpTag>
                  </div>
                  <div
                    style={{ color: "var(--djp-ink-secondary)" }}
                    className="djp-tabular flex items-center gap-1.5 text-xs font-medium"
                  >
                    <DjpIcon icon={Clock} size="xs" className="text-[var(--djp-blue)]" />
                    <span>{w.wait[locale]}</span>
                  </div>
                  <div style={{ color: "var(--djp-ink-muted)" }} className="text-xs">
                    {w.shelter[locale]}
                  </div>
                </div>
              ))}
            </div>
          </DjpCard>

          {/* Right: Official Municipal Notices + FAQ Disclosures */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <DjpCard className="space-y-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <DjpIcon icon={CalendarDays} size="md" className="text-[var(--djp-blue)]" />
                  <h2 className="text-base font-extrabold">
                    {isZh ? "未来市官方公告（お知らせ）" : "Official Municipal Notices"}
                  </h2>
                </div>
                <a
                  href="#all-notices"
                  onClick={(e) => e.preventDefault()}
                  style={{ color: "var(--djp-link)" }}
                  className="djp-focus rounded-[4px] px-1 text-xs font-bold underline underline-offset-2"
                >
                  {isZh ? "查看全部公告" : "All notices"}
                </a>
              </div>

              <ul className="divide-y divide-[var(--djp-border-subtle)]">
                {MUNICIPAL_NOTICES.map((item) => (
                  <li
                    key={item.date}
                    className="flex flex-col gap-1.5 py-3 first:pt-1 last:pb-0 sm:flex-row sm:items-baseline sm:gap-3"
                  >
                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        style={{
                          fontFamily: "var(--djp-font-mono)",
                          color: "var(--djp-ink-muted)",
                        }}
                        className="djp-tabular text-xs font-semibold"
                      >
                        {item.date}
                      </span>
                      <DjpTag tone={item.tone}>{item.tag[locale]}</DjpTag>
                    </div>
                    <a
                      href={`#notice-${item.date}`}
                      onClick={(e) => e.preventDefault()}
                      style={{ color: "var(--djp-ink)" }}
                      className="djp-focus min-w-0 rounded-[4px] text-xs font-bold underline-offset-2 hover:text-[var(--djp-link)] hover:underline sm:text-sm"
                    >
                      {item.title[locale]}
                    </a>
                  </li>
                ))}
              </ul>
            </DjpCard>

            <div className="space-y-2.5">
              <DjpDisclosure
                defaultOpen
                question={
                  isZh
                    ? "没有外接读卡器也能在线申请住民票副本吗？"
                    : "Can I request a resident certificate without an external IC card reader?"
                }
              >
                {isZh
                  ? "可以。您可直接使用支持 NFC 的智能手机轻触数字市民卡，或使用已绑定的设备通行密钥完成身份验证，全流程无需 USB 读卡器。"
                  : "Yes. Tap your Digital Citizen Card against an NFC-capable smartphone or authenticate with a registered device Passkey—no external USB reader is needed."}
              </DjpDisclosure>
              <DjpDisclosure
                question={
                  isZh
                    ? "在线签发的电子证明和区役所纸质盖章件具有同等效力吗？"
                    : "Do digitally issued PDFs carry the same legal validity as ward counter certificates?"
                }
              >
                {isZh
                  ? "完全一致。每份电子证明均内嵌未来市电子印章时间戳与防伪编号（例：MIR-2026-0419），银行、学校与金融机构均可在线核验真伪。"
                  : "Yes. Every issued PDF embeds a municipal digital timestamp and verification number (e.g. MIR-2026-0419) verifiable online by banks and schools."}
              </DjpDisclosure>
            </div>
          </div>
        </section>
      </main>

      {/* Multi-Column Municipal Civic Footer */}
      <footer
        style={{
          backgroundColor: "var(--djp-bg-footer)",
          borderColor: "var(--djp-border)",
        }}
        className="mt-10 border-t px-4 py-8 sm:px-6 lg:px-10"
      >
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <CivicDeskMark className="h-7 w-7" />
                <span className="text-sm font-extrabold">
                  {isZh ? "未来市デジタル窓口" : "Mirai Municipal Desk"}
                </span>
              </div>
              <p style={{ color: "var(--djp-ink-secondary)" }} className="text-xs">
                {isZh
                  ? "〒001-0001 未来市中央区行政通り 1-1-1 未来市役所本厅舍"
                  : "1-1-1 Gyosei-dori, Central Ward, Mirai City 001-0001"}
              </p>
              <div
                style={{ color: "var(--djp-ink)", fontFamily: "var(--djp-font-mono)" }}
                className="djp-tabular inline-flex items-center gap-1.5 text-xs font-bold"
              >
                <DjpIcon icon={Phone} size="xs" className="text-[var(--djp-blue)]" />
                <span>0120-001-0419 (08:30–17:15)</span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.04em]">
                {isZh ? "居民手续与证明" : "Citizen Procedures"}
              </h3>
              <ul className="space-y-1.5 text-xs">
                {(isZh
                  ? [
                      "住民票・印鉴证明",
                      "跨区迁出与迁入登记",
                      "儿童补贴与保育园",
                      "住民税与国民健康保险",
                    ]
                  : [
                      "Resident & Seal Certificates",
                      "Address Relocation",
                      "Childcare & Nursery",
                      "Municipal Tax & Health",
                    ]
                ).map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link}`}
                      onClick={(e) => e.preventDefault()}
                      style={{ color: "var(--djp-link)" }}
                      className="djp-focus rounded-[4px] hover:underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.04em]">
                {isZh ? "防灾与生活支援" : "Disaster & Support"}
              </h3>
              <ul className="space-y-1.5 text-xs">
                {(isZh
                  ? [
                      "指定避难所地图",
                      "多语种防灾速报登记",
                      "手语翻译与长者协办",
                      "便利店证明打印指南",
                    ]
                  : [
                      "Designated Shelter Map",
                      "Multilingual Alert Signup",
                      "Sign-Language & Senior Assist",
                      "Convenience Store Kiosk Guide",
                    ]
                ).map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link}`}
                      onClick={(e) => e.preventDefault()}
                      style={{ color: "var(--djp-link)" }}
                      className="djp-focus rounded-[4px] hover:underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.04em]">
                {isZh ? "门户政策与帮助" : "Portal Policy & Help"}
              </h3>
              <ul className="space-y-1.5 text-xs">
                {(isZh
                  ? [
                      "个人信息保护方针",
                      "电子印章真伪核验",
                      "无障碍阅读协助窗口",
                      "常见问题与意见箱",
                    ]
                  : [
                      "Privacy & Data Protection",
                      "Verify Digital Seal",
                      "Accessibility Support Desk",
                      "FAQ & Citizen Feedback",
                    ]
                ).map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link}`}
                      onClick={(e) => e.preventDefault()}
                      style={{ color: "var(--djp-link)" }}
                      className="djp-focus rounded-[4px] hover:underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            style={{ borderColor: "var(--djp-border)", color: "var(--djp-ink-muted)" }}
            className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs"
          >
            <span>
              {isZh
                ? "© 未来市役所数字化推进室 · Mirai Municipal Digital Desk"
                : "© Mirai Municipal Government Digital Office"}
            </span>
            <span style={{ fontFamily: "var(--djp-font-mono)" }} className="djp-tabular">
              MIRAI-PORTAL-JP
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
