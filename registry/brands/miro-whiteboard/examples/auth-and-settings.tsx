import {
  Check,
  KeyRound,
  Mail,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  BoardSparkMark,
  MroAlert,
  MroBadge,
  MroButton,
  MroFloatingToolbar,
  MroIcon,
  MroInput,
  MroSectionHeader,
  MroSwitch,
  type MroLocale,
  type MroStickyTone,
} from "../primitives";

const DEFAULT_TONE_CHOICES: Array<{
  id: MroStickyTone;
  zh: string;
  en: string;
  bg: string;
  border: string;
  ink: string;
  meta: string;
}> = [
  {
    id: "sun",
    zh: "阳光黄（默认）",
    en: "Sun Yellow",
    bg: "var(--mro-sticky-sun-bg)",
    border: "var(--mro-sticky-sun-border)",
    ink: "var(--mro-sticky-sun-ink)",
    meta: "var(--mro-sticky-sun-meta)",
  },
  {
    id: "mint",
    zh: "薄荷鼠尾草",
    en: "Mint Sage",
    bg: "var(--mro-sticky-mint-bg)",
    border: "var(--mro-sticky-mint-border)",
    ink: "var(--mro-sticky-mint-ink)",
    meta: "var(--mro-sticky-mint-meta)",
  },
  {
    id: "coral",
    zh: "珊瑚玫瑰粉",
    en: "Coral Rose",
    bg: "var(--mro-sticky-coral-bg)",
    border: "var(--mro-sticky-coral-border)",
    ink: "var(--mro-sticky-coral-ink)",
    meta: "var(--mro-sticky-coral-meta)",
  },
  {
    id: "sky",
    zh: "天空冰蓝",
    en: "Sky Ice",
    bg: "var(--mro-sticky-sky-bg)",
    border: "var(--mro-sticky-sky-border)",
    ink: "var(--mro-sticky-sky-ink)",
    meta: "var(--mro-sticky-sky-meta)",
  },
];

const SEAT_ROLES = [
  {
    role: { zh: "工作坊主持人", en: "Workshop Facilitator" },
    editStickies: true,
    controlTimer: true,
    exportSummary: true,
    guestLimit: "Unlimited",
  },
  {
    role: { zh: "团队协作者", en: "Squad Collaborator" },
    editStickies: true,
    controlTimer: false,
    exportSummary: true,
    guestLimit: "50 / board",
  },
  {
    role: { zh: "免登录访客（邀请码）", en: "Guest Pass (Invite Code)" },
    editStickies: true,
    controlTimer: false,
    exportSummary: false,
    guestLimit: "24h token",
  },
  {
    role: { zh: "只读观察员", en: "Read-Only Observer" },
    editStickies: false,
    controlTimer: false,
    exportSummary: true,
    guestLimit: "Unlimited",
  },
];

export default function MiroWhiteboardAuthAndSettings({ locale = "zh" }: { locale?: MroLocale }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("lin.shu@boardspark.studio");
  const [inviteCode, setInviteCode] = React.useState("BSK-2026-48");
  const [submitting, setSubmitting] = React.useState(false);
  const [verifiedNotice, setVerifiedNotice] = React.useState(false);

  const [snapToGrid, setSnapToGrid] = React.useState(true);
  const [showLiveCursors, setShowLiveCursors] = React.useState(true);
  const [anonymousVoting, setAnonymousVoting] = React.useState(false);
  const [timerChime, setTimerChime] = React.useState(true);
  const [defaultTone, setDefaultTone] = React.useState<MroStickyTone>("sun");

  const emailError =
    email.trim().length === 0
      ? isZh
        ? "请输入主持人工作邮箱。"
        : "Facilitator email is required."
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? isZh
          ? "邮箱格式不正确，例如 lin.shu@boardspark.studio。"
          : "Enter a valid email such as lin.shu@boardspark.studio."
        : undefined;

  const codeError =
    inviteCode.trim().length === 0
      ? isZh
        ? "请输入白板通行邀请码。"
        : "Board invite code is required."
      : !/^BSK-\d{4}-[A-Z0-9]{2}$/.test(inviteCode.trim())
        ? isZh
          ? "邀请码需符合 BSK-2026-48 格式。"
          : "Code must follow BSK-2026-48 format."
        : undefined;

  const canSubmit = !emailError && !codeError;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setVerifiedNotice(true);
    }, 550);
  };

  return (
    <div
      style={{ color: "var(--mro-ink)", fontFamily: "var(--mro-font-sans)" }}
      className="mro-dot-grid min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Floating Header */}
        <MroFloatingToolbar
          ariaLabel={isZh ? "工作坊权限与偏好顶栏" : "Workshop access & settings bar"}
          className="justify-between px-3.5 py-2.5"
        >
          <BoardSparkMark
            locale={locale}
            subtitle={isZh ? "主持人通行证与点阵画布偏好" : "Facilitator Pass & Canvas Preferences"}
          />
          <MroBadge tone="cobalt">
            <MroIcon icon={ShieldCheck} size="xs" />
            <span>{isZh ? "SSO + 访客通行码保护" : "SSO + Guest Pass Guard"}</span>
          </MroBadge>
        </MroFloatingToolbar>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Card: Validated Facilitator Sign-In & Board Invite Code */}
          <section
            style={{
              backgroundColor: "var(--mro-surface)",
              borderColor: "var(--mro-border)",
              borderRadius: "var(--mro-radius-lg)",
              boxShadow: "var(--mro-shadow-card)",
            }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-6"
          >
            <MroSectionHeader
              eyebrow={isZh ? "工作坊身份校验" : "WORKSHOP ACCESS"}
              title={isZh ? "加入或主持板火白板房间" : "Join or Host a BoardSpark Room"}
              description={
                isZh
                  ? "输入工作邮箱与房间通行码即可进入实时点阵白板，表单支持实时无障碍校验。"
                  : "Enter your work email and room pass code with live aria-invalid feedback."
              }
            />

            <form onSubmit={handleSubmit} className="space-y-4">
              <MroInput
                id="mro-auth-email"
                type="email"
                label={isZh ? "主持人 / 成员工作邮箱" : "Facilitator or Member Email"}
                value={email}
                onChange={(v) => {
                  setEmail(v);
                  setVerifiedNotice(false);
                }}
                placeholder="lin.shu@boardspark.studio"
                leftIcon={<MroIcon icon={Mail} size="sm" />}
                error={emailError}
              />

              <MroInput
                id="mro-auth-code"
                label={isZh ? "白板房间邀请码" : "Board Invite Pass Code"}
                value={inviteCode}
                onChange={(v) => {
                  setInviteCode(v);
                  setVerifiedNotice(false);
                }}
                placeholder="BSK-2026-48"
                leftIcon={<MroIcon icon={KeyRound} size="sm" />}
                hint={
                  isZh
                    ? "格式：BSK-年份-两位房号（例如 BSK-2026-48）"
                    : "Format: BSK-YYYY-XX (e.g. BSK-2026-48)"
                }
                error={codeError}
              />

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <MroButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={!canSubmit}
                  loading={submitting}
                  leftIcon={<MroIcon icon={Sparkles} size="sm" />}
                >
                  {isZh ? "验证并进入白板" : "Verify & Enter Canvas"}
                </MroButton>
                <MroButton
                  variant="default"
                  size="sm"
                  leftIcon={<MroIcon icon={Check} size="xs" />}
                  onClick={() => {
                    setEmail("lin.shu@boardspark.studio");
                    setInviteCode("BSK-2026-48");
                  }}
                >
                  {isZh ? "填入有效凭证" : "Fill Valid"}
                </MroButton>
                <MroButton
                  variant="ghost"
                  size="sm"
                  leftIcon={<MroIcon icon={RefreshCw} size="xs" />}
                  onClick={() => {
                    setEmail("invalid-email");
                    setInviteCode("ERR-99");
                    setVerifiedNotice(false);
                  }}
                >
                  {isZh ? "测试校验报错" : "Test Errors"}
                </MroButton>
              </div>
            </form>

            {verifiedNotice ? (
              <MroAlert
                tone="success"
                title={
                  isZh
                    ? "通行证核验通过，主持人权限已激活"
                    : "Pass Verified — Facilitator Role Active"
                }
              >
                {isZh
                  ? `已绑定 ${email} 至房间 ${inviteCode}，可控制计时器与匿名圆点投票。`
                  : `Bound ${email} to room ${inviteCode} with timer and dot-voting controls.`}
              </MroAlert>
            ) : null}
          </section>

          {/* Right Card: Canvas Preferences & Default Sticky Tone Picker */}
          <section
            style={{
              backgroundColor: "var(--mro-surface)",
              borderColor: "var(--mro-border)",
              borderRadius: "var(--mro-radius-lg)",
              boxShadow: "var(--mro-shadow-card)",
            }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-6"
          >
            <MroSectionHeader
              eyebrow={isZh ? "点阵画布与仪式设置" : "CANVAS & FACILITATION PREFS"}
              title={isZh ? "协作交互与默认便签色盘" : "Canvas Controls & Default Sticky Tone"}
            />

            <div className="space-y-2.5">
              <MroSwitch
                label={isZh ? "点阵网格自动吸附（20px）" : "Snap to 20px Dot Grid"}
                description={
                  isZh
                    ? "移动便签与泳道框架时自动对齐至点阵交点。"
                    : "Align moved stickies and frames smoothly to dot-grid points."
                }
                checked={snapToGrid}
                onChange={setSnapToGrid}
              />
              <MroSwitch
                label={isZh ? "显示多人实时协作者光标" : "Show Live Collaborator Cursors"}
                description={
                  isZh
                    ? "在画布上显示紫/青/珊瑚色光标胶囊，大型会议可随时关闭降噪。"
                    : "Display Violet/Teal/Coral cursor pills; mute during large town halls."
                }
                checked={showLiveCursors}
                onChange={setShowLiveCursors}
              />
              <MroSwitch
                label={isZh ? "开启匿名圆点投票模式" : "Anonymous Dot-Voting Mode"}
                description={
                  isZh
                    ? "倒计时结束前隐藏投票者与便签作者缩写，减少从众偏差。"
                    : "Hide author initials and live votes until the timer concludes."
                }
                checked={anonymousVoting}
                onChange={setAnonymousVoting}
              />
              <MroSwitch
                label={isZh ? "倒计时结束轻柔提示音" : "Gentle Chime on Timer End"}
                checked={timerChime}
                onChange={setTimerChime}
              />
            </div>

            <div className="space-y-2 pt-1">
              <div
                style={{ color: "var(--mro-ink)" }}
                className="flex items-center gap-1.5 text-[12.5px] font-bold"
              >
                <MroIcon icon={SlidersHorizontal} size="xs" />
                <span>{isZh ? "快捷新建便签默认色盘" : "Default New-Sticky Tone"}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {DEFAULT_TONE_CHOICES.map((tone) => {
                  const selected = defaultTone === tone.id;
                  return (
                    <button
                      key={tone.id}
                      type="button"
                      onClick={() => setDefaultTone(tone.id)}
                      aria-pressed={selected}
                      style={{
                        backgroundColor: tone.bg,
                        borderColor: selected ? "var(--mro-primary)" : tone.border,
                        color: tone.ink,
                        borderRadius: "var(--mro-radius-sticky)",
                        boxShadow: selected
                          ? "0 0 0 2px var(--mro-primary)"
                          : "var(--mro-shadow-sticky)",
                      }}
                      className="mro-ctrl mro-focus flex cursor-pointer items-center justify-between gap-2 border px-3 py-2.5 text-left"
                    >
                      <span className="truncate text-[12px] font-bold">
                        {isZh ? tone.zh : tone.en}
                      </span>
                      {selected ? <MroIcon icon={Check} size="xs" /> : null}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Workspace Seat & Guest Permission Matrix (Wrapped in overflow-x-auto) */}
        <section
          style={{
            backgroundColor: "var(--mro-surface)",
            borderColor: "var(--mro-border)",
            borderRadius: "var(--mro-radius-lg)",
            boxShadow: "var(--mro-shadow-card)",
          }}
          className="space-y-4 border p-5"
        >
          <MroSectionHeader
            eyebrow={isZh ? "团队席位权限" : "PERMISSION MATRIX"}
            title={
              isZh
                ? "板火工作坊角色与访客权益对照表"
                : "BoardSpark Workshop Role & Guest Permissions"
            }
          />

          <div
            style={{ borderColor: "var(--mro-border)", borderRadius: "var(--mro-radius-md)" }}
            className="overflow-x-auto border"
          >
            <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--mro-surface-elevated)",
                    borderBottomColor: "var(--mro-border)",
                    color: "var(--mro-ink-secondary)",
                  }}
                  className="border-b text-[11.5px] font-bold uppercase"
                >
                  <th className="px-3.5 py-2.5">{isZh ? "协作角色" : "Role"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "编辑与贴便签" : "Edit Stickies"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "投票计时器控制" : "Voting Timer"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "导出复盘纪要" : "Export Summary"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "会话额度" : "Session Limit"}</th>
                </tr>
              </thead>
              <tbody>
                {SEAT_ROLES.map((row) => (
                  <tr
                    key={row.role.en}
                    style={{ borderBottomColor: "var(--mro-border)" }}
                    className="border-b last:border-b-0"
                  >
                    <td style={{ color: "var(--mro-ink)" }} className="px-3.5 py-2.5 font-bold">
                      {isZh ? row.role.zh : row.role.en}
                    </td>
                    <td className="px-3.5 py-2.5">
                      <MroBadge tone={row.editStickies ? "success" : "neutral"}>
                        {row.editStickies
                          ? isZh
                            ? "允许"
                            : "Allowed"
                          : isZh
                            ? "仅查看"
                            : "View Only"}
                      </MroBadge>
                    </td>
                    <td className="px-3.5 py-2.5">
                      <MroBadge tone={row.controlTimer ? "cobalt" : "neutral"}>
                        {row.controlTimer
                          ? isZh
                            ? "主持人控制"
                            : "Host Control"
                          : isZh
                            ? "同步观看"
                            : "Follow"}
                      </MroBadge>
                    </td>
                    <td className="px-3.5 py-2.5">
                      <MroBadge tone={row.exportSummary ? "sun" : "neutral"}>
                        {row.exportSummary
                          ? isZh
                            ? "支持导出"
                            : "Enabled"
                          : isZh
                            ? "受限"
                            : "Restricted"}
                      </MroBadge>
                    </td>
                    <td
                      style={{ color: "var(--mro-ink-muted)", fontFamily: "var(--mro-font-mono)" }}
                      className="mro-tabular px-3.5 py-2.5 text-[12px] font-semibold"
                    >
                      {row.guestLimit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
