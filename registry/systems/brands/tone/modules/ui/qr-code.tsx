"use client";

import { AlertCircle, Download } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { isToneZhLocale, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { useToneLocale } from "../runtime";

export type ToneQrCodeStyle = "rounded" | "dots" | "square";
export type ToneQrCodeEccLevel = "L" | "M" | "Q" | "H";
export type ToneQrCodeVariant = "default" | "card" | "minimal";

export interface ToneQrCodeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onError"> {
  /** Text or URL encoded into the QR matrix. */
  value: string;
  /** Visual size in pixels. */
  size?: number;
  /** Module geometry style. */
  moduleStyle?: ToneQrCodeStyle;
  /** `default` framed paper QR · `card` unified card housing QR + footer · `minimal` borderless quiet-zone frame. */
  variant?: ToneQrCodeVariant;
  /** ISO/IEC 18004 error correction level. Defaults to `"H"` when `logo` is set, else `"M"`. */
  errorCorrectionLevel?: ToneQrCodeEccLevel;
  /** Quiet-zone width in modules (ISO/IEC 18004 requires `4`). */
  quietZone?: number;
  /** Keep dark modules on light paper even in dark mode so camera scanners remain reliable (default `false`). */
  invertOnDark?: boolean;
  /** Optional center emblem rendered inside a quiet-zone badge. */
  logo?: React.ReactNode;
  /** Optional caption shown beneath the QR code. */
  caption?: React.ReactNode;
  /** Show an action button to download the crisp SVG file. */
  downloadable?: boolean;
  /** Filename used when downloading SVG. */
  downloadFilename?: string;
  /** Fired when `value` exceeds ISO V10 byte capacity for the active ECC level (never silently truncated). */
  onError?: (error: Error) => void;
  locale?: ToneLocale;
}

/* --------------------------------------------------------------------------
 * Zero-Dep ISO/IEC 18004 QR Code Matrix Generator (Byte Mode, V1–V10, ECC L/M/Q/H)
 * Includes BCH format/version encoding, RS interleaving, and 8-mask penalty scoring.
 * -------------------------------------------------------------------------- */

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255]!;
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a]! + GF_LOG[b]!]!;
}

function rsGeneratorPoly(ecCount: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < ecCount; i++) {
    const next = new Uint8Array(poly.length + 1);
    const factor = GF_EXP[i]!;
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j]!;
      next[j + 1] ^= gfMul(poly[j]!, factor);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEc(data: Uint8Array, ecCount: number): Uint8Array {
  const gen = rsGeneratorPoly(ecCount);
  const rem = new Uint8Array(ecCount);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i]! ^ rem[0]!;
    rem.copyWithin(0, 1);
    rem[ecCount - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecCount; j++) {
        rem[j] ^= gfMul(gen[j + 1]!, factor);
      }
    }
  }
  return rem;
}

function computeFormatBits(ecc: ToneQrCodeEccLevel, mask: number): number {
  const eccBits = ecc === "L" ? 0b01 : ecc === "M" ? 0b00 : ecc === "Q" ? 0b11 : 0b10;
  const data = (eccBits << 3) | mask;
  let d = data << 10;
  for (let i = 14; i >= 10; i--) {
    if ((d >>> i) & 1) d ^= 0b10100110111 << (i - 10);
  }
  return ((data << 10) | d) ^ 0b101010000010010;
}

function computeVersionBits(version: number): number {
  let d = version << 12;
  for (let i = 17; i >= 12; i--) {
    if ((d >>> i) & 1) d ^= 0b1111100100101 << (i - 12);
  }
  return (version << 12) | d;
}

// Tuple: [ecPerBlock, g1Blocks, g1DataCw, g2Blocks, g2DataCw]
type QrBlockTuple = readonly [number, number, number, number, number];

const QR_ALIGN_CENTERS: readonly (readonly number[])[] = [
  [],
  [],
  [6, 18],
  [6, 22],
  [6, 26],
  [6, 30],
  [6, 34],
  [6, 22, 38],
  [6, 24, 42],
  [6, 26, 46],
  [6, 28, 50],
];

const QR_RS_BLOCKS: Record<ToneQrCodeEccLevel, readonly QrBlockTuple[]> = {
  L: [
    [7, 1, 19, 0, 0],
    [10, 1, 34, 0, 0],
    [15, 1, 55, 0, 0],
    [20, 1, 80, 0, 0],
    [26, 1, 108, 0, 0],
    [18, 2, 68, 0, 0],
    [20, 2, 78, 0, 0],
    [24, 2, 97, 0, 0],
    [30, 2, 116, 0, 0],
    [18, 2, 68, 2, 69],
  ],
  M: [
    [10, 1, 16, 0, 0],
    [16, 1, 28, 0, 0],
    [26, 1, 44, 0, 0],
    [18, 2, 32, 0, 0],
    [24, 2, 43, 0, 0],
    [16, 4, 27, 0, 0],
    [18, 4, 31, 0, 0],
    [22, 2, 38, 2, 39],
    [22, 3, 36, 2, 37],
    [26, 4, 43, 1, 44],
  ],
  Q: [
    [13, 1, 13, 0, 0],
    [22, 1, 22, 0, 0],
    [18, 2, 17, 0, 0],
    [26, 2, 24, 0, 0],
    [18, 2, 15, 2, 16],
    [24, 4, 19, 0, 0],
    [18, 2, 14, 4, 15],
    [22, 4, 18, 2, 19],
    [20, 4, 16, 4, 17],
    [24, 6, 19, 2, 20],
  ],
  H: [
    [17, 1, 9, 0, 0],
    [28, 1, 16, 0, 0],
    [22, 2, 13, 0, 0],
    [16, 4, 9, 0, 0],
    [22, 2, 11, 2, 12],
    [28, 4, 15, 0, 0],
    [26, 4, 13, 1, 14],
    [26, 4, 14, 2, 15],
    [24, 4, 12, 4, 13],
    [28, 6, 15, 2, 16],
  ],
};

function getQrMaxBytes(version: number, ecc: ToneQrCodeEccLevel): number {
  const [, g1b, g1d, g2b, g2d] = QR_RS_BLOCKS[ecc][version - 1]!;
  const dataCodewords = g1b * g1d + g2b * g2d;
  const headerBits = version >= 10 ? 20 : 12;
  return Math.floor((dataCodewords * 8 - headerBits) / 8);
}

function shouldFlipMask(mask: number, r: number, c: number): boolean {
  switch (mask) {
    case 0:
      return (r + c) % 2 === 0;
    case 1:
      return r % 2 === 0;
    case 2:
      return c % 3 === 0;
    case 3:
      return (r + c) % 3 === 0;
    case 4:
      return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5:
      return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6:
      return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    default:
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
  }
}

function matchesFinderPenaltyPattern(arr: boolean[], idx: number): boolean {
  const a =
    arr[idx] &&
    !arr[idx + 1] &&
    arr[idx + 2] &&
    arr[idx + 3] &&
    arr[idx + 4] &&
    !arr[idx + 5] &&
    arr[idx + 6] &&
    !arr[idx + 7] &&
    !arr[idx + 8] &&
    !arr[idx + 9] &&
    !arr[idx + 10];
  const b =
    !arr[idx] &&
    !arr[idx + 1] &&
    !arr[idx + 2] &&
    !arr[idx + 3] &&
    arr[idx + 4] &&
    !arr[idx + 5] &&
    arr[idx + 6] &&
    arr[idx + 7] &&
    arr[idx + 8] &&
    !arr[idx + 9] &&
    arr[idx + 10];
  return a || b;
}

function scorePenalty(mat: boolean[][]): number {
  const n = mat.length;
  let penalty = 0;

  // Rule 1: Runs of >= 5 identical modules in rows & columns
  for (let i = 0; i < n; i++) {
    let rowRun = 1;
    let colRun = 1;
    for (let j = 1; j < n; j++) {
      if (mat[i]![j] === mat[i]![j - 1]) {
        rowRun++;
        if (rowRun === 5) penalty += 3;
        else if (rowRun > 5) penalty += 1;
      } else {
        rowRun = 1;
      }
      if (mat[j]![i] === mat[j - 1]![i]) {
        colRun++;
        if (colRun === 5) penalty += 3;
        else if (colRun > 5) penalty += 1;
      } else {
        colRun = 1;
      }
    }
  }

  // Rule 2: 2x2 identical blocks
  for (let r = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const v = mat[r]![c];
      if (v === mat[r]![c + 1] && v === mat[r + 1]![c] && v === mat[r + 1]![c + 1]) {
        penalty += 3;
      }
    }
  }

  // Rule 3: Finder-like 1:1:3:1:1 patterns
  for (let i = 0; i < n; i++) {
    const row = mat[i]!;
    const col = mat.map((r) => r[i]!);
    for (let j = 0; j <= n - 11; j++) {
      if (matchesFinderPenaltyPattern(row, j)) penalty += 40;
      if (matchesFinderPenaltyPattern(col, j)) penalty += 40;
    }
  }

  // Rule 4: Dark/light ratio deviation
  let dark = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (mat[r]![c]) dark++;
    }
  }
  const pct = (dark * 100) / (n * n);
  const prev5 = Math.abs(Math.floor(pct / 5) * 5 - 50) / 5;
  const next5 = Math.abs(Math.ceil(pct / 5) * 5 - 50) / 5;
  penalty += Math.min(prev5, next5) * 10;

  return penalty;
}

type QrEncodeResult =
  | { ok: true; matrix: boolean[][]; version: number; ecc: ToneQrCodeEccLevel; byteLength: number }
  | {
      ok: false;
      reason: "overflow";
      byteLength: number;
      maxBytes: number;
      ecc: ToneQrCodeEccLevel;
    };

function encodeQrMatrix(text: string, ecc: ToneQrCodeEccLevel): QrEncodeResult {
  const bytes = new TextEncoder().encode(text || "https://tonenote.chendahuang.com");
  let version = 0;
  for (let v = 1; v <= 10; v++) {
    if (bytes.length <= getQrMaxBytes(v, ecc)) {
      version = v;
      break;
    }
  }
  if (version === 0) {
    return {
      ok: false,
      reason: "overflow",
      byteLength: bytes.length,
      maxBytes: getQrMaxBytes(10, ecc),
      ecc,
    };
  }

  const [ecPerBlock, g1Blocks, g1DataCw, g2Blocks, g2DataCw] = QR_RS_BLOCKS[ecc][version - 1]!;
  const totalDataCw = g1Blocks * g1DataCw + g2Blocks * g2DataCw;

  // Build bit stream: 0100 (Byte mode) + length (8 or 16 bits) + payload + terminator + pad
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(bytes.length, version >= 10 ? 16 : 8);
  for (let i = 0; i < bytes.length; i++) pushBits(bytes[i]!, 8);
  const totalDataBits = totalDataCw * 8;
  for (let i = 0; i < 4 && bits.length < totalDataBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataWords = new Uint8Array(totalDataCw);
  for (let i = 0; i < bits.length / 8; i++) {
    let byte = 0;
    for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i * 8 + b]!;
    dataWords[i] = byte;
  }
  const padBytes = [0xec, 0x11];
  for (let i = bits.length / 8, p = 0; i < totalDataCw; i++, p = 1 - p) {
    dataWords[i] = padBytes[p]!;
  }

  // Split into RS blocks & interleave codewords
  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  let cursor = 0;
  for (let b = 0; b < g1Blocks; b++) {
    const slice = dataWords.slice(cursor, cursor + g1DataCw);
    cursor += g1DataCw;
    dataBlocks.push(slice);
    ecBlocks.push(rsComputeEc(slice, ecPerBlock));
  }
  for (let b = 0; b < g2Blocks; b++) {
    const slice = dataWords.slice(cursor, cursor + g2DataCw);
    cursor += g2DataCw;
    dataBlocks.push(slice);
    ecBlocks.push(rsComputeEc(slice, ecPerBlock));
  }

  const maxDataBlockLen = Math.max(g1DataCw, g2DataCw);
  const finalBytes: number[] = [];
  for (let i = 0; i < maxDataBlockLen; i++) {
    for (let b = 0; b < dataBlocks.length; b++) {
      if (i < dataBlocks[b]!.length) finalBytes.push(dataBlocks[b]![i]!);
    }
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (let b = 0; b < ecBlocks.length; b++) {
      finalBytes.push(ecBlocks[b]![i]!);
    }
  }

  const n = 17 + 4 * version;
  const baseMat: boolean[][] = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  const reserved: boolean[][] = Array.from({ length: n }, () => Array<boolean>(n).fill(false));

  const setFixed = (r: number, c: number, val: boolean) => {
    if (r < 0 || r >= n || c < 0 || c >= n) return;
    baseMat[r]![c] = val;
    reserved[r]![c] = true;
  };

  // Finder patterns + separators
  const placeFinder = (row: number, col: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = row + dr;
        const c = col + dc;
        if (r < 0 || r >= n || c < 0 || c >= n) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const isBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const isCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setFixed(r, c, inOuter && (isBorder || isCore));
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, n - 7);
  placeFinder(n - 7, 0);

  // Timing patterns
  for (let i = 8; i < n - 8; i++) {
    setFixed(6, i, i % 2 === 0);
    setFixed(i, 6, i % 2 === 0);
  }

  // Alignment patterns (all non-finder intersections)
  const alignCenters = QR_ALIGN_CENTERS[version] ?? [];
  if (alignCenters.length >= 2) {
    const lastCenter = alignCenters[alignCenters.length - 1]!;
    for (const ar of alignCenters) {
      for (const ac of alignCenters) {
        const overlapsFinder =
          (ar === 6 && ac === 6) ||
          (ar === 6 && ac === lastCenter) ||
          (ar === lastCenter && ac === 6);
        if (overlapsFinder) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFixed(ar + dr, ac + dc, dist !== 1);
          }
        }
      }
    }
  }

  // Dark module
  setFixed(n - 8, 8, true);

  // Reserve format info bits
  const writeFormat = (targetMat: boolean[][], formatBits: number) => {
    const setFmt = (r: number, c: number, bitVal: boolean) => {
      targetMat[r]![c] = bitVal;
      reserved[r]![c] = true;
    };
    for (let i = 0; i <= 5; i++) setFmt(8, i, ((formatBits >>> (14 - i)) & 1) === 1);
    setFmt(8, 7, ((formatBits >>> 8) & 1) === 1);
    setFmt(8, 8, ((formatBits >>> 7) & 1) === 1);
    setFmt(7, 8, ((formatBits >>> 6) & 1) === 1);
    for (let i = 0; i <= 5; i++) setFmt(5 - i, 8, ((formatBits >>> (5 - i)) & 1) === 1);

    for (let i = 0; i <= 7; i++) setFmt(8, n - 1 - i, ((formatBits >>> i) & 1) === 1);
    for (let i = 0; i <= 6; i++) setFmt(n - 7 + i, 8, ((formatBits >>> (14 - i)) & 1) === 1);
  };
  writeFormat(baseMat, computeFormatBits(ecc, 0));

  // Version info blocks (V7+)
  if (version >= 7) {
    const versionBits = computeVersionBits(version);
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 3; j++) {
        const bit = ((versionBits >>> (i * 3 + j)) & 1) === 1;
        setFixed(n - 11 + j, i, bit);
        setFixed(i, n - 11 + j, bit);
      }
    }
  }

  // Collect zigzag data bit positions once, then score all 8 masks
  const dataCoords: Array<[number, number, boolean]> = [];
  let bitIdx = 0;
  let upward = true;
  for (let col = n - 1; col >= 1; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < n; step++) {
      const r = upward ? n - 1 - step : step;
      for (let offset = 0; offset < 2; offset++) {
        const c = col - offset;
        if (reserved[r]![c]) continue;
        const byteIdx = bitIdx >>> 3;
        const bitOffset = 7 - (bitIdx & 7);
        const bit =
          byteIdx < finalBytes.length ? ((finalBytes[byteIdx]! >>> bitOffset) & 1) === 1 : false;
        bitIdx++;
        dataCoords.push([r, c, bit]);
      }
    }
    upward = !upward;
  }

  let bestMat: boolean[][] = baseMat;
  let bestScore = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    const candidate = baseMat.map((row) => row.slice());
    writeFormat(candidate, computeFormatBits(ecc, mask));
    for (const [r, c, bit] of dataCoords) {
      candidate[r]![c] = shouldFlipMask(mask, r, c) ? !bit : bit;
    }
    const score = scorePenalty(candidate);
    if (score < bestScore) {
      bestScore = score;
      bestMat = candidate;
    }
  }

  return { ok: true, matrix: bestMat, version, ecc, byteLength: bytes.length };
}

function isFinderCell(r: number, c: number, n: number): boolean {
  const topLeft = r < 7 && c < 7;
  const topRight = r < 7 && c >= n - 7;
  const bottomLeft = r >= n - 7 && c < 7;
  return topLeft || topRight || bottomLeft;
}

export const ToneQrCode = React.forwardRef<HTMLDivElement, ToneQrCodeProps>(function ToneQrCode(
  {
    value,
    size = 168,
    moduleStyle = "rounded",
    variant = "default",
    errorCorrectionLevel,
    quietZone = 4,
    invertOnDark = false,
    logo,
    caption,
    downloadable = false,
    downloadFilename = "tone-qr.svg",
    onError,
    locale: localeProp,
    className = "",
    style,
    ...rest
  },
  ref
) {
  const locale = useToneLocale(localeProp);
  const isZh = isToneZhLocale(locale);
  const frameRef = React.useRef<HTMLDivElement | null>(null);
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const logoWrapRef = React.useRef<HTMLDivElement | null>(null);
  const revokeTimerRef = React.useRef<number | null>(null);
  const onErrorRef = React.useRef(onError);
  onErrorRef.current = onError;

  // Automatically upgrade to ECC-H whenever a center logo is overlaid so cutout stays recoverable.
  const effectiveEcc: ToneQrCodeEccLevel = logo ? "H" : (errorCorrectionLevel ?? "M");
  const safeQuiet = Number.isFinite(quietZone) ? Math.max(2, Math.round(quietZone)) : 4;

  const encoded = React.useMemo(() => encodeQrMatrix(value, effectiveEcc), [value, effectiveEcc]);

  React.useEffect(() => {
    if (!encoded.ok && onErrorRef.current) {
      onErrorRef.current(
        new Error(
          `QR payload (${encoded.byteLength} bytes) exceeds ISO V10-${encoded.ecc} limit (${encoded.maxBytes} bytes).`
        )
      );
    }
  }, [encoded]);

  React.useEffect(
    () => () => {
      if (revokeTimerRef.current !== null && typeof window !== "undefined") {
        window.clearTimeout(revokeTimerRef.current);
      }
    },
    []
  );

  const logoBoxPx = Math.max(24, Math.min(64, Math.round(size * 0.2)));

  const handleDownload = () => {
    const svg = svgRef.current;
    const frame = frameRef.current;
    if (!svg || !encoded.ok || typeof window === "undefined") return;
    const computedFg = window.getComputedStyle(svg).getPropertyValue("color") || "black";
    const computedBg =
      (frame && window.getComputedStyle(frame).getPropertyValue("background-color")) || "white";
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");

    const bgRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    const n = encoded.matrix.length;
    const viewBoxSize = n + safeQuiet * 2;
    bgRect.setAttribute("x", "0");
    bgRect.setAttribute("y", "0");
    bgRect.setAttribute("width", String(viewBoxSize));
    bgRect.setAttribute("height", String(viewBoxSize));
    bgRect.setAttribute("fill", computedBg);
    clone.insertBefore(bgRect, clone.firstChild);

    // Embed SVG logo cleanly inside the exported SVG when available
    const liveLogoSvg = logoWrapRef.current?.querySelector("svg");
    if (logo && liveLogoSvg) {
      const boxUnits = (logoBoxPx / size) * viewBoxSize;
      const boxX = (viewBoxSize - boxUnits) / 2;
      const boxY = (viewBoxSize - boxUnits) / 2;
      const logoBg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      logoBg.setAttribute("x", boxX.toFixed(2));
      logoBg.setAttribute("y", boxY.toFixed(2));
      logoBg.setAttribute("width", boxUnits.toFixed(2));
      logoBg.setAttribute("height", boxUnits.toFixed(2));
      logoBg.setAttribute("rx", (boxUnits * 0.2).toFixed(2));
      logoBg.setAttribute("fill", computedBg);
      clone.appendChild(logoBg);

      const innerPad = boxUnits * 0.16;
      const logoClone = liveLogoSvg.cloneNode(true) as SVGSVGElement;
      logoClone.setAttribute("x", (boxX + innerPad).toFixed(2));
      logoClone.setAttribute("y", (boxY + innerPad).toFixed(2));
      logoClone.setAttribute("width", (boxUnits - innerPad * 2).toFixed(2));
      logoClone.setAttribute("height", (boxUnits - innerPad * 2).toFixed(2));
      clone.appendChild(logoClone);
    }

    const serialized = new XMLSerializer()
      .serializeToString(clone)
      .replaceAll("currentColor", computedFg);
    const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = downloadFilename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (revokeTimerRef.current !== null) window.clearTimeout(revokeTimerRef.current);
    revokeTimerRef.current = window.setTimeout(() => {
      revokeTimerRef.current = null;
      URL.revokeObjectURL(url);
    }, 1000);
  };

  if (!encoded.ok) {
    return (
      <div
        ref={ref}
        role="alert"
        data-slot="qr-code"
        data-error="overflow"
        data-ecc={encoded.ecc}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "inline-flex flex-col items-center justify-center gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-danger-border)] bg-[var(--tone-bg-subtle)] p-4 text-center",
          className
        )}
        {...rest}
      >
        <div
          style={{ width: Math.max(120, Math.min(size, 220)) }}
          className="flex flex-col items-center gap-1.5 text-[var(--tone-danger-ink)]"
        >
          <AlertCircle
            size={20}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            aria-hidden="true"
            className="text-[var(--tone-danger)]"
          />
          <span className="text-[length:var(--tone-text-caption)] font-semibold">
            {isZh ? "内容超出二维码容量" : "Payload exceeds QR limit"}
          </span>
          <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
            {isZh
              ? `${encoded.byteLength} / ${encoded.maxBytes} 字节 (ECC-${encoded.ecc})`
              : `${encoded.byteLength} / ${encoded.maxBytes} bytes (ECC-${encoded.ecc})`}
          </span>
        </div>
      </div>
    );
  }

  const { matrix, version } = encoded;
  const n = matrix.length;
  const viewBoxSize = n + safeQuiet * 2;
  // Keep center logo cutout <= 22% of matrix width so ECC-H (30% recovery) stays scannable
  const cutoutHalf = Math.max(2, Math.floor((n * 0.22) / 2));
  const mid = Math.floor(n / 2);
  const centerStart = mid - cutoutHalf;
  const centerEnd = mid + cutoutHalf + 1;

  const finderCoords: readonly [number, number][] = [
    [0, 0],
    [0, n - 7],
    [n - 7, 0],
  ];

  return (
    <div
      ref={ref}
      data-slot="qr-code"
      data-variant={variant}
      data-style={moduleStyle}
      data-ecc={encoded.ecc}
      data-version={version}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "inline-flex flex-col items-center gap-2.5",
        variant === "card" && "tone-card p-4",
        className
      )}
      {...rest}
    >
      <div
        ref={frameRef}
        data-tone-mode={invertOnDark ? undefined : "light"}
        className={toneCn(
          "relative inline-flex items-center justify-center bg-[var(--tone-bg-surface)]",
          variant === "minimal"
            ? "rounded-[var(--tone-radius-md)] p-1.5"
            : variant === "card"
              ? "rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] p-2.5"
              : "rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] p-3 shadow-[var(--tone-shadow-xs)]",
          !invertOnDark && "light"
        )}
      >
        <svg
          ref={svgRef}
          role="img"
          aria-label={isZh ? `二维码：${value}` : `QR code for ${value}`}
          width={size}
          height={size}
          viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
          className="block text-[var(--tone-ink)]"
        >
          {/* Crisp Finder Eyes */}
          {finderCoords.map(([fr, fc], idx) => {
            const x = fc + safeQuiet;
            const y = fr + safeQuiet;
            const outerRx = moduleStyle === "square" ? 0 : 1.55;
            const innerRx = moduleStyle === "square" ? 0 : 0.7;
            return (
              <g key={idx}>
                <rect
                  x={x + 0.5}
                  y={y + 0.5}
                  width={6}
                  height={6}
                  rx={outerRx}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1}
                />
                <rect x={x + 2} y={y + 2} width={3} height={3} rx={innerRx} fill="currentColor" />
              </g>
            );
          })}

          {/* Data Modules */}
          {matrix.map((row, r) =>
            row.map((dark, c) => {
              if (!dark || isFinderCell(r, c, n)) return null;
              if (logo && r >= centerStart && r < centerEnd && c >= centerStart && c < centerEnd) {
                return null;
              }
              const x = c + safeQuiet;
              const y = r + safeQuiet;
              if (moduleStyle === "dots") {
                return (
                  <circle
                    key={`${r}-${c}`}
                    cx={x + 0.5}
                    cy={y + 0.5}
                    r={0.39}
                    fill="currentColor"
                  />
                );
              }
              if (moduleStyle === "rounded") {
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={x + 0.08}
                    y={y + 0.08}
                    width={0.84}
                    height={0.84}
                    rx={0.28}
                    fill="currentColor"
                  />
                );
              }
              return (
                <rect key={`${r}-${c}`} x={x} y={y} width={1} height={1} fill="currentColor" />
              );
            })
          )}
        </svg>

        {logo ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div
              ref={logoWrapRef}
              style={{ width: logoBoxPx, height: logoBoxPx }}
              className="flex items-center justify-center overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
            >
              {logo}
            </div>
          </div>
        ) : null}
      </div>

      {caption || downloadable ? (
        <div className="flex items-center gap-2">
          {caption ? (
            <span className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
              {caption}
            </span>
          ) : null}
          {downloadable ? (
            <button
              type="button"
              onClick={handleDownload}
              className="tone-focus tone-pressable tone-touch-target inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <Download size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "导出 SVG" : "Export SVG"}</span>
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
});

ToneQrCode.displayName = "ToneQrCode";

export const QrCode = ToneQrCode;
export type QrCodeProps = ToneQrCodeProps;
export type QrCodeStyle = ToneQrCodeStyle;
export type QrCodeVariant = ToneQrCodeVariant;
