import { AlertOctagon, Check, ShieldCheck, Sliders, UserCheck, Volume2 } from "lucide-react";
import * as React from "react";
import {
  MacBadge,
  MacBitmapMark,
  MacButton,
  MacCheckbox,
  MacIcon,
  MacInput,
  MacMenuBar,
  MacRadio,
  MacWindow,
  type MacDitherPreset,
  type MacLocale,
} from "../primitives";

interface FormErrors {
  email?: string;
  stationId?: string;
  password?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STATION_ID_RE = /^MAC-[A-Z0-9-]{4,}$/i;

export default function ClassicMac1BitAuthAndSettings({ locale = "zh" }: { locale?: MacLocale }) {
  const isZh = locale === "zh";

  // LocalTalk Sign-In Form State
  const [email, setEmail] = React.useState("lin.wei@desksystem6.org");
  const [stationId, setStationId] = React.useState("MAC-1984-06");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Control Panel Preferences
  const [ditherPreset, setDitherPreset] = React.useState<MacDitherPreset>("desktop");
  const [caretRate, setCaretRate] = React.useState<"slow" | "standard" | "fast">("standard");
  const [menuBlink, setMenuBlink] = React.useState(true);
  const [startupChime, setStartupChime] = React.useState(true);
  const [ramCache, setRamCache] = React.useState(true);
  const [volume, setVolume] = React.useState(5);

  const ditherClassMap: Record<MacDitherPreset, string> = {
    desktop: "mac-dither-desktop",
    stipple: "mac-dither-stipple",
    diagonal: "mac-dither-diagonal",
    weave: "mac-dither-weave",
  };

  const validateForm = (): FormErrors => {
    const next: FormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的操作员电子邮箱（例如 name@desksystem6.org）。"
        : "Enter a valid operator email address (e.g. name@desksystem6.org).";
    }
    if (!STATION_ID_RE.test(stationId.trim())) {
      next.stationId = isZh
        ? "终端编号需以 MAC- 开头并包含至少 4 位字符（如 MAC-1984-06）。"
        : "Station ID must start with MAC- followed by at least 4 characters (e.g. MAC-1984-06).";
    }
    if (password.trim().length < 6) {
      next.password = isZh
        ? "请输入至少 6 位 LocalTalk 工作站口令。"
        : "Enter a workstation passcode of at least 6 characters.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSignedIn(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 360);
  };

  const fillDemo = () => {
    setEmail("lin.wei@desksystem6.org");
    setStationId("MAC-1984-06");
    setPassword("system6-1bit");
    setErrors({});
  };

  return (
    <div className={`mac-root min-h-full w-full overflow-x-hidden ${ditherClassMap[ditherPreset]}`}>
      <MacMenuBar
        items={[
          { id: "desk", label: "DeskSystem" },
          { id: "file", label: isZh ? "文件" : "File" },
          { id: "control", label: isZh ? "控制面板" : "Control Panel" },
          { id: "network", label: "LocalTalk" },
        ]}
        activeItem="control"
        clockText="4:20 PM"
        rightSlot={
          <MacBadge tone={signedIn ? "invert" : "outline"}>
            <MacIcon icon={ShieldCheck} size="xs" />
            <span>{signedIn ? (isZh ? "已挂载" : "MOUNTED") : isZh ? "离线" : "OFFLINE"}</span>
          </MacBadge>
        }
      />

      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-9">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column (6 cols): LocalTalk Workstation Sign-In */}
          <MacWindow
            title={isZh ? "LocalTalk 终端身份认证" : "LocalTalk Workstation Sign-In"}
            active
            className="lg:col-span-6"
            statusBar={
              <>
                <span>
                  {isZh ? "端口：Printer / LocalTalk 230.4 kbps" : "PORT: LocalTalk 230.4 kbps"}
                </span>
                <span>ZONE: ATELIER-01</span>
              </>
            }
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h1 className="mac-display text-lg font-bold">
                  {isZh ? "挂载共享文件服务器" : "Mount Shared File Volume"}
                </h1>
                <p className="mac-mono mt-0.5 text-[11px] text-[var(--mac-ink-muted)]">
                  {isZh
                    ? "输入工作站编号与口令以接入 DeskSystem 6.0 共享磁盘。"
                    : "Authenticate your station ID to mount shared DeskSystem 6.0 volumes."}
                </p>
              </div>
              <MacBitmapMark className="h-9 w-9 shrink-0" />
            </div>

            {Object.keys(errors).length > 0 ? (
              <div
                role="alert"
                style={{
                  borderColor: "var(--mac-border)",
                  backgroundColor: "var(--mac-bg-invert)",
                  color: "var(--mac-ink-invert)",
                }}
                className="mac-mono mb-4 flex items-start gap-2 border-2 p-3 text-xs font-semibold"
              >
                <MacIcon icon={AlertOctagon} size="sm" className="mt-0.5" />
                <span>
                  {isZh
                    ? "系统警报：请修正下方高亮字段后再重新连接 LocalTalk。"
                    : "System Alert: correct the invalid fields below before mounting."}
                </span>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <MacInput
                id="mac-email"
                type="email"
                label={isZh ? "操作员电子邮箱" : "OPERATOR EMAIL"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSignedIn(false);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="name@desksystem6.org"
                error={errors.email}
              />

              <MacInput
                id="mac-station-id"
                type="text"
                label={isZh ? "工作站序列编号" : "STATION SERIAL ID"}
                value={stationId}
                onChange={(e) => {
                  setStationId(e.target.value);
                  setSignedIn(false);
                  if (errors.stationId) setErrors((prev) => ({ ...prev, stationId: undefined }));
                }}
                placeholder="MAC-1984-06"
                error={errors.stationId}
              />

              <MacInput
                id="mac-password"
                type="password"
                label={isZh ? "工作站访问口令" : "WORKSTATION PASSCODE"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setSignedIn(false);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                placeholder={
                  isZh
                    ? "至少 6 位字符（留空提交可测试 1-bit 校验警报）"
                    : "Min 6 chars (submit empty to test 1-bit alert)"
                }
                hint={
                  isZh
                    ? "点击「填入演示凭据」可立即通过校验并挂载卷宗。"
                    : "Click 'Fill Demo Credentials' to populate valid LocalTalk details."
                }
                error={errors.password}
              />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MacButton type="submit" variant="default" loading={submitting}>
                  {!submitting ? <MacIcon icon={signedIn ? Check : UserCheck} size="xs" /> : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "握手中..."
                        : "Handshaking..."
                      : signedIn
                        ? isZh
                          ? "已连接卷宗"
                          : "Connected"
                        : isZh
                          ? "连接服务器"
                          : "Connect"}
                  </span>
                </MacButton>
                <MacButton size="sm" variant="standard" onClick={fillDemo}>
                  <span>{isZh ? "填入演示凭据" : "Fill Demo Credentials"}</span>
                </MacButton>
                {signedIn ? (
                  <MacButton
                    size="sm"
                    variant="standard"
                    onClick={() => {
                      setSignedIn(false);
                      setPassword("");
                    }}
                  >
                    <span>{isZh ? "卸载退出" : "Disconnect"}</span>
                  </MacButton>
                ) : null}
              </div>
            </form>

            {signedIn ? (
              <div
                style={{ borderColor: "var(--mac-border)" }}
                className="mac-window-snap mac-dither-stipple mt-5 border-[1.5px] p-3"
              >
                <div
                  style={{
                    borderColor: "var(--mac-border)",
                    backgroundColor: "var(--mac-bg)",
                  }}
                  className="space-y-1.5 border p-3"
                >
                  <div className="mac-display inline-flex items-center gap-1.5 text-xs font-bold">
                    <MacIcon icon={ShieldCheck} size="xs" />
                    <span>
                      {isZh
                        ? `${stationId.toUpperCase()} 已成功挂载共享磁盘`
                        : `${stationId.toUpperCase()} Mounted Successfully`}
                    </span>
                  </div>
                  <p className="mac-mono text-[11px] text-[var(--mac-ink-muted)]">
                    {isZh
                      ? `当前账户：${email} · 已同步 LaserWriter 6.0 队列。`
                      : `Operator: ${email} · LaserWriter 6.0 queue ready.`}
                  </p>
                </div>
              </div>
            ) : null}
          </MacWindow>

          {/* Right Column (6 cols): Classic System 6 Control Panel */}
          <MacWindow
            title={isZh ? "控制面板 (Control Panel)" : "Control Panel — General"}
            active={false}
            className="lg:col-span-6"
            statusBar={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <MacIcon icon={Sliders} size="xs" />
                  <span>{isZh ? "桌面底纹与系统参数" : "DESKTOP PATTERN & GENERAL"}</span>
                </span>
                <span>REV 6.0.8</span>
              </>
            }
          >
            <div className="space-y-5">
              {/* Desktop Pattern Live Switcher */}
              <div>
                <div className="mac-display mb-2 text-[11px] font-bold uppercase">
                  {isZh
                    ? "01 · 桌面像素抖动图案（实时生效）"
                    : "01 · Desktop Dither Pattern (Live)"}
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(
                    [
                      { id: "desktop", cls: "mac-dither-desktop", zh: "2×2 棋盘", en: "2x2 Check" },
                      { id: "stipple", cls: "mac-dither-stipple", zh: "25% 网点", en: "25% Dot" },
                      {
                        id: "diagonal",
                        cls: "mac-dither-diagonal",
                        zh: "斜纹细线",
                        en: "Diagonal",
                      },
                      { id: "weave", cls: "mac-dither-weave", zh: "织格底纹", en: "Weave" },
                    ] as const
                  ).map((pat) => {
                    const active = ditherPreset === pat.id;
                    return (
                      <button
                        key={pat.id}
                        type="button"
                        onClick={() => setDitherPreset(pat.id)}
                        style={{ borderColor: "var(--mac-border)" }}
                        className="cursor-pointer border-[1.5px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mac-border)]"
                      >
                        <div className={`h-11 w-full ${pat.cls}`} />
                        <div
                          style={{
                            borderColor: "var(--mac-border)",
                            backgroundColor: active ? "var(--mac-bg-invert)" : "var(--mac-bg)",
                            color: active ? "var(--mac-ink-invert)" : "var(--mac-ink)",
                          }}
                          className="mac-mono border-t px-2 py-1 text-[10px] font-bold"
                        >
                          {isZh ? pat.zh : pat.en}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Caret Rate & System Toggles */}
              <div
                style={{ borderColor: "var(--mac-border)" }}
                className="grid grid-cols-1 gap-4 border-t pt-4 sm:grid-cols-2"
              >
                <div className="space-y-2">
                  <div className="mac-display text-[11px] font-bold uppercase">
                    {isZh ? "02 · 插入光标闪烁" : "02 · Insertion Blink"}
                  </div>
                  <div className="flex flex-col gap-2" role="radiogroup">
                    {(
                      [
                        { id: "slow", zh: "慢速 (800ms)", en: "Slow (800ms)" },
                        { id: "standard", zh: "标准 (530ms)", en: "Standard (530ms)" },
                        { id: "fast", zh: "快速 (300ms)", en: "Fast (300ms)" },
                      ] as const
                    ).map((opt) => (
                      <MacRadio
                        key={opt.id}
                        selected={caretRate === opt.id}
                        onSelect={() => setCaretRate(opt.id)}
                        label={isZh ? opt.zh : opt.en}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="mac-display text-[11px] font-bold uppercase">
                    {isZh ? "03 · 系统行为开关" : "03 · System Switches"}
                  </div>
                  <div className="flex flex-col gap-2">
                    <MacCheckbox
                      checked={menuBlink}
                      onChange={setMenuBlink}
                      label={isZh ? "菜单选中闪烁 3 次" : "Menu Blinking (3x)"}
                    />
                    <MacCheckbox
                      checked={startupChime}
                      onChange={setStartupChime}
                      label={isZh ? "开启开机提示音" : "Startup Bell Chime"}
                    />
                    <MacCheckbox
                      checked={ramCache}
                      onChange={setRamCache}
                      label={isZh ? "256K 内存高速缓存" : "256K RAM Cache"}
                    />
                  </div>
                </div>
              </div>

              {/* Stepped Speaker Volume Control */}
              <div
                style={{ borderColor: "var(--mac-border)" }}
                className="space-y-2.5 border-t pt-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="mac-display inline-flex items-center gap-1.5 text-[11px] font-bold uppercase">
                    <MacIcon icon={Volume2} size="xs" />
                    <span>
                      {isZh ? `04 · 扬声器音量 (${volume}/7)` : `04 · Speaker Volume (${volume}/7)`}
                    </span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <MacButton
                      size="sm"
                      variant="standard"
                      disabled={volume <= 0}
                      onClick={() => setVolume((v) => Math.max(0, v - 1))}
                    >
                      <span>-</span>
                    </MacButton>
                    <MacButton
                      size="sm"
                      variant="standard"
                      disabled={volume >= 7}
                      onClick={() => setVolume((v) => Math.min(7, v + 1))}
                    >
                      <span>+</span>
                    </MacButton>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {Array.from({ length: 7 }, (_, i) => {
                    const active = i < volume;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setVolume(i + 1)}
                        aria-label={`Volume level ${i + 1}`}
                        style={{
                          borderColor: "var(--mac-border)",
                          backgroundColor: active ? "var(--mac-bg-invert)" : "var(--mac-bg)",
                        }}
                        className="h-5 cursor-pointer border-[1.5px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--mac-border)]"
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </MacWindow>
        </div>
      </div>
    </div>
  );
}
