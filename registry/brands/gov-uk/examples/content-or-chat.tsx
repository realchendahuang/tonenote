import * as React from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  Scale,
  Sparkles,
} from "lucide-react";
import {
  GovButton,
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

interface AccordionSection {
  id: string;
  zhHeading: string;
  enHeading: string;
  zhSummary: string;
  enSummary: string;
  zhBody: string;
  enBody: string;
  policyRef: string;
}

const ACCORDION_SECTIONS: AccordionSection[] = [
  {
    id: "eligibility",
    zhHeading: "1. 申请资格与居住证明要求",
    enHeading: "1. Eligibility and residency proof",
    zhSummary: "年满 16 周岁居民可自行申领；未满 16 周岁由法定监护人代为提交。",
    enSummary: "Residents aged 16 or over can apply directly; legal guardians apply for under-16s.",
    zhBody:
      "申请标准公共数字通行证时，您需提供近 3 个月内的居住地址凭证（例如水电账单、市政税单或银行对账单）。若您正在换发未过期超过 2 年的旧证，系统可自动核验原有档案，无需重复上传地址证明。",
    enBody:
      "To apply for a standard civic digital pass, provide proof of address dated within the last 3 months (such as a utility bill, council tax letter, or bank statement). Renewals within 2 years of expiry reuse your existing verified record.",
    policyRef: "Civic Pass Rules · Section 2.1",
  },
  {
    id: "photo-rules",
    zhHeading: "2. 数字证件照片拍摄标准",
    enHeading: "2. Rules for digital pass photographs",
    zhSummary: "纯浅色背景、正面平视、无反光眼镜或头部遮挡（宗教与医疗原因除外）。",
    enSummary: "Plain light background, facing forward, no glare or head coverings (except religious or medical).",
    zhBody:
      "您可以使用智能手机在自然光充足的浅色墙面前拍摄正面免冠照，无需裁剪或添加滤镜。请确保面部与肩膀完整入镜、双眼清晰睁开且画面无明显阴影。提交后系统会在数秒内完成清晰度预检。",
    enBody:
      "You can take your photo at home on a phone against a plain light-coloured wall in even daylight. Do not crop or filter the image. Make sure your head, shoulders, and eyes are clearly visible with no harsh shadows.",
    policyRef: "Identity Photo Guidance · 2026",
  },
  {
    id: "exemptions-appeals",
    zhHeading: "3. 费用减免资格与裁定复核",
    enHeading: "3. Fee exemptions and asking for a review",
    zhSummary: "持残障或低收入保障凭证者全额免收工本费；对审核结果有异议可在 28 天内免费复核。",
    enSummary: "Holders of disability or income-support credentials are exempt from fees; free reviews within 28 days.",
    zhBody:
      "如您持有有效残障津贴、无障碍出行凭证或低收入补助证明，在填写申请表第 1 步选择「无障碍优先协助通行证」即可免缴工本费，并免费获得大字版或盲文回执信件。若申请被驳回，您可在收到决定书 28 天内免费提交补充材料申请复核。",
    enBody:
      "If you hold a qualifying disability allowance, accessible transit credential, or income-support award, select the Priority Accessibility Pass to waive all fees and receive free large-print or Braille letters. You have 28 days to request a free review if an application is declined.",
    policyRef: "Civic Fee Schedule · Clause 4.3",
  },
];

const NOTICE_TRANSLATIONS = [
  {
    id: "documents",
    formalZh: "申请人须于规定期限内提交相关身份与居住资质证明材料以供核验。",
    plainZh: "请在 14 天内在线上传您的身份和住址证明。",
    formalEn: "Applicants must furnish requisite identity and residency documentation within the statutory period.",
    plainEn: "Upload your identity and address documents online within 14 days.",
    noteZh: "说明：逾期未补交材料时，系统会发送两次短信提醒。",
    noteEn: "Note: We send two reminder alerts before pausing an incomplete application.",
  },
  {
    id: "payment",
    formalZh: "如未能按规定时限完成工本费用缴纳，相关受理流程将予以中止处理。",
    plainZh: "如果您未按期缴费，我们将暂停处理您的申请。",
    formalEn: "Failure to remit the statutory fee within the prescribed timeframe shall result in cessation of processing.",
    plainEn: "If you do not pay on time, we will pause your application.",
    noteZh: "说明：暂停后 28 天内补缴仍可继续原进度，无需重填。",
    noteEn: "Note: Paying within 28 days resumes your saved application without starting over.",
  },
  {
    id: "appeal",
    formalZh: "倘若您对本次审核裁定存有异议，可依程序提出书面复核申诉请求。",
    plainZh: "如果您不同意审核结果，可以在 28 天内免费要求复核。",
    formalEn: "Should you wish to contest this determination, you are entitled to lodge a formal written appeal.",
    plainEn: "If you disagree with this decision, you can ask for a free review within 28 days.",
    noteZh: "说明：复核由独立审核小组在 5 个工作日内书面回复。",
    noteEn: "Note: An independent caseworker responds in writing within 5 working days.",
  },
] as const;

export default function GovUkContentDemo({
  locale = "zh",
}: {
  locale?: GovLocale;
}) {
  const isZh = locale === "zh";
  const [openIds, setOpenIds] = React.useState<string[]>(["eligibility"]);
  const [simplifiedIds, setSimplifiedIds] = React.useState<string[]>(["documents"]);
  const [activeAnchor, setActiveAnchor] = React.useState<string>("rules");

  const allOpen = openIds.length === ACCORDION_SECTIONS.length;

  const toggleAll = () => {
    setOpenIds(allOpen ? [] : ACCORDION_SECTIONS.map((s) => s.id));
  };

  const toggleSection = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const togglePlain = (id: string) => {
    setSimplifiedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div
      style={{ fontFamily: "var(--gov-font-sans)" }}
      className="min-h-screen bg-[var(--gov-bg)] text-[var(--gov-ink)]"
    >
      <GovGlobalHeader
        locale={locale}
        serviceName={isZh ? "公共数字通行证办事指南" : "Civic Digital Pass Guidance"}
      />

      <div className="mx-auto max-w-5xl px-4 pb-14 sm:px-6">
        <GovPhaseBanner phase="BETA" locale={locale} />

        {/* Document Header */}
        <header className="border-b border-[var(--gov-border)] py-7">
          <div className="flex flex-wrap items-center gap-2">
            <GovTag tone="blue">{isZh ? "官方办事指南" : "Official Guidance"}</GovTag>
            <GovTag tone="green">{isZh ? "2026 年修订" : "Updated 2026"}</GovTag>
          </div>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-[var(--gov-ink)] sm:text-5xl">
            {isZh
              ? "公共数字通行证：申请资格、照片规范与费用减免"
              : "Civic digital pass: eligibility, photo rules and fee exemptions"}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--gov-ink-secondary)] sm:text-lg">
            {isZh
              ? "提交在线申请前，请核对居民资格条件、证件照片要求、各类办理周期与免费复核政策。"
              : "Check who can apply, what digital photos are accepted, standard fees, and how to request a fee waiver or review."}
          </p>

          {/* Contents em-dash jump list */}
          <nav
            aria-label={isZh ? "本页目录" : "Contents"}
            className="mt-6 border-t border-[var(--gov-border)] pt-4"
          >
            <h2 className="text-sm font-bold text-[var(--gov-ink)]">
              {isZh ? "本页目录" : "Contents"}
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm sm:text-base">
              {[
                { id: "rules", zh: "资格、照片与复核细则", en: "Eligibility, photo rules and reviews" },
                { id: "notice-helper", zh: "公函条款白话解读助手", en: "Plain-language letter helper" },
                { id: "fees-table", zh: "工本费标准与审核周期表", en: "Fees and processing times" },
              ].map((item) => (
                <li key={item.id} className="flex items-baseline gap-2">
                  <span aria-hidden="true" className="text-[var(--gov-ink-secondary)]">
                    —
                  </span>
                  <GovLink
                    onClick={() => {
                      setActiveAnchor(item.id);
                      const target = document.getElementById(`gov-doc-${item.id}`);
                      target?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={activeAnchor === item.id ? "font-bold" : ""}
                  >
                    {isZh ? item.zh : item.en}
                  </GovLink>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        {/* Main 2/3 Content + 1/3 Metadata Sidebar */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <main className="min-w-0 space-y-10 lg:col-span-8">
            <GovNotificationBanner
              kind="important"
              heading={isZh ? "服务公告" : "Important notice"}
              title={
                isZh
                  ? "暑期出行高峰期间，标准审核周期仍维持 3 个工作日；加急 24 小时通道需提前在线预约。"
                  : "Standard online renewals continue to be processed within 3 working days; book ahead for 24-hour priority appointments."
              }
            >
              {isZh
                ? "请尽量提前至少 3 周换发即将到期的证件，避免影响跨境或公共交通使用。"
                : "Allow at least 3 weeks before travel if you need a postal replacement alongside your digital pass."}
            </GovNotificationBanner>

            {/* Expandable Policy Accordion */}
            <section id="gov-doc-rules" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold text-[var(--gov-ink)]">
                  {isZh ? "资格、照片与复核细则" : "Eligibility, photo rules and reviews"}
                </h2>
                <button
                  type="button"
                  onClick={toggleAll}
                  className="gov-link inline-flex items-center gap-1.5 text-sm font-bold sm:text-base"
                >
                  <GovIcon icon={allOpen ? ChevronUp : ChevronDown} size="sm" />
                  <span>
                    {allOpen
                      ? isZh
                        ? "全部折叠"
                        : "Hide all sections"
                      : isZh
                        ? "全部展开"
                        : "Show all sections"}
                  </span>
                </button>
              </div>

              <div className="divide-y divide-[var(--gov-border)] border-y border-[var(--gov-border)]">
                {ACCORDION_SECTIONS.map((sec) => {
                  const isOpen = openIds.includes(sec.id);
                  return (
                    <div key={sec.id} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleSection(sec.id)}
                        className="gov-control-focus flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                      >
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold text-[var(--gov-blue)] hover:underline sm:text-xl">
                            {isZh ? sec.zhHeading : sec.enHeading}
                          </h3>
                          <p className="mt-1 text-sm text-[var(--gov-ink-secondary)]">
                            {isZh ? sec.zhSummary : sec.enSummary}
                          </p>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 pt-1 text-sm font-bold text-[var(--gov-blue)]">
                          <GovIcon icon={isOpen ? ChevronUp : ChevronDown} size="sm" />
                          <span>
                            {isOpen
                              ? isZh
                                ? "收起"
                                : "Hide"
                              : isZh
                                ? "展开"
                                : "Show"}
                          </span>
                        </span>
                      </button>

                      {isOpen ? (
                        <div className="gov-reveal mt-3 space-y-2.5 pl-0 text-base leading-relaxed text-[var(--gov-ink)]">
                          <p>{isZh ? sec.zhBody : sec.enBody}</p>
                          <div
                            style={{ fontFamily: "var(--gov-font-mono)" }}
                            className="inline-flex items-center gap-1.5 bg-[var(--gov-surface)] px-2.5 py-1 text-xs font-bold text-[var(--gov-ink-secondary)]"
                          >
                            <GovIcon icon={Scale} size="sm" />
                            <span>{sec.policyRef}</span>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Interactive Plain-Language Notice Helper */}
            <section id="gov-doc-notice-helper" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl font-bold text-[var(--gov-ink)]">
                  {isZh ? "通知公函白话解读" : "Plain-language notice helper"}
                </h2>
                <GovTag tone="turquoise">
                  <GovIcon icon={Sparkles} size="sm" />
                  <span>
                    {isZh
                      ? `已切换白话 ${simplifiedIds.length}/${NOTICE_TRANSLATIONS.length}`
                      : `${simplifiedIds.length}/${NOTICE_TRANSLATIONS.length} in plain language`}
                  </span>
                </GovTag>
              </div>
              <p className="text-base text-[var(--gov-ink-secondary)]">
                {isZh
                  ? "如果您收到了正式书面公函，可点击下方按钮在法规原文与通俗说明之间切换查看。"
                  : "If you received a formal decision letter, switch any notice below between statutory wording and plain-language guidance."}
              </p>

              <div className="space-y-3">
                {NOTICE_TRANSLATIONS.map((pair) => {
                  const isPlain = simplifiedIds.includes(pair.id);
                  return (
                    <div
                      key={pair.id}
                      className={`border-2 p-4 ${
                        isPlain
                          ? "border-[var(--gov-green)] bg-[var(--gov-surface)]"
                          : "border-[var(--gov-border)] bg-[var(--gov-bg)]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <GovTag tone={isPlain ? "green" : "grey"}>
                          {isPlain
                            ? isZh
                              ? "通俗说明 · 立即了解操作"
                              : "Plain language · What to do"
                            : isZh
                              ? "正式公函条款原文"
                              : "Formal notice text"}
                        </GovTag>
                        <GovButton
                          variant={isPlain ? "secondary" : "primary"}
                          onClick={() => togglePlain(pair.id)}
                          className="!px-3 !py-1.5 !text-sm"
                        >
                          {isPlain
                            ? isZh
                              ? "查看公函原文"
                              : "Show formal wording"
                            : isZh
                              ? "切换白话说明"
                              : "Read in plain language"}
                        </GovButton>
                      </div>

                      <p className="mt-3 text-base font-bold leading-relaxed text-[var(--gov-ink)] sm:text-lg">
                        {isPlain
                          ? isZh
                            ? pair.plainZh
                            : pair.plainEn
                          : isZh
                            ? pair.formalZh
                            : pair.formalEn}
                      </p>

                      {isPlain ? (
                        <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--gov-green-ink)]">
                          <GovIcon icon={CheckCircle2} size="sm" />
                          <span>{isZh ? pair.noteZh : pair.noteEn}</span>
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Fees & Processing Schedule Table */}
            <section id="gov-doc-fees-table" className="space-y-4">
              <h2 className="text-2xl font-bold text-[var(--gov-ink)]">
                {isZh ? "工本费标准与审核周期" : "Fees and processing times"}
              </h2>
              <div className="min-w-0 w-full overflow-x-auto border-y border-[var(--gov-border)]">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm sm:text-base">
                  <thead>
                    <tr className="border-b-2 border-[var(--gov-border-strong)] bg-[var(--gov-surface)]">
                      <th className="px-3 py-2.5 font-bold">
                        {isZh ? "办理类别" : "Application type"}
                      </th>
                      <th className="px-3 py-2.5 font-bold">
                        {isZh ? "在线费用" : "Online fee"}
                      </th>
                      <th className="px-3 py-2.5 font-bold">
                        {isZh ? "预计耗时" : "Processing time"}
                      </th>
                      <th className="px-3 py-2.5 font-bold">
                        {isZh ? "通道状态" : "Availability"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--gov-border)]">
                    {[
                      {
                        typeZh: "标准在线换发",
                        typeEn: "Standard online renewal",
                        fee: "£88.50",
                        turnaroundZh: "3 个工作日",
                        turnaroundEn: "3 working days",
                        statusZh: "正常开放",
                        statusEn: "Available",
                        tone: "green" as const,
                      },
                      {
                        typeZh: "首次申领通行证",
                        typeEn: "First-time civic pass",
                        fee: "£88.50",
                        turnaroundZh: "5 个工作日",
                        turnaroundEn: "5 working days",
                        statusZh: "正常开放",
                        statusEn: "Available",
                        tone: "green" as const,
                      },
                      {
                        typeZh: "24 小时加急换发",
                        typeEn: "24-hour priority renewal",
                        fee: "£155.00",
                        turnaroundZh: "1 个工作日",
                        turnaroundEn: "1 working day",
                        statusZh: "需提前预约",
                        statusEn: "By appointment",
                        tone: "yellow" as const,
                      },
                      {
                        typeZh: "无障碍优先通行证",
                        typeEn: "Priority accessibility pass",
                        fee: isZh ? "免费" : "Free",
                        turnaroundZh: "2 个工作日",
                        turnaroundEn: "2 working days",
                        statusZh: "优先受理",
                        statusEn: "Priority",
                        tone: "blue" as const,
                      },
                    ].map((row) => (
                      <tr key={row.typeEn}>
                        <td className="px-3 py-2.5 font-bold text-[var(--gov-ink)]">
                          {isZh ? row.typeZh : row.typeEn}
                        </td>
                        <td
                          style={{ fontFamily: "var(--gov-font-mono)" }}
                          className="px-3 py-2.5 font-bold tabular-nums text-[var(--gov-ink)]"
                        >
                          {row.fee}
                        </td>
                        <td className="px-3 py-2.5 text-[var(--gov-ink-secondary)]">
                          {isZh ? row.turnaroundZh : row.turnaroundEn}
                        </td>
                        <td className="px-3 py-2.5">
                          <GovTag tone={row.tone}>
                            {isZh ? row.statusZh : row.statusEn}
                          </GovTag>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </main>

          {/* Right Guidance Metadata Sidebar */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <div className="border-t-2 border-[var(--gov-blue-solid)] bg-[var(--gov-surface)] p-4">
              <div className="inline-flex items-center gap-1.5 text-base font-bold text-[var(--gov-ink)]">
                <GovIcon icon={BookOpen} size="sm" />
                <span>{isZh ? "指南发布信息" : "Published guidance"}</span>
              </div>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div>
                  <dt className="text-[var(--gov-ink-secondary)]">
                    {isZh ? "发布机构" : "Published by"}
                  </dt>
                  <dd className="font-bold text-[var(--gov-ink)]">
                    {isZh ? "公共通行证与公民服务局" : "Civic Pass & Identity Office"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--gov-ink-secondary)]">
                    {isZh ? "最近更新日期" : "Last updated"}
                  </dt>
                  <dd style={{ fontFamily: "var(--gov-font-mono)" }} className="font-bold">
                    2026-11-18
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--gov-ink-secondary)]">
                    {isZh ? "适用范围" : "Applies to"}
                  </dt>
                  <dd className="font-bold text-[var(--gov-ink)]">
                    {isZh ? "全国线上及邮局线下办理通道" : "Online and post office applications"}
                  </dd>
                </div>
              </dl>
            </div>

            <GovInsetText className="text-sm">
              <div className="inline-flex items-center gap-1.5 font-bold text-[var(--gov-ink)]">
                <GovIcon icon={FileText} size="sm" />
                <span>{isZh ? "纸质大字版与盲文手册" : "Large print and Braille guide"}</span>
              </div>
              <p className="mt-1.5 text-[var(--gov-ink-secondary)]">
                {isZh
                  ? "您可免费申请邮寄 18pt 大字版、盲文版或纯音频版办事手册，通常在 2 个工作日内寄出。"
                  : "Request a free copy of this guidance in 18pt large print, Braille, or audio CD—dispatched within 2 working days."}
              </p>
            </GovInsetText>

            <GovDetails
              summary={
                isZh ? "邮局线下填表需要携带哪些原件？" : "What original documents do I bring to a post office?"
              }
            >
              {isZh
                ? "请携带有效身份证明原件、旧通行证（如为换发）及两张纸质免冠照片，窗口工作人员将协助核验并装袋寄送。"
                : "Bring one original photo ID, your expiring pass (if renewing), and two identical printed photographs for counter verification."}
            </GovDetails>
          </aside>
        </div>
      </div>
    </div>
  );
}
