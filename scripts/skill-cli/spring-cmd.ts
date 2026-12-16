/* ==========================================================================
 * Tone UI · Cross-Platform Spring Physics Calculator (`tone.mjs spring`)
 *
 * Reuses the single-source analytical solver in `packages/tokens/src/schema/motion.ts`
 * so Web CSS `linear()`, Motion React, SwiftUI, and Jetpack Compose stay 100% locked.
 * ========================================================================== */

import {
  computeSpringMetrics,
  fromResponseBounce,
  sampleSpringLinear,
  TONE_MOTION_SCHEMA,
  type ToneSpringMetrics,
  type ToneSpringPresetId,
  type ToneSpringSpec,
} from "../../packages/tokens/src/schema/motion.ts";
import { findClosestChoice } from "./workspace.ts";

export interface SpringCalcOutput {
  readonly name: string;
  readonly spec: ToneSpringSpec;
  readonly metrics: ToneSpringMetrics;
  readonly restraintOk: boolean;
  readonly restraintNotes: string[];
  readonly snippets: {
    readonly css: string;
    readonly motionReact: string;
    readonly swiftui: string;
    readonly compose: string;
  };
}

const PRESET_IDS: readonly ToneSpringPresetId[] = [
  "snappy",
  "tactile",
  "fluid",
  "gentle",
  "pressRelease",
];

function evaluateSpring(name: string, spec: ToneSpringSpec): SpringCalcOutput {
  const metrics = computeSpringMetrics(spec);
  const sampleSteps = name === "pressRelease" ? 18 : 24;
  const cssLinear = sampleSpringLinear(spec, sampleSteps, metrics.roundedSettleMs);

  const restraintNotes: string[] = [];
  if (metrics.overshootPct > 3.0) {
    restraintNotes.push(
      `Overshoot ${metrics.overshootPct}% exceeds Tone UI's 3.0% calm ceiling (increase damping or reduce bounce).`
    );
  }
  if (metrics.dampingRatio < 0.7) {
    restraintNotes.push(
      `Damping ratio ζ=${metrics.dampingRatio} is below 0.70 (risk of playful bounce outside Brand House charter).`
    );
  }
  if (metrics.roundedSettleMs > 400) {
    restraintNotes.push(
      `Settle duration ${metrics.roundedSettleMs}ms exceeds Tone UI's 400ms spring ceiling (use higher stiffness or lighter mass).`
    );
  }

  return {
    name,
    spec,
    metrics,
    restraintOk: restraintNotes.length === 0,
    restraintNotes,
    snippets: {
      css: `transition: transform ${metrics.roundedSettleMs}ms ${cssLinear};`,
      motionReact: `{ type: "spring", stiffness: ${spec.stiffness}, damping: ${spec.damping}, mass: ${spec.mass} }`,
      swiftui: `.spring(response: ${metrics.swiftui.response}, dampingFraction: ${metrics.swiftui.dampingFraction})`,
      compose: `spring(dampingRatio = ${metrics.compose.dampingRatio}f, stiffness = ${metrics.compose.stiffness}f)`,
    },
  };
}

function parseCustomSpringToken(raw: string): { name: string; spec: ToneSpringSpec } {
  const trimmed = raw.trim();

  // Format 1: response/bounce pair, e.g. "r:0.28,b:0.1" or "response=0.28,bounce=0.1"
  const rbMatch = trimmed.match(
    /^(?:r|response)[:=]\s*([0-9.]+)\s*,\s*(?:b|bounce)[:=]\s*(-?[0-9.]+)(?:\s*,\s*(?:m|mass)[:=]\s*([0-9.]+))?$/i
  );
  if (rbMatch) {
    const response = Number(rbMatch[1]);
    const bounce = Number(rbMatch[2]);
    const mass = rbMatch[3] ? Number(rbMatch[3]) : 1;
    if (
      !Number.isFinite(response) ||
      !Number.isFinite(bounce) ||
      !Number.isFinite(mass) ||
      mass <= 0
    ) {
      throw new Error(`Invalid response/bounce spring spec "${raw}".`);
    }
    return {
      name: `custom(r=${response},b=${bounce})`,
      spec: fromResponseBounce(response, bounce, mass),
    };
  }

  // Format 2: stiffness,damping[,mass], e.g. "420,34,0.85"
  const parts = trimmed.split(",").map((p) => Number(p.trim()));
  if (
    (parts.length === 2 || parts.length === 3) &&
    parts.every((n) => Number.isFinite(n) && n > 0)
  ) {
    const [stiffness, damping, mass = 1] = parts as [number, number, number?];
    return {
      name: `custom(${stiffness},${damping},${mass})`,
      spec: { stiffness, damping, mass },
    };
  }

  const suggestion = findClosestChoice(trimmed.toLowerCase(), ["all", ...PRESET_IDS]);
  throw new Error(
    `Unknown spring preset or spec "${raw}".${suggestion ? ` Did you mean "${suggestion}"?` : ""} ` +
      `Valid presets: ${PRESET_IDS.join(", ")}, all, or custom "<stiffness>,<damping>[,<mass>]" / "r:<sec>,b:<bounce>".`
  );
}

export function runSpringCommand(
  positional: string[],
  asJson: boolean
): { exitCode: number; output: string } {
  const rawArg = (positional[0] ?? "all").trim();
  const normalized = rawArg.toLowerCase();

  let results: SpringCalcOutput[];
  if (normalized === "all") {
    results = PRESET_IDS.map((id) => evaluateSpring(id, TONE_MOTION_SCHEMA.springs[id]));
  } else {
    const matchedPreset = PRESET_IDS.find((id) => id.toLowerCase() === normalized);
    if (matchedPreset) {
      results = [evaluateSpring(matchedPreset, TONE_MOTION_SCHEMA.springs[matchedPreset])];
    } else {
      const parsed = parseCustomSpringToken(rawArg);
      results = [evaluateSpring(parsed.name, parsed.spec)];
    }
  }

  if (asJson) {
    return {
      exitCode: 0,
      output: `${JSON.stringify({ springs: results, single: results.length === 1 ? results[0] : undefined }, null, 2)}\n`,
    };
  }

  const lines: string[] = [
    "Tone UI Single-Source Spring Physics (never use Motion visualDuration — 1.2x period drift)",
    "",
  ];
  for (const item of results) {
    lines.push(
      `[${item.name}] k=${item.spec.stiffness} c=${item.spec.damping} m=${item.spec.mass} | ` +
        `ζ=${item.metrics.dampingRatio} | overshoot=${item.metrics.overshootPct}% | ` +
        `settle=${item.metrics.settleMs}ms (CSS ${item.metrics.roundedSettleMs}ms) | ` +
        `status=${item.restraintOk ? "CALM" : "WARN"}`
    );
    lines.push(`  Motion:  ${item.snippets.motionReact}`);
    lines.push(`  SwiftUI: ${item.snippets.swiftui}`);
    lines.push(`  Compose: ${item.snippets.compose}`);
    lines.push(`  CSS:     ${item.snippets.css}`);
    for (const note of item.restraintNotes) {
      lines.push(`  ! ${note}`);
    }
    lines.push("");
  }

  return { exitCode: 0, output: lines.join("\n") };
}
