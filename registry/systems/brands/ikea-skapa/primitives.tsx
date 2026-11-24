import {
  AlertCircle,
  Box,
  Check,
  CheckCircle2,
  Home,
  Info,
  Package,
  RefreshCw,
  Search,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room NORDKUB Living Cobalt-and-Yellow Scandinavian retail mark (zero IKEA trademarks).
 */
export function NordkubMark({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--ika-flag-bg)",
        borderRadius: "var(--ika-radius-none)",
      }}
      className={`inline-flex shrink-0 items-center justify-center select-none ${
        compact ? "px-2 py-1" : "px-2.5 py-1.5"
      } ${className}`}
      aria-label="NORDKUB Living"
    >
      <span
        style={{
          color: "var(--ika-flag-yellow)",
          borderColor: "var(--ika-flag-yellow)",
          borderRadius: "var(--ika-radius-pill)",
          fontFamily: "var(--ika-font-sans)",
        }}
        className={`inline-flex items-center justify-center border font-extrabold tracking-[0.08em] uppercase ${
          compact
            ? "px-1.5 py-0.5 text-[11px] leading-none"
            : "px-2.5 py-0.5 text-[13px] leading-none"
        }`}
      >
        {compact ? "NK" : "NORDKUB"}
      </span>
    </div>
  );
}

export function IkaIcon({
  icon: Icon,
  size = "md",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "sm" ? 14 : size === "lg" ? 20 : 16;
  const stroke = size === "xs" ? 1.9 : size === "sm" ? 1.8 : size === "lg" ? 1.65 : 1.75;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function IkaSpinner({ size = 14 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderColor: "currentColor",
        borderRightColor: "transparent",
      }}
      className="ika-spinner inline-block shrink-0 rounded-full border-[2px]"
      aria-hidden="true"
    />
  );
}

/**
 * Iconic Signal Yellow Bevel Price-Tag Badge (#ffdb00 w/ #111111 ink — 13.83:1 AAA in both polarities).
 */
export function IkaPriceTag({
  currency = "$",
  integer,
  decimals,
  badge,
  size = "md",
  className = "",
}: {
  currency?: string;
  integer: string;
  decimals?: string;
  badge?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const intClass = size === "sm" ? "text-[18px]" : size === "lg" ? "text-[28px]" : "text-[22px]";
  const supClass = size === "sm" ? "text-[10px]" : size === "lg" ? "text-[13px]" : "text-[11px]";

  return (
    <div
      className={`ika-price-tag inline-flex w-fit flex-col ${
        size === "sm" ? "px-2 py-1" : "px-3 py-1.5"
      } ${className}`}
    >
      {badge ? (
        <span className="mb-0.5 text-[9px] leading-none font-extrabold tracking-[0.07em] uppercase">
          {badge}
        </span>
      ) : null}
      <div className="flex items-start leading-none font-extrabold">
        <span className={`mt-0.5 mr-0.5 ${supClass}`}>{currency}</span>
        <span
          style={{ fontFamily: "var(--ika-font-mono)" }}
          className={`ika-tabular tracking-[-0.04em] ${intClass}`}
        >
          {integer}
        </span>
        {decimals ? (
          <span
            style={{ fontFamily: "var(--ika-font-mono)" }}
            className={`ika-tabular mt-0.5 ${supClass}`}
          >
            .{decimals}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export type IkaButtonVariant = "primary" | "ink" | "yellow" | "outline" | "ghost" | "danger";

export function IkaButton({
  variant = "outline",
  size = "md",
  loading = false,
  disabled = false,
  leftIcon,
  className = "",
  children,
  onClick,
  type = "button",
  ariaLabel,
}: {
  variant?: IkaButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = disabled || loading;

  const heightVar =
    size === "sm"
      ? "var(--ika-control-h-sm)"
      : size === "lg"
        ? "var(--ika-control-h-lg)"
        : "var(--ika-control-h)";

  const padClass =
    size === "sm"
      ? "px-3.5 text-[12px]"
      : size === "lg"
        ? "px-6 text-[14.5px]"
        : "px-4.5 text-[13px]";

  const palette: React.CSSProperties = (() => {
    if (variant === "primary") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--ika-primary-hover)" : "var(--ika-primary)",
        color: "var(--ika-ink-on-primary)",
        borderColor: hovered && !isDisabled ? "var(--ika-primary-hover)" : "var(--ika-primary)",
      };
    }
    if (variant === "ink") {
      return {
        backgroundColor:
          hovered && !isDisabled ? "var(--ika-ink-btn-hover)" : "var(--ika-ink-btn-bg)",
        color: "var(--ika-ink-btn-fg)",
        borderColor: hovered && !isDisabled ? "var(--ika-ink-btn-hover)" : "var(--ika-ink-btn-bg)",
      };
    }
    if (variant === "yellow") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--ika-yellow-hover)" : "var(--ika-yellow)",
        color: "var(--ika-ink-on-yellow)",
        borderColor: hovered && !isDisabled ? "var(--ika-yellow-hover)" : "var(--ika-yellow)",
      };
    }
    if (variant === "danger") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--ika-danger-hover)" : "var(--ika-danger)",
        color: "var(--ika-ink-on-danger)",
        borderColor: hovered && !isDisabled ? "var(--ika-danger-hover)" : "var(--ika-danger)",
      };
    }
    if (variant === "ghost") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--ika-surface-hover)" : "transparent",
        color: "var(--ika-ink)",
        borderColor: "transparent",
      };
    }
    return {
      backgroundColor: hovered && !isDisabled ? "var(--ika-surface-hover)" : "var(--ika-bg)",
      color: "var(--ika-ink)",
      borderColor: hovered && !isDisabled ? "var(--ika-ink)" : "var(--ika-border-strong)",
    };
  })();

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height: heightVar,
        borderRadius: "var(--ika-radius-pill)",
        fontFamily: "var(--ika-font-sans)",
        ...palette,
      }}
      className={`ika-ctrl ika-focus inline-flex shrink-0 items-center justify-center gap-1.5 border font-bold whitespace-nowrap select-none ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer active:scale-[0.99]"
      } ${className}`}
    >
      {loading ? <IkaSpinner size={size === "sm" ? 12 : 14} /> : leftIcon}
      <span>{children}</span>
    </button>
  );
}

export type IkaBadgeTone = "cobalt" | "yellow" | "stock" | "danger" | "neutral";

export function IkaBadge({
  tone = "neutral",
  dot = false,
  children,
  className = "",
}: {
  tone?: IkaBadgeTone;
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const map: Record<IkaBadgeTone, React.CSSProperties> = {
    cobalt: { backgroundColor: "var(--ika-primary-soft)", color: "var(--ika-primary-ink)" },
    yellow: { backgroundColor: "var(--ika-yellow-soft)", color: "var(--ika-yellow-ink)" },
    stock: { backgroundColor: "var(--ika-success-soft)", color: "var(--ika-success-ink)" },
    danger: { backgroundColor: "var(--ika-danger-soft)", color: "var(--ika-danger-ink)" },
    neutral: { backgroundColor: "var(--ika-surface-elevated)", color: "var(--ika-ink-secondary)" },
  };

  return (
    <span
      style={{
        borderRadius: "var(--ika-radius-pill)",
        fontFamily: "var(--ika-font-sans)",
        ...map[tone],
      }}
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] leading-[1.35] font-bold tracking-[0.03em] ${className}`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: "currentColor" }}
          className="inline-block h-1.5 w-1.5 rounded-full"
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export function IkaRoomTabs<T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel,
}: {
  tabs: ReadonlyArray<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div role="tablist" aria-label={ariaLabel} className="flex flex-wrap items-center gap-2">
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            style={{
              height: "var(--ika-control-h-sm)",
              borderRadius: "var(--ika-radius-pill)",
              backgroundColor: active ? "var(--ika-ink-btn-bg)" : "var(--ika-surface-elevated)",
              color: active ? "var(--ika-ink-btn-fg)" : "var(--ika-ink-secondary)",
              fontFamily: "var(--ika-font-sans)",
            }}
            className="ika-ctrl ika-focus inline-flex cursor-pointer items-center gap-1.5 px-3.5 text-[12px] font-bold"
          >
            <span>{tab.label}</span>
            {typeof tab.count === "number" ? (
              <span
                style={{ fontFamily: "var(--ika-font-mono)" }}
                className="ika-tabular text-[11px] opacity-80"
              >
                {tab.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function IkaInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  type = "text",
  leftIcon,
  disabled = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  hint?: string;
  error?: string | null;
  type?: "text" | "email" | "search";
  leftIcon?: React.ReactNode;
  disabled?: boolean;
}) {
  const hintId = `${id}-hint`;
  const errId = `${id}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--ika-ink)", fontFamily: "var(--ika-font-sans)" }}
        className="block text-[12px] font-bold"
      >
        {label}
      </label>
      <div
        style={{
          height: "var(--ika-control-h)",
          backgroundColor: "var(--ika-surface-inset)",
          borderColor: error ? "var(--ika-danger)" : "var(--ika-border-strong)",
          borderRadius: "var(--ika-radius-sm)",
        }}
        className={`ika-input-shell flex items-center gap-2 border px-3 ${
          error ? "ika-input-error" : ""
        } ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
      >
        {leftIcon ? (
          <span style={{ color: "var(--ika-ink-muted)" }} className="shrink-0">
            {leftIcon}
          </span>
        ) : null}
        <input
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : hint ? hintId : undefined}
          onChange={(e) => onChange(e.target.value)}
          style={{ color: "var(--ika-ink)", fontFamily: "var(--ika-font-sans)" }}
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:opacity-65"
        />
      </div>
      {error ? (
        <div
          id={errId}
          role="alert"
          style={{ color: "var(--ika-danger-ink)" }}
          className="flex items-start gap-1.5 text-[12px] font-semibold"
        >
          <IkaIcon icon={AlertCircle} size="sm" className="mt-0.5" />
          <span>{error}</span>
        </div>
      ) : hint ? (
        <div id={hintId} style={{ color: "var(--ika-ink-muted)" }} className="text-[11.5px]">
          {hint}
        </div>
      ) : null}
    </div>
  );
}

export function IkaSwitch({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div style={{ color: "var(--ika-ink)" }} className="text-[13px] font-bold">
          {label}
        </div>
        {description ? (
          <div
            style={{ color: "var(--ika-ink-muted)" }}
            className="mt-0.5 text-[12px] leading-snug"
          >
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--ika-primary)" : "var(--ika-surface-elevated)",
          borderColor: checked ? "var(--ika-primary)" : "var(--ika-border-strong)",
          borderRadius: "var(--ika-radius-pill)",
        }}
        className={`ika-ctrl ika-focus relative inline-flex h-[24px] w-[44px] shrink-0 items-center border p-[2px] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--ika-ink-on-primary)" : "var(--ika-ink)",
            borderRadius: "var(--ika-radius-pill)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="ika-ctrl inline-block h-[18px] w-[18px]"
        />
      </button>
    </div>
  );
}

export function IkaAlert({
  tone = "cobalt",
  title,
  children,
  action,
}: {
  tone?: "cobalt" | "stock" | "yellow" | "danger";
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  const map = {
    cobalt: {
      bg: "var(--ika-primary-soft)",
      border: "var(--ika-primary)",
      ink: "var(--ika-primary-ink)",
      icon: Info,
    },
    stock: {
      bg: "var(--ika-success-soft)",
      border: "var(--ika-success)",
      ink: "var(--ika-success-ink)",
      icon: CheckCircle2,
    },
    yellow: {
      bg: "var(--ika-yellow-soft)",
      border: "var(--ika-yellow)",
      ink: "var(--ika-yellow-ink)",
      icon: Wrench,
    },
    danger: {
      bg: "var(--ika-danger-soft)",
      border: "var(--ika-danger)",
      ink: "var(--ika-danger-ink)",
      icon: AlertCircle,
    },
  }[tone];

  return (
    <div
      style={{
        backgroundColor: map.bg,
        borderLeftColor: map.border,
        borderRadius: "var(--ika-radius-sm)",
      }}
      className="ika-panel-in flex flex-wrap items-start justify-between gap-3 border-l-4 px-4 py-3"
    >
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        <span style={{ color: map.ink }} className="mt-0.5 shrink-0">
          <IkaIcon icon={map.icon} size="md" />
        </span>
        <div className="min-w-0">
          <div style={{ color: map.ink }} className="text-[13px] font-extrabold">
            {title}
          </div>
          <div
            style={{ color: "var(--ika-ink-secondary)" }}
            className="mt-0.5 text-[12.5px] leading-relaxed"
          >
            {children}
          </div>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function IkaSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--ika-radius-sm)" }}
      className={`ika-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Default export: Interactive Skapa Retail & Price-Tag Primitives Lab.
 */
export default function IkeaSkapaPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [roomTab, setRoomTab] = React.useState<"living" | "bedroom" | "workspace">("living");
  const [adding, setAdding] = React.useState(false);
  const [skuCode, setSkuCode] = React.useState("404.812");
  const [wallAnchor, setWallAnchor] = React.useState(true);

  const skuError =
    skuCode.trim().length > 0 && !/^\d{3}\.\d{3}\.\d{2}$/.test(skuCode.trim())
      ? isZh
        ? "请输入 8 位货号格式（例如 404.812.09）。"
        : "Use 8-digit article number format such as 404.812.09."
      : null;

  const triggerBagAdd = () => {
    setAdding(true);
    window.setTimeout(() => setAdding(false), 600);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ika-bg)",
        color: "var(--ika-ink)",
        fontFamily: "var(--ika-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Top Showroom Identity Header */}
        <header
          style={{ borderBottomColor: "var(--ika-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-3">
            <NordkubMark />
            <div className="min-w-0">
              <div
                style={{ color: "var(--ika-primary-ink)" }}
                className="text-[11px] font-extrabold tracking-[0.08em] uppercase"
              >
                {isZh ? "北欧民主设计 · 原语实验室" : "DEMOCRATIC RETAIL · PRIMITIVES LAB"}
              </div>
              <h1 className="text-[21px] leading-tight font-extrabold tracking-[-0.02em] sm:text-[26px]">
                {isZh
                  ? "信号黄斜影价签、胶囊按钮与平板包装原语"
                  : "Yellow Price Tags, Pill CTAs & Flat-Pack Kit"}
              </h1>
            </div>
          </div>

          <IkaButton
            variant="primary"
            size="sm"
            loading={adding}
            leftIcon={<IkaIcon icon={ShoppingBag} size="sm" />}
            onClick={triggerBagAdd}
          >
            {isZh ? "测试加入购物袋" : "Test Add to Bag"}
          </IkaButton>
        </header>

        <IkaRoomTabs
          ariaLabel={isZh ? "房间原语切换" : "Room category switcher"}
          value={roomTab}
          onChange={setRoomTab}
          tabs={[
            { id: "living", label: isZh ? "客厅展间" : "Living Room", count: 18 },
            { id: "bedroom", label: isZh ? "卧室收纳" : "Bedroom", count: 12 },
            { id: "workspace", label: isZh ? "居家办公" : "Home Office", count: 9 },
          ]}
        />

        {/* Yellow Bevel Price Tag Showcase + Pill Button Matrix */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            style={{
              backgroundColor: "var(--ika-surface)",
              borderColor: "var(--ika-border)",
              borderRadius: "var(--ika-radius-sm)",
            }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-extrabold tracking-[0.06em] uppercase">
                {isZh ? "标志性信号黄斜影价签" : "SIGNAL YELLOW BEVEL PRICE TAGS"}
              </span>
              <span
                style={{ color: "var(--ika-ink-muted)", fontFamily: "var(--ika-font-mono)" }}
                className="ika-tabular text-[11px]"
              >
                13.83:1 AAA
              </span>
            </div>

            <div className="flex flex-wrap items-end gap-4">
              <IkaPriceTag
                currency={isZh ? "¥" : "$"}
                integer={isZh ? "1,299" : "149"}
                decimals={isZh ? undefined : "99"}
                badge={isZh ? "更低价格" : "NEW LOWER PRICE"}
                size="lg"
              />
              <IkaPriceTag
                currency={isZh ? "¥" : "$"}
                integer={isZh ? "499" : "59"}
                decimals={isZh ? undefined : "00"}
                badge={isZh ? "会员专享" : "CLUB PRICE"}
                size="md"
              />
              <IkaPriceTag currency={isZh ? "¥" : "$"} integer={isZh ? "89" : "12"} size="sm" />
            </div>

            <p
              style={{ color: "var(--ika-ink-secondary)" }}
              className="text-[12.5px] leading-relaxed"
            >
              {isZh
                ? "价签严格锁定信号黄底（#FFDB00）配纯炭黑等宽数字（#111111），在画廊白与暖炭黑双极模式下均保持 13.83:1 AAA 可读性。"
                : "Price tags lock Signal Yellow (#FFDB00) with pure charcoal numerals (#111111) for 13.83:1 AAA legibility across both Light and Dark modes."}
            </p>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="text-[12px] font-extrabold tracking-[0.06em] uppercase">
              {isZh
                ? "全胶囊零售按钮（9999px）与仓储徽章"
                : "FULL-PILL RETAIL BUTTONS & WAREHOUSE BADGES"}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <IkaButton variant="primary" leftIcon={<IkaIcon icon={ShoppingBag} size="sm" />}>
                {isZh ? "加入购物袋" : "Add to bag"}
              </IkaButton>
              <IkaButton variant="ink" leftIcon={<IkaIcon icon={Home} size="sm" />}>
                {isZh ? "房间规划器" : "Plan room"}
              </IkaButton>
              <IkaButton variant="yellow" size="sm">
                {isZh ? "查看会员价" : "Club Offer"}
              </IkaButton>
              <IkaButton variant="outline">{isZh ? "查自提仓货位" : "Store stock"}</IkaButton>
              <IkaButton variant="ghost">{isZh ? "下载图纸" : "Manual PDF"}</IkaButton>
              <IkaButton variant="danger" size="sm">
                {isZh ? "移除清单" : "Remove"}
              </IkaButton>
              <IkaButton variant="outline" size="sm" disabled>
                {isZh ? "暂时缺货" : "Sold Out"}
              </IkaButton>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <IkaBadge tone="stock" dot>
                {isZh ? "现货充足 · 货道 14 / 08" : "IN STOCK · AISLE 14 / BIN 08"}
              </IkaBadge>
              <IkaBadge tone="cobalt">{isZh ? "免费门店自提" : "CLICK & COLLECT"}</IkaBadge>
              <IkaBadge tone="yellow">
                {isZh ? "库存紧张 · 仅剩 3 件" : "LOW STOCK · 3 LEFT"}
              </IkaBadge>
              <IkaBadge tone="danger">{isZh ? "当前仓暂缺" : "OUT OF STOCK"}</IkaBadge>
              <IkaBadge tone="neutral">
                <span style={{ fontFamily: "var(--ika-font-mono)" }} className="ika-tabular">
                  2 BOXES · 24.6 KG
                </span>
              </IkaBadge>
            </div>

            {/* Democratic Palette Swatch Strip */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                {
                  label: isZh ? "瑞典钴蓝" : "Cobalt Blue",
                  token: "var(--ika-primary)",
                  hex: "#0058A3",
                },
                {
                  label: isZh ? "信号黄" : "Signal Yellow",
                  token: "var(--ika-yellow)",
                  hex: "#FFDB00",
                },
                {
                  label: isZh ? "北欧墨黑" : "Nordic Ink",
                  token: "var(--ika-ink)",
                  hex: "#111111",
                },
                {
                  label: isZh ? "库存翡翠绿" : "In-Stock Green",
                  token: "var(--ika-success)",
                  hex: "#0A6B39",
                },
              ].map((sw) => (
                <div
                  key={sw.hex}
                  style={{
                    backgroundColor: "var(--ika-surface)",
                    borderColor: "var(--ika-border)",
                    borderRadius: "var(--ika-radius-sm)",
                  }}
                  className="border p-2"
                >
                  <div
                    style={{ backgroundColor: sw.token, borderRadius: "var(--ika-radius-none)" }}
                    className="h-6 w-full"
                  />
                  <div className="mt-1.5 text-[11.5px] font-bold">{sw.label}</div>
                  <div
                    style={{ color: "var(--ika-ink-muted)", fontFamily: "var(--ika-font-mono)" }}
                    className="ika-tabular text-[10.5px]"
                  >
                    {sw.hex}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Validated SKU Input, Safety Switch, Alert & Skeleton */}
        <div
          style={{ borderTopColor: "var(--ika-border)" }}
          className="grid grid-cols-1 gap-6 border-t pt-6 md:grid-cols-2"
        >
          <div className="min-w-0 space-y-3">
            <IkaInput
              id="ika-prim-sku"
              label={isZh ? "8 位货号查询校验" : "8-Digit Article Number Lookup"}
              value={skuCode}
              onChange={setSkuCode}
              placeholder="404.812.09"
              leftIcon={<IkaIcon icon={Search} size="sm" />}
              hint={
                isZh
                  ? "示例格式：404.812.09（位于货架价签右下角）"
                  : "Format: 404.812.09 (bottom-right of shelf tag)"
              }
              error={skuError}
            />
            <div className="flex flex-wrap gap-2">
              <IkaButton
                variant="outline"
                size="sm"
                leftIcon={<IkaIcon icon={Check} size="xs" />}
                onClick={() => setSkuCode("404.812.09")}
              >
                {isZh ? "填入有效货号" : "Fill Valid SKU"}
              </IkaButton>
              <IkaButton
                variant="ghost"
                size="sm"
                leftIcon={<IkaIcon icon={RefreshCw} size="xs" />}
                onClick={() => setSkuCode("404-BAD")}
              >
                {isZh ? "触发格式错误" : "Trigger Error"}
              </IkaButton>
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            <IkaSwitch
              label={isZh ? "包含墙体防倾倒安全固定件" : "Include Wall-Anchor Safety Kit"}
              description={
                isZh
                  ? "高度超过 75 cm 的模块柜均免费随箱附带镀锌防倾倒角码。"
                  : "All shelving taller than 75 cm ships with complimentary steel wall brackets."
              }
              checked={wallAnchor}
              onChange={setWallAnchor}
            />
            <div className="space-y-1.5 pt-1">
              <div style={{ color: "var(--ika-ink-muted)" }} className="text-[11px] font-bold">
                {isZh ? "自提仓实时库存骨架态" : "Warehouse Stock Skeleton"}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <IkaSkeleton className="h-5" />
                <IkaSkeleton className="h-5" />
                <IkaSkeleton className="h-5" />
              </div>
            </div>
          </div>
        </div>

        <IkaAlert
          tone="stock"
          title={isZh ? "民主设计双极对比度检查完成" : "Democratic Design Contrast Audit Verified"}
          action={
            <IkaButton variant="outline" size="sm" leftIcon={<IkaIcon icon={Package} size="xs" />}>
              {isZh ? "查看装箱单" : "Box Spec"}
            </IkaButton>
          }
        >
          {isZh
            ? "钴蓝按钮、信号黄斜影价签与爆炸图组装线条均已在画廊白与暖炭黑双模式下通过 WCAG 2.1 AA 验证。"
            : "Cobalt pill CTAs, Signal Yellow bevel price tags, and flat-pack assembly diagrams verified across Gallery White and Nordic Charcoal."}
        </IkaAlert>

        <footer
          style={{ borderTopColor: "var(--ika-border)", color: "var(--ika-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[11.5px]"
        >
          <div className="flex items-center gap-2">
            <IkaIcon icon={Box} size="xs" />
            <span>
              {isZh
                ? "NORDKUB Living 诺德家居 · 洁净室零售设计研究"
                : "NORDKUB Living · Clean-Room Democratic Retail Study"}
            </span>
          </div>
          <span style={{ fontFamily: "var(--ika-font-mono)" }} className="ika-tabular">
            ROOM: {roomTab.toUpperCase()} · ANCHOR: {wallAnchor ? "ON" : "OFF"}
          </span>
        </footer>
      </div>
    </div>
  );
}
