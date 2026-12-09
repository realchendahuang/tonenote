"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { formatToneNumber, type ToneLocale } from "../format";
import { TONE_REDUCED_TRANSITION, TONE_SPRING_FLUID } from "../motion-tokens";
import { useReducedMotion, useToneLocale } from "../portal";

interface ToneRollingToken {
  key: string;
  char: string;
  digit?: number;
}

function tokenizeRollingNumber(rawNumeric: string, asciiMinus: boolean): ToneRollingToken[] {
  const tokens: ToneRollingToken[] = [];
  let body = rawNumeric;

  if (body.startsWith("-") || body.startsWith("\u2212")) {
    tokens.push({ key: "sign", char: asciiMinus ? "-" : "\u2212" });
    body = body.slice(1);
  } else if (body.startsWith("+")) {
    tokens.push({ key: "sign", char: "+" });
    body = body.slice(1);
  }

  const firstDigitIdx = body.search(/\d/);
  if (firstDigitIdx < 0) {
    const occ = new Map<string, number>();
    for (let i = 0; i < body.length; i += 1) {
      const ch = body[i]!;
      const count = occ.get(ch) ?? 0;
      occ.set(ch, count + 1);
      tokens.push({ key: `txt-${ch}-${count}`, char: ch });
    }
    return tokens;
  }

  let lastDigitIdx = body.length - 1;
  while (lastDigitIdx > firstDigitIdx && !/\d/.test(body[lastDigitIdx]!)) {
    lastDigitIdx -= 1;
  }

  const leading = body.slice(0, firstDigitIdx);
  const core = body.slice(firstDigitIdx, lastDigitIdx + 1);
  const trailing = body.slice(lastDigitIdx + 1);

  if (leading) {
    const leadOcc = new Map<string, number>();
    for (let i = 0; i < leading.length; i += 1) {
      const ch = leading[i]!;
      const count = leadOcc.get(ch) ?? 0;
      leadOcc.set(ch, count + 1);
      tokens.push({ key: `lead-${ch}-${count}`, char: ch });
    }
  }

  const dotIdx = core.indexOf(".");
  const intPart = dotIdx >= 0 ? core.slice(0, dotIdx) : core;
  const fracPart = dotIdx >= 0 ? core.slice(dotIdx + 1) : "";

  // Key integer digits & group separators right-to-left from the decimal boundary
  // so 99 -> 100 or 999 -> 1,000 smoothly inserts new leading columns without disturbing lower places.
  let intDigitPos = 0;
  const intTokens: ToneRollingToken[] = [];
  const sepOcc = new Map<string, number>();
  for (let i = intPart.length - 1; i >= 0; i -= 1) {
    const ch = intPart[i]!;
    if (ch >= "0" && ch <= "9") {
      intTokens.push({ key: `int-${intDigitPos}`, char: ch, digit: Number(ch) });
      intDigitPos += 1;
    } else {
      const sepKey = `${intDigitPos}-${ch}`;
      const count = sepOcc.get(sepKey) ?? 0;
      sepOcc.set(sepKey, count + 1);
      intTokens.push({ key: `sep-${sepKey}-${count}`, char: ch });
    }
  }
  intTokens.reverse();
  tokens.push(...intTokens);

  if (dotIdx >= 0) {
    tokens.push({ key: "dec", char: "." });
    for (let i = 0; i < fracPart.length; i += 1) {
      const ch = fracPart[i]!;
      if (ch >= "0" && ch <= "9") {
        tokens.push({ key: `frac-${i}`, char: ch, digit: Number(ch) });
      } else {
        tokens.push({ key: `frac-s-${i}-${ch}`, char: ch });
      }
    }
  }

  if (trailing) {
    const trailOcc = new Map<string, number>();
    for (let i = 0; i < trailing.length; i += 1) {
      const ch = trailing[i]!;
      const count = trailOcc.get(ch) ?? 0;
      trailOcc.set(ch, count + 1);
      tokens.push({ key: `trail-${ch}-${count}`, char: ch });
    }
  }

  return tokens;
}

const ROLLING_DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

const COMPACT_MULTIPLIERS: Record<string, number> = {
  k: 1e3,
  K: 1e3,
  m: 1e6,
  M: 1e6,
  b: 1e9,
  B: 1e9,
  t: 1e12,
  T: 1e12,
  万: 1e4,
  亿: 1e8,
};

function parseComparableNumeric(raw: number | string): number | null {
  if (typeof raw === "number") {
    return Number.isFinite(raw) ? raw : null;
  }
  const normalized = raw
    .replace(/\u2212/g, "-")
    .replace(/,/g, "")
    .trim();
  const match = normalized.match(/([+-]?\d+(?:\.\d+)?)\s*([kKmMbBtT万亿])?/);
  if (!match) return null;
  const base = Number(match[1]);
  if (!Number.isFinite(base)) return null;
  const mult = match[2] ? (COMPACT_MULTIPLIERS[match[2]] ?? 1) : 1;
  return base * mult;
}

export interface ToneRollingNumberProps {
  value: number | string;
  prefix?: string;
  suffix?: string;
  prefixClassName?: string;
  suffixClassName?: string;
  decimals?: number;
  asciiMinus?: boolean;
  locale?: ToneLocale;
  compact?: boolean;
  currency?: string;
  percent?: boolean;
  signDisplay?: "auto" | "always" | "exceptZero" | "never";
  /** Direction of digit enter/exit motion: "auto" derives from value delta, or force 1 (up) / -1 (down) / 0 (neutral). */
  trend?: "auto" | 1 | -1 | 0;
  /** Subtle per-column wave stagger for mechanical odometer rhythm (default true). */
  stagger?: boolean;
  fallback?: string;
  className?: string;
}

/**
 * NumberFlow-grade per-digit vertical drum cylinder with smooth column-width interpolation,
 * soft edge mask fade, trend-aware directional enter/exit with micro-blur & column stagger,
 * layout-animated prefix/suffix tracking, unified `formatToneNumber` locale/compact/currency/percent support,
 * typographic minus `−` (`\u2212`), decimal & thousand-separator anchoring, and tabular-nums parity.
 */
export function ToneRollingNumber({
  value,
  prefix = "",
  suffix = "",
  prefixClassName = "",
  suffixClassName = "",
  decimals,
  asciiMinus = false,
  locale: localeProp,
  compact = false,
  currency,
  percent = false,
  signDisplay = "auto",
  trend = "auto",
  stagger = true,
  fallback = "—",
  className = "",
}: ToneRollingNumberProps) {
  const reduced = useReducedMotion();
  const locale = useToneLocale(localeProp);

  const comparable = React.useMemo(() => parseComparableNumeric(value), [value]);
  const trendStateRef = React.useRef<{
    curr: number | null;
    dir: 1 | -1 | 0;
  }>({ curr: comparable, dir: 0 });

  if (comparable !== trendStateRef.current.curr) {
    const prev = trendStateRef.current.curr;
    const nextDir: 1 | -1 | 0 =
      prev !== null && comparable !== null
        ? comparable > prev
          ? 1
          : comparable < prev
            ? -1
            : 0
        : 0;
    trendStateRef.current = { curr: comparable, dir: nextDir };
  }

  const resolvedDir: 1 | -1 | 0 = trend === "auto" ? trendStateRef.current.dir : trend;
  const enterY = resolvedDir < 0 ? "-0.42em" : "0.42em";
  const exitY = resolvedDir < 0 ? "0.42em" : "-0.42em";

  const { formatted, signToken, bodyTokens, digitCount } = React.useMemo(() => {
    const rawNumeric =
      typeof value === "string"
        ? value
        : formatToneNumber(value, {
            locale,
            compact,
            decimals,
            currency,
            percent,
            asciiMinus,
            signDisplay,
            fallback,
          });

    const numTokens = tokenizeRollingNumber(rawNumeric, asciiMinus);
    const hasSign = numTokens[0]?.key === "sign";
    const sTok = hasSign ? numTokens[0]! : null;
    const restToks = hasSign ? numTokens.slice(1) : numTokens;
    const displayBody = restToks.map((t) => t.char).join("");
    const totalDigits = restToks.reduce((acc, t) => acc + (t.digit !== undefined ? 1 : 0), 0);
    return {
      formatted: `${sTok ? sTok.char : ""}${prefix}${displayBody}${suffix}`,
      signToken: sTok,
      bodyTokens: restToks,
      digitCount: totalDigits,
    };
  }, [
    value,
    prefix,
    suffix,
    decimals,
    asciiMinus,
    locale,
    compact,
    currency,
    percent,
    signDisplay,
    fallback,
  ]);

  const springTransition = reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_FLUID;
  const tokenInitial = reduced
    ? false
    : { opacity: 0, y: enterY, scale: 0.92, filter: "blur(2px)" };
  const tokenAnimate = reduced
    ? { opacity: 1 }
    : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" };
  const tokenExit = reduced
    ? { opacity: 0 }
    : { opacity: 0, y: exitY, scale: 0.92, filter: "blur(2px)" };

  const tokenDigitRanks = React.useMemo(() => {
    const ranks: number[] = [];
    let seen = 0;
    for (const tok of bodyTokens) {
      if (tok.digit === undefined) {
        ranks.push(-1);
      } else {
        ranks.push(Math.max(0, digitCount - 1 - seen));
        seen += 1;
      }
    }
    return ranks;
  }, [bodyTokens, digitCount]);

  return (
    <span
      className={toneCn("tone-tabular inline-flex items-baseline", className)}
      aria-label={formatted}
    >
      <span className="inline-flex items-baseline" aria-hidden="true">
        <AnimatePresence initial={false} mode="popLayout">
          {signToken && (
            <motion.span
              key={`sign-${signToken.char}`}
              layout={!reduced ? "position" : false}
              initial={tokenInitial}
              animate={tokenAnimate}
              exit={tokenExit}
              transition={springTransition}
              className="inline-block"
            >
              {signToken.char}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      {prefix && (
        <motion.span
          layout={!reduced ? "position" : false}
          transition={springTransition}
          className={toneCn("inline-block", prefixClassName)}
          aria-hidden="true"
        >
          {prefix}
        </motion.span>
      )}
      <span className="inline-flex items-baseline" aria-hidden="true">
        <AnimatePresence initial={false} mode="popLayout">
          {bodyTokens.map((tok, tokIdx) => {
            if (tok.digit === undefined) {
              return (
                <motion.span
                  key={tok.key}
                  layout={!reduced ? "position" : false}
                  initial={tokenInitial}
                  animate={tokenAnimate}
                  exit={tokenExit}
                  transition={springTransition}
                  className="inline-block"
                >
                  {tok.char}
                </motion.span>
              );
            }
            const digit = tok.digit;
            const rankFromRight = tokenDigitRanks[tokIdx] ?? 0;
            const columnDelay = !reduced && stagger ? Math.min(rankFromRight * 0.016, 0.08) : 0;
            const drumTransition =
              columnDelay > 0 ? { ...springTransition, delay: columnDelay } : springTransition;
            return (
              <motion.span
                key={tok.key}
                layout={!reduced ? "position" : false}
                initial={tokenInitial}
                animate={tokenAnimate}
                exit={tokenExit}
                transition={springTransition}
                className="tone-digit-window inline-flex h-[1.12em] overflow-hidden align-baseline leading-[1.12]"
              >
                <motion.span
                  initial={false}
                  animate={{ y: `${-digit * 10}%` }}
                  transition={drumTransition}
                  className="flex flex-col items-center leading-[1.12]"
                  style={{ height: "1000%" }}
                >
                  {ROLLING_DIGITS.map((d) => (
                    <span
                      key={d}
                      className="flex h-[10%] items-center justify-center leading-[1.12]"
                    >
                      {d}
                    </span>
                  ))}
                </motion.span>
              </motion.span>
            );
          })}
        </AnimatePresence>
      </span>
      {suffix && (
        <motion.span
          layout={!reduced ? "position" : false}
          transition={springTransition}
          className={toneCn("inline-block", suffixClassName)}
          aria-hidden="true"
        >
          {suffix}
        </motion.span>
      )}
    </span>
  );
}

export const RollingNumber = ToneRollingNumber;
