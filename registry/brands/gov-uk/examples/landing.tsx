import * as React from "react";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  HelpCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  GovButton,
  GovCrestMark,
  GovDetails,
  GovGlobalHeader,
  GovIcon,
  GovInsetText,
  GovLink,
  GovNotificationBanner,
  GovPhaseBanner,
  GovTag,
  type GovLocale,
} from "../primitives";

export default function GovUkLandingDemo({
  locale = "zh",
}: {
  locale?: GovLocale;
}) {
  const isZh = locale === "zh";
  const [precheckOpen, setPrecheckOpen] = React.useState(false);
  const [checks, setChecks] = React.useState({
    resident: true,
    photo: true,
    email: false,
  });
  const [selectedRelated, setSelectedRelated] = React.useState<string | null>(null);

  const readyCount = Object.values(checks).filter(Boolean).length;

  return (
    <div
      style={{ fontFamily: "var(--gov-font-sans)" }}
      className="min-h-screen bg-[var(--gov-bg)] text-[var(--gov-ink)]"
    >
      <GovGlobalHeader
        locale={locale}
        serviceName={
          isZh ? "在线换发数字市民卡与通行证件" : "Renew or replace a civic digital pass"
        }
      />

      <div className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
        <GovPhaseBanner
          phase="BETA"
          locale={locale}
          onFeedback={() =>
            setSelectedRelated(
              isZh
                ? "反馈入口：所有 GOV.UK 公共服务在 BETA 阶段均持续收集屏幕阅读器与移动端测试反馈。"
                : "Feedback notice: Public services in BETA continuously collect screen-reader and mobile usability reports."
            )
          }
        />

        {/* Breadcrumbs */}
        <nav
          aria-label={isZh ? "面包屑导航" : "Breadcrumb"}
          className="py-4 text-sm text-[var(--gov-ink-secondary)]"
        >
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <GovLink
                onClick={() =>
                  setSelectedRelated(
                    isZh ? "已定位至公共服务总目录。" : "Navigated to Public Services index."
                  )
                }
              >
                {isZh ? "首页" : "Home"}
              </GovLink>
            </li>
            <li aria-hidden="true">
              <GovIcon icon={ChevronRight} size="sm" />
            </li>
            <li>
              <GovLink
                onClick={() =>
                  setSelectedRelated(
                    isZh
                      ? "分类：数字身份、证照与跨境出行。"
                      : "Topic: Digital identity, passes and travel."
                  )
                }
              >
                {isZh ? "数字身份与通行证件" : "Passes, travel and identity"}
              </GovLink>
            </li>
            <li aria-hidden="true">
              <GovIcon icon={ChevronRight} size="sm" />
            </li>
            <li className="font-bold text-[var(--gov-ink)]">
              {isZh ? "在线换发数字通行证" : "Renew a digital pass"}
            </li>
          </ol>
        </nav>

        {selectedRelated ? (
          <div className="mb-6">
            <GovNotificationBanner
              kind="important"
              heading={isZh ? "服务提示" : "Important"}
              title={selectedRelated}
            >
              <GovLink onClick={() => setSelectedRelated(null)}>
                {isZh ? "关闭此提示" : "Dismiss notice"}
              </GovLink>
            </GovNotificationBanner>
          </div>
        ) : null}

        {/* Authentic 2/3 Main Column + 1/3 Related Content Sidebar */}
        <div className="grid grid-cols-1 gap-8 pt-2 lg:grid-cols-12">
          <main className="min-w-0 space-y-6 lg:col-span-8">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[var(--gov-ink)] sm:text-5xl">
              {isZh
                ? "在线申请或换发公共数字通行证"
                : "Apply online for a civic digital pass"}
            </h1>

            <p className="text-base leading-relaxed text-[var(--gov-ink)] sm:text-lg">
              {isZh
                ? "使用此项公共服务，您可以首次申领、到期换发或遗失补办全国通用的公共数字通行证与无障碍优先凭证。"
                : "Use this service to apply for, renew, or replace your national civic digital pass and priority accessibility credential."}
            </p>

            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[var(--gov-ink)] sm:text-2xl">
                {isZh ? "申请前您需要准备的材料" : "What you will need"}
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--gov-ink)]">
                <li>
                  {isZh
                    ? "一张近 6 个月内拍摄的清晰数码证件照（支持手机直接拍摄）"
                    : "A clear digital photo taken within the last 6 months"}
                </li>
                <li>
                  {isZh
                    ? "有效电子邮箱或可接收短信验证码的手机号码"
                    : "An active email address or mobile number for security codes"}
                </li>
                <li>
                  {isZh
                    ? "现有通行证编号（如为到期换发或信息变更）"
                    : "Your existing pass reference number if you are renewing"}
                </li>
              </ul>
            </div>

            <GovInsetText>
              <p className="font-bold text-[var(--gov-ink)]">
                {isZh
                  ? "通常可在 10 分钟内完成填写，标准审核周期为 3 个工作日。"
                  : "It usually takes around 10 minutes to apply. Standard processing takes 3 working days."}
              </p>
              <p className="mt-1.5 text-sm text-[var(--gov-ink-secondary)] sm:text-base">
                {isZh
                  ? "本服务免费提供大字版、盲文纸质寄送及手语视频协助通道。"
                  : "Free large print, Braille correspondence, and sign-language relay support are available throughout."}
              </p>
            </GovInsetText>

            {/* Primary Start CTA */}
            <div className="pt-2">
              <GovButton
                variant="start"
                onClick={() => setPrecheckOpen((v) => !v)}
              >
                {isZh ? "立即开始" : "Start now"}
              </GovButton>
              <p className="mt-2.5 inline-flex items-center gap-1.5 text-sm text-[var(--gov-ink-secondary)]">
                <GovIcon icon={Clock} size="sm" />
                <span>
                  {isZh
                    ? "可随时保存草稿并在 28 天内凭回执继续填写"
                    : "Save your progress and return within 28 days using your reference"}
                </span>
              </p>
            </div>

            {/* Interactive Pre-Start Readiness Checklist */}
            {precheckOpen ? (
              <section
                aria-label={isZh ? "开始前自检清单" : "Pre-application readiness check"}
                className="gov-reveal border-2 border-[var(--gov-border-strong)] bg-[var(--gov-surface)] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-[var(--gov-ink)]">
                    {isZh ? "开始前快速核对" : "Before you start — quick check"}
                  </h2>
                  <GovTag tone={readyCount === 3 ? "green" : "blue"}>
                    {isZh ? `已就绪 ${readyCount}/3` : `${readyCount}/3 ready`}
                  </GovTag>
                </div>
                <div className="mt-4 space-y-2.5">
                  {(
                    [
                      {
                        key: "resident",
                        zh: "我年满 16 周岁或由法定监护人代为申办",
                        en: "I am aged 16 or over (or applying as a legal guardian)",
                      },
                      {
                        key: "photo",
                        zh: "我已准备好清晰正面免冠照片",
                        en: "I have a clear front-facing digital photograph ready",
                      },
                      {
                        key: "email",
                        zh: "我同意通过电子邮箱或短信接收进度通知",
                        en: "I can receive status updates via email or text message",
                      },
                    ] as const
                  ).map((item) => {
                    const checked = checks[item.key];
                    return (
                      <label
                        key={item.key}
                        className="flex cursor-pointer items-start gap-3 border border-[var(--gov-border)] bg-[var(--gov-bg)] p-3"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setChecks((prev) => ({
                              ...prev,
                              [item.key]: !prev[item.key],
                            }))
                          }
                          className="gov-control-focus mt-0.5 h-5 w-5 shrink-0 accent-[#0b0c0c]"
                        />
                        <span className="min-w-0 text-sm font-bold text-[var(--gov-ink)] sm:text-base">
                          {isZh ? item.zh : item.en}
                        </span>
                      </label>
                    );
                  })}
                </div>
                {readyCount === 3 ? (
                  <div className="mt-4 inline-flex items-center gap-2 border-l-[5px] border-[var(--gov-green)] bg-[var(--gov-bg)] px-3.5 py-2 text-sm font-bold text-[var(--gov-green-ink)]">
                    <GovIcon icon={CheckCircle2} size="sm" />
                    <span>
                      {isZh
                        ? "全部条件已核验完成，请切换至「一页一事表单」场景体验完整申办流。"
                        : "All prerequisites confirmed. Open the Service Form scene to complete the full multi-step journey."}
                    </span>
                  </div>
                ) : null}
              </section>
            ) : null}

            {/* Other Ways to Apply */}
            <section className="space-y-4 border-t border-[var(--gov-border)] pt-6">
              <h2 className="text-xl font-bold text-[var(--gov-ink)] sm:text-2xl">
                {isZh ? "其他办理方式" : "Other ways to apply"}
              </h2>
              <p className="text-base leading-relaxed text-[var(--gov-ink)]">
                {isZh
                  ? "如果您不便在线填写，可前往任意社区邮局窗口领取纸质表格，或致电无障碍协助专线获取人工代办服务。"
                  : "If you cannot apply online, you can collect a paper form from any local post office counter or call our assisted digital helpline."}
              </p>

              <GovDetails
                summary={
                  isZh ? "查看电话协助与办公时间" : "Assisted digital helpline & opening times"
                }
              >
                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 font-bold text-[var(--gov-ink)]">
                    <GovIcon icon={Phone} size="sm" />
                    <span style={{ fontFamily: "var(--gov-font-mono)" }}>
                      0300 222 0000
                    </span>
                  </p>
                  <p>
                    {isZh
                      ? "周一至周五 08:00–20:00；周六 09:00–17:00（法定节假日除外）。"
                      : "Monday to Friday, 8am to 8pm; Saturday, 9am to 5pm (excluding public holidays)."}
                  </p>
                </div>
              </GovDetails>

              <GovDetails
                summary={
                  isZh ? "费用标准与豁免资格" : "Fees and exemption criteria"
                }
              >
                <p>
                  {isZh
                    ? "在线标准换发工本费 £88.50；持有残障津贴或低收入保障证明的公民免收工本费。"
                    : "Standard online renewal is £88.50. Citizens holding disability or income-support credentials are exempt from fees."}
                </p>
              </GovDetails>
            </section>
          </main>

          {/* 1/3 Related Content Rail */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="border-t-2 border-[var(--gov-blue-solid)] pt-4">
              <h2 className="text-lg font-bold text-[var(--gov-ink)]">
                {isZh ? "相关服务与指南" : "Related content"}
              </h2>
              <ul className="mt-3 space-y-3 text-base">
                {(
                  [
                    {
                      zh: "查询已提交申请的审批进度",
                      en: "Track an existing pass application",
                    },
                    {
                      zh: "证件照片尺寸与光线规范",
                      en: "Rules for digital pass photographs",
                    },
                    {
                      zh: "紧急 24 小时加急办理通道",
                      en: "Get a pass urgently within 24 hours",
                    },
                    {
                      zh: "挂失或注销遗失的数字通行证",
                      en: "Cancel a lost or stolen digital pass",
                    },
                  ] as const
                ).map((item) => (
                  <li key={item.en}>
                    <GovLink
                      onClick={() =>
                        setSelectedRelated(
                          isZh
                            ? `已选择相关指南：${item.zh}`
                            : `Selected related guidance: ${item.en}`
                        )
                      }
                    >
                      {isZh ? item.zh : item.en}
                    </GovLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border border-[var(--gov-border)] bg-[var(--gov-surface)] p-4">
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--gov-ink)]">
                <GovIcon icon={ShieldCheck} size="sm" className="text-[var(--gov-green-ink)]" />
                <span>{isZh ? "公开无障碍审计指标" : "Published Accessibility Audit"}</span>
              </div>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--gov-border)] pb-1.5">
                  <dt className="text-[var(--gov-ink-secondary)]">
                    {isZh ? "键盘可达性" : "Keyboard navigation"}
                  </dt>
                  <dd style={{ fontFamily: "var(--gov-font-mono)" }} className="font-bold">
                    100%
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--gov-border)] pb-1.5">
                  <dt className="text-[var(--gov-ink-secondary)]">
                    {isZh ? "最低对比度" : "Min text contrast"}
                  </dt>
                  <dd style={{ fontFamily: "var(--gov-font-mono)" }} className="font-bold">
                    5.05:1 AA+
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[var(--gov-ink-secondary)]">
                    {isZh ? "400% 缩放重排" : "400% zoom reflow"}
                  </dt>
                  <dd style={{ fontFamily: "var(--gov-font-mono)" }} className="font-bold">
                    {isZh ? "零溢出" : "0px overflow"}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>

      {/* Authentic #f3f2f1 GOV.UK Footer */}
      <footer className="border-t border-[var(--gov-border)] bg-[var(--gov-surface)] py-8 text-sm text-[var(--gov-ink-secondary)]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap gap-x-5 gap-y-1.5">
              <GovLink onClick={() => setSelectedRelated(isZh ? "已查看无障碍声明。" : "Viewed Accessibility Statement.")}>
                <GovIcon icon={HelpCircle} size="sm" />
                <span>{isZh ? "无障碍声明" : "Accessibility statement"}</span>
              </GovLink>
              <GovLink onClick={() => setSelectedRelated(isZh ? "已查看隐私与数据最小化说明。" : "Viewed Privacy Notice.")}>
                <GovIcon icon={FileText} size="sm" />
                <span>{isZh ? "隐私声明" : "Privacy"}</span>
              </GovLink>
            </div>
            <p className="text-xs leading-relaxed">
              {isZh
                ? "所有公开指南内容均遵循开放公共许可规范提供，本示例为独立净室无障碍设计研究。"
                : "All public guidance content follows open civic licensing. Independent clean-room accessibility design study."}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 font-bold text-[var(--gov-ink)]">
            <GovCrestMark className="h-6 w-7" />
            <span>GOV.UK</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
