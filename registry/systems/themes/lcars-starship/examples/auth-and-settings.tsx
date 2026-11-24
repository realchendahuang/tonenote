import {
  AlertCircle,
  Check,
  KeyRound,
  Radio,
  ShieldCheck,
  SlidersHorizontal,
  Terminal,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  LcarsAlertSwitch,
  LcarsBadge,
  LcarsElbowFrame,
  LcarsEmblemMark,
  LcarsIcon,
  LcarsInput,
  LcarsPillButton,
  LcarsToggle,
  lcarsConditionClass,
  type LcarsCondition,
  type LcarsLocale,
} from "../primitives";

type DensityMode = "compact" | "standard" | "extended";

interface AuthErrors {
  email?: string;
  commandCode?: string;
  passphrase?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COMMAND_CODE_RE = /^NCC-407-[A-Z0-9]{3,}$/i;

export default function LcarsAuthAndSettingsScene({ locale = "zh" }: { locale?: LcarsLocale }) {
  const isZh = locale === "zh";

  const [condition, setCondition] = React.useState<LcarsCondition>("normal");
  const [officerName, setOfficerName] = React.useState(
    isZh ? "伊芙琳·万斯中校 · 行动官" : "Cmdr. Evelyn Vance · Operations"
  );
  const [email, setEmail] = React.useState("e.vance@meridian-407.fleet");
  const [commandCode, setCommandCode] = React.useState("NCC-407-OPS9");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<AuthErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [authorized, setAuthorized] = React.useState(false);

  // LCARS Console Calibration State
  const [density, setDensity] = React.useState<DensityMode>("standard");
  const [pillAnimation, setPillAnimation] = React.useState(true);
  const [starchartGrid, setStarchartGrid] = React.useState(true);
  const [audioChirp, setAudioChirp] = React.useState(true);
  const [isolinearLock, setIsolinearLock] = React.useState(true);

  React.useEffect(() => {
    setOfficerName(isZh ? "伊芙琳·万斯中校 · 行动官" : "Cmdr. Evelyn Vance · Operations");
  }, [isZh]);

  const validate = (): AuthErrors => {
    const next: AuthErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的舰队值更通信地址（例如 e.vance@meridian-407.fleet）。"
        : "Enter a valid fleet officer email (e.g. e.vance@meridian-407.fleet).";
    }
    if (!COMMAND_CODE_RE.test(commandCode.trim())) {
      next.commandCode = isZh
        ? "指令权限编码必须以 NCC-407- 开头并附带至少 3 位字符（如 NCC-407-OPS9）。"
        : "Command code must start with NCC-407- followed by at least 3 characters (e.g. NCC-407-OPS9).";
    }
    if (passphrase.trim().length < 6) {
      next.passphrase = isZh
        ? "请输入至少 6 位舰桥指挥密令以通过语音/等线性核验。"
        : "Enter your bridge clearance passphrase (minimum 6 characters).";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setAuthorized(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setAuthorized(true);
    }, 340);
  };

  const fillDemoClearance = () => {
    setEmail("e.vance@meridian-407.fleet");
    setCommandCode("NCC-407-OPS9");
    setPassphrase("MERIDIAN-OMEGA-407");
    setErrors({});
  };

  const normalizedCode = commandCode.trim().toUpperCase() || "NCC-407-GUEST";

  return (
    <div
      className={`lcr-root min-h-full w-full overflow-x-hidden ${lcarsConditionClass(condition)}`}
    >
      <div className="mx-auto max-w-[1200px] px-3 py-6 sm:px-6 sm:py-10">
        <LcarsElbowFrame
          code="AUTH-407"
          title={isZh ? "舰桥指令权限核验与终端校准" : "BRIDGE AUTHORIZATION & CONSOLE CALIBRATION"}
          subtitle={authorized ? "CLEARANCE OMEGA-4" : "STANDBY LOCK"}
          footerCode="USS MERIDIAN NCC-407 // OFFICER PADD & ISOLINEAR CALIBRATION"
          condition={condition}
          railItems={[
            {
              code: "01-AUTH",
              label: isZh ? "权限核验" : "CLEARANCE",
              tone: "peach",
              active: true,
            },
            {
              code: "02-CAL",
              label: isZh ? "终端校准" : "CALIBRATE",
              tone: "amber",
              active: true,
            },
            {
              code: "03-PADD",
              label: isZh ? "电子铭牌" : "PADD ID",
              tone: "sky",
              active: true,
            },
          ]}
          headerSlot={
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <LcarsBadge tone={authorized ? "sky" : "amber"} solid={authorized}>
                  <LcarsIcon icon={authorized ? ShieldCheck : KeyRound} size="xs" />
                  <span>
                    {authorized
                      ? isZh
                        ? "OMEGA-4 指挥权限已解锁"
                        : "OMEGA-4 COMMAND AUTHORIZED"
                      : isZh
                        ? "待核验值更席位"
                        : "AWAITING OFFICER CLEARANCE"}
                  </span>
                </LcarsBadge>
                <LcarsBadge tone="muted">
                  <span>{density.toUpperCase()}</span>
                </LcarsBadge>
              </div>
              <LcarsAlertSwitch condition={condition} onChange={setCondition} locale={locale} />
            </div>
          }
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* LEFT COLUMN (6): Bridge Officer Command Authorization */}
            <section
              style={{
                borderColor: "var(--lcr-rule-strong)",
                backgroundColor: "var(--lcr-bg-surface)",
              }}
              className="min-w-0 rounded-[4px] border p-5 lg:col-span-6"
            >
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="lcr-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--lcr-peach-text)]">
                    {isZh ? "01 · 舰桥值更官身份核验" : "01 · BRIDGE OFFICER COMMAND AUTHORIZATION"}
                  </span>
                  <h1 className="lcr-display mt-1 text-2xl font-bold text-[var(--lcr-ink)]">
                    {isZh ? "解锁主舰桥与曲速核心控制权" : "Unlock Bridge & Warp Core Command"}
                  </h1>
                </div>
                <LcarsEmblemMark className="h-8 w-8 shrink-0 text-[var(--lcr-ink)]" />
              </div>

              {Object.keys(errors).length > 0 ? (
                <div
                  role="alert"
                  style={{
                    borderColor: "var(--lcr-crimson)",
                    backgroundColor: "var(--lcr-crimson-soft)",
                    color: "var(--lcr-crimson-text)",
                  }}
                  className="mb-4 flex items-start gap-2 rounded-[3px] border p-3 text-xs font-medium"
                >
                  <LcarsIcon icon={AlertCircle} size="xs" className="mt-0.5" />
                  <span>
                    {isZh
                      ? "等线性权限校验未通过：请修正下方标红的凭据字段后重新授权。"
                      : "Isolinear verification failed: correct the highlighted clearance fields below."}
                  </span>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <LcarsInput
                  id="lcr-officer-email"
                  type="email"
                  label={isZh ? "舰队子空间通信邮箱" : "FLEET OFFICER EMAIL"}
                  code="COMMS-ID"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setAuthorized(false);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="e.vance@meridian-407.fleet"
                  error={errors.email}
                />

                <LcarsInput
                  id="lcr-command-code"
                  type="text"
                  mono
                  label={isZh ? "子午号指令权限编码" : "COMMAND REGISTRY CODE"}
                  code="NCC-407-*"
                  value={commandCode}
                  onChange={(e) => {
                    setCommandCode(e.target.value);
                    setAuthorized(false);
                    if (errors.commandCode) {
                      setErrors((prev) => ({ ...prev, commandCode: undefined }));
                    }
                  }}
                  placeholder="NCC-407-OPS9"
                  error={errors.commandCode}
                />

                <LcarsInput
                  id="lcr-passphrase"
                  type="password"
                  label={isZh ? "指挥级别密令" : "CLEARANCE PASSPHRASE"}
                  code="OMEGA-4"
                  value={passphrase}
                  onChange={(e) => {
                    setPassphrase(e.target.value);
                    setAuthorized(false);
                    if (errors.passphrase) {
                      setErrors((prev) => ({ ...prev, passphrase: undefined }));
                    }
                  }}
                  placeholder={
                    isZh
                      ? "至少 6 位字符（留空提交可测试无障碍报错边界）"
                      : "Min. 6 chars (submit blank to test validation boundary)"
                  }
                  error={errors.passphrase}
                  hint={
                    isZh
                      ? "可点击「填入演示凭据」一键填充合规的 NCC-407 指挥权限。"
                      : "Click 'Fill Demo Clearance' to populate a verified NCC-407 command credential."
                  }
                />

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <LcarsPillButton type="submit" tone="peach" shape="cap-left" loading={submitting}>
                    {!submitting ? (
                      <LcarsIcon icon={authorized ? Check : UserCheck} size="xs" />
                    ) : null}
                    <span>
                      {submitting
                        ? isZh
                          ? "核验密令中..."
                          : "VERIFYING..."
                        : authorized
                          ? isZh
                            ? "指挥权限已激活"
                            : "COMMAND VERIFIED"
                          : isZh
                            ? "核验并解锁终端"
                            : "AUTHORIZE CONSOLE"}
                    </span>
                  </LcarsPillButton>

                  <LcarsPillButton
                    size="sm"
                    tone="sky"
                    shape="cap-right"
                    onClick={fillDemoClearance}
                  >
                    <span>{isZh ? "填入演示凭据" : "FILL DEMO CLEARANCE"}</span>
                  </LcarsPillButton>

                  {authorized ? (
                    <LcarsPillButton
                      size="sm"
                      tone="outline"
                      shape="pill"
                      onClick={() => {
                        setAuthorized(false);
                        setPassphrase("");
                      }}
                    >
                      <span>{isZh ? "锁定席位" : "LOCK CONSOLE"}</span>
                    </LcarsPillButton>
                  ) : null}
                </div>
              </form>

              {authorized ? (
                <div
                  style={{
                    borderColor: "var(--lcr-sky)",
                    backgroundColor: "var(--lcr-sky-soft)",
                  }}
                  className="lcr-panel-boot mt-5 space-y-2.5 rounded-[4px] border p-4 text-xs"
                >
                  <div className="lcr-mono inline-flex items-center gap-1.5 font-bold uppercase text-[var(--lcr-sky-text)]">
                    <LcarsIcon icon={ShieldCheck} size="xs" />
                    <span>
                      {isZh
                        ? `${normalizedCode} 已同步主舰桥值更权限`
                        : `${normalizedCode} SYNCED WITH MAIN BRIDGE WATCH`}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div
                      style={{
                        borderColor: "var(--lcr-rule)",
                        backgroundColor: "var(--lcr-bg-elevated)",
                      }}
                      className="rounded-[3px] border p-2.5"
                    >
                      <div className="lcr-mono text-[10px] text-[var(--lcr-amber-text)]">
                        {isZh ? "当前值更班次" : "ACTIVE WATCH SHIFT"}
                      </div>
                      <div className="mt-1 font-semibold text-[var(--lcr-ink)]">
                        {isZh ? "ALPHA 班 · 甲板 01 主舰桥" : "ALPHA SHIFT · DECK 01 BRIDGE"}
                      </div>
                    </div>
                    <div
                      style={{
                        borderColor: "var(--lcr-rule)",
                        backgroundColor: "var(--lcr-bg-elevated)",
                      }}
                      className="rounded-[3px] border p-2.5"
                    >
                      <div className="lcr-mono text-[10px] text-[var(--lcr-peach-text)]">
                        {isZh ? "核心授权范围" : "COMMAND SCOPE"}
                      </div>
                      <div className="mt-1 font-semibold text-[var(--lcr-ink)]">
                        {isZh ? "曲速核心 · 偏导护盾 · 星图" : "WARP · DEFLECTORS · SENSORS"}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </section>

            {/* RIGHT COLUMN (6): LCARS Console Calibration + Live Officer PADD Plate */}
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <section
                style={{
                  borderColor: "var(--lcr-rule-strong)",
                  backgroundColor: "var(--lcr-bg-surface)",
                }}
                className="min-w-0 rounded-[4px] border p-5"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div>
                    <span className="lcr-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--lcr-amber-text)]">
                      {isZh ? "02 · LCARS 终端显示与遥测校准" : "02 · LCARS CONSOLE CALIBRATION"}
                    </span>
                    <h2 className="lcr-display mt-1 text-xl font-bold text-[var(--lcr-ink)]">
                      {isZh
                        ? "戒备级别、遥测密度与光学栅格"
                        : "Condition Mode, Telemetry Density & Grid"}
                    </h2>
                  </div>
                  <LcarsIcon
                    icon={SlidersHorizontal}
                    size="md"
                    className="text-[var(--lcr-peach-text)]"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="lcr-mono mb-1.5 text-[10px] font-bold uppercase text-[var(--lcr-ink-muted)]">
                      {isZh ? "全舰戒备色轨模式" : "SHIPBOARD CONDITION PROFILE"}
                    </div>
                    <LcarsAlertSwitch
                      condition={condition}
                      onChange={setCondition}
                      locale={locale}
                    />
                  </div>

                  <div>
                    <div className="lcr-mono mb-1.5 text-[10px] font-bold uppercase text-[var(--lcr-ink-muted)]">
                      {isZh ? "数字遥测矩阵密度" : "TELEMETRY MATRIX DENSITY"}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        [
                          {
                            id: "compact",
                            label: isZh ? "紧凑" : "COMPACT",
                            shape: "cap-left" as const,
                          },
                          {
                            id: "standard",
                            label: isZh ? "标准" : "STANDARD",
                            shape: "block" as const,
                          },
                          {
                            id: "extended",
                            label: isZh ? "扩展" : "EXTENDED",
                            shape: "cap-right" as const,
                          },
                        ] as const
                      ).map((opt) => (
                        <LcarsPillButton
                          key={opt.id}
                          size="sm"
                          shape={opt.shape}
                          tone={density === opt.id ? "lavender" : "outline"}
                          onClick={() => setDensity(opt.id)}
                        >
                          {opt.label}
                        </LcarsPillButton>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{ borderColor: "var(--lcr-rule)" }}
                    className="divide-y border-t pt-2"
                  >
                    {[
                      {
                        title: isZh ? "胶囊光条线性扫掠动效" : "Segmented Pill Sweep Motion",
                        desc: isZh
                          ? "启用 90ms 电容锁存与 220ms 遥测光条平滑伸展。"
                          : "Enables 90ms capacitive latch and 220ms segmented telemetry sweeps.",
                        checked: pillAnimation,
                        onChange: setPillAnimation,
                      },
                      {
                        title: isZh ? "星图子空间坐标网格" : "Subspace Starchart Grid",
                        desc: isZh
                          ? "在长程传感器视窗叠加 28px 天际蓝等距标尺网格。"
                          : "Overlays calibrated 28px sky-blue coordinate grid inside sensor scopes.",
                        checked: starchartGrid,
                        onChange: setStarchartGrid,
                      },
                      {
                        title: isZh ? "控制台电容确认音阶" : "Capacitive Panel Chirp Cue",
                        desc: isZh
                          ? "在切换航速或发送图书馆查询指令时输出短促双音反馈。"
                          : "Emits subtle dual-tone confirmation chirp on command engagement.",
                        checked: audioChirp,
                        onChange: setAudioChirp,
                      },
                      {
                        title: isZh ? "等线性光学冗余锁" : "Isolinear Redundancy Lock",
                        desc: isZh
                          ? "双主核实时热校验，防止星云静电引发指令位翻转。"
                          : "Dual-core parity validation against ionized nebula static bursts.",
                        checked: isolinearLock,
                        onChange: setIsolinearLock,
                      },
                    ].map((pref) => (
                      <div
                        key={pref.title}
                        style={{ borderColor: "var(--lcr-rule-faint)" }}
                        className="flex items-center justify-between gap-4 py-3"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[var(--lcr-ink)]">
                            {pref.title}
                          </div>
                          <div className="mt-0.5 text-[11px] text-[var(--lcr-ink-muted)]">
                            {pref.desc}
                          </div>
                        </div>
                        <LcarsToggle
                          checked={pref.checked}
                          onChange={pref.onChange}
                          ariaLabel={pref.title}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* LIVE OFFICER PADD CREDENTIAL PLATE */}
              <section
                style={{
                  borderColor: "var(--lcr-elbow-primary)",
                  backgroundColor: "var(--lcr-screen-bg)",
                }}
                className="min-w-0 overflow-hidden rounded-[14px] border-2 text-[var(--lcr-screen-ink)]"
              >
                {/* Mini PADD Top Segmented LCARS Bar */}
                <div className="flex h-5 w-full items-stretch gap-1 p-1 pb-0">
                  <div
                    style={{ backgroundColor: "var(--lcr-elbow-primary)" }}
                    className="lcr-cap-left w-20 shrink-0"
                  />
                  <div
                    style={{ backgroundColor: "var(--lcr-elbow-accent)" }}
                    className="w-12 shrink-0"
                  />
                  <div className="flex min-w-0 flex-1 items-center justify-end px-2">
                    <span className="lcr-mono truncate text-[9px] font-bold tracking-[0.14em] text-[var(--lcr-screen-amber)]">
                      PADD // NCC-407
                    </span>
                  </div>
                  <div
                    style={{ backgroundColor: "var(--lcr-elbow-sky)" }}
                    className="lcr-cap-right w-10 shrink-0"
                  />
                </div>

                <div className="p-4 sm:p-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                    <div className="min-w-0 sm:col-span-8">
                      <div className="lcr-mono text-[9.5px] font-bold tracking-[0.14em] uppercase text-[var(--lcr-screen-muted)]">
                        {isZh
                          ? "舰员电子凭证铭牌 · LIVE PADD"
                          : "OFFICER CREDENTIAL PLATE · LIVE PADD"}
                      </div>
                      <div className="lcr-display mt-1 truncate text-xl font-bold text-[var(--lcr-screen-ink)]">
                        {officerName}
                      </div>
                      <div className="lcr-mono mt-1 truncate text-xs font-bold text-[var(--lcr-screen-peach)]">
                        {normalizedCode} · {authorized ? "OMEGA-4 ACTIVE" : "STANDBY"}
                      </div>
                      <div className="lcr-mono mt-1 truncate text-[10px] text-[var(--lcr-screen-sky)]">
                        {email.trim() || "unassigned@meridian-407.fleet"}
                      </div>
                    </div>

                    {/* Isolinear Optical Barcode Matrix */}
                    <div className="min-w-0 sm:col-span-4 sm:justify-self-end">
                      <div
                        aria-hidden="true"
                        className="grid grid-cols-6 gap-1 rounded-[4px] border border-[var(--lcr-screen-rule)] bg-[var(--lcr-screen-surface)] p-2"
                      >
                        {[1, 2, 0, 3, 1, 2, 3, 0, 1, 2, 3, 1].map((cell, idx) => (
                          <span
                            key={idx}
                            className="block h-3 w-3 rounded-[1px]"
                            style={{
                              backgroundColor:
                                cell === 1
                                  ? "var(--lcr-peach)"
                                  : cell === 2
                                    ? "var(--lcr-sky)"
                                    : cell === 3
                                      ? "var(--lcr-lavender)"
                                      : "var(--lcr-screen-cell-off)",
                            }}
                          />
                        ))}
                      </div>
                      <div className="lcr-mono mt-1 text-center text-[8.5px] text-[var(--lcr-screen-muted)]">
                        ISO-KEY · 407.8
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--lcr-screen-rule)] pt-3 text-[10px]">
                    <span className="lcr-mono inline-flex items-center gap-1.5 text-[var(--lcr-screen-lavender)]">
                      <LcarsIcon icon={Terminal} size="xs" />
                      <span>
                        {condition === "red"
                          ? "RED ALERT"
                          : condition === "yellow"
                            ? "YELLOW ALERT"
                            : "NORMAL CRUISE"}{" "}
                        · {density.toUpperCase()}
                      </span>
                    </span>
                    <span className="lcr-mono inline-flex items-center gap-1.5 text-[var(--lcr-screen-sky)]">
                      <LcarsIcon icon={Radio} size="xs" />
                      <span>
                        {starchartGrid ? "GRID ON" : "GRID OFF"} ·{" "}
                        {pillAnimation ? "SWEEP ON" : "STATIC"} ·{" "}
                        {audioChirp ? "CHIRP ON" : "MUTED"}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Mini PADD Bottom Segmented Bar */}
                <div className="flex h-3.5 w-full items-stretch gap-1 p-1 pt-0">
                  <div
                    style={{ backgroundColor: "var(--lcr-elbow-secondary)" }}
                    className="lcr-cap-left w-16 shrink-0"
                  />
                  <div style={{ backgroundColor: "var(--lcr-elbow-sky)" }} className="flex-1" />
                  <div
                    style={{ backgroundColor: "var(--lcr-elbow-primary)" }}
                    className="lcr-cap-right w-14 shrink-0"
                  />
                </div>
              </section>
            </div>
          </div>
        </LcarsElbowFrame>
      </div>
    </div>
  );
}
