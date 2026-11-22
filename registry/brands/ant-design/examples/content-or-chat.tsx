import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CheckCircle2,
  Rocket,
  RotateCcw,
  ShieldCheck,
  Sliders,
} from "lucide-react";
import {
  AntAlert,
  AntButton,
  AntIcon,
  AntInputField,
  AntPrismMark,
  AntSeedToolbar,
  AntStatusDot,
  AntSteps,
  AntTag,
  AntThemeScope,
  type AntDensity,
  type AntLocale,
  type AntSeedId,
  type AntValidateStatus,
} from "../primitives";

interface NoticeItem {
  id: number;
  type: "info" | "success" | "warning" | "error";
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
  time: string;
}

export default function AntDesignContentDemo({
  locale = "zh",
}: {
  locale?: AntLocale;
}) {
  const isZh = locale === "zh";
  const [seed, setSeed] = React.useState<AntSeedId>("blue");
  const [density, setDensity] = React.useState<AntDensity>("default");

  // Authentic 4-Step AntD Steps Release Wizard
  const [currentStep, setCurrentStep] = React.useState(0);
  const [releaseName, setReleaseName] = React.useState("v5.24.0-prod-rollout");
  const [canaryPct, setCanaryPct] = React.useState("35");
  const [callbackUrl, setCallbackUrl] = React.useState("https://hooks.enterprise.internal/deploy");
  const [rolloutRegion, setRolloutRegion] = React.useState<"cn-east" | "ap-sg" | "eu-central">(
    "cn-east"
  );

  // Notification center (bilingual entries for instant hot locale switching)
  const [notices, setNotices] = React.useState<NoticeItem[]>([
    {
      id: 101,
      type: "info",
      titleZh: "发布单 CR-2026-0891 已创建",
      titleEn: "Change Request CR-2026-0891 opened",
      descZh: "等待完成 Steps 向导中的前置合规校验。",
      descEn: "Awaiting pre-flight checks in the Steps wizard.",
      time: "08:32",
    },
    {
      id: 102,
      type: "warning",
      titleZh: "灰度流量比例提醒",
      titleEn: "Canary traffic threshold notice",
      descZh: "当首轮灰度比例超过 30% 时需二次确认回滚策略。",
      descEn: "Initial canary percentages above 30% trigger automatic rollback guardrails.",
      time: "08:34",
    },
  ]);

  const nameStatus: AntValidateStatus =
    /^[a-z0-9.-]{5,}$/i.test(releaseName.trim()) ? "success" : "error";
  const pctNum = Number(canaryPct);
  const pctStatus: AntValidateStatus =
    Number.isNaN(pctNum) || pctNum < 1 || pctNum > 100
      ? "error"
      : pctNum > 30
        ? "warning"
        : "success";
  const urlStatus: AntValidateStatus = callbackUrl.startsWith("https://")
    ? "success"
    : "error";

  const canProceedStep0 = nameStatus !== "error" && urlStatus !== "error";
  const canProceedStep1 = pctStatus !== "error";

  const pushNotice = (type: NoticeItem["type"]) => {
    const id = Date.now();
    const map = {
      info: {
        titleZh: "配置镜像已同步",
        titleEn: "Release manifest synced",
        descZh: `当前目标集群 ${rolloutRegion}，版本 ${releaseName}。`,
        descEn: `Target region ${rolloutRegion} synced for ${releaseName}.`,
      },
      success: {
        titleZh: "预检全部通过",
        titleEn: "Pre-flight checks passed",
        descZh: "静态扫描、签名校验与灰度监控均就绪。",
        descEn: "Static analysis, artifact signature, and canary probes ready.",
      },
      warning: {
        titleZh: "高流量灰度提示",
        titleEn: "Elevated canary warning",
        descZh: `当前首轮流量 ${canaryPct}% 超过 30% 推荐基线。`,
        descEn: `Canary share (${canaryPct}%) exceeds the 30% recommended baseline.`,
      },
      error: {
        titleZh: "回调端点安全拦截",
        titleEn: "Webhook security check failed",
        descZh: "检测到非 HTTPS 回调地址，请更正后重试。",
        descEn: "Non-HTTPS webhook detected. Switch to https:// to continue.",
      },
    }[type];
    setNotices((prev) => [{ id, type, ...map, time: "08:46" }, ...prev].slice(0, 4));
  };

  const stepsMeta = [
    {
      title: isZh ? "基础信息与校验" : "Release Metadata",
      description: isZh ? "三态表单校验" : "Live validation",
    },
    {
      title: isZh ? "灰度流量配额" : "Canary Strategy",
      description: isZh ? "区域与比例" : "Region & share",
    },
    {
      title: isZh ? "合规审批确认" : "Compliance Review",
      description: isZh ? "Alert 风险提示" : "Safety review",
    },
    {
      title: isZh ? "发布结果回执" : "Deployment Result",
      description: isZh ? "完成并监控" : "Live rollout",
    },
  ];

  return (
    <AntThemeScope seed={seed} density={density}>
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <AntPrismMark className="h-6 w-6 shrink-0" />
            <h1 className="truncate text-lg font-semibold text-[var(--ant-text)] sm:text-xl">
              {isZh
                ? "发布编排 Steps 向导与通知中心"
                : "Release Steps Wizard & Notification Center"}
            </h1>
          </div>
          <AntStatusDot
            status={currentStep === 3 ? "success" : "processing"}
            label={
              currentStep === 3
                ? isZh
                  ? "已完成发布"
                  : "Rollout Complete"
                : isZh
                  ? `进行中 · 步骤 ${currentStep + 1}/4`
                  : `In Progress · Step ${currentStep + 1}/4`
            }
          />
        </div>

        <AntSeedToolbar
          seed={seed}
          onSeedChange={setSeed}
          density={density}
          onDensityChange={setDensity}
          locale={locale}
        />

        {/* Steps Bar Card */}
        <section style={{ padding: "var(--ant-card-pad)" }} className="ant-card">
          <AntSteps
            steps={stepsMeta}
            current={currentStep}
            onChange={(idx) => setCurrentStep(idx)}
          />
        </section>

        {/* Main 2-Column Layout: Wizard Form + Notification Dispatch Center */}
        <div
          style={{ gap: "var(--ant-section-gap)" }}
          className="grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Wizard Content Card */}
          <main
            style={{ padding: "var(--ant-card-pad)" }}
            className="ant-card min-w-0 space-y-5 lg:col-span-7"
          >
            {currentStep === 0 ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="inline-flex items-center gap-1.5 text-base font-semibold text-[var(--ant-text)]">
                    <AntIcon icon={Sliders} size="sm" className="text-[var(--ant-primary-text)]" />
                    <span>
                      {isZh ? "步骤 1：配置发布版本与回调端点" : "Step 1: Release Tag & Webhook"}
                    </span>
                  </h2>
                  <AntTag tone="primary">{isZh ? "实时三态校验" : "Live Validation"}</AntTag>
                </div>

                <AntInputField
                  id="ant-wiz-release"
                  required
                  label={isZh ? "发布版本号" : "Release version tag"}
                  value={releaseName}
                  onChange={(e) => setReleaseName(e.target.value)}
                  status={nameStatus}
                  feedback={
                    nameStatus === "success"
                      ? isZh
                        ? "校验通过：符合 SemVer 企业制品命名规则。"
                        : "Valid SemVer enterprise release identifier."
                      : isZh
                        ? "错误：请输入至少 5 位字母、数字、点号或连字符。"
                        : "Error: enter at least 5 alphanumeric, dot, or hyphen characters."
                  }
                />

                <AntInputField
                  id="ant-wiz-callback"
                  required
                  label={isZh ? "状态回调 Webhook" : "Deployment webhook URL"}
                  value={callbackUrl}
                  onChange={(e) => setCallbackUrl(e.target.value)}
                  status={urlStatus}
                  feedback={
                    urlStatus === "success"
                      ? isZh
                        ? "HTTPS 安全通道已验证。"
                        : "Verified HTTPS webhook channel."
                      : isZh
                        ? "错误：回调端点必须以 https:// 开头。"
                        : "Error: webhook URL must start with https://."
                  }
                />

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ant-border-secondary)] pt-4">
                  <AntButton
                    variant="dashed"
                    onClick={() => {
                      setCallbackUrl("http://legacy-hook.local");
                      pushNotice("error");
                    }}
                  >
                    {isZh ? "模拟 Error 校验" : "Simulate Error State"}
                  </AntButton>
                  <AntButton
                    variant="primary"
                    disabled={!canProceedStep0}
                    icon={<AntIcon icon={ArrowRight} size="xs" />}
                    onClick={() => setCurrentStep(1)}
                  >
                    {isZh ? "下一步：灰度配置" : "Next: Canary Strategy"}
                  </AntButton>
                </div>
              </div>
            ) : null}

            {currentStep === 1 ? (
              <div className="space-y-4">
                <h2 className="text-base font-semibold text-[var(--ant-text)]">
                  {isZh ? "步骤 2：选择目标集群与灰度流量比例" : "Step 2: Region & Canary Traffic"}
                </h2>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {(
                    [
                      { id: "cn-east", zh: "华东金融主区", en: "CN East Primary" },
                      { id: "ap-sg", zh: "新加坡跨境区", en: "AP Singapore" },
                      { id: "eu-central", zh: "法兰克福合规区", en: "EU Frankfurt" },
                    ] as const
                  ).map((reg) => {
                    const active = rolloutRegion === reg.id;
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onClick={() => setRolloutRegion(reg.id)}
                        className={`ant-btn-motion ant-focus min-w-0 cursor-pointer rounded-[8px] border p-3 text-left ${
                          active
                            ? "border-[var(--ant-primary)] bg-[var(--ant-primary-bg)]"
                            : "border-[var(--ant-border)] bg-[var(--ant-bg-container)] hover:border-[var(--ant-primary-border)]"
                        }`}
                      >
                        <div className="truncate text-sm font-semibold text-[var(--ant-text)]">
                          {isZh ? reg.zh : reg.en}
                        </div>
                        <div
                          style={{ fontFamily: "var(--ant-font-mono)" }}
                          className="mt-1 text-xs text-[var(--ant-text-tertiary)]"
                        >
                          {reg.id}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <AntInputField
                  id="ant-wiz-canary"
                  required
                  label={isZh ? "首轮灰度流量占比（%）" : "Initial canary traffic (%)"}
                  value={canaryPct}
                  onChange={(e) => setCanaryPct(e.target.value)}
                  status={pctStatus}
                  feedback={
                    pctStatus === "warning"
                      ? isZh
                        ? "警告：高于 30% 推荐基线，系统将自动挂载 15 秒熔断探针。"
                        : "Warning: exceeds 30% baseline; 15s automatic circuit breaker enabled."
                      : pctStatus === "error"
                        ? isZh
                          ? "错误：请输入 1 至 100 之间的整数。"
                          : "Error: enter an integer between 1 and 100."
                        : isZh
                          ? "安全范围：符合推荐渐进式放量策略。"
                          : "Safe threshold for gradual rollout."
                  }
                />

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ant-border-secondary)] pt-4">
                  <AntButton
                    variant="default"
                    icon={<AntIcon icon={ArrowLeft} size="xs" />}
                    onClick={() => setCurrentStep(0)}
                  >
                    {isZh ? "上一步" : "Previous"}
                  </AntButton>
                  <AntButton
                    variant="primary"
                    disabled={!canProceedStep1}
                    icon={<AntIcon icon={ArrowRight} size="xs" />}
                    onClick={() => setCurrentStep(2)}
                  >
                    {isZh ? "下一步：合规审批" : "Next: Review"}
                  </AntButton>
                </div>
              </div>
            ) : null}

            {currentStep === 2 ? (
              <div className="space-y-4">
                <h2 className="inline-flex items-center gap-1.5 text-base font-semibold text-[var(--ant-text)]">
                  <AntIcon icon={ShieldCheck} size="sm" className="text-[var(--ant-primary-text)]" />
                  <span>{isZh ? "步骤 3：发布单合规复核" : "Step 3: Compliance & Safety Review"}</span>
                </h2>

                {pctStatus === "warning" ? (
                  <AntAlert
                    type="warning"
                    message={
                      isZh
                        ? `当前灰度流量设为 ${canaryPct}%（高于 30% 常规基线）`
                        : `Canary share is set to ${canaryPct}% (above 30% baseline)`
                    }
                    description={
                      isZh
                        ? "已自动开启错误率 > 0.5% 自动回滚策略，确保生产 SLA 不受影响。"
                        : "Automatic rollback is armed if 5xx error rate crosses 0.5%."
                    }
                  />
                ) : null}

                <dl className="divide-y divide-[var(--ant-border-secondary)] rounded-[8px] border border-[var(--ant-border-secondary)] bg-[var(--ant-bg-spotlight)] px-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <dt className="text-[var(--ant-text-secondary)]">
                      {isZh ? "发布版本" : "Version Tag"}
                    </dt>
                    <dd style={{ fontFamily: "var(--ant-font-mono)" }} className="font-semibold">
                      {releaseName}
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <dt className="text-[var(--ant-text-secondary)]">
                      {isZh ? "目标集群" : "Target Cluster"}
                    </dt>
                    <dd style={{ fontFamily: "var(--ant-font-mono)" }} className="font-semibold">
                      {rolloutRegion}
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <dt className="text-[var(--ant-text-secondary)]">
                      {isZh ? "灰度流量" : "Canary Share"}
                    </dt>
                    <dd>
                      <AntTag tone={pctStatus === "warning" ? "warning" : "success"}>
                        {canaryPct}%
                      </AntTag>
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <dt className="text-[var(--ant-text-secondary)]">
                      {isZh ? "通知回调" : "Webhook"}
                    </dt>
                    <dd
                      style={{ fontFamily: "var(--ant-font-mono)" }}
                      className="max-w-full break-all text-xs text-[var(--ant-text)]"
                    >
                      {callbackUrl}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ant-border-secondary)] pt-4">
                  <AntButton
                    variant="default"
                    icon={<AntIcon icon={ArrowLeft} size="xs" />}
                    onClick={() => setCurrentStep(1)}
                  >
                    {isZh ? "返回调整" : "Back"}
                  </AntButton>
                  <AntButton
                    variant="primary"
                    icon={<AntIcon icon={Rocket} size="xs" />}
                    onClick={() => {
                      setCurrentStep(3);
                      pushNotice("success");
                    }}
                  >
                    {isZh ? "确认提交发布" : "Execute Rollout"}
                  </AntButton>
                </div>
              </div>
            ) : null}

            {currentStep === 3 ? (
              <div className="ant-notice-enter space-y-4 py-4 text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--ant-success-border)] bg-[var(--ant-success-bg)] text-[var(--ant-success-text)]">
                  <AntIcon icon={CheckCircle2} size="md" />
                </div>
                <h2 className="text-xl font-semibold text-[var(--ant-text)]">
                  {isZh ? "发布流水线已成功启动" : "Deployment Rollout Initiated"}
                </h2>
                <p className="mx-auto max-w-md text-sm text-[var(--ant-text-secondary)]">
                  {isZh
                    ? `发布单 ${releaseName} 已进入 ${rolloutRegion} 集群灰度阶段（首轮 ${canaryPct}% 流量），实时状态将同步至右侧通知中心。`
                    : `Release ${releaseName} is now rolling out to ${rolloutRegion} at ${canaryPct}% canary traffic.`}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  <AntButton
                    variant="primary"
                    icon={<AntIcon icon={RotateCcw} size="xs" />}
                    onClick={() => setCurrentStep(0)}
                  >
                    {isZh ? "新建发布流程" : "Start New Release"}
                  </AntButton>
                </div>
              </div>
            ) : null}
          </main>

          {/* Right Notification & Alert Dispatch Center */}
          <aside
            style={{ padding: "var(--ant-card-pad)" }}
            className="ant-card min-w-0 space-y-4 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-base font-semibold text-[var(--ant-text)]">
                <AntIcon icon={Bell} size="sm" className="text-[var(--ant-primary-text)]" />
                <span>{isZh ? "Notification 实时通知栈" : "Notification Dispatch"}</span>
              </h2>
              <AntTag tone="default">{notices.length}</AntTag>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <AntButton variant="default" onClick={() => pushNotice("info")}>
                Info
              </AntButton>
              <AntButton variant="default" onClick={() => pushNotice("success")}>
                Success
              </AntButton>
              <AntButton variant="default" onClick={() => pushNotice("warning")}>
                Warning
              </AntButton>
              <AntButton variant="default" onClick={() => pushNotice("error")}>
                Error
              </AntButton>
            </div>

            <div className="space-y-2.5">
              {notices.map((n) => (
                <div key={n.id} className="ant-notice-enter">
                  <AntAlert
                    type={n.type}
                    message={`${isZh ? n.titleZh : n.titleEn} · ${n.time}`}
                    description={isZh ? n.descZh : n.descEn}
                    onClose={() =>
                      setNotices((prev) => prev.filter((item) => item.id !== n.id))
                    }
                  />
                </div>
              ))}
              {notices.length === 0 ? (
                <p className="rounded-[6px] border border-dashed border-[var(--ant-border)] p-4 text-center text-xs text-[var(--ant-text-tertiary)]">
                  {isZh
                    ? "点击上方按钮派发不同级别的 AntD 5 通知横幅。"
                    : "Click any button above to dispatch a typed AntD 5 notification."}
                </p>
              ) : null}
            </div>
          </aside>
        </div>
      </div>
    </AntThemeScope>
  );
}
