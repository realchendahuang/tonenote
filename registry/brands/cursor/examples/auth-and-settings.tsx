import {
  CheckCircle2,
  Database,
  FileCode2,
  KeyRound,
  Lock,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  CrsBadge,
  CrsButton,
  CrsIcon,
  CrsKbd,
  CrsPanel,
  CrsSwitch,
  CrsTextField,
  TraceMark,
} from "../primitives";

export default function CursorAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Validated Model Gateway & .traceignore form state
  const [baseUrl, setBaseUrl] = React.useState("https://gateway.traceide.dev/v1");
  const [ignoreGlob, setIgnoreGlob] = React.useState(".env*, secrets/**, dist/**");
  const [tokenVal, setTokenVal] = React.useState("trc_live_982041aa");
  const [urlError, setUrlError] = React.useState<string | null>(null);
  const [globError, setGlobError] = React.useState<string | null>(null);
  const [tokenError, setTokenError] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [savedBanner, setSavedBanner] = React.useState(false);

  const [prefs, setPrefs] = React.useState({
    privacyMode: true,
    localIndex: true,
    ghostTab: true,
    autoRunTerminal: false,
  });

  const togglePref = (key: keyof typeof prefs) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    const cleanUrl = baseUrl.trim();
    if (!/^https:\/\/[^\s/$.?#].[^\s]*$/.test(cleanUrl)) {
      setUrlError(
        isZh
          ? "模型网关地址必须以 https:// 开头且为合法主机名。"
          : "Gateway base URL must start with https:// and specify a valid host."
      );
      hasErr = true;
    } else {
      setUrlError(null);
    }

    const cleanGlob = ignoreGlob.trim();
    if (!cleanGlob) {
      setGlobError(
        isZh
          ? "请至少配置一条 .traceignore 忽略路径（如 .env*）。"
          : "Provide at least one .traceignore glob pattern (e.g. .env*)."
      );
      hasErr = true;
    } else if (cleanGlob.includes("..")) {
      setGlobError(
        isZh
          ? "忽略规则不允许包含上级目录遍历符 .. 。"
          : "Ignore patterns must not contain parent path traversal (..)."
      );
      hasErr = true;
    } else {
      setGlobError(null);
    }

    const cleanToken = tokenVal.trim();
    if (cleanToken.length < 12) {
      setTokenError(
        isZh
          ? "工作区访问令牌长度不能少于 12 个字符。"
          : "Workspace access token must be at least 12 characters long."
      );
      hasErr = true;
    } else {
      setTokenError(null);
    }

    if (hasErr) {
      setSavedBanner(false);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedBanner(true);
    }, 480);
  };

  const prefRows: {
    key: keyof typeof prefs;
    title: { zh: string; en: string };
    desc: { zh: string; en: string };
  }[] = [
    {
      key: "privacyMode",
      title: { zh: "隐私模式（Privacy Mode）", en: "Privacy Mode (Zero Storage)" },
      desc: {
        zh: "确保所有补全、⌘K 与 Agent 上下文不被云端持久化存储或用于训练。",
        en: "Guarantees zero server-side storage or model training on any code snippets.",
      },
    },
    {
      key: "localIndex",
      title: { zh: "本地语义代码库索引", en: "Local Codebase Indexing" },
      desc: {
        zh: "增量计算 AST 向量索引并尊重 .traceignore 敏感文件边界。",
        en: "Incrementally indexes workspace AST chunks while honoring .traceignore rules.",
      },
    },
    {
      key: "ghostTab",
      title: { zh: "启用多行 Tab 幽灵补全", en: "Multi-Line Ghost Tab Completions" },
      desc: {
        zh: "输入暂停 40ms 后自动以低对比斜体预测后续编辑块。",
        en: "Predicts next-edit code blocks in muted italic ghost typography after 40ms.",
      },
    },
    {
      key: "autoRunTerminal",
      title: { zh: "允许 Agent 自动执行终端命令", en: "Auto-Run Agent Terminal Commands" },
      desc: {
        zh: "关闭时每条构建或迁移命令均需手动按 ⌘⏎ 确认执行。",
        en: "When off, every shell command requires explicit ⌘⏎ developer approval.",
      },
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--crs-bg-canvas)",
        color: "var(--crs-ink)",
        fontFamily: "var(--crs-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--crs-border)] pb-4">
          <div className="flex items-center gap-2.5">
            <TraceMark className="h-6 w-6 text-[var(--crs-ink)]" />
            <div>
              <h1 className="text-base font-semibold tracking-[-0.02em]">
                {isZh
                  ? "TraceIDE 隐私守护、索引规则与模型路由"
                  : "TraceIDE Privacy, Indexing & Model Routing"}
              </h1>
              <p className="text-xs text-[var(--crs-ink-secondary)]">
                {isZh
                  ? "带实时表单校验的端点配置、.traceignore 安全隔离与快捷键偏好"
                  : "Validated custom gateway setup, .traceignore guardrails, and keyboard-first preferences"}
              </p>
            </div>
          </div>
          <CrsBadge tone="add">
            <CrsIcon icon={ShieldCheck} size="xs" />
            <span>{prefs.privacyMode ? "SOC2 · Privacy ON" : "Standard Cloud"}</span>
          </CrsBadge>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Validated Custom Gateway & .traceignore Form */}
          <CrsPanel className="min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <CrsIcon icon={KeyRound} size="sm" className="text-[var(--crs-accent-ink)]" />
                <span>
                  {isZh
                    ? "自定义模型网关与 .traceignore 校验"
                    : "Custom Model Gateway & .traceignore"}
                </span>
              </h2>
              <CrsKbd>⌘,</CrsKbd>
            </div>

            <form noValidate onSubmit={handleSaveConfig} className="space-y-4">
              <CrsTextField
                id="crs-gateway-url"
                type="url"
                label={isZh ? "企业推理网关 Base URL" : "Enterprise Inference Base URL"}
                value={baseUrl}
                onChange={(e) => {
                  setBaseUrl(e.target.value);
                  if (urlError) setUrlError(null);
                  setSavedBanner(false);
                }}
                error={urlError}
                hint={
                  isZh
                    ? "须为 HTTPS 端点，支持自托管代理或 VPC 网关"
                    : "Must use HTTPS; supports self-hosted proxies and VPC endpoints"
                }
                style={{ fontFamily: "var(--crs-font-mono)" }}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <CrsTextField
                  id="crs-workspace-token"
                  type="password"
                  label={isZh ? "工作区访问令牌" : "Workspace Access Token"}
                  value={tokenVal}
                  onChange={(e) => {
                    setTokenVal(e.target.value);
                    if (tokenError) setTokenError(null);
                    setSavedBanner(false);
                  }}
                  error={tokenError}
                  placeholder="trc_live_..."
                  style={{ fontFamily: "var(--crs-font-mono)" }}
                />

                <CrsTextField
                  id="crs-ignore-glob"
                  label={isZh ? ".traceignore 排除规则" : ".traceignore Exclusion Globs"}
                  value={ignoreGlob}
                  onChange={(e) => {
                    setIgnoreGlob(e.target.value);
                    if (globError) setGlobError(null);
                    setSavedBanner(false);
                  }}
                  error={globError}
                  placeholder=".env*, secrets/**"
                  style={{ fontFamily: "var(--crs-font-mono)" }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--crs-border)] pt-3.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--crs-ink-muted)]">
                  <CrsIcon icon={FileCode2} size="xs" />
                  <span>
                    {isZh
                      ? "匹配文件永远不会进入向量索引或上下文"
                      : "Matched paths never enter index or prompt context"}
                  </span>
                </span>
                <CrsButton type="submit" variant="primary" size="sm" loading={saving}>
                  <span>
                    {saving
                      ? isZh
                        ? "正在验证…"
                        : "Verifying…"
                      : isZh
                        ? "验证并保存配置"
                        : "Verify & Save"}
                  </span>
                </CrsButton>
              </div>
            </form>

            {savedBanner ? (
              <div
                style={{
                  backgroundColor: "var(--crs-diff-add-bg)",
                  borderColor: "var(--crs-diff-add-bar)",
                  borderRadius: "var(--crs-radius-sm)",
                  color: "var(--crs-diff-add-ink)",
                }}
                className="crs-diff-settle flex items-center gap-2 border px-3 py-2.5 text-xs font-medium"
              >
                <CrsIcon icon={CheckCircle2} size="sm" />
                <span>
                  {isZh
                    ? "网关握手成功，.traceignore 规则已同步至本地索引守护进程。"
                    : "Gateway handshake succeeded and .traceignore rules synced to local indexer."}
                </span>
              </div>
            ) : null}
          </CrsPanel>

          {/* Right: Editor & Privacy Guardrail Switches */}
          <CrsPanel className="min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <CrsIcon icon={Lock} size="sm" />
                <span>{isZh ? "编辑器行为与安全边界" : "Editor & Privacy Guardrails"}</span>
              </h2>
              <CrsBadge tone="neutral">Local</CrsBadge>
            </div>

            <div className="divide-y divide-[var(--crs-border)]">
              {prefRows.map((row) => (
                <div
                  key={row.key}
                  className="flex items-start justify-between gap-3 py-3 first:pt-1 last:pb-0"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-xs font-semibold text-[var(--crs-ink)]">
                      {row.title[locale]}
                    </div>
                    <p className="text-[11px] leading-relaxed text-[var(--crs-ink-secondary)]">
                      {row.desc[locale]}
                    </p>
                  </div>
                  <CrsSwitch
                    checked={prefs[row.key]}
                    onChange={() => togglePref(row.key)}
                    ariaLabel={row.title[locale]}
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--crs-border)] pt-3.5 text-[11px] text-[var(--crs-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <CrsIcon icon={Database} size="xs" />
                <span className="crs-tabular">4,280 / 4,280 files indexed</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <CrsIcon icon={Terminal} size="xs" />
                <span>{prefs.autoRunTerminal ? "Auto-exec" : "Ask ⌘⏎"}</span>
              </span>
            </div>
          </CrsPanel>
        </div>
      </div>
    </div>
  );
}
