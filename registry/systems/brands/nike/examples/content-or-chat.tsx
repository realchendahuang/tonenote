import { CheckCircle2, Flame, ShieldCheck, Timer, Zap } from "lucide-react";
import * as React from "react";
import {
  NKE_COLORWAYS,
  NKE_SIZES,
  NkeBadge,
  NkeButton,
  NkeIcon,
  NkePlinthCard,
  NkeSneakerIllustration,
  StrideLabMark,
} from "../primitives";

export default function NikeContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [cwIdx, setCwIdx] = React.useState(0);
  const [unit, setUnit] = React.useState<"US" | "EU">("US");
  const [selectedSize, setSelectedSize] = React.useState("9.5");
  const [entering, setEntering] = React.useState(false);
  const [ticketCode, setTicketCode] = React.useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = React.useState(47 * 60 + 19);

  React.useEffect(() => {
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 47 * 60 + 19));
    }, 1000);
    return () => window.clearInterval(t);
  }, []);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const activeCw = NKE_COLORWAYS[cwIdx] ?? NKE_COLORWAYS[0];

  const handleEnterDraw = () => {
    setEntering(true);
    window.setTimeout(() => {
      setEntering(false);
      setTicketCode(`SL-DRW-${activeCw.sku.slice(-3)}-${selectedSize.replace(".", "")}`);
    }, 420);
  };

  const telemetry = [
    { label: isZh ? "后掌厚度" : "HEEL STACK", value: "39.5 mm" },
    { label: isZh ? "前后掌落差" : "OFFSET DROP", value: "8.0 mm" },
    { label: isZh ? "能量回馈率" : "ENERGY RETURN", value: "88.4%" },
    { label: isZh ? "US 9 单只重量" : "WEIGHT (US 9)", value: "184 g" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--nke-bg-canvas)",
        color: "var(--nke-ink)",
        fontFamily: "var(--nke-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Drop Launch Room Banner */}
        <NkePlinthCard plinth className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <StrideLabMark className="h-6 w-6" volt />
                <NkeBadge tone="infrared" dot pulse>
                  <NkeIcon icon={Flame} size="xs" />
                  <span>{isZh ? "会员限量抽签开启中" : "MEMBER DRAW WINDOW OPEN"}</span>
                </NkeBadge>
              </div>
              <h1 className="nke-display-shout text-3xl font-black sm:text-5xl">
                {isZh ? "AERO-CARBON 01 · 会员发售室" : "AERO-CARBON 01 · DROP ROOM"}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div
                style={{
                  backgroundColor: "var(--nke-cta-bg)",
                  color: "var(--nke-cta-ink)",
                  borderRadius: "var(--nke-radius-md)",
                }}
                className="nke-tabular px-4 py-2.5 text-center font-mono"
              >
                <div className="flex items-center justify-center gap-1 text-[10px] opacity-75">
                  <NkeIcon icon={Timer} size="xs" />
                  <span>{isZh ? "抽签截止" : "CLOSES IN"}</span>
                </div>
                <div className="text-xl font-extrabold tracking-wider">
                  00:{mins}:{secs}
                </div>
              </div>
            </div>
          </div>
        </NkePlinthCard>

        {/* Split Launch Studio */}
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left: Sneaker Stage & Biomechanical Telemetry */}
          <NkePlinthCard className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-7">
            <div
              style={{
                backgroundColor: "var(--nke-bg-plinth)",
                borderRadius: "var(--nke-radius-md)",
              }}
              className="p-5"
            >
              <div className="flex items-center justify-between text-xs">
                <NkeBadge tone="volt">{activeCw.sku}</NkeBadge>
                <span className="nke-tabular font-mono font-extrabold">${activeCw.priceUsd}</span>
              </div>
              <div className="py-4">
                <NkeSneakerIllustration colorway={activeCw} className="h-44 w-full sm:h-52" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold">{activeCw.name[locale]}</span>
                <div className="flex items-center gap-2">
                  {NKE_COLORWAYS.map((cw, i) => (
                    <button
                      key={cw.id}
                      type="button"
                      aria-label={cw.name[locale]}
                      onClick={() => {
                        setCwIdx(i);
                        setTicketCode(null);
                      }}
                      style={{
                        backgroundColor: cw.swatch,
                        borderColor: i === cwIdx ? "var(--nke-ink)" : "var(--nke-border-strong)",
                      }}
                      className={`nke-pill-motion h-6.5 w-6.5 cursor-pointer rounded-full border-2 ${
                        i === cwIdx ? "scale-110 ring-2 ring-[var(--nke-ink)] ring-offset-1" : ""
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* 4-Col Biomechanical Spec Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {telemetry.map((m) => (
                <div
                  key={m.label}
                  style={{
                    backgroundColor: "var(--nke-bg-plinth)",
                    borderRadius: "var(--nke-radius-sm)",
                  }}
                  className="min-w-0 p-3"
                >
                  <div
                    style={{ color: "var(--nke-ink-muted)" }}
                    className="truncate font-mono text-[10px] font-bold uppercase"
                  >
                    {m.label}
                  </div>
                  <div className="nke-tabular mt-1 font-mono text-base font-extrabold">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </NkePlinthCard>

          {/* Right: US/EU Stock Grid + Draw Entry Confirmation */}
          <NkePlinthCard className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--nke-font-condensed)" }}
                className="text-xl font-extrabold uppercase"
              >
                {isZh ? "锁定抽签尺码" : "LOCK DRAW SIZE"}
              </h2>
              <div className="flex items-center gap-1 rounded-full border border-[var(--nke-border-strong)] p-0.5">
                {(["US", "EU"] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    style={{
                      backgroundColor: unit === u ? "var(--nke-cta-bg)" : "transparent",
                      color: unit === u ? "var(--nke-cta-ink)" : "var(--nke-ink-secondary)",
                    }}
                    className="nke-pill-motion cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-xs font-bold"
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {NKE_SIZES.map((s) => {
                const selected = selectedSize === s.us;
                const soldOut = s.stock === "out";
                return (
                  <button
                    key={s.us}
                    type="button"
                    disabled={soldOut}
                    onClick={() => {
                      setSelectedSize(s.us);
                      setTicketCode(null);
                    }}
                    style={{
                      backgroundColor: selected
                        ? "var(--nke-volt)"
                        : soldOut
                          ? "var(--nke-bg-subtle)"
                          : "var(--nke-bg-plinth)",
                      color: selected
                        ? "var(--nke-ink-on-volt)"
                        : soldOut
                          ? "var(--nke-ink-muted)"
                          : "var(--nke-ink)",
                      borderColor: selected ? "var(--nke-ink)" : "var(--nke-border-strong)",
                      borderRadius: "var(--nke-radius-sm)",
                    }}
                    className="nke-tabular nke-pill-motion flex cursor-pointer flex-col items-center border py-2.5 font-mono text-xs font-extrabold disabled:cursor-not-allowed disabled:line-through disabled:opacity-45"
                  >
                    <span>{unit === "US" ? `US ${s.us}` : `EU ${s.eu}`}</span>
                    <span className="mt-0.5 text-[9px] uppercase opacity-75">
                      {soldOut
                        ? isZh
                          ? "已罄"
                          : "OUT"
                        : s.stock === "low"
                          ? isZh
                            ? "紧张"
                            : "LOW"
                          : isZh
                            ? "可抽"
                            : "OPEN"}
                    </span>
                  </button>
                );
              })}
            </div>

            {ticketCode ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--nke-volt)",
                  color: "var(--nke-ink-on-volt)",
                  borderRadius: "var(--nke-radius-sm)",
                }}
                className="space-y-1 p-3.5 text-xs font-extrabold"
              >
                <div className="flex items-center gap-1.5">
                  <NkeIcon icon={CheckCircle2} size="sm" />
                  <span>{isZh ? "抽签登记已确认！" : "DROP ENTRY CONFIRMED!"}</span>
                </div>
                <div className="nke-tabular font-mono text-[11px]">
                  {isZh
                    ? `抽签凭证：${ticketCode} · US ${selectedSize}`
                    : `Ticket: ${ticketCode} · US ${selectedSize}`}
                </div>
              </div>
            ) : null}

            <NkeButton
              variant="solid"
              size="lg"
              loading={entering}
              onClick={handleEnterDraw}
              className="w-full"
            >
              <NkeIcon icon={Zap} size="sm" />
              <span>
                {isZh
                  ? `提交抽签 · US ${selectedSize} ($${activeCw.priceUsd})`
                  : `Enter Member Draw · US ${selectedSize} ($${activeCw.priceUsd})`}
              </span>
            </NkeButton>

            <div
              style={{ color: "var(--nke-ink-muted)" }}
              className="flex items-center gap-1.5 text-[11px]"
            >
              <NkeIcon icon={ShieldCheck} size="xs" />
              <span>
                {isZh
                  ? "中签后自动按默认支付方式扣款并享受会员免费次日达。"
                  : "Winners are notified immediately with complimentary member express shipping."}
              </span>
            </div>
          </NkePlinthCard>
        </div>
      </div>
    </div>
  );
}
