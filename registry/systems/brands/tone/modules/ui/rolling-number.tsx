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

export interface ToneRollingNumberProps {
  value: number | string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  asciiMinus?: boolean;
  locale?: ToneLocale;
  compact?: boolean;
  currency?: string;
  percent?: boolean;
  signDisplay?: "auto" | "always" | "exceptZero" | "never";
  fallback?: string;
  className?: string;
}

/**
 * NumberFlow-grade per-digit vertical drum cylinder with smooth column-width interpolation,
 * unified `formatToneNumber` locale/compact/currency/percent support, typographic minus `−` (`\u2212`),
 * decimal & thousand-separator anchoring, and tabular-nums parity.
 */
export function ToneRollingNumber({
  value,
  prefix = "",
  suffix = "",
  decimals,
  asciiMinus = false,
  locale: localeProp,
  compact = false,
  currency,
  percent = false,
  signDisplay = "auto",
  fallback = "—",
  className = "",
}: ToneRollingNumberProps) {
  const reduced = useReducedMotion();
  const locale = useToneLocale(localeProp);

  const { formatted, signToken, bodyTokens } = React.useMemo(() => {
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
    return {
      formatted: `${sTok ? sTok.char : ""}${prefix}${displayBody}${suffix}`,
      signToken: sTok,
      bodyTokens: restToks,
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

  return (
    <span
      className={toneCn("tone-tabular inline-flex items-baseline", className)}
      aria-label={formatted}
    >
      <span className="inline-flex items-baseline" aria-hidden="true">
        <AnimatePresence initial={false} mode="popLayout">
          {signToken && (
            <motion.span
              key="sign"
              layout={!reduced ? "position" : false}
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={springTransition}
              className="inline-block"
            >
              {signToken.char}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      {prefix && <span aria-hidden="true">{prefix}</span>}
      <span className="inline-flex items-baseline" aria-hidden="true">
        <AnimatePresence initial={false} mode="popLayout">
          {bodyTokens.map((tok) => {
            if (tok.digit === undefined) {
              return (
                <motion.span
                  key={tok.key}
                  layout={!reduced ? "position" : false}
                  initial={reduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={springTransition}
                  className="inline-block"
                >
                  {tok.char}
                </motion.span>
              );
            }
            const digit = tok.digit;
            return (
              <motion.span
                key={tok.key}
                layout={!reduced ? "position" : false}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={springTransition}
                className="tone-digit-window inline-flex h-[1em] overflow-hidden align-baseline leading-none"
              >
                <motion.span
                  initial={false}
                  animate={{ y: `${-digit * 10}%` }}
                  transition={springTransition}
                  className="flex flex-col items-center leading-none"
                  style={{ height: "1000%" }}
                >
                  {ROLLING_DIGITS.map((d) => (
                    <span
                      key={d}
                      className="flex h-[10%] items-center justify-center leading-none"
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
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  );
}

export const RollingNumber = ToneRollingNumber;
