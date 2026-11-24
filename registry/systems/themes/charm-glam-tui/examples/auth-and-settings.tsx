import { Check, CheckCircle2, Copy, KeyRound, Palette, Sparkles, Wand2 } from "lucide-react";
import * as React from "react";
import {
  ChmBox,
  ChmButton,
  ChmGradientBar,
  ChmHelpFooter,
  ChmIcon,
  ChmInput,
  ChmPill,
  ChmSpinner,
  ChmTabs,
  ChmToggle,
  type ChmBorderStyle,
  type ChmLocale,
  type ChmSpinnerVariant,
} from "../primitives";

type GradientPreset = "charm-classic" | "gum-rose" | "mint-aurora";
type ExportFormat = "go" | "json";

const GRADIENTS: Record<
  GradientPreset,
  { labelZh: string; labelEn: string; hexStops: string[]; css: string }
> = {
  "charm-classic": {
    labelZh: "Charm 经典 (粉 → 紫 → 薄荷)",
    labelEn: "Charm Classic (#FF75B5 → #7D56F4 → #04B575)",
    hexStops: ["#FF75B5", "#7D56F4", "#04B575"],
    css: "linear-gradient(90deg, #ff75b5 0%, #7d56f4 52%, #04b575 100%)",
  },
  "gum-rose": {
    labelZh: "Gum 玫瑰 (玫瑰红 → 丝绒紫)",
    labelEn: "Gum Rose (#F25D94 → #7D56F4 → #FF75B5)",
    hexStops: ["#F25D94", "#7D56F4", "#FF75B5"],
    css: "linear-gradient(90deg, #f25d94 0%, #7d56f4 55%, #ff75b5 100%)",
  },
  "mint-aurora": {
    labelZh: "薄荷极光 (薄荷青 → 丝绒紫)",
    labelEn: "Mint Aurora (#04B575 → #7D56F4 → #FFB86C)",
    hexStops: ["#04B575", "#7D56F4", "#FFB86C"],
    css: "linear-gradient(90deg, #04b575 0%, #7d56f4 55%, #ffb86c 100%)",
  },
};

export default function CharmGlamTuiAuthAndSettings({ locale = "zh" }: { locale?: ChmLocale }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<"huh" | "exporter">("huh");

  // Huh? Interactive CLI Auth Form State
  const [sshUser, setSshUser] = React.useState("charm@velvet.sh");
  const [apiToken, setApiToken] = React.useState("VELVET-7D56F4-GLAM");
  const [passphrase, setPassphrase] = React.useState("BubbleTea#2026");
  const [envTarget, setEnvTarget] = React.useState<"production" | "staging" | "local">(
    "production"
  );
  const [errors, setErrors] = React.useState<{
    sshUser?: string;
    apiToken?: string;
    passphrase?: string;
  }>({});
  const [authed, setAuthed] = React.useState(false);

  // Live Border / Spinner / Gradient Config Exporter State
  const [borderStyle, setBorderStyle] = React.useState<ChmBorderStyle>("rounded");
  const [spinnerStyle, setSpinnerStyle] = React.useState<ChmSpinnerVariant>("braille");
  const [gradPreset, setGradPreset] = React.useState<GradientPreset>("charm-classic");
  const [animateBars, setAnimateBars] = React.useState(true);
  const [showBlocks, setShowBlocks] = React.useState(true);
  const [showKeyFooter, setShowKeyFooter] = React.useState(true);
  const [exportFmt, setExportFmt] = React.useState<ExportFormat>("go");
  const [copiedExport, setCopiedExport] = React.useState(false);

  function handleValidate(e: React.FormEvent) {
    e.preventDefault();
    const next: { sshUser?: string; apiToken?: string; passphrase?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sshUser.trim())) {
      next.sshUser = isZh
        ? "请输入有效的 SSH 开发者邮箱（例：charm@velvet.sh）。"
        : "Enter a valid SSH developer email (e.g. charm@velvet.sh).";
    }
    if (!/^VELVET-[A-Z0-9-]{6,}$/i.test(apiToken.trim())) {
      next.apiToken = isZh
        ? "令牌必须以 VELVET- 开头且总长不少于 13 位（例：VELVET-7D56F4-GLAM）。"
        : "Token must start with VELVET- and be >= 13 chars (e.g. VELVET-7D56F4-GLAM).";
    }
    if (passphrase.length < 8) {
      next.passphrase = isZh
        ? "密钥口令不得少于 8 个字符。"
        : "Key passphrase must be at least 8 characters.";
    }
    setErrors(next);
    setAuthed(Object.keys(next).length === 0);
  }

  function handleDemoAutofill() {
    setSshUser("charm@velvet.sh");
    setApiToken("VELVET-7D56F4-GLAM");
    setPassphrase("BubbleTea#2026");
    setEnvTarget("production");
    setErrors({});
    setAuthed(true);
  }

  function handleTriggerErrors() {
    setSshUser("invalid-handle");
    setApiToken("BAD-KEY");
    setPassphrase("1234");
    setAuthed(false);
    setErrors({
      sshUser: isZh
        ? "请输入有效的 SSH 开发者邮箱（例：charm@velvet.sh）。"
        : "Enter a valid SSH developer email (e.g. charm@velvet.sh).",
      apiToken: isZh
        ? "令牌必须以 VELVET- 开头且总长不少于 13 位（例：VELVET-7D56F4-GLAM）。"
        : "Token must start with VELVET- and be >= 13 chars (e.g. VELVET-7D56F4-GLAM).",
      passphrase: isZh
        ? "密钥口令不得少于 8 个字符。"
        : "Key passphrase must be at least 8 characters.",
    });
  }

  const goBorderFn =
    borderStyle === "thick"
      ? "ThickBorder()"
      : borderStyle === "double"
        ? "DoubleBorder()"
        : borderStyle === "normal"
          ? "NormalBorder()"
          : "RoundedBorder()";

  const exportedConfig =
    exportFmt === "go"
      ? `// VelvetCLI Lip Gloss + Bubbletea Theme Config
var Theme = struct {
  Border   lipgloss.Border
  Spinner  string
  Gradient []string
  KeyHelp  bool
}{
  Border:   lipgloss.${goBorderFn},
  Spinner:  "${spinnerStyle}",
  Gradient: []string{"${GRADIENTS[gradPreset].hexStops.join('", "')}"},
  KeyHelp:  ${String(showKeyFooter)},
}`
      : JSON.stringify(
          {
            theme: "charm-glam-tui",
            border: borderStyle,
            spinner: spinnerStyle,
            gradient: {
              preset: gradPreset,
              stops: GRADIENTS[gradPreset].hexStops,
              animated: animateBars,
              blockMeter: showBlocks,
            },
            adaptiveColor: {
              darkCanvas: "#17151f",
              lightCanvas: "#fffdf5",
              violet: "#7D56F4",
              pink: "#FF75B5",
              rose: "#F25D94",
              mint: "#04B575",
            },
            helpFooter: showKeyFooter,
          },
          null,
          2
        );

  function handleCopyExport() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(exportedConfig).catch(() => {});
    }
    setCopiedExport(true);
    window.setTimeout(() => setCopiedExport(false), 1600);
  }

  return (
    <div className="chm-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1120px] px-4 py-6 sm:px-8 sm:py-8">
        <ChmBox
          borderStyle={borderStyle}
          accent={Object.keys(errors).length > 0 && section === "huh" ? "rose" : "violet"}
          title={
            isZh
              ? "Huh? 交互式终端认证表单与 Lip Gloss 配置导出台"
              : "Huh? Interactive CLI Auth Form & Lip Gloss Config Exporter"
          }
          badge={
            <ChmPill tone={authed ? "mint" : "violet"}>
              {authed
                ? isZh
                  ? "✓ SSH 已验证"
                  : "✓ SSH AUTHED"
                : `BORDER:${borderStyle.toUpperCase()}`}
            </ChmPill>
          }
        >
          <div className="space-y-5">
            <ChmTabs
              value={section}
              onChange={setSection}
              options={[
                { value: "huh", label: isZh ? "01 · Huh? 终端认证" : "01 · Huh? CLI Auth" },
                {
                  value: "exporter",
                  label: isZh ? "02 · 边框 / 旋转器 / 配置导出" : "02 · Config Exporter",
                },
              ]}
            />

            {section === "huh" ? (
              <form onSubmit={handleValidate} className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-7">
                  {/* Group 1: Identity */}
                  <div
                    style={{
                      borderColor:
                        errors.sshUser || errors.apiToken
                          ? "var(--chm-coral)"
                          : "var(--chm-border-subtle)",
                      backgroundColor: "var(--chm-bg-elevated)",
                    }}
                    className="space-y-3.5 rounded-[6px] border p-4"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-[var(--chm-violet-text)]">
                      <span>
                        {isZh ? "STEP 1 / 2 · SSH 身份与访问令牌" : "STEP 1 / 2 · IDENTITY & TOKEN"}
                      </span>
                      <ChmPill tone={errors.sshUser || errors.apiToken ? "coral" : "violet"}>
                        huh.NewGroup
                      </ChmPill>
                    </div>
                    <ChmInput
                      label={isZh ? "SSH 开发者邮箱" : "SSH Developer Email"}
                      value={sshUser}
                      onChange={(e) => setSshUser(e.target.value)}
                      error={errors.sshUser}
                      validMessage={
                        authed && !errors.sshUser
                          ? isZh
                            ? "已匹配公钥 SHA256:7d56f4"
                            : "Matched SSH key SHA256:7d56f4"
                          : undefined
                      }
                    />
                    <ChmInput
                      label={isZh ? "VelvetCLI 令牌 (VELVET-*)" : "VelvetCLI Token (VELVET-*)"}
                      value={apiToken}
                      onChange={(e) => setApiToken(e.target.value)}
                      error={errors.apiToken}
                      validMessage={
                        authed && !errors.apiToken
                          ? isZh
                            ? "令牌权限：deploy + tokens:write"
                            : "Scopes verified: deploy + tokens:write"
                          : undefined
                      }
                    />
                  </div>

                  {/* Group 2: Security & Target Environment */}
                  <div
                    style={{
                      borderColor: errors.passphrase
                        ? "var(--chm-coral)"
                        : "var(--chm-border-subtle)",
                      backgroundColor: "var(--chm-bg-elevated)",
                    }}
                    className="space-y-3.5 rounded-[6px] border p-4"
                  >
                    <div className="text-xs font-bold text-[var(--chm-violet-text)]">
                      {isZh
                        ? "STEP 2 / 2 · 密钥口令与目标集群"
                        : "STEP 2 / 2 · PASSPHRASE & TARGET"}
                    </div>
                    <ChmInput
                      label={isZh ? "SSH 密钥口令" : "SSH Key Passphrase"}
                      type="password"
                      value={passphrase}
                      onChange={(e) => setPassphrase(e.target.value)}
                      error={errors.passphrase}
                    />
                    <div>
                      <div className="mb-1.5 text-xs font-bold text-[var(--chm-violet-text)]">
                        ┃ {isZh ? "目标环境 (gum choose)" : "Target Cluster (gum choose)"}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(["production", "staging", "local"] as const).map((env) => (
                          <ChmButton
                            key={env}
                            size="sm"
                            variant={envTarget === env ? "pink" : "outline"}
                            onClick={() => setEnvTarget(env)}
                          >
                            {envTarget === env ? `▸ ${env}` : env}
                          </ChmButton>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <ChmButton type="submit" variant="pink">
                      <ChmIcon icon={KeyRound} size="xs" />
                      <span>{isZh ? "验证并连接终端" : "Verify & Connect"}</span>
                    </ChmButton>
                    <ChmButton variant="mint" onClick={handleDemoAutofill}>
                      <ChmIcon icon={Wand2} size="xs" />
                      <span>{isZh ? "一键演示填充" : "Demo Autofill"}</span>
                    </ChmButton>
                    <ChmButton variant="outline" onClick={handleTriggerErrors}>
                      <span>{isZh ? "触发校验报错" : "Test Errors"}</span>
                    </ChmButton>
                  </div>
                </div>

                <div className="min-w-0 space-y-4 lg:col-span-5">
                  <ChmBox borderStyle={borderStyle} title="huh.session.status" elevated>
                    <div className="space-y-3 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <ChmPill
                          tone={
                            authed ? "mint" : Object.keys(errors).length > 0 ? "coral" : "peach"
                          }
                        >
                          {authed
                            ? "SSH VERIFIED"
                            : Object.keys(errors).length > 0
                              ? "VALIDATION FAILED"
                              : "AWAITING SUBMIT"}
                        </ChmPill>
                        <ChmPill tone="violet">{envTarget.toUpperCase()}</ChmPill>
                      </div>
                      {authed ? (
                        <div className="flex items-start gap-2 text-[var(--chm-mint-text)]">
                          <ChmIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                          <span>
                            {isZh
                              ? `已通过 ${sshUser} 验证并接入 ${envTarget} 集群。现在可前往「02 · 配置导出」定制并导出 Lip Gloss Go/JSON 配置。`
                              : `Authenticated ${sshUser} for ${envTarget}. Switch to 02 · Config Exporter to export Go or JSON theme settings.`}
                          </span>
                        </div>
                      ) : (
                        <p className="leading-relaxed text-[var(--chm-ink-secondary)]">
                          {isZh
                            ? "Huh? 风格表单以 ┃ 竖线标记激活字段组，校验失败时立即以珊瑚红边框标出异常字段并提示修复方式。"
                            : "Huh? field groups anchor focus with a ┃ vertical rail, highlighting invalid inputs in coral with inline recovery hints."}
                        </p>
                      )}
                      <div
                        style={{
                          borderColor: "var(--chm-border-subtle)",
                          backgroundColor: "var(--chm-bg-sunken)",
                        }}
                        className="rounded-[4px] border p-2.5 text-[11px] text-[var(--chm-ink-muted)]"
                      >
                        <div>handle = {sshUser || "(empty)"}</div>
                        <div>token = {apiToken ? `${apiToken.slice(0, 10)}•••` : "(empty)"}</div>
                        <div>cluster = {envTarget}</div>
                      </div>
                    </div>
                  </ChmBox>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-6">
                  <div>
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[var(--chm-violet-text)]">
                      <ChmIcon icon={Palette} size="xs" />
                      <span>{isZh ? "Lip Gloss 四形态边框" : "Lip Gloss Border Geometry"}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        [
                          { id: "rounded", label: "╭╮ rounded" },
                          { id: "thick", label: "┏┓ thick" },
                          { id: "double", label: "╔╗ double" },
                          { id: "normal", label: "┌┐ normal" },
                        ] as const
                      ).map((item) => (
                        <ChmButton
                          key={item.id}
                          size="sm"
                          variant={borderStyle === item.id ? "pink" : "outline"}
                          onClick={() => setBorderStyle(item.id)}
                        >
                          {item.label}
                        </ChmButton>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[var(--chm-violet-text)]">
                      <ChmIcon icon={Sparkles} size="xs" />
                      <span>{isZh ? "Bubbletea 旋转器样式" : "Bubbletea Spinner Style"}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(["braille", "dot", "pulse"] as ChmSpinnerVariant[]).map((sp) => (
                        <ChmButton
                          key={sp}
                          size="sm"
                          variant={spinnerStyle === sp ? "violet" : "outline"}
                          onClick={() => setSpinnerStyle(sp)}
                        >
                          {sp}
                        </ChmButton>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-bold text-[var(--chm-violet-text)]">
                      {isZh ? "真彩渐变条预设" : "Gradient Progress Palette"}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(Object.keys(GRADIENTS) as GradientPreset[]).map((key) => (
                        <ChmButton
                          key={key}
                          size="sm"
                          variant={gradPreset === key ? "mint" : "outline"}
                          onClick={() => setGradPreset(key)}
                        >
                          {isZh ? GRADIENTS[key].labelZh : GRADIENTS[key].labelEn}
                        </ChmButton>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <ChmToggle
                      checked={animateBars}
                      onChange={setAnimateBars}
                      label={isZh ? "启用进度条真彩流光动画" : "Animate gradient shimmer"}
                    />
                    <ChmToggle
                      checked={showBlocks}
                      onChange={setShowBlocks}
                      label={isZh ? "显示 ANSI 块状进度刻度 [████████░░]" : "Show ANSI block meter"}
                    />
                    <ChmToggle
                      checked={showKeyFooter}
                      onChange={setShowKeyFooter}
                      label={isZh ? "显示底部键帽帮助栏" : "Show keycap help footer"}
                    />
                  </div>
                </div>

                {/* Live Preview + Exportable Go / JSON Config */}
                <div className="min-w-0 space-y-4 lg:col-span-6">
                  <ChmBox
                    borderStyle={borderStyle}
                    title={`lipgloss.export (${exportFmt.toUpperCase()})`}
                    badge={
                      <ChmSpinner
                        active={animateBars}
                        variant={spinnerStyle}
                        label={spinnerStyle}
                      />
                    }
                    elevated
                  >
                    <div className="space-y-3 text-xs">
                      <ChmGradientBar
                        value={88}
                        animated={animateBars}
                        showBlocks={showBlocks}
                        customGradient={GRADIENTS[gradPreset].css}
                        label={isZh ? GRADIENTS[gradPreset].labelZh : GRADIENTS[gradPreset].labelEn}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex gap-1.5">
                          <ChmButton
                            size="sm"
                            variant={exportFmt === "go" ? "pink" : "outline"}
                            onClick={() => setExportFmt("go")}
                          >
                            Go Struct
                          </ChmButton>
                          <ChmButton
                            size="sm"
                            variant={exportFmt === "json" ? "pink" : "outline"}
                            onClick={() => setExportFmt("json")}
                          >
                            JSON Config
                          </ChmButton>
                        </div>
                        <ChmButton size="sm" variant="violet" onClick={handleCopyExport}>
                          <ChmIcon icon={copiedExport ? Check : Copy} size="xs" />
                          <span>
                            {copiedExport
                              ? isZh
                                ? "已复制"
                                : "Copied"
                              : isZh
                                ? "复制导出"
                                : "Copy Export"}
                          </span>
                        </ChmButton>
                      </div>

                      <pre
                        style={{
                          borderColor: "var(--chm-border-subtle)",
                          backgroundColor: "var(--chm-bg-sunken)",
                        }}
                        className="m-0 max-h-60 overflow-auto rounded-[4px] border p-3 text-[11px] leading-relaxed text-[var(--chm-ink)]"
                      >
                        {exportedConfig}
                      </pre>
                    </div>
                  </ChmBox>
                </div>
              </div>
            )}

            {showKeyFooter ? (
              <ChmHelpFooter
                items={[
                  {
                    keycap: "tab",
                    label: isZh ? "切页签" : "switch tab",
                    onClick: () => setSection((s) => (s === "huh" ? "exporter" : "huh")),
                  },
                  {
                    keycap: "b",
                    label: isZh ? "切边框" : "cycle border",
                    onClick: () =>
                      setBorderStyle((b) =>
                        b === "rounded"
                          ? "thick"
                          : b === "thick"
                            ? "double"
                            : b === "double"
                              ? "normal"
                              : "rounded"
                      ),
                  },
                  {
                    keycap: "s",
                    label: isZh ? "切旋转器" : "spinner",
                    onClick: () =>
                      setSpinnerStyle((k) =>
                        k === "braille" ? "dot" : k === "dot" ? "pulse" : "braille"
                      ),
                  },
                  { keycap: "enter", label: isZh ? "验证/提交" : "submit" },
                ]}
              />
            ) : null}
          </div>
        </ChmBox>
      </div>
    </div>
  );
}
