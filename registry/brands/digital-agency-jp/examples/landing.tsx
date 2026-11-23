import {
  Accessibility,
  ArrowRight,
  Baby,
  Building2,
  CheckCircle2,
  FileText,
  Home,
  ReceiptText,
  Search,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";
import {
  CivicDeskMark,
  DjpBanner,
  DjpButton,
  DjpCard,
  DjpDisclosure,
  DjpIcon,
  DjpTag,
} from "../primitives";

interface ServiceItem {
  id: string;
  category: "certificate" | "moving" | "family" | "tax" | "safety" | "a11y";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  processingTime: { zh: string; en: string };
  onlineReady: boolean;
  fee: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "residency",
    category: "certificate",
    icon: FileText,
    title: { zh: "居民登记证明（电子副本）", en: "Resident Registration Certificate" },
    desc: {
      zh: "在线核验身份并即时签发带防伪电子印章的居民登记副本，适用于入学、租房及银行开户。",
      en: "Verify your Civic ID and issue a digitally sealed resident certificate for schooling, housing, or banking.",
    },
    processingTime: { zh: "即时签发（约 3 分钟）", en: "Instant (~3 min)" },
    onlineReady: true,
    fee: "¥300",
  },
  {
    id: "relocation",
    category: "moving",
    icon: Home,
    title: { zh: "跨区迁出与迁入预约登记", en: "Address Change & Relocation Filing" },
    desc: {
      zh: "无需往返原居住地窗口，在线提交迁出申报并预约新辖区市民中心受理时段。",
      en: "Submit move-out notices online without visiting your former ward and reserve an intake slot at your new district.",
    },
    processingTime: { zh: "1–2 个工作日", en: "1–2 business days" },
    onlineReady: true,
    fee: "¥0",
  },
  {
    id: "childcare",
    category: "family",
    icon: Baby,
    title: { zh: "育儿补贴与托育资格申请", en: "Childcare Allowance & Enrollment" },
    desc: {
      zh: "新生儿出生登记后一站式申领儿童医疗减免、保育园入园评估与月度补助。",
      en: "Apply for pediatric medical coverage, nursery eligibility, and monthly family allowances in one structured form.",
    },
    processingTime: { zh: "5 个工作日", en: "5 business days" },
    onlineReady: true,
    fee: "¥0",
  },
  {
    id: "tax-cert",
    category: "tax",
    icon: ReceiptText,
    title: { zh: "住民税课税 / 非课税证明", en: "Municipal Tax & Income Certificate" },
    desc: {
      zh: "查询近 3 个纳税年度的住民税明细，并直接导出可用于贷款审核或奖学金申请的官方 PDF。",
      en: "Retrieve municipal tax records for the past 3 fiscal years and export signed PDFs for loans or scholarships.",
    },
    processingTime: { zh: "即时签发", en: "Instant issue" },
    onlineReady: true,
    fee: "¥200",
  },
  {
    id: "disaster",
    category: "safety",
    icon: ShieldAlert,
    title: { zh: "防灾避难所与紧急联络登记", en: "Disaster Shelter & Alert Registry" },
    desc: {
      zh: "绑定家庭成员居住片区，接收多语种地震/台风预警并查看无障碍避难所实时容量。",
      en: "Register household districts for multilingual earthquake/typhoon alerts and accessible shelter capacity.",
    },
    processingTime: { zh: "实时生效", en: "Active immediately" },
    onlineReady: true,
    fee: "¥0",
  },
  {
    id: "a11y-support",
    category: "a11y",
    icon: Accessibility,
    title: { zh: "手语翻译与长者代办预约", en: "Sign-Language & Senior Counter Assist" },
    desc: {
      zh: "免费预约窗口手语翻译、大字版邮寄表格或电话语音协办服务，保障平等办事权益。",
      en: "Reserve free sign-language interpreters, large-print mail kits, or telephone assisted filing.",
    },
    processingTime: { zh: "次日确认", en: "Confirmed next day" },
    onlineReady: true,
    fee: "¥0",
  },
];

export default function DigitalAgencyJpLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [selectedServiceId, setSelectedServiceId] = React.useState<string>("residency");
  const [noticeDismissed, setNoticeDismissed] = React.useState(false);

  const normalized = query.trim().toLowerCase();
  const filteredServices = SERVICES.filter((svc) => {
    if (!normalized) return true;
    return (
      svc.title.zh.toLowerCase().includes(normalized) ||
      svc.title.en.toLowerCase().includes(normalized) ||
      svc.desc.zh.toLowerCase().includes(normalized) ||
      svc.desc.en.toLowerCase().includes(normalized)
    );
  });

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];

  const quickKeywords = isZh
    ? ["居民登记", "迁入", "育儿", "税", "防灾", "无障碍"]
    : ["Resident", "Relocation", "Childcare", "Tax", "Disaster", "Senior"];

  return (
    <div
      style={{
        backgroundColor: "var(--djp-bg-canvas)",
        color: "var(--djp-ink)",
        fontFamily: "var(--djp-font-sans)",
      }}
      className="djp-body min-h-full w-full overflow-x-hidden"
    >
      {/* Top Civic Utility Strip */}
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
                ? "CivicDesk Digital · 数智市民服务窗（洁净室公开示范门户）"
                : "CivicDesk Digital · Unified Resident Service Portal"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <DjpTag tone="info">WCAG 2.2 AA</DjpTag>
            <DjpTag tone="neutral">{isZh ? "1.7 倍高可读排版" : "1.7 Line-Height"}</DjpTag>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        style={{
          backgroundColor: "var(--djp-bg-card)",
          borderColor: "var(--djp-border)",
        }}
        className="border-b px-4 py-4 sm:px-6 lg:px-10"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <CivicDeskMark className="h-9 w-9" />
            <div className="min-w-0">
              <div className="text-base leading-tight font-extrabold tracking-[-0.01em]">
                {isZh ? "数智市民服务窗" : "CivicDesk Digital"}
              </div>
              <div style={{ color: "var(--djp-ink-muted)" }} className="text-xs">
                {isZh
                  ? "住民手续・电子证明・无障碍公共门户"
                  : "Resident Procedures & Digital Certificates"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <DjpButton variant="secondary" size="sm">
              {isZh ? "查询办件进度" : "Track Application"}
            </DjpButton>
            <DjpButton variant="primary" size="sm">
              <span>{isZh ? "市民身份登录" : "Civic ID Sign In"}</span>
              <DjpIcon icon={ArrowRight} size="xs" />
            </DjpButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6 lg:px-10">
        {/* Urgent Service Notice */}
        {!noticeDismissed ? (
          <DjpBanner
            tone="info"
            title={
              isZh
                ? "2026 年度居民电子证明 24 小时在线签发已全面开放"
                : "24/7 Digital Resident Certificate Issuance Now Available"
            }
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <p className="min-w-0">
                {isZh
                  ? "使用市民数字身份或 Passkey 验证即可免去窗口排队，在线手续费比纸质窗口减免 ¥100。"
                  : "Authenticate with Civic ID or Passkey to skip counter lines and save ¥100 compared to paper desk issuance."}
              </p>
              <DjpButton
                variant="tertiary"
                size="sm"
                onClick={() => setNoticeDismissed(true)}
                className="self-start sm:self-center"
              >
                {isZh ? "知道了" : "Dismiss"}
              </DjpButton>
            </div>
          </DjpBanner>
        ) : null}

        {/* Hero & Search Panel */}
        <section
          style={{
            backgroundColor: "var(--djp-bg-subtle)",
            borderColor: "var(--djp-border)",
            borderRadius: "var(--djp-radius-lg)",
          }}
          className="border p-5 sm:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <DjpTag tone="info">
                {isZh ? "面向每一位居民的清晰政务体验" : "Human-Friendly Public Digital Services"}
              </DjpTag>
              <h1
                style={{ lineHeight: "var(--djp-leading-heading)", color: "var(--djp-ink)" }}
                className="text-2xl font-extrabold tracking-[-0.02em] sm:text-4xl"
              >
                {isZh
                  ? "无需反复跑窗口，一步查清、在线办妥所有日常居民手续。"
                  : "Find clear civic guidance and complete everyday resident procedures online."}
              </h1>
              <p style={{ color: "var(--djp-ink-secondary)" }} className="text-sm sm:text-base">
                {isZh
                  ? "每一项申报表都标明「必须 / 任意」字段、所需材料与办理耗时，支持完整键盘操作与读屏软件。"
                  : "Every form explicitly labels Required and Optional fields, upfront fees, and timelines with full keyboard and screen-reader support."}
              </p>

              {/* Accessible Portal Search */}
              <div className="space-y-2.5 pt-1">
                <label htmlFor="djp-portal-search" className="block text-xs font-bold">
                  {isZh
                    ? "按手续名称、证明类型或关键词检索"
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
                          ? "例：居民登记证明、迁入、育儿补助…"
                          : "e.g. Resident certificate, relocation, tax…"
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
                      {isZh ? "清除搜索" : "Clear"}
                    </DjpButton>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span style={{ color: "var(--djp-ink-muted)" }} className="text-xs font-semibold">
                    {isZh ? "常见检索：" : "Popular:"}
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

            {/* Right: Selected Quick Guide Card */}
            <DjpCard elevated className="space-y-4 p-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <DjpTag tone="success">
                  {isZh ? "当前选定手续摘要" : "Selected Procedure Brief"}
                </DjpTag>
                <span
                  style={{ fontFamily: "var(--djp-font-mono)", color: "var(--djp-ink-muted)" }}
                  className="djp-tabular text-xs font-bold"
                >
                  {selectedService.fee}
                </span>
              </div>
              <div className="space-y-1.5">
                <h2 className="text-lg leading-snug font-extrabold">
                  {selectedService.title[locale]}
                </h2>
                <p style={{ color: "var(--djp-ink-secondary)" }} className="text-xs sm:text-sm">
                  {selectedService.desc[locale]}
                </p>
              </div>
              <div
                style={{
                  backgroundColor: "var(--djp-bg-subtle)",
                  borderRadius: "var(--djp-radius-md)",
                }}
                className="djp-tabular space-y-2 p-3.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span style={{ color: "var(--djp-ink-muted)" }}>
                    {isZh ? "预计办理时长" : "Estimated Processing"}
                  </span>
                  <span className="font-bold">{selectedService.processingTime[locale]}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span style={{ color: "var(--djp-ink-muted)" }}>
                    {isZh ? "在线受理通道" : "Online Filing"}
                  </span>
                  <span
                    style={{ color: "var(--djp-success-ink)" }}
                    className="inline-flex items-center gap-1 font-bold"
                  >
                    <DjpIcon icon={CheckCircle2} size="xs" />
                    <span>{isZh ? "全天候开放" : "Open 24/7"}</span>
                  </span>
                </div>
              </div>
              <DjpButton variant="primary" className="w-full">
                <span>{isZh ? "开始在线申办此手续" : "Start Online Filing"}</span>
                <DjpIcon icon={ArrowRight} size="xs" />
              </DjpButton>
            </DjpCard>
          </div>
        </section>

        {/* Life-Event Service Grid */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl font-extrabold">
                {isZh ? "按生活场景办理居民服务" : "Browse Services by Life Event"}
              </h2>
              <p style={{ color: "var(--djp-ink-secondary)" }} className="text-sm">
                {isZh
                  ? "点击任意卡片可预览办理时限与费用，或直接按 Tab 键用黄黑双层焦点框遍历。"
                  : "Select any card to inspect processing times and fees, or navigate with Tab using the double focus ring."}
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
                  ? "建议尝试简短关键词（如「证明」「迁入」「税」），或恢复显示全部目录。"
                  : "Try shorter keywords such as certificate, relocation, or tax, or restore the full directory."}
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
                        <span
                          style={{
                            fontFamily: "var(--djp-font-mono)",
                            color: "var(--djp-ink-muted)",
                          }}
                          className="djp-tabular text-xs font-bold"
                        >
                          {svc.fee}
                        </span>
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
                        <span>{isZh ? "查看要点" : "Details"}</span>
                        <DjpIcon icon={ArrowRight} size="xs" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Accessibility Statement & FAQ Band */}
        <section className="grid gap-5 lg:grid-cols-12">
          <DjpCard subtle className="space-y-3 p-5 lg:col-span-5">
            <div className="flex items-center gap-2">
              <DjpIcon icon={ShieldCheck} size="md" className="text-[var(--djp-blue)]" />
              <h2 className="text-base font-extrabold">
                {isZh ? "公共无障碍合规声明" : "Public Accessibility Pledge"}
              </h2>
            </div>
            <p style={{ color: "var(--djp-ink-secondary)" }} className="text-sm">
              {isZh
                ? "数智市民服务窗严格依据 WCAG 2.2 AA 及东亚信息无障碍规范设计：正文对比度不低于 7:1、行高维持 1.7、全站支持纯键盘导航与双色焦点环。"
                : "CivicDesk Digital conforms to WCAG 2.2 AA and East-Asian public accessibility guidelines with >=7:1 body contrast, 1.7 line-height, and universal keyboard focus rings."}
            </p>
            <div className="djp-tabular grid grid-cols-3 gap-2 pt-1 text-center">
              {[
                { val: "11.4:1", lbl: isZh ? "海蓝对比度" : "Blue Contrast" },
                { val: "1.7×", lbl: isZh ? "东亚行高" : "Body Leading" },
                { val: "44px+", lbl: isZh ? "触控目标" : "Touch Target" },
              ].map((stat) => (
                <div
                  key={stat.val}
                  style={{
                    backgroundColor: "var(--djp-bg-card)",
                    borderColor: "var(--djp-border)",
                    borderRadius: "var(--djp-radius-md)",
                  }}
                  className="border p-2.5"
                >
                  <div
                    style={{ color: "var(--djp-blue)", fontFamily: "var(--djp-font-mono)" }}
                    className="text-sm font-extrabold"
                  >
                    {stat.val}
                  </div>
                  <div style={{ color: "var(--djp-ink-muted)" }} className="mt-0.5 text-[11px]">
                    {stat.lbl}
                  </div>
                </div>
              ))}
            </div>
          </DjpCard>

          <div className="min-w-0 space-y-2.5 lg:col-span-7">
            <DjpDisclosure
              defaultOpen
              question={
                isZh
                  ? "没有读卡器也能在线申请居民登记证明吗？"
                  : "Can I request a resident certificate without a physical IC card reader?"
              }
            >
              {isZh
                ? "可以。您可直接使用手机 NFC 感应或已绑定的设备 Passkey 完成二级强身份验证，全流程无需外接 USB 读卡器。"
                : "Yes. You can complete strong verification via smartphone NFC or a registered device Passkey—no external USB card reader is required."}
            </DjpDisclosure>
            <DjpDisclosure
              question={
                isZh
                  ? "在线签发的电子证明和市政窗口纸质盖章件效力一致吗？"
                  : "Do digitally issued PDFs carry the same legal validity as paper counter certificates?"
              }
            >
              {isZh
                ? "完全一致。每份电子证明均内嵌官方时间戳与可公开核验的编号（例：CDD-2026-0419），银行与学校均可在线验证真伪。"
                : "Yes. Every electronic PDF embeds a verifiable registry timestamp and reference ID (e.g. CDD-2026-0419) accepted by banks and schools."}
            </DjpDisclosure>
          </div>
        </section>
      </main>
    </div>
  );
}
