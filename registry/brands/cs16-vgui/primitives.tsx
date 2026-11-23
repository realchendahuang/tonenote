import {
  AlertTriangle,
  Check,
  Crosshair,
  Flame,
  Keyboard,
  Lock,
  Radio,
  Server,
  Shield,
  Sparkles,
  Target,
  Terminal,
  Users,
  Wifi,
  X,
} from "lucide-react";
import * as React from "react";

export type VguiLocale = "zh" | "en";
export type VguiIconSize = "xs" | "sm" | "md" | "lg";

const VGU_ICON_SPEC: Record<VguiIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.8 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.6 },
};

/**
 * Clean-room tactical crosshair reticle emblem for LAN-OPS 1.6.
 */
export function VguiEmblemMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="24" height="24" stroke="var(--vgu-bevel-light)" strokeWidth="1.5" />
      <rect
        x="5"
        y="5"
        width="18"
        height="18"
        fill="var(--vgu-well)"
        stroke="var(--vgu-gold)"
        strokeWidth="1.2"
      />
      <line x1="14" y1="7" x2="14" y2="11.5" stroke="var(--vgu-gold)" strokeWidth="1.8" />
      <line x1="14" y1="16.5" x2="14" y2="21" stroke="var(--vgu-gold)" strokeWidth="1.8" />
      <line x1="7" y1="14" x2="11.5" y2="14" stroke="var(--vgu-gold)" strokeWidth="1.8" />
      <line x1="16.5" y1="14" x2="21" y2="14" stroke="var(--vgu-gold)" strokeWidth="1.8" />
      <rect x="13" y="13" width="2" height="2" fill="var(--vgu-green)" />
    </svg>
  );
}

/**
 * Calibrated 1.75px milled tactical icon wrapper over lucide-react.
 */
export function VguiIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: VguiIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = VGU_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Iconic Olive-Khaki VGUI Dialog Frame with 1px raised bevel & close button.
 */
export function VguiDialog({
  title,
  statusRight,
  onClose,
  className = "",
  children,
}: {
  title: string;
  statusRight?: string;
  onClose?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--vgu-surface)",
        color: "var(--vgu-ink)",
      }}
      className={`vgu-bevel-raised min-w-0 ${className}`}
    >
      <div
        style={{ borderColor: "var(--vgu-bevel-dark)" }}
        className="flex items-center justify-between gap-2 border-b px-3 py-2"
      >
        <div className="flex min-w-0 items-center gap-2">
          <VguiEmblemMark className="h-4 w-4 shrink-0" />
          <h2
            style={{ color: "var(--vgu-gold-ink)" }}
            className="truncate text-xs font-bold tracking-[0.06em] uppercase"
          >
            {title}
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {statusRight ? (
            <span className="vgu-mono text-[11px] text-[var(--vgu-ink-muted)]">{statusRight}</span>
          ) : null}
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              style={{
                backgroundColor: "var(--vgu-surface-alt)",
                color: "var(--vgu-ink)",
              }}
              className="vgu-btn inline-flex h-5 w-5 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--vgu-gold)]"
            >
              <VguiIcon icon={X} size="xs" />
            </button>
          ) : null}
        </div>
      </div>
      <div className="min-w-0 p-3.5">{children}</div>
    </section>
  );
}

/**
 * Sunken #2b3126 / #f4f5ef recessed list well with inverted 1px bevel.
 */
export function VguiWell({
  deep = false,
  className = "",
  children,
}: {
  deep?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: deep ? "var(--vgu-well-deep)" : "var(--vgu-well)",
      }}
      className={`vgu-bevel-sunken min-w-0 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Chunky 3-block segmented VGUI loader honoring prefers-reduced-motion.
 */
export function VguiLoader({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <span
      role="status"
      aria-live="polite"
      style={{ color: "var(--vgu-gold-ink)" }}
      className={`vgu-mono inline-flex items-center gap-2 text-xs font-semibold ${className}`}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        <span
          style={{ backgroundColor: "var(--vgu-gold)" }}
          className="vgu-bar-block-1 inline-block h-2.5 w-1.5"
        />
        <span
          style={{ backgroundColor: "var(--vgu-gold)" }}
          className="vgu-bar-block-2 inline-block h-2.5 w-1.5"
        />
        <span
          style={{ backgroundColor: "var(--vgu-gold)" }}
          className="vgu-bar-block-3 inline-block h-2.5 w-1.5"
        />
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface VguiButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "danger";
  size?: "sm" | "md";
  loading?: boolean;
}

/**
 * Classic 0px VGUI raised bevel button that inverts bevels on active click.
 */
export function VguiButton({
  variant = "default",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  type = "button",
  ...props
}: VguiButtonProps) {
  const isDisabled = disabled || loading;

  const colors =
    variant === "primary"
      ? {
          bg: "var(--vgu-surface)",
          fg: "var(--vgu-gold-ink)",
        }
      : variant === "danger"
        ? {
            bg: "var(--vgu-danger-bg)",
            fg: "var(--vgu-danger)",
          }
        : {
            bg: "var(--vgu-surface-alt)",
            fg: "var(--vgu-ink)",
          };

  const pad = size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-xs";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        backgroundColor: colors.bg,
        color: colors.fg,
      }}
      className={`vgu-btn inline-flex cursor-pointer items-center justify-center gap-1.5 font-semibold tracking-[0.02em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vgu-gold)] disabled:cursor-not-allowed disabled:opacity-45 ${pad} ${className}`}
      {...props}
    >
      {loading ? <VguiLoader /> : null}
      <span>{children}</span>
    </button>
  );
}

export interface VguiInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

/**
 * Sunken VGUI form field with accessible error boundary (aria-invalid & role="alert").
 */
export function VguiInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: VguiInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1 block text-xs font-semibold text-[var(--vgu-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--vgu-well)",
          color: "var(--vgu-ink)",
          outlineColor: error ? "var(--vgu-danger-border)" : undefined,
        }}
        className={`vgu-bevel-sunken w-full min-w-0 px-2.5 py-1.5 text-xs placeholder:text-[var(--vgu-ink-muted)] placeholder:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--vgu-gold)] disabled:cursor-not-allowed disabled:opacity-45 ${
          error ? "outline outline-1" : ""
        } ${mono ? "vgu-mono" : ""} ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          style={{
            backgroundColor: "var(--vgu-danger-bg)",
            color: "var(--vgu-danger)",
            borderColor: "var(--vgu-danger-border)",
          }}
          className="mt-1.5 inline-flex w-full items-center gap-1.5 border px-2 py-1 text-[11px] font-semibold"
        >
          <VguiIcon icon={AlertTriangle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--vgu-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Sunken 0px square VGUI checkbox with brass-gold checkmark.
 */
export function VguiCheckbox({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="flex w-full min-w-0 cursor-pointer items-start gap-2.5 text-left text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vgu-gold)] disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span
        style={{
          backgroundColor: "var(--vgu-well)",
          color: "var(--vgu-gold-ink)",
        }}
        className="vgu-bevel-sunken mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center"
        aria-hidden="true"
      >
        {checked ? <VguiIcon icon={Check} size="xs" strokeWidth={2.4} /> : null}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-[var(--vgu-ink)]">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-[11px] text-[var(--vgu-ink-muted)]">
            {description}
          </span>
        ) : null}
      </span>
    </button>
  );
}

export interface VguiTabItem {
  id: string;
  label: string;
  count?: number;
}

/**
 * Classic VGUI top dialog tabs (active tab lifts flush into panel surface).
 */
export function VguiTabs({
  items,
  activeId,
  onChange,
}: {
  items: VguiTabItem[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--vgu-bevel-light)" }}
      className="flex flex-wrap items-end gap-1 border-b"
    >
      {items.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            style={{
              backgroundColor: active ? "var(--vgu-surface)" : "var(--vgu-surface-alt)",
              color: active ? "var(--vgu-gold-ink)" : "var(--vgu-ink-secondary)",
              borderTop: "1px solid var(--vgu-bevel-light)",
              borderLeft: "1px solid var(--vgu-bevel-light)",
              borderRight: "1px solid var(--vgu-bevel-dark)",
              borderBottom: active
                ? "1px solid var(--vgu-surface)"
                : "1px solid var(--vgu-bevel-dark)",
              marginBottom: active ? "-1px" : "0px",
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--vgu-gold)]"
          >
            <span>{tab.label}</span>
            {tab.count !== undefined ? (
              <span className="vgu-mono text-[10px] opacity-80">({tab.count})</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Sharp 0px tactical badge tag.
 */
export function VguiBadge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "gold" | "green" | "amber" | "danger";
  className?: string;
}) {
  const color =
    tone === "gold"
      ? "var(--vgu-gold-ink)"
      : tone === "green"
        ? "var(--vgu-green)"
        : tone === "amber"
          ? "var(--vgu-amber)"
          : tone === "danger"
            ? "var(--vgu-danger)"
            : "var(--vgu-ink-secondary)";

  return (
    <span
      style={{
        backgroundColor: "var(--vgu-well)",
        color,
      }}
      className={`vgu-bevel-sunken vgu-mono inline-flex items-center gap-1 px-1.5 py-0.5 text-[10.5px] font-semibold tracking-[0.04em] ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Chunky VGUI segmented tactical progress / weapon stat meter.
 */
export function VguiProgressMeter({
  value,
  label,
  segments = 12,
  tone = "gold",
}: {
  value: number;
  label?: string;
  segments?: number;
  tone?: "gold" | "green" | "danger";
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const activeCount = Math.round((clamped / 100) * segments);
  const fillColor =
    tone === "green"
      ? "var(--vgu-green)"
      : tone === "danger"
        ? "var(--vgu-danger)"
        : "var(--vgu-gold)";

  return (
    <div className="min-w-0 space-y-1">
      {label ? (
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="truncate font-semibold text-[var(--vgu-ink-secondary)]">{label}</span>
          <span className="vgu-mono font-semibold text-[var(--vgu-gold-ink)]">{clamped}%</span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{ backgroundColor: "var(--vgu-well-deep)" }}
        className="vgu-bevel-sunken flex h-3.5 w-full items-center gap-0.5 p-0.5"
      >
        {Array.from({ length: segments }).map((_, idx) => (
          <span
            key={idx}
            style={{
              backgroundColor: idx < activeCount ? fillColor : "var(--vgu-surface-alt)",
              opacity: idx < activeCount ? 1 : 0.35,
            }}
            className="h-full flex-1"
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Interactive Bilingual Primitives Lab for Retro VGUI Tactical (LAN-OPS 1.6).
 */
export function Cs16VguiPrimitivesDemo({ locale = "zh" }: { locale?: VguiLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState("internet");
  const [connecting, setConnecting] = React.useState(false);
  const [serverIp, setServerIp] = React.useState("192.168.1.42:BAD");
  const [optNotFull, setOptNotFull] = React.useState(true);
  const [optSecure, setOptSecure] = React.useState(true);
  const [meterPct, setMeterPct] = React.useState(74);
  const [statusMsg, setStatusMsg] = React.useState(
    isZh
      ? "点击按钮体验 1px 凸起/沉降斜面按压反馈，或编辑 IP 测试错误态。"
      : "Press controls to feel 1px raised/sunken bevel inversion, or edit IP to test error validation."
  );

  React.useEffect(() => {
    setStatusMsg(
      isZh
        ? "点击按钮体验 1px 凸起/沉降斜面按压反馈，或编辑 IP 测试错误态。"
        : "Press controls to feel 1px raised/sunken bevel inversion, or edit IP to test error validation."
    );
  }, [isZh]);

  const ipError =
    serverIp.trim().length > 0 && !/^\d{1,3}(\.\d{1,3}){3}:\d{2,5}$/.test(serverIp.trim())
      ? isZh
        ? "服务器地址格式无效：需为 IP:PORT（例如 192.168.1.42:27015）。"
        : "Invalid server address: expected IP:PORT (e.g. 192.168.1.42:27015)."
      : undefined;

  const triggerHandshake = () => {
    setConnecting(true);
    setStatusMsg(
      isZh ? "正在与局域网节点建立 UDP 27015 握手..." : "HANDSHAKING WITH LAN NODE UDP:27015..."
    );
    window.setTimeout(() => {
      setConnecting(false);
      setMeterPct(100);
      setStatusMsg(
        isZh
          ? "连接成功：de_foundry · 延迟 12 ms · Tick 100。"
          : "CONNECTED: de_foundry · 12 ms latency · 100 tick."
      );
    }, 850);
  };

  return (
    <div className="vgu-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
        {/* Header Dialog */}
        <VguiDialog
          title={isZh ? "LAN-OPS 1.6 · VGUI 原语实验室" : "LAN-OPS 1.6 · VGUI PRIMITIVES LAB"}
          statusRight="BUILD 4554 · 0PX"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <VguiEmblemMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <h1 className="text-base font-bold tracking-[0.02em] sm:text-lg">
                  {isZh
                    ? "军绿 1px 斜面弹窗与沉降井体系"
                    : "Olive-Khaki 1px Bevel & Sunken Well System"}
                </h1>
                <p className="mt-0.5 text-xs text-[var(--vgu-ink-muted)]">{statusMsg}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <VguiBadge tone="gold">#4A5942</VguiBadge>
              <VguiBadge tone="green">12 ms LAN</VguiBadge>
              <VguiBadge tone="neutral">0px CORNERS</VguiBadge>
            </div>
          </div>
        </VguiDialog>

        {/* Controls Matrix + Validation Lab */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <VguiDialog
            title={isZh ? "页签、七态斜面按钮与分段条" : "DIALOG TABS, 7-STATE BUTTONS & METERS"}
            statusRight="BEVEL 1PX"
          >
            <div className="space-y-4">
              <VguiTabs
                activeId={activeTab}
                onChange={setActiveTab}
                items={[
                  { id: "internet", label: isZh ? "互联网 Internet" : "Internet", count: 42 },
                  { id: "lan", label: isZh ? "局域网 LAN" : "LAN", count: 6 },
                  { id: "favorites", label: isZh ? "收藏 Favorites" : "Favorites", count: 3 },
                ]}
              />

              <VguiWell className="space-y-4 p-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <VguiButton variant="primary" loading={connecting} onClick={triggerHandshake}>
                    {isZh ? "连接服务器" : "Connect"}
                  </VguiButton>
                  <VguiButton
                    variant="default"
                    onClick={() => setMeterPct((p) => (p >= 100 ? 25 : p + 25))}
                  >
                    {isZh ? "步进资源条" : "Step Bar"}
                  </VguiButton>
                  <VguiButton variant="danger">{isZh ? "踢出闲置" : "Kick Idle"}</VguiButton>
                  <VguiButton variant="default" disabled>
                    {isZh ? "房间已满" : "Server Full"}
                  </VguiButton>
                </div>

                <VguiProgressMeter
                  value={meterPct}
                  label={
                    isZh
                      ? "预缓存地图资源 (de_foundry.bsp)"
                      : "PRECACHING RESOURCES (de_foundry.bsp)"
                  }
                  tone="gold"
                />

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <VguiCheckbox
                    checked={optNotFull}
                    onChange={setOptNotFull}
                    label={isZh ? "隐藏满员房间" : "Server not full"}
                    description={isZh ? "过滤 16/16 已满节点" : "Hide 16/16 full rooms"}
                  />
                  <VguiCheckbox
                    checked={optSecure}
                    onChange={setOptSecure}
                    label={isZh ? "仅限反作弊节点" : "Anti-Cheat Secure"}
                    description={isZh ? "显示盾牌校验服务器" : "Verified shield rooms only"}
                  />
                </div>
              </VguiWell>
            </div>
          </VguiDialog>

          <VguiDialog
            title={isZh ? "沉降输入井与错误边界校验" : "SUNKEN INPUT WELLS & ERROR BOUNDARIES"}
            statusRight="ARIA-INVALID"
          >
            <div className="space-y-4">
              <VguiInput
                mono
                label={
                  isZh
                    ? "直连服务器 IP:PORT (修正为 192.168.1.42:27015)"
                    : "DIRECT CONNECT IP:PORT (FIX TO 192.168.1.42:27015)"
                }
                value={serverIp}
                onChange={(e) => setServerIp(e.target.value)}
                error={ipError}
                hint={isZh ? "UDP 地址格式校验通过。" : "Valid UDP socket target."}
              />

              <VguiInput
                mono
                label={isZh ? "只读协议版本 (禁用态)" : "READ-ONLY PROTOCOL (DISABLED)"}
                value="PROTOCOL 48 · LAN-OPS 1.6"
                disabled
                readOnly
              />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <VguiLoader label={isZh ? "正在轮询子网节点..." : "POLLING LAN SUBNET..."} />
                <div className="flex flex-wrap gap-2">
                  <VguiButton
                    variant="primary"
                    size="sm"
                    onClick={() => setServerIp("192.168.1.42:27015")}
                  >
                    {isZh ? "填入合法 IP" : "Fill Valid IP"}
                  </VguiButton>
                  <VguiButton
                    variant="default"
                    size="sm"
                    onClick={() => setServerIp("192.168.1.42:BAD")}
                  >
                    {isZh ? "触发错误态" : "Trigger Error"}
                  </VguiButton>
                </div>
              </div>

              {/* Radar Sweep Strip */}
              <div className="space-y-1">
                <div className="vgu-mono text-[10px] text-[var(--vgu-ink-muted)] uppercase">
                  {isZh ? "LAN 子网扫描动效 (steps)" : "LAN SUBNET SWEEP MOTION (STEPS)"}
                </div>
                <VguiWell deep className="relative h-2.5 overflow-hidden">
                  <span
                    style={{ backgroundColor: "var(--vgu-gold)" }}
                    className="vgu-radar-sweep absolute inset-y-0 left-0 w-1/3"
                  />
                </VguiWell>
              </div>
            </div>
          </VguiDialog>
        </div>

        {/* 1.75px Tactical Icons & Do/Don't Redlines */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <VguiDialog title={isZh ? "1.75px 战术图标标尺" : "1.75PX TACTICAL ICONS"}>
            <VguiWell className="grid grid-cols-4 gap-2 p-2.5">
              {[
                { icon: Server, label: "SRV" },
                { icon: Wifi, label: "PING" },
                { icon: Crosshair, label: "AIM" },
                { icon: Shield, label: "VAC" },
                { icon: Target, label: "MAP" },
                { icon: Users, label: "16P" },
                { icon: Terminal, label: "CON" },
                { icon: Lock, label: "RCON" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{ backgroundColor: "var(--vgu-surface-alt)" }}
                  className="vgu-bevel-raised flex flex-col items-center justify-center gap-1 p-2"
                >
                  <VguiIcon icon={item.icon} size="md" className="text-[var(--vgu-gold-ink)]" />
                  <span className="vgu-mono text-[10px] font-semibold">{item.label}</span>
                </div>
              ))}
            </VguiWell>
          </VguiDialog>

          <VguiDialog title={isZh ? "战术准则 · DO" : "VGUI CRAFT · DO"}>
            <div className="space-y-2 text-xs leading-relaxed text-[var(--vgu-ink-secondary)]">
              <div className="inline-flex items-center gap-1.5 font-bold text-[var(--vgu-green)]">
                <VguiIcon icon={Sparkles} size="xs" />
                <span>
                  {isZh ? "严格 0px 直角与 1px 双色斜面" : "STRICT 0PX CORNERS & 1PX BEVELS"}
                </span>
              </div>
              <p>
                {isZh
                  ? "所有弹窗、页签与按钮使用军绿 #4a5942 表面叠配 #889180/#21261c 斜面，数据表格沉降于 #2b3126 井中；浅色模式使用战地卡其纸面与 #6e6210 达标黄铜字色。"
                  : "Build dialogs on #4a5942 olive metal with crisp #889180/#21261c bevels, sink lists into #2b3126 wells, and pivot Light Mode to khaki manual paper with #6e6210 AA brass ink."}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <VguiBadge tone="green">
                  <VguiIcon icon={Radio} size="xs" />
                  <span>1px Bevel</span>
                </VguiBadge>
                <VguiBadge tone="gold">
                  <VguiIcon icon={Keyboard} size="xs" />
                  <span>0px Radius</span>
                </VguiBadge>
              </div>
            </div>
          </VguiDialog>

          <VguiDialog title={isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}>
            <div className="space-y-2 text-xs leading-relaxed text-[var(--vgu-ink-secondary)]">
              <div className="inline-flex items-center gap-1.5 font-bold text-[var(--vgu-danger)]">
                <VguiIcon icon={Flame} size="xs" />
                <span>{isZh ? "禁止圆角玻璃与霓虹光晕" : "NO ROUNDED GLASS OR NEON"}</span>
              </div>
              <p>
                {isZh
                  ? "禁止添加大圆角卡片、backdrop-blur 毛玻璃、现代赛博霓虹阴影或弹性过冲动效；禁止在浅色卡其纸上直接使用低对比亮金色文字。"
                  : "Never apply rounded corners, frosted glass blur, neon cyber glow, bouncy springs, or raw #c4b550 small copy directly on light khaki paper."}
              </p>
            </div>
          </VguiDialog>
        </div>
      </div>
    </div>
  );
}

export default Cs16VguiPrimitivesDemo;
