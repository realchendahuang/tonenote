import {
  AlertCircle,
  ArrowDownRight,
  ArrowLeftRight,
  ArrowUpRight,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room ClearVault Exchange hexagonal prism mark (zero Coinbase C-logo trademarks).
 */
export function ClearVaultMark({
  className = "h-7 w-7",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="32"
        height="32"
        rx="16"
        fill={inverted ? "var(--cbs-bg-card)" : "var(--cbs-blue)"}
      />
      <polygon
        points="16,7 24,11.5 24,20.5 16,25 8,20.5 8,11.5"
        stroke={inverted ? "var(--cbs-blue)" : "var(--cbs-ink-on-blue)"}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect
        x="13"
        y="13"
        width="6"
        height="6"
        rx="1.5"
        fill={inverted ? "var(--cbs-blue)" : "var(--cbs-ink-on-blue)"}
      />
    </svg>
  );
}

export type CoinbaseIconSize = "xs" | "sm" | "md" | "lg";

const COINBASE_ICON_SPECS: Record<CoinbaseIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2 },
  sm: { px: 16, stroke: 1.85 },
  md: { px: 18, stroke: 1.85 },
  lg: { px: 22, stroke: 1.75 },
};

export function CoinbaseIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: CoinbaseIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = COINBASE_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export type CoinbaseAssetCode = "BTC" | "ETH" | "SOL" | "USDC" | "AVAX" | "LINK";

export interface CoinbaseAssetMeta {
  code: CoinbaseAssetCode;
  name: { zh: string; en: string };
  category: "layer1" | "stable" | "defi";
  price: number;
  change24h: number;
  marketCap: string;
  volume24h: string;
  holdings: number;
  spark: number[];
}

export const COINBASE_ASSETS: Record<CoinbaseAssetCode, CoinbaseAssetMeta> = {
  BTC: {
    code: "BTC",
    name: { zh: "比特币", en: "Bitcoin" },
    category: "layer1",
    price: 94280.5,
    change24h: 4.28,
    marketCap: "$1.86T",
    volume24h: "$42.1B",
    holdings: 0.425,
    spark: [88900, 89600, 89200, 91400, 91050, 93100, 92680, 94280.5],
  },
  ETH: {
    code: "ETH",
    name: { zh: "以太坊", en: "Ethereum" },
    category: "layer1",
    price: 3412.8,
    change24h: -1.14,
    marketCap: "$410.8B",
    volume24h: "$18.4B",
    holdings: 4.8,
    spark: [3490, 3505, 3478, 3460, 3442, 3455, 3428, 3412.8],
  },
  SOL: {
    code: "SOL",
    name: { zh: "索拉纳", en: "Solana" },
    category: "layer1",
    price: 218.45,
    change24h: 6.72,
    marketCap: "$103.5B",
    volume24h: "$6.9B",
    holdings: 36.5,
    spark: [196, 201, 200, 206, 209, 214, 212, 218.45],
  },
  USDC: {
    code: "USDC",
    name: { zh: "美元稳定币", en: "USD Coin" },
    category: "stable",
    price: 1.0,
    change24h: 0.01,
    marketCap: "$41.2B",
    volume24h: "$7.2B",
    holdings: 12450,
    spark: [1.0, 0.9999, 1.0001, 1.0, 1.0, 0.9999, 1.0, 1.0],
  },
  AVAX: {
    code: "AVAX",
    name: { zh: "雪崩协议", en: "Avalanche" },
    category: "layer1",
    price: 41.62,
    change24h: -2.45,
    marketCap: "$16.9B",
    volume24h: "$890M",
    holdings: 85,
    spark: [43.4, 43.1, 42.9, 42.5, 42.7, 42.1, 41.9, 41.62],
  },
  LINK: {
    code: "LINK",
    name: { zh: "预言机网络", en: "Chainlink" },
    category: "defi",
    price: 18.94,
    change24h: 3.16,
    marketCap: "$11.8B",
    volume24h: "$612M",
    holdings: 140,
    spark: [17.9, 18.1, 18.0, 18.3, 18.5, 18.4, 18.7, 18.94],
  },
};

const EMBLEM_COLORS: Record<CoinbaseAssetCode, { bg: string; fg: string; glyph: string }> = {
  BTC: { bg: "#f7931a", fg: "#ffffff", glyph: "B" },
  ETH: { bg: "#627eea", fg: "#ffffff", glyph: "E" },
  SOL: { bg: "#141519", fg: "#57d6a0", glyph: "S" },
  USDC: { bg: "#2775ca", fg: "#ffffff", glyph: "$" },
  AVAX: { bg: "#e84142", fg: "#ffffff", glyph: "A" },
  LINK: { bg: "#2a5ada", fg: "#ffffff", glyph: "L" },
};

/**
 * Clean-room circular SVG crypto asset emblems.
 */
export function CoinbaseAssetEmblem({
  code,
  size = 28,
}: {
  code: CoinbaseAssetCode;
  size?: number;
}) {
  const c = EMBLEM_COLORS[code];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className="shrink-0 rounded-full"
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="14" fill={c.bg} />
      <circle cx="14" cy="14" r="10.5" stroke={c.fg} strokeOpacity="0.22" strokeWidth="1.2" />
      <text
        x="14"
        y="18.2"
        textAnchor="middle"
        fill={c.fg}
        fontSize="12"
        fontWeight="700"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
      >
        {c.glyph}
      </text>
    </svg>
  );
}

export function CoinbaseSpinner({
  size = 15,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`cbs-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function CoinbaseSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--cbs-radius-sm)" }}
      className={`cbs-skeleton ${className}`}
    />
  );
}

export interface CoinbaseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "blue" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Coinbase CDS Full-Pill Button (9999px).
 */
export function CoinbaseButton({
  variant = "blue",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: CoinbaseButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8.5 px-3.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-12 px-6 text-[15px] gap-2"
        : "h-10 px-4.5 text-sm gap-1.5";

  const styleMap: Record<NonNullable<CoinbaseButtonProps["variant"]>, React.CSSProperties> = {
    blue: {
      backgroundColor: "var(--cbs-blue)",
      color: "var(--cbs-ink-on-blue)",
      border: "1px solid transparent",
    },
    secondary: {
      backgroundColor: "var(--cbs-bg-subtle)",
      color: "var(--cbs-ink)",
      border: "1px solid transparent",
    },
    outline: {
      backgroundColor: "var(--cbs-bg-card)",
      color: "var(--cbs-ink)",
      border: "1px solid var(--cbs-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--cbs-blue-ink)",
      border: "1px solid transparent",
    },
    danger: {
      backgroundColor: "var(--cbs-negative-soft)",
      color: "var(--cbs-negative-ink)",
      border: "1px solid var(--cbs-border-danger)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--cbs-font-sans)",
        borderRadius: "var(--cbs-radius-pill)",
        ...styleMap[variant],
      }}
      className={[
        "cbs-pill-motion inline-flex min-w-0 cursor-pointer items-center justify-center font-bold whitespace-nowrap select-none",
        variant === "secondary" || variant === "outline" ? "hover:bg-[var(--cbs-bg-hover)]" : "",
        variant === "ghost" ? "hover:bg-[var(--cbs-blue-soft)]" : "",
        "focus-visible:ring-2 focus-visible:ring-[var(--cbs-border-focus)] focus-visible:ring-offset-1 focus-visible:outline-none",
        "disabled:cursor-not-allowed disabled:opacity-55",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <CoinbaseSpinner size={size === "sm" ? 13 : 15} /> : null}
      {children}
    </button>
  );
}

export interface CoinbaseTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
  mono?: boolean;
}

export function CoinbaseTextField({
  id,
  label,
  hint,
  error,
  mono = false,
  className = "",
  ...props
}: CoinbaseTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--cbs-ink-secondary)", fontFamily: "var(--cbs-font-sans)" }}
        className="block text-xs font-bold"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--cbs-bg-card)",
          borderColor: error ? "var(--cbs-negative)" : "var(--cbs-border-strong)",
          borderRadius: "var(--cbs-radius-md)",
          color: "var(--cbs-ink)",
          fontFamily: mono ? "var(--cbs-font-mono)" : "var(--cbs-font-sans)",
        }}
        className={`cbs-input-ring w-full border px-3.5 py-2.5 text-sm font-medium outline-none focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-55 ${
          error ? "cbs-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--cbs-negative-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-bold"
        >
          <CoinbaseIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--cbs-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type CoinbaseBadgeTone = "blue" | "positive" | "negative" | "warning" | "neutral";

const BADGE_MAP: Record<CoinbaseBadgeTone, { bg: string; color: string; dot: string }> = {
  blue: {
    bg: "var(--cbs-blue-soft)",
    color: "var(--cbs-blue-ink)",
    dot: "var(--cbs-blue)",
  },
  positive: {
    bg: "var(--cbs-positive-soft)",
    color: "var(--cbs-positive-ink)",
    dot: "var(--cbs-positive)",
  },
  negative: {
    bg: "var(--cbs-negative-soft)",
    color: "var(--cbs-negative-ink)",
    dot: "var(--cbs-negative)",
  },
  warning: {
    bg: "var(--cbs-warning-soft)",
    color: "var(--cbs-warning-ink)",
    dot: "var(--cbs-warning)",
  },
  neutral: {
    bg: "var(--cbs-bg-subtle)",
    color: "var(--cbs-ink-secondary)",
    dot: "var(--cbs-ink-muted)",
  },
};

export function CoinbaseBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: CoinbaseBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const t = BADGE_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.color,
        borderRadius: "var(--cbs-radius-pill)",
      }}
      className="cbs-tabular inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: t.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "cbs-tick" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function CoinbaseCard({
  radius = "lg",
  elevated = false,
  className = "",
  children,
}: {
  radius?: "md" | "lg" | "xl";
  elevated?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const r =
    radius === "xl"
      ? "var(--cbs-radius-xl)"
      : radius === "md"
        ? "var(--cbs-radius-md)"
        : "var(--cbs-radius-lg)";
  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--cbs-bg-elevated)" : "var(--cbs-bg-card)",
        borderColor: "var(--cbs-border)",
        borderRadius: r,
        boxShadow: elevated ? "var(--cbs-shadow-elevated)" : "var(--cbs-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function CoinbaseSwitch({
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      disabled={disabled}
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--cbs-blue)" : "var(--cbs-bg-subtle)",
        borderColor: checked ? "var(--cbs-blue)" : "var(--cbs-border-strong)",
      }}
      className="inline-flex h-6.5 w-11.5 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[var(--cbs-border-focus)] focus-visible:ring-offset-1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--cbs-ink-on-blue)" : "var(--cbs-ink-muted)",
        }}
        className={`block h-5 w-5 rounded-full transition-transform duration-150 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function CoinbaseSparkline({
  data,
  positive,
  width = 88,
  height = 28,
  showArea = false,
  ariaLabel = "Asset price sparkline",
}: {
  data: number[];
  positive: boolean;
  width?: number;
  height?: number;
  showArea?: boolean;
  ariaLabel?: string;
}) {
  const gradId = React.useId();
  const safe = data.length >= 2 ? data : [1, 1];
  const min = Math.min(...safe);
  const max = Math.max(...safe);
  const span = max - min || 1;
  const padY = 4;
  const coords = safe.map((v, idx) => {
    const x = (idx / (safe.length - 1)) * (width - 6) + 3;
    const y = height - padY - ((v - min) / span) * (height - padY * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const color = positive ? "var(--cbs-positive)" : "var(--cbs-negative)";
  const last = coords[coords.length - 1] ?? `${width - 3},${height / 2}`;
  const [lx, ly] = last.split(",");
  const area = `3,${height - 1} ${coords.join(" ")} ${width - 3},${height - 1}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      role="img"
      aria-label={ariaLabel}
      className="shrink-0 overflow-visible"
    >
      {showArea ? (
        <>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.22" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={area} fill={`url(#${gradId})`} />
        </>
      ) : null}
      <polyline
        points={coords.join(" ")}
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={lx} cy={ly} r="2.3" fill={color} />
    </svg>
  );
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatCrypto(amount: number, code: CoinbaseAssetCode): string {
  const decimals = code === "BTC" ? 6 : code === "USDC" ? 2 : 4;
  return `${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: decimals,
  })} ${code}`;
}

export default function CoinbasePrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [side, setSide] = React.useState<"buy" | "sell">("buy");
  const [simLoading, setSimLoading] = React.useState(false);
  const [whitelistLock, setWhitelistLock] = React.useState(true);
  const [walletAddr, setWalletAddr] = React.useState("0xINVALID-ADDR");
  const [slowMo, setSlowMo] = React.useState(false);
  const [trackRun, setTrackRun] = React.useState(0);

  const addrError =
    walletAddr.trim().length === 0
      ? isZh
        ? "请输入有效的链上提币地址"
        : "On-chain withdrawal address is required"
      : !/^0x[a-fA-F0-9]{40}$/.test(walletAddr.trim())
        ? isZh
          ? "地址格式无效：以太坊地址须以 0x 开头并含 40 位十六进制字符"
          : "Invalid format: EVM address must start with 0x followed by 40 hex characters"
        : null;

  const triggerOrderSim = () => {
    setSimLoading(true);
    window.setTimeout(() => setSimLoading(false), 1100);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--cbs-bg-canvas)",
        color: "var(--cbs-ink)",
        fontFamily: "var(--cbs-font-sans)",
      }}
      className="min-w-0 space-y-6 overflow-x-hidden p-4 sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <ClearVaultMark className="h-9 w-9" />
          <div className="min-w-0">
            <h1
              style={{ fontFamily: "var(--cbs-font-display)" }}
              className="truncate text-lg font-extrabold tracking-tight sm:text-xl"
            >
              {isZh ? "澄库数字资产 · CDS 原语实验室" : "ClearVault Exchange · CDS Primitives Lab"}
            </h1>
            <p style={{ color: "var(--cbs-ink-muted)" }} className="text-xs">
              {isZh
                ? "钴蓝 9999px 全胶囊按钮 · 祖母绿/绯红 24h 涨跌曲线 · 七态表单边界"
                : "Cobalt 9999px full-pill CTAs · Emerald/Crimson 24h sparklines · 7-state boundaries"}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CoinbaseBadge tone="positive" dot pulse>
            BTC +4.28%
          </CoinbaseBadge>
          <CoinbaseBadge tone="negative">ETH -1.14%</CoinbaseBadge>
        </div>
      </div>

      {/* Section 1: 7-State Full-Pill Buttons & Field Validation */}
      <CoinbaseCard className="p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              style={{ fontFamily: "var(--cbs-font-display)" }}
              className="text-sm font-bold tracking-tight"
            >
              {isZh ? "1. 全胶囊主操作与七态边界" : "1. Full-Pill CTAs & 7-State Boundaries"}
            </h2>
            <p style={{ color: "var(--cbs-ink-muted)" }} className="text-xs">
              {isZh
                ? "钴蓝主胶囊 / 中性副胶囊 / 线框 / 幽灵 / 绯红警示 / 加载 / 禁用"
                : "Cobalt Primary / Neutral Secondary / Outline / Ghost / Danger / Loading / Disabled"}
            </p>
          </div>
          <CoinbaseButton
            variant="secondary"
            size="sm"
            loading={simLoading}
            onClick={triggerOrderSim}
          >
            <CoinbaseIcon icon={Play} size="xs" />
            {isZh ? "测试报价锁定" : "Simulate Quote Lock"}
          </CoinbaseButton>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <CoinbaseButton variant="blue">
            <CoinbaseIcon icon={Wallet} size="sm" />
            {isZh ? "买入 BTC" : "Buy BTC"}
          </CoinbaseButton>
          <CoinbaseButton variant="secondary">
            <CoinbaseIcon icon={ArrowLeftRight} size="sm" />
            {isZh ? "闪兑资产" : "Convert"}
          </CoinbaseButton>
          <CoinbaseButton variant="outline">{isZh ? "转入资金" : "Deposit USD"}</CoinbaseButton>
          <CoinbaseButton variant="ghost">{isZh ? "查看费率" : "View Fees"}</CoinbaseButton>
          <CoinbaseButton variant="danger">
            <CoinbaseIcon icon={Lock} size="sm" />
            {isZh ? "冻结提币" : "Freeze Vault"}
          </CoinbaseButton>
          <CoinbaseButton variant="blue" loading>
            {isZh ? "撮合确认中..." : "Previewing..."}
          </CoinbaseButton>
          <CoinbaseButton variant="outline" disabled>
            {isZh ? "余额不足禁用" : "Insufficient Funds"}
          </CoinbaseButton>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <CoinbaseTextField
            id="cbs-lab-wallet"
            label={
              isZh ? "提币白名单地址（实时校验态）" : "Whitelist EVM Address (Live Error State)"
            }
            value={walletAddr}
            onChange={(e) => setWalletAddr(e.target.value)}
            error={addrError}
            hint={
              isZh
                ? "支持标准 42 位 0x 以太坊主网地址"
                : "Standard 42-char 0x Ethereum mainnet address"
            }
            mono
          />
          <div
            style={{
              backgroundColor: "var(--cbs-bg-subtle)",
              borderColor: "var(--cbs-border)",
              borderRadius: "var(--cbs-radius-md)",
            }}
            className="flex flex-col justify-between gap-3 border p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-bold">
                  {isZh ? "48 小时白名单冷静期" : "48-Hour Whitelist Cooldown"}
                </div>
                <div style={{ color: "var(--cbs-ink-muted)" }} className="text-[11px]">
                  {isZh
                    ? "新增冷钱包地址 48 小时后方可执行大额提币"
                    : "Hold outbound transfers to new addresses for 48h"}
                </div>
              </div>
              <CoinbaseSwitch
                checked={whitelistLock}
                onChange={setWhitelistLock}
                ariaLabel={isZh ? "切换 48 小时白名单冷静期" : "Toggle 48h whitelist cooldown"}
              />
            </div>
            <div className="flex items-center gap-2">
              <CoinbaseSkeleton className="h-3.5 w-28" />
              <CoinbaseSkeleton className="h-3.5 w-16" />
              <span style={{ color: "var(--cbs-ink-muted)" }} className="ml-auto text-[11px]">
                {isZh ? "行情骨架屏" : "Quote skeleton"}
              </span>
            </div>
          </div>
        </div>
      </CoinbaseCard>

      {/* Section 2: Tabular Asset Sparklines + Buy/Sell Pill Motion Track */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <CoinbaseCard className="p-4 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <h2 style={{ fontFamily: "var(--cbs-font-display)" }} className="text-sm font-bold">
              {isZh ? "2. 等宽资产行情与双色微曲线" : "2. Tabular Quotes & Delta Sparklines"}
            </h2>
            <CoinbaseBadge tone="blue">LIVE SPOT</CoinbaseBadge>
          </div>
          <div className="divide-y divide-[var(--cbs-border)]">
            {(["BTC", "ETH", "SOL"] as const).map((code) => {
              const asset = COINBASE_ASSETS[code];
              const up = asset.change24h >= 0;
              return (
                <div key={code} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <CoinbaseAssetEmblem code={code} size={28} />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold">
                        {isZh ? asset.name.zh : asset.name.en}
                      </div>
                      <div
                        style={{ color: "var(--cbs-ink-muted)" }}
                        className="font-mono text-[11px]"
                      >
                        {asset.code}
                      </div>
                    </div>
                  </div>
                  <CoinbaseSparkline
                    data={asset.spark}
                    positive={up}
                    width={76}
                    height={24}
                    showArea
                  />
                  <div className="text-right">
                    <div className="cbs-tabular text-xs font-bold">{formatUsd(asset.price)}</div>
                    <div
                      style={{ color: up ? "var(--cbs-positive-ink)" : "var(--cbs-negative-ink)" }}
                      className="cbs-tabular inline-flex items-center gap-0.5 text-[11px] font-bold"
                    >
                      <CoinbaseIcon icon={up ? ArrowUpRight : ArrowDownRight} size="xs" />
                      {up ? "+" : ""}
                      {asset.change24h.toFixed(2)}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CoinbaseCard>

        <CoinbaseCard className="flex flex-col justify-between gap-4 p-4 lg:col-span-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 style={{ fontFamily: "var(--cbs-font-display)" }} className="text-sm font-bold">
                {isZh ? "3. 买卖切换与阻尼轨道" : "3. Buy/Sell Pill & Motion Track"}
              </h2>
              <CoinbaseButton
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSlowMo((v) => !v);
                  setTrackRun((n) => n + 1);
                }}
              >
                <CoinbaseIcon icon={RotateCcw} size="xs" />
                {slowMo ? "1x" : "0.3x"}
              </CoinbaseButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--cbs-bg-subtle)",
                borderRadius: "var(--cbs-radius-pill)",
              }}
              className="grid grid-cols-2 p-1"
            >
              {(["buy", "sell"] as const).map((tab) => {
                const active = side === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSide(tab)}
                    style={{
                      backgroundColor: active ? "var(--cbs-blue)" : "transparent",
                      color: active ? "var(--cbs-ink-on-blue)" : "var(--cbs-ink-secondary)",
                      borderRadius: "var(--cbs-radius-pill)",
                    }}
                    className="cursor-pointer py-2 text-xs font-bold transition-colors"
                  >
                    {tab === "buy" ? (isZh ? "现货买入" : "Buy") : isZh ? "现货卖出" : "Sell"}
                  </button>
                );
              })}
            </div>

            <div
              key={`${side}-${trackRun}`}
              style={{
                backgroundColor: "var(--cbs-bg-subtle)",
                borderRadius: "var(--cbs-radius-md)",
              }}
              className="cbs-slide-up space-y-2 p-3"
            >
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: "var(--cbs-ink-secondary)" }}>
                  {isZh ? "阻尼时长" : "Damped Curve"}
                </span>
                <span className="cbs-tabular font-mono font-bold text-[var(--cbs-blue-ink)]">
                  {slowMo ? "660ms (0.3x)" : "220ms"}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--cbs-border)]">
                <div
                  style={{
                    backgroundColor: "var(--cbs-blue)",
                    width: side === "buy" ? "100%" : "45%",
                    transition: `width ${slowMo ? "660ms" : "220ms"} cubic-bezier(0.2, 0, 0, 1)`,
                  }}
                  className="h-full rounded-full"
                />
              </div>
            </div>
          </div>

          <div
            style={{ color: "var(--cbs-positive-ink)" }}
            className="inline-flex items-center gap-1.5 text-xs font-bold"
          >
            <CoinbaseIcon icon={ShieldCheck} size="sm" />
            <span>
              {isZh
                ? "1:1 储备金证明 · 零杠杆混用"
                : "1:1 Verified Custody Reserves · Zero Rehypothecation"}
            </span>
          </div>
        </CoinbaseCard>
      </div>
    </div>
  );
}
