import { CheckCircle2, KeyRound, Palette } from "lucide-react";
import * as React from "react";
import {
  ChmBox,
  ChmButton,
  ChmGradientBar,
  ChmHelpFooter,
  ChmIcon,
  ChmInput,
  ChmPill,
  ChmTabs,
  ChmToggle,
  type ChmBorderStyle,
  type ChmLocale,
} from "../primitives";

type GradientPreset = "orchid-mint" | "violet-peach" | "coral-orchid";

const GRADIENTS: Record<GradientPreset, { labelZh: string; labelEn: string; css: string }> = {
  "orchid-mint": {
    labelZh: "兰花紫红 → 薄荷青",
    labelEn: "Orchid → Mint",
    css: "linear-gradient(90deg, #ff6bc4 0%, #a06dff 52%, #35e5a8 100%)",
  },
  "violet-peach": {
    labelZh: "电子紫 → 暖桃金",
    labelEn: "Violet → Peach",
    css: "linear-gradient(90deg, #7c4dff 0%, #c850c0 55%, #ffb86c 100%)",
  },
  "coral-orchid": {
    labelZh: "玫瑰珊瑚 → 兰花紫",
    labelEn: "Coral → Orchid",
    css: "linear-gradient(90deg, #ff5e7e 0%, #ff6bc4 52%, #a06dff 100%)",
  },
};

export default function CharmGlamTuiAuthAndSettings({ locale = "zh" }: { locale?: ChmLocale }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<"huh" | "theme">("huh");

  const [sshUser, setSshUser] = React.useState("nova@velvet.sh");
  const [apiToken, setApiToken] = React.useState("VELVET-2026-GLAM");
  const [passphrase, setPassphrase] = React.useState("BubbleTea#99");
  const [errors, setErrors] = React.useState<{
    sshUser?: string;
    apiToken?: string;
    passphrase?: string;
  }>({});
  const [authed, setAuthed] = React.useState(false);

  const [borderStyle, setBorderStyle] = React.useState<ChmBorderStyle>("rounded");
  const [gradPreset, setGradPreset] = React.useState<GradientPreset>("orchid-mint");
  const [animateBars, setAnimateBars] = React.useState(true);
  const [showKeyFooter, setShowKeyFooter] = React.useState(true);

  function handleValidate(e: React.FormEvent) {
    e.preventDefault();
    const next: { sshUser?: string; apiToken?: string; passphrase?: string } = {};
    if (!sshUser.includes("@")) {
      next.sshUser = isZh
        ? "请输入有效的 SSH 用户地址（含 @）。"
        : "Enter a valid SSH identity containing @.";
    }
    if (!/^VELVET-[A-Z0-9-]+$/i.test(apiToken.trim())) {
      next.apiToken = isZh
        ? "访问令牌须以 VELVET- 开头（例：VELVET-2026-GLAM）。"
        : "Access token must start with VELVET- (e.g. VELVET-2026-GLAM).";
    }
    if (passphrase.length < 8) {
      next.passphrase = isZh
        ? "终端口令长度不得少于 8 位。"
        : "Passphrase must be at least 8 characters.";
    }
    setErrors(next);
    setAuthed(Object.keys(next).length === 0);
  }

  return (
    <div className="chm-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1080px] px-4 py-6 sm:px-8 sm:py-8">
        <ChmBox
          borderStyle={borderStyle}
          title={
            isZh
              ? "Huh 交互式终端表单与 AdaptiveColor 调色台"
              : "Huh Interactive CLI Form & AdaptiveColor Studio"
          }
          badge={
            <ChmPill tone={authed ? "mint" : "violet"}>
              {authed ? (isZh ? "✓ 已验证" : "✓ AUTHED") : `BORDER:${borderStyle.toUpperCase()}`}
            </ChmPill>
          }
        >
          <div className="space-y-5">
            <ChmTabs
              value={section}
              onChange={setSection}
              options={[
                { value: "huh", label: isZh ? "Huh 终端认证" : "Huh CLI Auth" },
                { value: "theme", label: isZh ? "边框与渐变主题" : "Border & Gradient" },
              ]}
            />

            {section === "huh" ? (
              <form onSubmit={handleValidate} className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-7">
                  <ChmInput
                    label={isZh ? "SSH 开发者身份" : "SSH Developer Handle"}
                    value={sshUser}
                    onChange={(e) => setSshUser(e.target.value)}
                    error={errors.sshUser}
                  />
                  <ChmInput
                    label={isZh ? "VelvetCLI 令牌 (VELVET-*)" : "VelvetCLI Token (VELVET-*)"}
                    value={apiToken}
                    onChange={(e) => setApiToken(e.target.value)}
                    error={errors.apiToken}
                  />
                  <ChmInput
                    label={isZh ? "密钥口令" : "Key Passphrase"}
                    type="password"
                    value={passphrase}
                    onChange={(e) => setPassphrase(e.target.value)}
                    error={errors.passphrase}
                  />

                  <div className="flex flex-wrap gap-2">
                    <ChmButton type="submit" variant="orchid">
                      <ChmIcon icon={KeyRound} size="xs" />
                      <span>{isZh ? "确认并连接 SSH" : "Authenticate"}</span>
                    </ChmButton>
                    <ChmButton
                      variant="outline"
                      onClick={() => {
                        setSshUser("bad");
                        setApiToken("WRONG");
                        setPassphrase("123");
                        setAuthed(false);
                      }}
                    >
                      <span>{isZh ? "测试错误校验" : "Trigger Errors"}</span>
                    </ChmButton>
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  <ChmBox borderStyle={borderStyle} title="session.status" elevated>
                    <div className="space-y-3 text-xs">
                      <ChmPill tone={authed ? "mint" : "peach"}>
                        {authed ? "SSH VERIFIED" : "AWAITING INPUT"}
                      </ChmPill>
                      {authed ? (
                        <div className="flex items-start gap-2 text-[var(--chm-mint-text)]">
                          <ChmIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                          <span>
                            {isZh
                              ? "终端凭据已通过验证，现在可切换到「边框与渐变主题」实时预览 Lipgloss 样式。"
                              : "SSH credentials verified. Switch to Border & Gradient to customize Lipgloss chrome live."}
                          </span>
                        </div>
                      ) : (
                        <p className="leading-relaxed text-[var(--chm-ink-secondary)]">
                          {isZh
                            ? '所有 Huh 表单字段均带 > 命令行提示符、┃ 左竖线标签与 role="alert" 无障碍报错。'
                            : 'Every Huh form field pairs > command prompts and ┃ rail labels with role="alert" error boundaries.'}
                        </p>
                      )}
                    </div>
                  </ChmBox>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-7">
                  <div>
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[var(--chm-violet-text)]">
                      <ChmIcon icon={Palette} size="xs" />
                      <span>{isZh ? "Lipgloss Unicode 边框样式" : "Lipgloss Border Geometry"}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(["rounded", "thick", "normal"] as ChmBorderStyle[]).map((style) => (
                        <ChmButton
                          key={style}
                          size="sm"
                          variant={borderStyle === style ? "orchid" : "outline"}
                          onClick={() => setBorderStyle(style)}
                        >
                          {style === "rounded"
                            ? "╭╮ rounded"
                            : style === "thick"
                              ? "┏┓ thick"
                              : "┌┐ normal"}
                        </ChmButton>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-bold text-[var(--chm-violet-text)]">
                      {isZh ? "真彩渐变进度条预设" : "Gradient Progress Palette"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(Object.keys(GRADIENTS) as GradientPreset[]).map((key) => (
                        <ChmButton
                          key={key}
                          size="sm"
                          variant={gradPreset === key ? "orchid" : "outline"}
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
                      label={isZh ? "启用进度条真彩流动动画" : "Animate gradient shimmer"}
                    />
                    <ChmToggle
                      checked={showKeyFooter}
                      onChange={setShowKeyFooter}
                      label={isZh ? "显示底部快捷键帮助条" : "Show keycap help footer"}
                    />
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  <ChmBox borderStyle={borderStyle} title="lipgloss.preview" elevated>
                    <div className="space-y-3 text-xs">
                      <ChmGradientBar
                        value={86}
                        animated={animateBars}
                        customGradient={GRADIENTS[gradPreset].css}
                        label={isZh ? GRADIENTS[gradPreset].labelZh : GRADIENTS[gradPreset].labelEn}
                      />
                      <div className="space-y-1 text-[11px] text-[var(--chm-ink-muted)]">
                        <div>border = {borderStyle}</div>
                        <div>gradient = {gradPreset}</div>
                        <div>footer_help = {String(showKeyFooter)}</div>
                      </div>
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
                    onClick: () => setSection((s) => (s === "huh" ? "theme" : "huh")),
                  },
                  {
                    keycap: "b",
                    label: isZh ? "切边框" : "cycle border",
                    onClick: () =>
                      setBorderStyle((b) =>
                        b === "rounded" ? "thick" : b === "thick" ? "normal" : "rounded"
                      ),
                  },
                  { keycap: "enter", label: isZh ? "提交" : "submit" },
                ]}
              />
            ) : null}
          </div>
        </ChmBox>
      </div>
    </div>
  );
}
