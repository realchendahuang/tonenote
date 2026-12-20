"use client";

import { Download } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { TONE_ICON_STROKE } from "../icons";
import { useToneLocale } from "../runtime";

export type ToneQrCodeStyle = "rounded" | "dots" | "square";

export interface ToneQrCodeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Text or URL encoded into the QR matrix. */
  value: string;
  /** Visual size in pixels. */
  size?: number;
  /** Module geometry style. */
  moduleStyle?: ToneQrCodeStyle;
  /** Optional center emblem rendered inside a quiet-zone badge. */
  logo?: React.ReactNode;
  /** Optional caption shown beneath the QR code. */
  caption?: React.ReactNode;
  /** Show an action button to download the crisp SVG file. */
  downloadable?: boolean;
  /** Filename used when downloading SVG. */
  downloadFilename?: string;
  locale?: string;
}

/* --------------------------------------------------------------------------
 * Minimal Zero-Dep ISO/IEC 18004 QR Code Matrix Generator (Byte Mode, ECC-L)
 * Supports Versions 1–6 (up to 134 UTF-8 bytes) with true Reed-Solomon ECC.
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

// Version specs for ECC Level L (single block for v1..v4, 2 blocks for v5..v6)
interface QrVersionSpec {
  version: number;
  size: number;
  dataCodewords: number;
  ecPerBlock: number;
  blocks: number;
  align: readonly number[];
}

const QR_SPECS: readonly QrVersionSpec[] = [
  { version: 1, size: 21, dataCodewords: 19, ecPerBlock: 7, blocks: 1, align: [] },
  { version: 2, size: 25, dataCodewords: 34, ecPerBlock: 10, blocks: 1, align: [6, 18] },
  { version: 3, size: 29, dataCodewords: 55, ecPerBlock: 15, blocks: 1, align: [6, 22] },
  { version: 4, size: 33, dataCodewords: 80, ecPerBlock: 20, blocks: 1, align: [6, 26] },
  { version: 5, size: 37, dataCodewords: 108, ecPerBlock: 26, blocks: 1, align: [6, 30] },
  { version: 6, size: 41, dataCodewords: 136, ecPerBlock: 18, blocks: 2, align: [6, 34] },
];

// Format info bits for ECC-L (01) + Mask 0 (000) -> 111011111000100
const FORMAT_BITS_L_MASK0 = 0b111011111000100;

function encodeQrMatrix(text: string): boolean[][] {
  const bytes = new TextEncoder().encode(text || "https://tonenote.chendahuang.com");
  const spec =
    QR_SPECS.find((s) => bytes.length + 2 <= s.dataCodewords) ?? QR_SPECS[QR_SPECS.length - 1]!;
  const maxBytes = spec.dataCodewords - 2;
  const payload = bytes.slice(0, maxBytes);

  // Build bit stream: 0100 (Byte mode) + 8-bit length + bytes + terminator + pad
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(payload.length, 8);
  for (let i = 0; i < payload.length; i++) pushBits(payload[i]!, 8);
  const totalDataBits = spec.dataCodewords * 8;
  for (let i = 0; i < 4 && bits.length < totalDataBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataWords = new Uint8Array(spec.dataCodewords);
  for (let i = 0; i < bits.length / 8; i++) {
    let byte = 0;
    for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i * 8 + b]!;
    dataWords[i] = byte;
  }
  const padBytes = [0xec, 0x11];
  for (let i = bits.length / 8, p = 0; i < spec.dataCodewords; i++, p = 1 - p) {
    dataWords[i] = padBytes[p]!;
  }

  // Split into blocks & interleave with Reed-Solomon EC codewords
  const blockDataLen = Math.floor(spec.dataCodewords / spec.blocks);
  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  for (let b = 0; b < spec.blocks; b++) {
    const slice = dataWords.slice(b * blockDataLen, (b + 1) * blockDataLen);
    dataBlocks.push(slice);
    ecBlocks.push(rsComputeEc(slice, spec.ecPerBlock));
  }

  const finalBytes: number[] = [];
  for (let i = 0; i < blockDataLen; i++) {
    for (let b = 0; b < spec.blocks; b++) finalBytes.push(dataBlocks[b]![i]!);
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (let b = 0; b < spec.blocks; b++) finalBytes.push(ecBlocks[b]![i]!);
  }

  const n = spec.size;
  const mat: boolean[][] = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  const reserved: boolean[][] = Array.from({ length: n }, () => Array<boolean>(n).fill(false));

  const setFixed = (r: number, c: number, val: boolean) => {
    if (r < 0 || r >= n || c < 0 || c >= n) return;
    mat[r]![c] = val;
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

  // Alignment pattern (for v2+)
  if (spec.align.length >= 2) {
    const center = spec.align[1]!;
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const dist = Math.max(Math.abs(dr), Math.abs(dc));
        setFixed(center + dr, center + dc, dist !== 1);
      }
    }
  }

  // Dark module
  setFixed(n - 8, 8, true);

  // Format info (ECC-L + Mask 0)
  const writeFormat = (bitsVal: number) => {
    for (let i = 0; i <= 5; i++) setFixed(8, i, ((bitsVal >>> (14 - i)) & 1) === 1);
    setFixed(8, 7, ((bitsVal >>> 8) & 1) === 1);
    setFixed(8, 8, ((bitsVal >>> 7) & 1) === 1);
    setFixed(7, 8, ((bitsVal >>> 6) & 1) === 1);
    for (let i = 0; i <= 5; i++) setFixed(5 - i, 8, ((bitsVal >>> (5 - i)) & 1) === 1);

    for (let i = 0; i <= 7; i++) setFixed(8, n - 1 - i, ((bitsVal >>> i) & 1) === 1);
    for (let i = 0; i <= 6; i++) setFixed(n - 7 + i, 8, ((bitsVal >>> (14 - i)) & 1) === 1);
  };
  writeFormat(FORMAT_BITS_L_MASK0);

  // Place data bits in upward/downward zigzag with Mask 0: (r + c) % 2 === 0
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
        mat[r]![c] = (r + c) % 2 === 0 ? !bit : bit;
      }
    }
    upward = !upward;
  }

  return mat;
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
    logo,
    caption,
    downloadable = false,
    downloadFilename = "tone-qr.svg",
    locale: localeProp,
    className = "",
    style,
    ...rest
  },
  ref
) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const matrix = React.useMemo(() => encodeQrMatrix(value), [value]);
  const n = matrix.length;
  const quiet = 2;
  const viewBoxSize = n + quiet * 2;
  const centerStart = Math.floor(n * 0.36);
  const centerEnd = Math.ceil(n * 0.64);

  const handleDownload = () => {
    const svg = svgRef.current;
    if (!svg || typeof window === "undefined") return;
    const computedInk = window.getComputedStyle(svg).getPropertyValue("color") || "currentColor";
    const serialized = new XMLSerializer()
      .serializeToString(svg)
      .replaceAll("currentColor", computedInk);
    const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = downloadFilename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const finderCoords: readonly [number, number][] = [
    [0, 0],
    [0, n - 7],
    [n - 7, 0],
  ];

  return (
    <div
      ref={ref}
      data-slot="qr-code"
      data-style={moduleStyle}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn("inline-flex flex-col items-center gap-2.5", className)}
      {...rest}
    >
      <div className="relative inline-flex items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 shadow-[var(--tone-shadow-xs)]">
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
            const x = fc + quiet;
            const y = fr + quiet;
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
              const x = c + quiet;
              const y = r + quiet;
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
            <div className="flex size-9 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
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
              className="tone-focus tone-pressable tone-touch-target inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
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
