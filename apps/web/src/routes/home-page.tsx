import { Link } from "@tanstack/react-router";
import type { BrandKind, ColorMode } from "@tonenote/core";
import { tonenoteCatalog } from "@tonenote/core/catalog";
import { Moon, Search, Sun, X } from "lucide-react";
import * as React from "react";
import { GALLERY_COPY, getGalleryCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

type CatalogFilter = "all" | BrandKind;
type PolarityFilter = "all" | ColorMode;

const SLEEVE_SHELL_CLASS =
  "relative aspect-square w-full overflow-hidden rounded-[14px] p-6 flex flex-col justify-between transition-all duration-300 ease-out shadow-[0_10px_28px_-14px_rgba(17,17,16,0.14),0_2px_6px_-1px_rgba(17,17,16,0.05)] group-hover:-translate-y-1 group-hover:shadow-[0_22px_44px_-16px_rgba(17,17,16,0.22)]";

// Clean-room 5x7 dot-matrix glyphs for Nothing OS album sleeve ("09:41")
const DOT_GLYPHS: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "10001", "01110"],
  ":": ["000", "010", "010", "000", "010", "010", "000"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
};

function DotMatrixClockSvg() {
  const chars = ["0", "9", ":", "4", "1"];
  const dots: Array<{ cx: number; cy: number; active: boolean; isColon: boolean }> = [];
  let cursorX = 0;

  for (const ch of chars) {
    const rows = DOT_GLYPHS[ch];
    const width = rows[0].length;
    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < width; c++) {
        dots.push({
          cx: (cursorX + c) * 6 + 3,
          cy: r * 6 + 3,
          active: rows[r][c] === "1",
          isColon: ch === ":",
        });
      }
    }
    cursorX += width + 1;
  }

  const totalW = (cursorX - 1) * 6;
  const totalH = 7 * 6;

  return (
    <svg
      viewBox={`0 0 ${totalW} ${totalH}`}
      className="h-auto w-full max-w-[176px]"
      aria-hidden="true"
    >
      {dots.map((d, idx) => (
        <circle
          key={idx}
          cx={d.cx}
          cy={d.cy}
          r={d.active ? 2.15 : 1.15}
          fill={d.active ? (d.isColon ? "#d71921" : "#ffffff") : "rgba(255,255,255,0.12)"}
        />
      ))}
    </svg>
  );
}

function BrandAlbumCover({ slug, index }: { slug: string; index: number }) {
  const catalogNo = `NO. ${String(index).padStart(2, "0")}`;

  if (slug === "claude") {
    return (
      <div
        style={{
          background: "linear-gradient(155deg, #fdfcf8 0%, #faf9f5 52%, #f4f1e8 100%)",
          color: "#141413",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-black/8 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#87867f]">
            {catalogNo}
          </span>
          <span className="h-2 w-2 rounded-full bg-[#d97757]" />
        </div>

        <div className="my-auto py-4">
          <div
            style={{ fontFamily: '"Newsreader", Georgia, serif', fontWeight: 500 }}
            className="text-[42px] leading-[1.04] tracking-[-0.015em] text-[#141413] sm:text-[44px]"
          >
            Quiet
            <br />
            clarity.
          </div>
          <div className="mt-5 h-[1.5px] w-8 bg-[#d97757]" />
        </div>

        <div className="flex items-center justify-between border-t border-[#e2dfd5] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#87867f]">
          <span>PARCHMENT · SERIF</span>
          <span>#FAF9F5</span>
        </div>
      </div>
    );
  }

  if (slug === "notion") {
    return (
      <div
        style={{ backgroundColor: "#ffffff", color: "#37352f" }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-black/8 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#9b9691]">
            {catalogNo}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-[2px] bg-[#0075de]" />
            <span className="h-1.5 w-1.5 rounded-[2px] bg-[#14832b]" />
            <span className="h-1.5 w-1.5 rounded-[2px] bg-[#d97706]" />
          </div>
        </div>

        <div className="my-auto space-y-5">
          <div className="text-[36px] leading-[1.0] font-medium tracking-[-0.035em] text-[#111110] sm:text-[38px]">
            A shared
            <br />
            brain.
          </div>

          <div className="grid grid-cols-5 gap-2">
            <div className="col-span-3 h-10 rounded-[7px] border border-[#dfdcd9] bg-[#ffffff] p-2.5">
              <div className="h-1 w-8 rounded-full bg-[#37352f]/20" />
            </div>
            <div className="col-span-2 h-10 rounded-[7px] bg-[#f6f5f4] p-2.5">
              <div className="h-1 w-6 rounded-full bg-[#78736f]/25" />
            </div>
            <div className="col-span-5 h-7 rounded-[7px] bg-[#f6f5f4]" />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#eceae6] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#9b9691]">
          <span>TATAMI · 500</span>
          <span>#F6F5F4</span>
        </div>
      </div>
    );
  }

  if (slug === "apple") {
    return (
      <div
        style={{
          background:
            "radial-gradient(circle at 22% 20%, #60a5fa 0%, transparent 48%), radial-gradient(circle at 80% 78%, #fb923c 0%, transparent 52%), linear-gradient(140deg, #0b1324 0%, #1d4ed8 48%, #f59e0b 100%)",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/20 ring-inset`}
      >
        <div className="relative z-10 flex items-center justify-between text-white/75">
          <span className="font-mono text-[10px] tracking-[0.14em]">{catalogNo}</span>
          <span className="font-mono text-[10px] tracking-[0.12em]">HIG · 26</span>
        </div>

        <div className="relative z-10 my-auto flex items-center justify-center">
          <div
            style={{
              background:
                "linear-gradient(155deg, rgba(255,255,255,0.46) 0%, rgba(246,246,252,0.22) 55%, rgba(255,255,255,0.34) 100%)",
              backdropFilter: "blur(24px) saturate(2)",
              WebkitBackdropFilter: "blur(24px) saturate(2)",
              boxShadow:
                "inset 0 1px 1px rgba(255,255,255,0.88), inset 0 -1px 1px rgba(255,255,255,0.32), 0 18px 36px -10px rgba(0,0,0,0.36), 0 0 0 1px rgba(255,255,255,0.38)",
            }}
            className="relative flex h-36 w-36 flex-col items-center justify-center rounded-[30px] text-center sm:h-40 sm:w-40"
          >
            <span
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(circle at 30% 22%, rgba(255,255,255,0.65) 0%, transparent 62%)",
              }}
              className="pointer-events-none absolute inset-0 rounded-[30px]"
            />
            <span className="relative text-[17px] font-semibold tracking-[-0.02em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.22)]">
              Liquid Glass
            </span>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-3 font-mono text-[10px] tracking-[0.12em] text-white/75">
          <span>OPTICAL · GLASS</span>
          <span>REGULAR / CLEAR</span>
        </div>
      </div>
    );
  }

  if (slug === "material-3") {
    return (
      <div
        style={{
          background: "linear-gradient(155deg, #fefbff 0%, #f3edf7 56%, #e8def8 100%)",
          color: "#1d1b20",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#6750a4]/12 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#625b71]">
            {catalogNo}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#6750a4]" />
            <span className="h-2 w-2 rounded-full bg-[#006a6a]" />
            <span className="h-2 w-2 rounded-full bg-[#7d5260]" />
          </div>
        </div>

        <div className="my-auto flex items-center justify-between gap-3 py-2">
          <div className="space-y-3">
            <div
              style={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}
              className="text-[32px] leading-[1.02] font-semibold tracking-[-0.03em] text-[#1d1b20] sm:text-[36px]"
            >
              Tonal
              <br />
              shapes.
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#6750a4] px-3 py-1 text-[11px] font-medium text-white shadow-[0_6px_14px_-6px_rgba(103,80,164,0.55)]">
              <span>Expressive</span>
            </div>
          </div>

          <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28" aria-hidden="true">
            <svg
              viewBox="0 0 120 120"
              className="h-full w-full drop-shadow-[0_10px_18px_rgba(103,80,164,0.2)]"
            >
              <path
                d="M60 8 C69 8 72 17 80 15 C88 13 96 19 95 28 C94 36 105 40 108 48 C111 56 104 64 106 72 C108 80 101 89 92 89 C84 89 81 99 73 103 C65 107 56 101 48 103 C40 105 31 98 31 89 C31 81 21 78 17 70 C13 62 19 53 17 45 C15 37 22 28 31 28 C39 28 42 18 50 14 C54 12 57 8 60 8 Z"
                fill="#6750a4"
              />
              <rect x="37" y="42" width="46" height="36" rx="18" fill="#eaddff" />
              <circle cx="52" cy="60" r="8" fill="#4f378b" />
              <circle cx="70" cy="60" r="8" fill="#ffd8e4" />
            </svg>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#d8cfe8] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#625b71]">
          <span>HCT · EXPRESSIVE</span>
          <span>#6750A4</span>
        </div>
      </div>
    );
  }

  if (slug === "linear") {
    return (
      <div
        style={{
          background:
            "radial-gradient(ellipse 85% 55% at 50% -15%, rgba(113,112,255,0.28) 0%, transparent 66%), linear-gradient(180deg, #0d0e11 0%, #08090a 100%)",
          color: "#f7f8f8",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/10 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#6e727d]">
            {catalogNo}
          </span>
          <span className="rounded-[5px] border border-white/12 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9px] text-white/65">
            ⌘K
          </span>
        </div>

        <div className="my-auto space-y-4">
          <div
            style={{
              background: "linear-gradient(180deg, #ffffff 15%, rgba(255,255,255,0.58) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            className="text-[34px] leading-[1.02] font-medium tracking-[-0.035em] sm:text-[38px]"
          >
            Built for
            <br />
            velocity.
          </div>

          <div className="relative overflow-hidden rounded-[9px] border border-white/10 bg-[#141516]/90 p-3">
            <span
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, #7170ff 45%, rgba(113,112,255,0.2) 80%, transparent 100%)",
              }}
              className="pointer-events-none absolute top-0 right-0 left-0 h-px"
            />
            <div className="flex items-center justify-between font-mono text-[10px] text-[#8a8f98]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-[#7170ff] bg-[#7170ff]/25" />
                <span className="text-white/90">LIN-204</span>
              </span>
              <span className="rounded bg-[#5e6ad2]/20 px-1.5 py-0.5 text-[9px] text-[#a5abff]">
                IN PROGRESS
              </span>
            </div>
            <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#5e6ad2] to-[#7170ff]" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#6e727d]">
          <span>OBSIDIAN · 1PX</span>
          <span>#08090A</span>
        </div>
      </div>
    );
  }

  if (slug === "stripe") {
    return (
      <div
        style={{ backgroundColor: "#f6f9fc", color: "#0a2540" }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#0a2540]/8 ring-inset`}
      >
        {/* Diagonal-Cut Mesh Gradient Light-Field */}
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle at 12% 18%, #ff7a59 0%, transparent 48%), radial-gradient(circle at 86% 16%, #00d4ff 0%, transparent 50%), radial-gradient(circle at 52% 65%, #ffcb57 0%, transparent 52%), linear-gradient(125deg, #635bff 0%, #5851ea 45%, #00b4d8 100%)",
            clipPath: "polygon(0 0, 100% 0, 100% 48%, 0 68%)",
          }}
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 flex items-center justify-between text-white/90">
          <span className="font-mono text-[10px] tracking-[0.14em]">{catalogNo}</span>
          <span className="font-mono text-[10px] tracking-[0.12em]">MESH · API</span>
        </div>

        <div className="relative z-10 my-auto py-1">
          <div
            style={{
              boxShadow: "0 16px 32px -10px rgba(50,50,93,0.24), 0 6px 14px -6px rgba(0,0,0,0.14)",
            }}
            className="rounded-[11px] bg-white p-3.5 ring-1 ring-[#0a2540]/6 sm:p-4"
          >
            <div className="flex items-center justify-between text-[10px] font-medium text-[#425466]">
              <span>Net volume</span>
              <span className="font-mono text-[#00a67d]">+18.4%</span>
            </div>
            <div className="mt-1 font-mono text-[22px] font-semibold tracking-[-0.03em] text-[#0a2540] tabular-nums sm:text-[24px]">
              $48,290.00
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <svg viewBox="0 0 90 22" className="h-5 w-24" aria-hidden="true">
                <path
                  d="M2 18 L18 14 L32 16 L48 9 L64 11 L88 3"
                  fill="none"
                  stroke="#635bff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="88" cy="3" r="2.5" fill="#00d4ff" />
              </svg>
              <span className="rounded-full bg-[#635bff] px-2.5 py-0.5 text-[10px] font-medium text-white">
                Pay →
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[#dce4ee] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#425466]">
          <span>FINANCIAL · OPTICS</span>
          <span>#635BFF</span>
        </div>
      </div>
    );
  }

  if (slug === "vercel-geist") {
    return (
      <div
        style={{ backgroundColor: "#000000", color: "#ededed" }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/14 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#777777]">
            {catalogNo}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#888888]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00d26a]" />
            EDGE
          </span>
        </div>

        <div className="my-auto py-1">
          <div className="relative border border-white/18 p-4 sm:p-5">
            <span className="pointer-events-none absolute -top-[7px] -left-[5px] bg-black px-0.5 font-mono text-[11px] leading-none text-white/60">
              +
            </span>
            <span className="pointer-events-none absolute -top-[7px] -right-[5px] bg-black px-0.5 font-mono text-[11px] leading-none text-white/60">
              +
            </span>
            <span className="pointer-events-none absolute -bottom-[7px] -left-[5px] bg-black px-0.5 font-mono text-[11px] leading-none text-white/60">
              +
            </span>
            <span className="pointer-events-none absolute -right-[5px] -bottom-[7px] bg-black px-0.5 font-mono text-[11px] leading-none text-white/60">
              +
            </span>

            <div className="text-[32px] leading-[0.98] font-semibold tracking-[-0.045em] text-white sm:text-[36px]">
              Zero
              <br />
              friction.
            </div>

            <div className="mt-4 flex items-center gap-1">
              {["#171717", "#2e2e2e", "#525252", "#737373", "#a3a3a3", "#d4d4d4", "#ffffff"].map(
                (hex) => (
                  <span
                    key={hex}
                    style={{ backgroundColor: hex }}
                    className="h-2.5 flex-1 border border-white/10"
                  />
                )
              )}
              <span className="h-2.5 w-4 bg-[#0070f3]" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/14 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#777777]">
          <span>CROSSHAIR · MONO</span>
          <span>#000000</span>
        </div>
      </div>
    );
  }

  if (slug === "ibm-carbon") {
    return (
      <div
        style={{ backgroundColor: "#f4f4f4", color: "#161616" }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#161616]/12 ring-inset`}
      >
        {/* Subtle 2x architectural vertical grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-4 divide-x divide-black/[0.05]"
        >
          <div />
          <div />
          <div />
          <div />
        </div>

        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#525252]">
            {catalogNo}
          </span>
          <span className="border border-[#0f62fe] bg-gradient-to-br from-[#edf5ff] to-white px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#0f62fe]">
            AI
          </span>
        </div>

        <div className="relative z-10 my-auto space-y-4">
          <div className="text-[32px] leading-[1.04] font-normal tracking-[-0.03em] text-[#161616] sm:text-[36px]">
            2x Grid
            <br />
            System.
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-4 gap-1">
              <div className="h-4 border border-[#c6c6c6] bg-[#ffffff]" />
              <div className="h-4 bg-[#e0e0e0]" />
              <div className="h-4 bg-[#525252]" />
              <div className="h-4 bg-[#161616]" />
            </div>
            <div className="flex items-center justify-between bg-[#0f62fe] px-3 py-2 text-[11px] font-medium text-white">
              <span>Deploy Cluster</span>
              <span className="font-mono">→</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[#d4d4d4] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#525252]">
          <span>2X GRID · 0PX</span>
          <span>#0F62FE</span>
        </div>
      </div>
    );
  }

  if (slug === "nothing-os") {
    return (
      <div
        style={{
          backgroundColor: "#000000",
          backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "12px 12px",
          color: "#ffffff",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/14 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#888888]">
            {catalogNo}
          </span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#d71921] shadow-[0_0_10px_rgba(215,25,33,0.9)]" />
        </div>

        <div className="my-auto space-y-3">
          <div className="flex items-center justify-center rounded-[20px] border border-white/12 bg-[#111113]/95 px-4 py-5">
            <DotMatrixClockSvg />
          </div>

          <div className="flex items-center justify-between gap-2.5">
            <div className="flex flex-1 items-center justify-between rounded-full border border-white/12 bg-[#111113]/95 px-3 py-2">
              <span className="font-mono text-[10px] tracking-[0.1em] text-white/70">REC</span>
              <span className="h-2 w-2 rounded-full bg-[#d71921]" />
            </div>
            <div className="flex items-center gap-1 rounded-full border border-white/12 bg-[#111113]/95 px-3 py-2">
              {[0.35, 0.75, 1, 0.55, 0.85].map((op, i) => (
                <span key={i} style={{ opacity: op }} className="h-2.5 w-1 rounded-full bg-white" />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/14 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#888888]">
          <span>DOT MATRIX · LED</span>
          <span>#D71921</span>
        </div>
      </div>
    );
  }

  if (slug === "neumorphism") {
    return (
      <div
        style={{ backgroundColor: "#e6ebf2", color: "#2b3445" }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/80 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#5b677a]">
            {catalogNo}
          </span>
          <span className="h-2 w-2 rounded-full bg-[#3b6ff5] shadow-[0_0_8px_rgba(59,111,245,0.65)]" />
        </div>

        <div className="my-auto flex flex-col items-center justify-center gap-4 py-1">
          <div
            style={{
              background: "linear-gradient(145deg, #f0f4fa, #d5dce6)",
              boxShadow: "9px 9px 18px #c5cedb, -9px -9px 18px #ffffff",
            }}
            className="flex h-28 w-28 items-center justify-center rounded-full sm:h-32 sm:w-32"
          >
            <div
              style={{
                background: "linear-gradient(145deg, #dce3ec, #eef2f8)",
                boxShadow: "inset 5px 5px 10px #c5cedb, inset -5px -5px 10px #ffffff",
              }}
              className="flex h-16 w-16 flex-col items-center justify-center rounded-full sm:h-20 sm:w-20"
            >
              <span className="font-mono text-[17px] font-semibold text-[#2b3445] tabular-nums">
                22°
              </span>
              <span className="mt-0.5 h-1 w-4 rounded-full bg-[#3b6ff5]" />
            </div>
          </div>

          <div
            style={{
              boxShadow: "inset 3px 3px 6px #c5cedb, inset -3px -3px 6px #ffffff",
            }}
            className="relative flex h-3.5 w-36 items-center rounded-full bg-[#e6ebf2] p-1"
          >
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#3b6ff5] to-[#10b981]" />
            <span
              style={{
                boxShadow: "2px 2px 5px #b8c2d1, -2px -2px 5px #ffffff",
              }}
              className="-ml-2 h-4 w-4 rounded-full bg-[#eef2f8]"
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#cfd7e3] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5b677a]">
          <span>SOFT · EXTRUSION</span>
          <span>#E6EBF2</span>
        </div>
      </div>
    );
  }

  if (slug === "neo-brutalism") {
    return (
      <div
        style={{ backgroundColor: "#fffdf5", color: "#111111" }}
        className={`${SLEEVE_SHELL_CLASS} ring-2 ring-[#111111] ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#111111]">
            {catalogNo}
          </span>
          <span className="-rotate-3 border-[1.5px] border-[#111111] bg-[#ffde00] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#111111] shadow-[2px_2px_0_#111111]">
            RAW!
          </span>
        </div>

        <div className="my-auto space-y-3 py-1">
          <div className="border-2 border-[#111111] bg-[#ffde00] p-3.5 shadow-[5px_5px_0_#111111]">
            <div className="text-[30px] leading-[0.94] font-extrabold tracking-[-0.04em] text-[#111111] sm:text-[34px]">
              HARD
              <br />
              EDGE.
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="border-2 border-[#111111] bg-[#00d9ff] px-2.5 py-1 font-mono text-[10px] font-bold text-[#111111] shadow-[3px_3px_0_#111111]">
              0PX BLUR
            </span>
            <span className="border-2 border-[#111111] bg-[#ff5c5c] px-2.5 py-1 font-mono text-[10px] font-bold text-[#111111] shadow-[3px_3px_0_#111111]">
              4PX SNAP
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t-2 border-[#111111] pt-3 font-mono text-[10px] font-bold tracking-[0.12em] text-[#111111]">
          <span>BRUTAL · 4PX</span>
          <span>#FFDE00</span>
        </div>
      </div>
    );
  }

  if (slug === "swiss-international") {
    return (
      <div
        style={{ backgroundColor: "#f5f4ef", color: "#0d0d0d" }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#0d0d0d]/15 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#52524e]">
            {catalogNo}
          </span>
          <span className="font-mono text-[10px] tracking-[0.12em] text-[#52524e]">CH · 1957</span>
        </div>

        <div className="my-auto grid grid-cols-12 items-center gap-2 border-y border-[#0d0d0d]/25 py-4">
          <div className="col-span-7 space-y-2.5">
            <div className="text-[34px] leading-[0.92] font-bold tracking-[-0.045em] text-[#0d0d0d] sm:text-[38px]">
              Grid
              <br />
              Order.
            </div>
            <div className="font-mono text-[9px] tracking-[0.16em] text-[#52524e]">
              01 / 02 / 03
            </div>
          </div>

          <div className="col-span-5 flex items-center justify-end" aria-hidden="true">
            <svg viewBox="0 0 88 88" className="h-20 w-20 sm:h-24 sm:w-24">
              <rect x="40" y="6" width="42" height="42" fill="#0d0d0d" />
              <circle cx="38" cy="52" r="28" fill="#e10600" />
              <rect x="68" y="54" width="14" height="28" fill="#0047ab" />
            </svg>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#0d0d0d]/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#52524e]">
          <span>SWISS · 12-COL</span>
          <span>#E10600</span>
        </div>
      </div>
    );
  }

  if (slug === "retro-terminal") {
    return (
      <div
        style={{
          backgroundColor: "#070a08",
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(51,255,102,0.04) 0px, rgba(51,255,102,0.04) 1px, transparent 1px, transparent 3px)",
          color: "#33ff66",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#33ff66]/25 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="tracking-[0.14em] text-[#33ff66]/70">{catalogNo}</span>
          <span className="tracking-[0.1em] text-[#ffb000]">[P31 · TTY]</span>
        </div>

        <div className="my-auto py-1">
          <div
            style={{ textShadow: "0 0 8px rgba(51,255,102,0.42)" }}
            className="border border-[#33ff66]/45 bg-[#0c120e]/85 p-3 font-mono text-[11px] leading-[1.55] sm:p-3.5 sm:text-[12px]"
          >
            <div className="flex items-center justify-between border-b border-[#33ff66]/30 pb-1.5 text-[10px] text-[#33ff66]/70">
              <span>┌─ TTY0</span>
              <span>80x24 ─┐</span>
            </div>
            <div className="mt-2 space-y-1">
              <div>
                <span className="text-[#33ff66]/65">$ </span>
                <span>tonenote --tui</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[#ffb000]">[OK]</span>
                <span className="text-[#33ff66]/90">PHOSPHOR 60Hz</span>
              </div>
              <div className="text-[#33ff66]">████████░░ 84%</div>
              <div className="flex items-center gap-1">
                <span className="text-[#33ff66]/65">&gt;</span>
                <span className="inline-block h-3.5 w-2 bg-[#33ff66]" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#33ff66]/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#33ff66]/70">
          <span>PHOSPHOR · TUI</span>
          <span>#33FF66</span>
        </div>
      </div>
    );
  }

  if (slug === "tactile-industrial") {
    return (
      <div
        style={{
          background: "linear-gradient(155deg, #eeece7 0%, #e4e1da 55%, #dad6ce 100%)",
          color: "#1c1e1c",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-black/12 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#63615b]">
            {catalogNo}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#63615b]">
            <span>CH-01</span>
            <span className="h-2 w-2 rounded-full bg-[#2e8b57] shadow-[0_0_6px_rgba(46,139,87,0.65)]" />
          </span>
        </div>

        <div className="my-auto space-y-3.5 py-1">
          {/* Machined grille + recessed LCD readout */}
          <div className="flex items-center justify-between gap-3">
            <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
              {Array.from({ length: 15 }).map((_, i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-[#1c1e1c]/45 shadow-[inset_0_1px_1px_rgba(0,0,0,0.5)]"
                />
              ))}
            </div>

            <div
              style={{ boxShadow: "inset 0 2px 5px rgba(0,0,0,0.65)" }}
              className="flex items-center gap-2 rounded-[5px] bg-[#1c201e] px-2.5 py-1.5 font-mono text-[11px] text-[#d7e5c6] tabular-nums ring-1 ring-black/20"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff4f00]" />
              <span>44.1 kHz</span>
            </div>
          </div>

          {/* Knurled rotary dial + 3D beveled keycaps */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <div
              style={{
                background: "linear-gradient(145deg, #f3f1ec, #cbc7be)",
                boxShadow: "0 4px 10px rgba(0,0,0,0.16), inset 0 1px 1px rgba(255,255,255,0.85)",
              }}
              className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#b9b4aa]"
            >
              <div className="h-10 w-10 rounded-full border border-black/10 bg-[#e6e3dc]" />
              <span className="absolute top-2.5 h-3 w-[2px] rounded-full bg-[#ff4f00]" />
            </div>

            <div className="flex items-center gap-2">
              <div
                style={{
                  boxShadow: "0 3px 0 #b8b3a8, 0 5px 10px rgba(0,0,0,0.12)",
                }}
                className="flex h-11 w-11 items-center justify-center rounded-[7px] border border-white/70 bg-[#f2f0eb] font-mono text-[10px] font-semibold text-[#3a3935]"
              >
                SET
              </div>
              <div
                style={{
                  boxShadow: "0 3px 0 #c23c00, 0 6px 12px rgba(255,79,0,0.28)",
                }}
                className="flex h-11 w-14 items-center justify-center rounded-[7px] border border-white/25 bg-[#ff4f00] font-mono text-[10px] font-semibold text-white"
              >
                REC
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#c9c5bc] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#63615b]">
          <span>ALUMINUM · DIAL</span>
          <span>#FF4F00</span>
        </div>
      </div>
    );
  }

  if (slug === "claymorphism") {
    return (
      <div
        style={{
          background: "linear-gradient(145deg, #faf7ff 0%, #f1ecff 55%, #fef3ec 100%)",
          color: "#2a2438",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#8b7cf6]/16 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#7c7394]">
            {catalogNo}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff8a70] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.7),inset_-1px_-1px_2px_rgba(180,62,38,0.4)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#4cc9b0] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.7),inset_-1px_-1px_2px_rgba(24,128,107,0.4)]" />
          </div>
        </div>

        <div className="relative my-auto flex items-center justify-center py-2">
          <div
            style={{
              background: "linear-gradient(145deg, #9b8eff 0%, #8373f5 100%)",
              boxShadow:
                "inset 5px 5px 10px rgba(255,255,255,0.46), inset -6px -8px 14px rgba(67,48,162,0.46), 0 16px 28px -8px rgba(139,124,246,0.5)",
            }}
            className="relative z-10 flex h-28 w-36 flex-col justify-center rounded-[26px] px-5 text-white sm:h-32 sm:w-40"
          >
            <div className="text-[28px] leading-[1.0] font-bold tracking-[-0.02em] sm:text-[32px]">
              Soft
              <br />
              3D.
            </div>
          </div>

          <span
            aria-hidden="true"
            style={{
              background: "linear-gradient(145deg, #ff9d85 0%, #ff7d61 100%)",
              boxShadow:
                "inset 4px 4px 8px rgba(255,255,255,0.55), inset -4px -6px 10px rgba(190,64,40,0.42), 0 10px 18px -6px rgba(255,138,112,0.55)",
            }}
            className="absolute top-1 right-2 z-20 h-11 w-11 rounded-full sm:right-3 sm:h-12 sm:w-12"
          />
          <span
            aria-hidden="true"
            style={{
              background: "linear-gradient(145deg, #63dac2 0%, #3fbfa5 100%)",
              boxShadow:
                "inset 4px 4px 7px rgba(255,255,255,0.55), inset -4px -5px 9px rgba(22,125,105,0.4), 0 10px 18px -6px rgba(76,201,176,0.5)",
            }}
            className="absolute bottom-1 left-2 z-20 h-8 w-14 rounded-full sm:left-3"
          />
        </div>

        <div className="flex items-center justify-between border-t border-[#dfd8f3] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#7c7394]">
          <span>INFLATED · CLAY</span>
          <span>#8B7CF6</span>
        </div>
      </div>
    );
  }

  if (slug === "fluent-2") {
    return (
      <div
        style={{
          background:
            "radial-gradient(circle at 18% 20%, rgba(15,108,189,0.18) 0%, transparent 52%), radial-gradient(circle at 86% 80%, rgba(103,183,245,0.24) 0%, transparent 50%), linear-gradient(150deg, #f8fafd 0%, #eff3f8 55%, #e6eef7 100%)",
          color: "#242424",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#0f6cbd]/14 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#616161]">
            {catalogNo}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-black/8 bg-white/70 px-2 py-0.5 font-mono text-[9px] text-[#424242]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#13a10e]" />
            MICA
          </span>
        </div>

        <div className="my-auto py-1">
          <div
            style={{
              background:
                "linear-gradient(150deg, rgba(255,255,255,0.88) 0%, rgba(248,250,253,0.74) 100%)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              boxShadow:
                "0 14px 28px -12px rgba(15,108,189,0.22), 0 2px 6px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.92)",
            }}
            className="rounded-[8px] border border-black/8 p-3.5 sm:p-4"
          >
            <div className="flex items-center gap-3 border-b border-black/8 pb-2 text-[10px] font-medium text-[#616161]">
              <span className="relative pb-0.5 text-[#242424]">
                Mica
                <span className="absolute right-0 -bottom-[9px] left-0 h-[2px] rounded-full bg-[#0f6cbd]" />
              </span>
              <span>Acrylic</span>
              <span>Ramp</span>
            </div>

            <div className="mt-3 text-[24px] leading-[1.06] font-semibold tracking-[-0.025em] text-[#242424] sm:text-[26px]">
              Fluent
              <br />
              depth.
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-[4px] bg-[#0f6cbd] px-2.5 py-1 text-[10px] font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.14)]">
                Apply Mica
              </span>
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="h-3 w-3 rounded-[3px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.12)] ring-1 ring-black/6" />
                <span className="h-3 w-3 rounded-[3px] bg-white shadow-[0_4px_8px_rgba(0,0,0,0.14)] ring-1 ring-black/6" />
                <span className="h-3 w-3 rounded-[3px] bg-[#ebf3fc] shadow-[0_6px_12px_rgba(15,108,189,0.2)] ring-1 ring-[#0f6cbd]/25" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#d6e0ec] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#616161]">
          <span>MICA · ACRYLIC</span>
          <span>#0F6CBD</span>
        </div>
      </div>
    );
  }

  if (slug === "figma-ui3") {
    return (
      <div
        style={{
          backgroundColor: "#1e1e1e",
          backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          color: "#ffffff",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/12 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#9b9b9b]">
            {catalogNo}
          </span>
          <span className="inline-flex items-center gap-1 rounded-[5px] border border-[#9747ff]/45 bg-[#9747ff]/18 px-1.5 py-0.5 font-mono text-[9px] text-[#d6b4ff]">
            ❖ UI3
          </span>
        </div>

        <div className="my-auto space-y-3 py-1">
          {/* Selected Frame with #0d99ff bounding box & corner handles */}
          <div className="relative mx-auto max-w-[205px] border-[1.5px] border-[#0d99ff] bg-[#2c2c2c]/95 px-4 py-4">
            <span className="pointer-events-none absolute -top-[4px] -left-[4px] h-2 w-2 border-[1.5px] border-[#0d99ff] bg-white" />
            <span className="pointer-events-none absolute -top-[4px] -right-[4px] h-2 w-2 border-[1.5px] border-[#0d99ff] bg-white" />
            <span className="pointer-events-none absolute -bottom-[4px] -left-[4px] h-2 w-2 border-[1.5px] border-[#0d99ff] bg-white" />
            <span className="pointer-events-none absolute -right-[4px] -bottom-[4px] h-2 w-2 border-[1.5px] border-[#0d99ff] bg-white" />

            <div className="flex items-center justify-between font-mono text-[9px] text-[#0d99ff]">
              <span>Frame 1</span>
              <span className="text-[#9b9b9b]">R 12</span>
            </div>
            <div className="mt-1.5 text-[24px] leading-[1.02] font-semibold tracking-[-0.03em] text-white sm:text-[26px]">
              Canvas
              <br />
              UI3.
            </div>

            {/* Dimension pill */}
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-[3px] bg-[#0d99ff] px-1.5 py-0.5 font-mono text-[9px] font-medium whitespace-nowrap text-white">
              240 × 120
            </span>

            {/* Multiplayer cursor tag */}
            <span
              aria-hidden="true"
              className="absolute -top-3 right-2 inline-flex items-center gap-1 rounded-full bg-[#9747ff] px-2 py-0.5 font-mono text-[8px] font-medium text-white shadow-[0_4px_10px_rgba(0,0,0,0.4)]"
            >
              ▸ Lin
            </span>
          </div>

          {/* Floating compact bottom tool dock */}
          <div className="mx-auto flex w-fit items-center gap-2 rounded-[10px] border border-white/12 bg-[#2c2c2c] px-3 py-1.5 shadow-[0_8px_18px_rgba(0,0,0,0.45)]">
            <span className="h-2.5 w-2.5 rounded-[3px] bg-[#0d99ff]" />
            <span className="h-2.5 w-2.5 rounded-[2px] border border-white/55" />
            <span className="h-2.5 w-2.5 rounded-full border border-white/55" />
            <span className="font-mono text-[10px] leading-none text-white/75">T</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/12 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#9b9b9b]">
          <span>INSPECTOR · 240</span>
          <span>#0D99FF</span>
        </div>
      </div>
    );
  }

  if (slug === "duolingo") {
    return (
      <div
        style={{
          background: "linear-gradient(160deg, #ffffff 0%, #f6fbf0 100%)",
          color: "#3c3c3c",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#e5e5e5] ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#777777]">
            {catalogNo}
          </span>
          <div className="flex items-center gap-2 font-mono text-[10px] font-bold">
            <span className="inline-flex items-center gap-1 text-[#ff9600]">
              <span className="h-2 w-2 rounded-full bg-[#ff9600]" />
              14
            </span>
            <span className="inline-flex items-center gap-1 text-[#1cb0f6]">
              <span className="h-2 w-2 rotate-45 rounded-[1px] bg-[#1cb0f6]" />
              420
            </span>
          </div>
        </div>

        <div className="my-auto space-y-3 py-1">
          {/* Glossy XP progress bar */}
          <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#e5e5e5] p-[2px]">
            <div className="relative h-full w-3/4 rounded-full bg-[#58cc02]">
              <span className="absolute top-[2px] right-2 left-2 h-[3px] rounded-full bg-white/35" />
            </div>
          </div>

          {/* Signature 4px bottom-lip 3D push button */}
          <div
            style={{
              borderBottom: "5px solid #46a302",
            }}
            className="rounded-[14px] bg-[#58cc02] px-4 py-3.5 text-center text-white"
          >
            <div className="text-[20px] leading-none font-extrabold tracking-[0.02em] sm:text-[22px]">
              CHECK +20 XP
            </div>
          </div>

          {/* Gamified 3D word tiles */}
          <div className="grid grid-cols-3 gap-2">
            <div
              style={{ borderBottom: "3px solid #1899d6" }}
              className="rounded-[10px] bg-[#1cb0f6] py-1.5 text-center font-mono text-[10px] font-bold text-white"
            >
              UNIT 4
            </div>
            <div
              style={{ borderBottom: "3px solid #d9a400" }}
              className="rounded-[10px] bg-[#ffc800] py-1.5 text-center font-mono text-[10px] font-bold text-[#3c3c3c]"
            >
              STREAK
            </div>
            <div
              style={{ borderBottom: "3px solid #a55eea" }}
              className="rounded-[10px] bg-[#ce82ff] py-1.5 text-center font-mono text-[10px] font-bold text-white"
            >
              LEAGUE
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#e5e5e5] pt-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#777777]">
          <span>3D LIP · GAMIFIED</span>
          <span>#58CC02</span>
        </div>
      </div>
    );
  }

  if (slug === "airbnb") {
    return (
      <div
        style={{
          background: "linear-gradient(165deg, #ffffff 0%, #fff8f9 100%)",
          color: "#222222",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#dddddd] ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#717171]">
            {catalogNo}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#222222]">
            <span className="text-[#ff385c]">★</span>
            4.96
          </span>
        </div>

        <div className="my-auto space-y-2.5 py-1">
          {/* Iconic 3-segment Search Pill */}
          <div className="flex items-center justify-between rounded-full border border-[#dddddd] bg-white py-1.5 pr-1.5 pl-3 shadow-[0_6px_16px_rgba(0,0,0,0.07)]">
            <div className="flex items-center gap-1.5 text-[10px]">
              <span className="font-semibold text-[#222222]">Kyoto</span>
              <span className="text-[#dddddd]">|</span>
              <span className="text-[#6a6a6a]">May 12–16</span>
            </div>
            <span
              aria-hidden="true"
              className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ff385c] text-white"
            >
              <svg
                viewBox="0 0 16 16"
                className="h-2.5 w-2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <circle cx="7" cy="7" r="4.2" />
                <path d="M10.5 10.5 L14 14" strokeLinecap="round" />
              </svg>
            </span>
          </div>

          {/* Frameless 12px editorial architectural stay card */}
          <div className="overflow-hidden rounded-[12px] border border-[#ebebeb] bg-white shadow-[0_6px_18px_-10px_rgba(34,34,34,0.16)]">
            <div
              style={{
                background: "linear-gradient(140deg, #fce7dd 0%, #f5c6b0 48%, #d98c72 100%)",
              }}
              className="relative flex h-20 items-end justify-between p-2.5"
            >
              <span className="rounded-full bg-white/95 px-2 py-0.5 text-[9px] font-semibold text-[#222222] shadow-sm">
                Guest favorite
              </span>
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-[#ff385c] drop-shadow-sm"
                fill="currentColor"
                stroke="#ffffff"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M12 20.5s-7-4.5-9-8.8C1.5 8.5 3.6 5 7 5c2 0 3.6 1.1 5 2.7C13.4 6.1 15 5 17 5c3.4 0 5.5 3.5 4 6.7-2 4.3-9 8.8-9 8.8Z" />
              </svg>
            </div>
            <div className="flex items-baseline justify-between px-3 py-2 text-[11px]">
              <span className="font-semibold text-[#222222]">Cedar Pavilion</span>
              <span className="font-mono text-[10px] text-[#6a6a6a]">$240 / nt</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#ebebeb] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#717171]">
          <span>WARM · STAY</span>
          <span>#FF385C</span>
        </div>
      </div>
    );
  }

  if (slug === "shopify-polaris") {
    return (
      <div
        style={{ backgroundColor: "#f1f1f1", color: "#303030" }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-black/10 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#616161]">
            {catalogNo}
          </span>
          <span className="rounded-full bg-[#cdfee1] px-2 py-0.5 text-[9px] font-semibold text-[#0c5132]">
            Fulfilled
          </span>
        </div>

        <div className="my-auto py-1">
          {/* Polaris micro-bevel elevated card */}
          <div
            style={{
              boxShadow:
                "0 1px 0 0 rgba(0,0,0,0.08), 0 3px 8px -2px rgba(0,0,0,0.06), inset 0 1px 0 0 rgba(255,255,255,0.8)",
            }}
            className="rounded-[12px] border border-black/8 bg-white p-3.5 sm:p-4"
          >
            <div className="flex items-center justify-between text-[10px] font-medium text-[#616161]">
              <span>Today’s GMV</span>
              <span className="rounded-full bg-[#e0f0ff] px-1.5 py-0.5 text-[9px] font-semibold text-[#00527c]">
                32 orders
              </span>
            </div>
            <div className="mt-1 font-mono text-[22px] font-semibold tracking-[-0.03em] text-[#303030] tabular-nums sm:text-[24px]">
              $128,450
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span
                style={{
                  background: "linear-gradient(180deg, #3c3c3c 0%, #262626 100%)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.24), 0 1px 2px rgba(0,0,0,0.25)",
                }}
                className="flex-1 rounded-[8px] py-1.5 text-center text-[10px] font-semibold text-white"
              >
                Fulfill batch
              </span>
              <span
                style={{
                  boxShadow: "0 1px 0 rgba(0,0,0,0.08)",
                }}
                className="rounded-[8px] border border-[#cccccc] bg-white px-2.5 py-1.5 text-[10px] font-medium text-[#303030]"
              >
                Export
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#dcdcdc] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#616161]">
          <span>BEVEL · COMMERCE</span>
          <span>#303030</span>
        </div>
      </div>
    );
  }

  if (slug === "github-primer") {
    return (
      <div
        style={{ backgroundColor: "#0d1117", color: "#e6edf3" }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#30363d] ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#8b949e]">
            {catalogNo}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#8957e5]/50 bg-[#8957e5]/20 px-2 py-0.5 font-mono text-[9px] font-medium text-[#d2a8ff]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a371f7]" />
            Merged
          </span>
        </div>

        <div className="my-auto space-y-2.5 py-1">
          {/* Code diff engine panel */}
          <div className="overflow-hidden rounded-[6px] border border-[#30363d] bg-[#161b22] font-mono text-[10px] leading-[1.55]">
            <div className="flex items-center justify-between border-b border-[#30363d] px-2.5 py-1 text-[9px] text-[#8b949e]">
              <span>tokens.css</span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#3fb950]">+12</span>
                <span className="text-[#f85149]">-4</span>
              </span>
            </div>
            <div className="bg-[#f85149]/15 px-2.5 py-0.5 text-[#ffa198]">- radius: 0px;</div>
            <div className="bg-[#2ea043]/18 px-2.5 py-0.5 text-[#7ee787]">+ radius: 6px;</div>
            <div className="bg-[#2ea043]/18 px-2.5 py-0.5 text-[#7ee787]">+ ring: #2f81f7;</div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="rounded-[6px] border border-white/10 bg-[#238636] px-2.5 py-1 text-[10px] font-semibold text-white">
              Merge PR
            </span>
            <span className="font-mono text-[10px] text-[#58a6ff]">3/3 checks</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#21262d] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#8b949e]">
          <span>PRIMER · DIFF</span>
          <span>#0D1117</span>
        </div>
      </div>
    );
  }

  if (slug === "retro-os") {
    return (
      <div
        style={{
          backgroundColor: "#008080",
          backgroundImage: "radial-gradient(rgba(0,0,0,0.09) 1px, transparent 1px)",
          backgroundSize: "4px 4px",
          color: "#ffffff",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-black/25 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-white/90">
          <span className="tracking-[0.14em]">{catalogNo}</span>
          <span className="tracking-[0.1em]">95 · SYS7</span>
        </div>

        <div className="my-auto py-1">
          {/* Classic 90s 4-edge 2px 3D bevel window */}
          <div
            style={{
              backgroundColor: "#c0c0c0",
              color: "#000000",
              boxShadow:
                "inset 1.5px 1.5px 0 #ffffff, inset -1.5px -1.5px 0 #404040, 3px 3px 0 rgba(0,0,0,0.45)",
            }}
            className="p-[3px]"
          >
            {/* Navy gradient titlebar */}
            <div
              style={{
                background: "linear-gradient(90deg, #000080 0%, #1084d0 100%)",
              }}
              className="flex items-center justify-between px-2 py-1 font-mono text-[10px] font-bold text-white"
            >
              <span>TONENOTE.EXE</span>
              <div className="flex items-center gap-[2px]" aria-hidden="true">
                {["_", "×"].map((glyph) => (
                  <span
                    key={glyph}
                    style={{
                      boxShadow: "inset 1px 1px 0 #ffffff, inset -1px -1px 0 #404040",
                    }}
                    className="flex h-3.5 w-3.5 items-center justify-center bg-[#c0c0c0] text-[9px] leading-none text-black"
                  >
                    {glyph}
                  </span>
                ))}
              </div>
            </div>

            {/* Sunken white listbox */}
            <div className="space-y-2.5 p-2.5">
              <div
                style={{
                  boxShadow: "inset 1.5px 1.5px 0 #808080, inset -1.5px -1.5px 0 #ffffff",
                }}
                className="bg-white px-2 py-2 font-mono text-[10px] text-black"
              >
                <div>C:\DESKTOP&gt; INIT</div>
                <div className="mt-1.5 flex items-center gap-[2px]" aria-hidden="true">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-2.5 w-2 ${i < 6 ? "bg-[#000080]" : "bg-[#dfdfdf]"}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <span
                  style={{
                    boxShadow: "inset 1.5px 1.5px 0 #ffffff, inset -1.5px -1.5px 0 #404040",
                  }}
                  className="bg-[#c0c0c0] px-3 py-1 font-mono text-[9px] font-bold text-black"
                >
                  <span className="border border-dotted border-black px-1.5">OK</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-white/90">
          <span>BEVEL · 1995</span>
          <span>#008080</span>
        </div>
      </div>
    );
  }

  if (slug === "frutiger-aero") {
    return (
      <div
        style={{
          background:
            "radial-gradient(circle at 20% 18%, rgba(255,255,255,0.45) 0%, transparent 42%), radial-gradient(circle at 84% 76%, rgba(52,211,153,0.52) 0%, transparent 48%), linear-gradient(180deg, #0284c7 0%, #0ea5e9 44%, #bae6fd 82%, #e6f9ff 100%)",
          color: "#082f49",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/55 ring-inset`}
      >
        <div className="relative z-10 flex items-center justify-between text-white">
          <span className="font-mono text-[10px] tracking-[0.14em] drop-shadow-[0_1px_2px_rgba(0,45,88,0.45)]">
            {catalogNo}
          </span>
          <span className="font-mono text-[10px] tracking-[0.12em] drop-shadow-[0_1px_2px_rgba(0,45,88,0.45)]">
            AERO · 2007
          </span>
        </div>

        <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-3 py-1">
          {/* Floating glossy soap/water bubbles */}
          <span
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at 30% 28%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.22) 45%, rgba(34,211,238,0.25) 100%)",
              boxShadow: "inset 0 -3px 6px rgba(52,211,153,0.45), 0 4px 10px rgba(2,132,199,0.2)",
            }}
            className="pointer-events-none absolute -top-2 right-3 h-9 w-9 rounded-full border border-white/70"
          />
          <span
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at 32% 30%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.15) 60%)",
            }}
            className="pointer-events-none absolute bottom-1 left-3 h-6 w-6 rounded-full border border-white/65"
          />

          {/* Signature 50% Curved Specular Gel Pill */}
          <div
            style={{
              background: "linear-gradient(180deg, #38bdf8 0%, #0284c7 52%, #06b6d4 100%)",
              boxShadow:
                "inset 0 -6px 12px rgba(103,232,249,0.65), 0 12px 24px -8px rgba(2,132,199,0.55), 0 0 0 1px rgba(255,255,255,0.65)",
            }}
            className="relative overflow-hidden rounded-full px-6 py-3 text-center"
          >
            <span
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.16) 100%)",
                borderRadius: "9999px 9999px 50% 50% / 100% 100% 45% 45%",
              }}
              className="pointer-events-none absolute inset-x-1 top-[2px] h-[50%]"
            />
            <span
              style={{ textShadow: "0 1px 3px rgba(0,40,80,0.5)" }}
              className="relative text-[17px] font-semibold tracking-[-0.01em] text-white"
            >
              Aqua Gloss
            </span>
          </div>

          {/* Translucent Aero Glass Dock Bar */}
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.34) 55%, rgba(255,255,255,0.58) 100%)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
            }}
            className="flex items-center gap-2 rounded-full border border-white/75 px-3.5 py-1.5 shadow-[0_6px_14px_-4px_rgba(2,132,199,0.22)]"
          >
            <span className="h-3 w-3 rounded-full bg-gradient-to-b from-[#6ee7b7] to-[#10b981] ring-1 ring-white/80" />
            <span className="h-3 w-3 rounded-full bg-gradient-to-b from-[#7dd3fc] to-[#0284c7] ring-1 ring-white/80" />
            <span className="font-mono text-[9px] font-semibold text-[#082f49]">ECO · SKY</span>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[#082f49]/18 pt-3 font-mono text-[10px] font-medium tracking-[0.12em] text-[#082f49]">
          <span>SPECULAR · GEL</span>
          <span>#00A8FF</span>
        </div>
      </div>
    );
  }

  if (slug === "luxury-editorial") {
    return (
      <div
        style={{ backgroundColor: "#faf8f4", color: "#111111" }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#111111]/12 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-[#6c6860]">
          <span className="tracking-[0.14em]">{catalogNo}</span>
          <span className="tracking-[0.16em]">ISSUE IV</span>
        </div>

        <div className="my-auto py-1">
          {/* Classic double-rule broadsheet masthead */}
          <div className="border-t-[3px] border-[#111111] pt-[3px]">
            <div className="border-t border-[#111111] pt-3">
              <div
                style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                className="text-[34px] leading-[0.98] font-normal tracking-[-0.015em] text-[#111111] sm:text-[38px]"
              >
                L’Atelier
                <br />
                <span className="text-[#7a1f2b] italic">Noir.</span>
              </div>

              <div className="mt-3.5 h-px w-12 bg-[#a88950]" />

              <div className="mt-3 grid grid-cols-2 divide-x divide-[#111111]/15 text-[9px] leading-[1.45] text-[#6c6860]">
                <div className="pr-2.5">
                  <span
                    style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                    className="float-left mr-1.5 text-[22px] leading-[0.85] text-[#111111]"
                  >
                    M
                  </span>
                  aison craft in quiet archival print.
                </div>
                <div className="pl-2.5 font-mono text-[8.5px] tracking-[0.14em] uppercase">
                  PARIS · MILAN
                  <div className="mt-1 text-[#a88950]">AUTUMN / 26</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#111111]/20 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#6c6860]">
          <span>BROADSHEET · 0PX</span>
          <span>#FAF8F4</span>
        </div>
      </div>
    );
  }

  if (slug === "hand-drawn") {
    return (
      <div
        style={{
          backgroundColor: "#fcfaf2",
          backgroundImage: "radial-gradient(#d2cbb5 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          color: "#1f1e1b",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#1f1e1b]/16 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#6e6a5f]">
            {catalogNo}
          </span>
          <span className="-rotate-2 border border-[#1f1e1b] bg-[#fff07c] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#1f1e1b]">
            SKETCH
          </span>
        </div>

        <div className="relative my-auto py-2">
          {/* Masking tape strip */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-0.5 left-1/2 z-20 h-3.5 w-14 -translate-x-1/2 -rotate-2 border border-[#1f1e1b]/15 bg-[#efe4c6]/90"
          />

          {/* Wobbly hand-drawn notebook card */}
          <div
            style={{
              borderRadius: "255px 16px 225px 16px / 16px 225px 16px 255px",
              boxShadow: "3px 3px 0 rgba(31,30,27,0.14)",
            }}
            className="relative border-2 border-[#1f1e1b] bg-white/95 px-4 py-4"
          >
            <div className="text-[26px] leading-[1.06] font-bold tracking-[-0.02em] text-[#1f1e1b] sm:text-[28px]">
              Rough
              <br />
              <span className="inline-block -rotate-1 bg-[#fff07c] px-1.5">ideas!</span>
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <svg viewBox="0 0 88 18" className="h-4 w-20" fill="none" aria-hidden="true">
                <path
                  d="M2 12 C 18 4, 34 16, 52 8 C 64 3, 74 9, 84 6"
                  stroke="#1f1e1b"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M78 2 L85 6 L79 12"
                  stroke="#1f1e1b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-3 w-3 rounded-full border border-[#1f1e1b] bg-[#b7f4d8]" />
                <span className="h-3 w-3 rounded-full border border-[#1f1e1b] bg-[#ffc2d1]" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-dashed border-[#1f1e1b]/30 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#6e6a5f]">
          <span>INK · NOTEBOOK</span>
          <span>#FCFAF2</span>
        </div>
      </div>
    );
  }

  if (slug === "neo-oriental") {
    return (
      <div
        style={{
          background: "linear-gradient(160deg, #f6f3ec 0%, #f1ece2 58%, #eae4d8 100%)",
          color: "#1e1e1c",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#1e1e1c]/12 ring-inset`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#67655e]">
            {catalogNo}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-[#67655e]">
            <span className="h-2 w-2 rounded-full bg-[#63827a]" />
            SONG
          </span>
        </div>

        <div className="my-auto py-1">
          <div className="relative flex items-center justify-between border border-[#1e1e1c]/14 px-4 py-5">
            {/* Subtle celadon moon wash */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-10 h-16 w-16 rounded-full bg-[#63827a]/14"
            />

            <div className="relative z-10 space-y-3">
              <div
                style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                className="text-[30px] leading-[1.02] font-normal tracking-[-0.01em] text-[#1e1e1c] sm:text-[34px]"
              >
                Still
                <br />
                void.
              </div>
              <div className="flex items-center gap-2">
                {/* Square Cinnabar Chop Seal (geometric SVG seal mark) */}
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] bg-[#b5382a] p-1 text-[#f4f1ea] ring-1 ring-[#b5382a]/30 ring-offset-1 ring-offset-[#f4f1ea]"
                >
                  <svg
                    viewBox="0 0 16 16"
                    className="h-full w-full"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  >
                    <rect x="2" y="2" width="12" height="12" />
                    <line x1="8" y1="2" x2="8" y2="14" />
                    <line x1="2" y1="8" x2="14" y2="8" />
                    <rect x="5" y="5" width="6" height="6" />
                  </svg>
                </span>
                <span className="h-px w-8 bg-[#b29152]" />
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-1.5 border-l border-[#1e1e1c]/14 pl-3 font-mono text-[9px] tracking-[0.18em] text-[#67655e]">
              <span>I</span>
              <span className="h-3 w-px bg-[#1e1e1c]/20" />
              <span>II</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#d8d2c5] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#67655e]">
          <span>XUAN · CELADON</span>
          <span>#B5382A</span>
        </div>
      </div>
    );
  }

  if (slug === "tactical-hud") {
    return (
      <div
        style={{
          backgroundColor: "#05090e",
          backgroundImage:
            "linear-gradient(rgba(0,240,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.06) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          color: "#e2f8ff",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#00f0ff]/30 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="tracking-[0.14em] text-[#00f0ff]/75">{catalogNo}</span>
          <span className="inline-flex items-center gap-1.5 text-[#fcee0a]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#fcee0a] shadow-[0_0_8px_#fcee0a]" />
            LOCK-ON
          </span>
        </div>

        <div className="my-auto py-1">
          {/* 45-degree chamfered polygon HUD frame */}
          <div
            style={{
              clipPath:
                "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
            }}
            className="border border-[#00f0ff]/45 bg-[#0a1420]/90 p-3.5"
          >
            <div className="flex items-center justify-between gap-3">
              {/* Precision SVG radar compass */}
              <svg viewBox="0 0 72 72" className="h-16 w-16 shrink-0" aria-hidden="true">
                <circle
                  cx="36"
                  cy="36"
                  r="30"
                  fill="none"
                  stroke="rgba(0,240,255,0.35)"
                  strokeWidth="1"
                />
                <circle
                  cx="36"
                  cy="36"
                  r="19"
                  fill="none"
                  stroke="rgba(0,240,255,0.22)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <line
                  x1="36"
                  y1="4"
                  x2="36"
                  y2="68"
                  stroke="rgba(0,240,255,0.25)"
                  strokeWidth="1"
                />
                <line
                  x1="4"
                  y1="36"
                  x2="68"
                  y2="36"
                  stroke="rgba(0,240,255,0.25)"
                  strokeWidth="1"
                />
                <path d="M36 36 L60 18 A30 30 0 0 1 66 36 Z" fill="rgba(0,240,255,0.24)" />
                <circle cx="51" cy="24" r="2.6" fill="#ff2a55" />
                <circle cx="24" cy="46" r="2.2" fill="#fcee0a" />
              </svg>

              <div className="min-w-0 flex-1 space-y-1.5 font-mono text-[10px] tabular-nums">
                <div className="flex items-center justify-between text-[#00f0ff]">
                  <span>ALT</span>
                  <span>14.2K</span>
                </div>
                <div className="flex items-center justify-between text-white/85">
                  <span>HDG</span>
                  <span>094°</span>
                </div>
                <div className="flex items-end gap-1 pt-1" aria-hidden="true">
                  {[35, 65, 50, 90, 70].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${Math.round(h / 5)}px` }}
                      className={`w-1.5 ${i === 3 ? "bg-[#ff2a55]" : "bg-[#00f0ff]"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#00f0ff]/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#00f0ff]/75">
          <span>CHAMFER · FUI</span>
          <span>#00F0FF</span>
        </div>
      </div>
    );
  }

  if (slug === "risograph") {
    return (
      <div
        style={{
          backgroundColor: "#f7f3e8",
          backgroundImage: "radial-gradient(rgba(28,27,41,0.12) 1px, transparent 1px)",
          backgroundSize: "10px 10px",
          color: "#1c1b29",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#1c1b29]/16 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-[#1c1b29]/80">
          <span className="tracking-[0.14em]">{catalogNo}</span>
          <span className="tracking-[0.1em]">⊕ 2-DRUM</span>
        </div>

        <div className="relative my-auto flex flex-col items-center justify-center py-2">
          {/* Genuine multiply overprint with deliberate misregistration */}
          <div
            style={{ isolation: "isolate" }}
            className="relative flex h-28 w-full items-center justify-center"
            aria-hidden="true"
          >
            <span
              style={{ mixBlendMode: "multiply" }}
              className="absolute h-20 w-20 -translate-x-5 -translate-y-2 rounded-full bg-[#ff48b0]"
            />
            <span
              style={{ mixBlendMode: "multiply" }}
              className="absolute h-20 w-20 translate-x-5 translate-y-1 rounded-full bg-[#0078bf]"
            />
            <span
              style={{ mixBlendMode: "multiply" }}
              className="absolute bottom-1 h-7 w-32 bg-[#ffd800]"
            />
          </div>

          <div className="relative z-10 -mt-1 flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] text-[#1c1b29]">
            <span>⊕</span>
            <span>OVERPRINT +3PX</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#1c1b29]/22 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#1c1b29]/80">
          <span>RISO · MULTIPLY</span>
          <span>#FF48B0</span>
        </div>
      </div>
    );
  }

  if (slug === "art-deco") {
    return (
      <div
        style={{
          background: "linear-gradient(170deg, #09221d 0%, #0d1616 58%, #0d0f12 100%)",
          color: "#f4eedd",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#d4af37]/38 ring-inset`}
      >
        {/* Subtle geometric sunburst radial backdrop */}
        <svg
          viewBox="0 0 240 240"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          aria-hidden="true"
        >
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const x2 = 120 + Math.cos(angle) * 140;
            const y2 = 120 - Math.sin(angle) * 140;
            return (
              <line key={i} x1="120" y1="120" x2={x2} y2={y2} stroke="#d4af37" strokeWidth="0.8" />
            );
          })}
          <circle cx="120" cy="120" r="68" fill="none" stroke="#d4af37" strokeWidth="0.7" />
        </svg>

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-[#d4af37]">
          <span className="tracking-[0.14em]">{catalogNo}</span>
          <span className="tracking-[0.16em]">◆ 1925</span>
        </div>

        <div className="relative z-10 my-auto py-1">
          {/* Double-line stepped ornamental frame */}
          <div className="border border-[#d4af37]/65 p-1">
            <div className="border border-[#d4af37]/35 bg-[#09221d]/75 px-3 py-5 text-center">
              <div
                style={{
                  fontFamily: '"Newsreader", Georgia, serif',
                  background: "linear-gradient(180deg, #f7e4a8 0%, #d4af37 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
                className="text-[24px] leading-[1.12] font-semibold tracking-[0.18em] uppercase sm:text-[26px]"
              >
                GRAND
                <br />
                SALON
              </div>
              <div className="mt-3 flex items-center justify-center gap-2 text-[9px] text-[#d4af37]">
                <span className="h-px w-8 bg-[#d4af37]/60" />
                <span>◆</span>
                <span className="h-px w-8 bg-[#d4af37]/60" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[#d4af37]/30 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#d4af37]">
          <span>SUNBURST · GOLD</span>
          <span>#D4AF37</span>
        </div>
      </div>
    );
  }

  if (slug === "skeuomorphism") {
    return (
      <div
        style={{
          background: "linear-gradient(155deg, #eceef1 0%, #d5dae0 50%, #e4e7eb 100%)",
          color: "#2a2e33",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/80 ring-inset`}
      >
        <div
          style={{ textShadow: "0 1px 0 rgba(255,255,255,0.8)" }}
          className="flex items-center justify-between font-mono text-[10px] text-[#525860]"
        >
          <span className="tracking-[0.14em]">{catalogNo}</span>
          <span className="tracking-[0.12em]">CRAFT · 3D</span>
        </div>

        <div className="my-auto space-y-2.5 py-1">
          {/* Stitched saddle leather header + ruled ivory paper slip */}
          <div className="overflow-hidden rounded-[8px] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.35),0_1px_2px_rgba(0,0,0,0.2)]">
            <div
              style={{
                background: "linear-gradient(180deg, #6e4628 0%, #4a2c17 100%)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22)",
              }}
              className="px-2.5 py-2"
            >
              <div className="flex items-center justify-between border border-dashed border-[#f5e0be]/45 px-2 py-1 font-mono text-[9px] tracking-[0.14em] text-[#f5e0be]">
                <span>SADDLE LEATHER</span>
                <span>NO. 30</span>
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#fdfbf3",
                backgroundImage:
                  "repeating-linear-gradient(180deg, transparent 0px, transparent 11px, rgba(139,165,196,0.35) 11px, rgba(139,165,196,0.35) 12px)",
              }}
              className="border-t border-[#3b2211] px-3 py-2 text-[11px] font-medium text-[#3b352c]"
            >
              <span className="border-l-2 border-[#d46a6a]/70 pl-2">Tactile Field Notes</span>
            </div>
          </div>

          {/* Recessed dark glass well with glowing jewel LED & chrome toggle */}
          <div
            style={{
              background: "linear-gradient(180deg, #1b1f24 0%, #262b32 100%)",
              boxShadow: "inset 0 2px 6px rgba(0,0,0,0.75), 0 1px 0 rgba(255,255,255,0.75)",
            }}
            className="flex items-center justify-between rounded-[8px] px-3 py-2"
          >
            <div className="flex items-center gap-2 font-mono text-[9px] text-[#cfd5dd]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e,inset_0_1px_1px_rgba(255,255,255,0.8)]" />
              <span>PWR</span>
            </div>

            <div className="flex items-center gap-2">
              {/* Chrome flip switch */}
              <div
                style={{
                  boxShadow: "inset 0 1px 3px rgba(0,0,0,0.8)",
                }}
                className="flex h-5 w-10 items-center justify-end rounded-full bg-[#1565c0] p-0.5"
              >
                <span
                  style={{
                    background: "linear-gradient(180deg, #ffffff 0%, #c7cdd4 100%)",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.5)",
                  }}
                  className="h-4 w-4 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>

        <div
          style={{ textShadow: "0 1px 0 rgba(255,255,255,0.8)" }}
          className="flex items-center justify-between border-t border-[#bfc6ce] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#525860]"
        >
          <span>LEATHER · STEEL</span>
          <span>#6A4326</span>
        </div>
      </div>
    );
  }

  if (slug === "spotify") {
    return (
      <div
        style={{
          background:
            "radial-gradient(circle at 22% 18%, rgba(29,185,84,0.26) 0%, transparent 56%), linear-gradient(165deg, #161616 0%, #121212 52%, #090909 100%)",
          color: "#ffffff",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/10 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="tracking-[0.14em] text-[#a7a7a7]">{catalogNo}</span>
          <span className="inline-flex items-center gap-1.5 tracking-[0.12em] text-[#1ed760]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1ed760] shadow-[0_0_8px_#1ed760]" />
            HI-FI
          </span>
        </div>

        <div className="my-auto py-1">
          <div className="rounded-[12px] border border-white/8 bg-[#181818]/95 p-3.5 shadow-[0_14px_28px_-12px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-3">
              {/* Abstract sonic gradient vinyl sleeve (zero proprietary logo) */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle at 30% 25%, #1ed760 0%, #15803d 54%, #0b2415 100%)",
                }}
                className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[7px] shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
              >
                <span className="h-5 w-5 rounded-full border border-white/40 bg-black/35" />
                <span className="absolute h-1.5 w-1.5 rounded-full bg-[#1ed760]" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="truncate text-[14px] font-bold tracking-[-0.02em] text-white">
                  Midnight Pulse
                </div>
                <div className="mt-0.5 font-mono text-[9.5px] text-[#a7a7a7]">
                  LOSSLESS · 24-BIT
                </div>
              </div>

              <div
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1ed760] text-[#08140c] shadow-[0_6px_16px_rgba(29,185,84,0.42)]"
              >
                <svg viewBox="0 0 16 16" className="ml-0.5 h-3.5 w-3.5" fill="currentColor">
                  <path d="M4 2.8 L13 8 L4 13.2 Z" />
                </svg>
              </div>
            </div>

            {/* Equalizer bars + progress scrubber */}
            <div className="mt-3.5 flex items-end justify-between gap-3">
              <div className="flex items-end gap-[3px]" aria-hidden="true">
                {[8, 16, 12, 20, 10, 15, 7].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}px` }}
                    className={`w-[3px] rounded-full ${i < 5 ? "bg-[#1ed760]" : "bg-white/25"}`}
                  />
                ))}
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                  <div className="h-full w-2/3 rounded-full bg-[#1ed760]" />
                </div>
                <div className="flex items-center justify-between font-mono text-[8.5px] text-[#8c8c8c] tabular-nums">
                  <span>02:14</span>
                  <span>03:48</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#a7a7a7]">
          <span>SONIC · DARK</span>
          <span>#1DB954</span>
        </div>
      </div>
    );
  }

  if (slug === "supabase") {
    return (
      <div
        style={{
          backgroundColor: "#121212",
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(62,207,142,0.18) 0%, transparent 65%), radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 14px 14px",
          color: "#ededed",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#2e2e2e] ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="tracking-[0.14em] text-[#898989]">{catalogNo}</span>
          <span className="rounded-[4px] border border-[#3ecf8e]/35 bg-[#3ecf8e]/12 px-1.5 py-0.5 text-[9px] text-[#3ecf8e]">
            PG · 16
          </span>
        </div>

        <div className="my-auto space-y-2.5 py-1">
          <div className="overflow-hidden rounded-[8px] border border-[#2e2e2e] bg-[#181818] font-mono text-[10px]">
            <div className="flex items-center justify-between border-b border-[#2a2a2a] bg-[#1c1c1c] px-2.5 py-1.5 text-[9px]">
              <span className="text-[#ededed]">public.projects</span>
              <span className="inline-flex items-center gap-1 text-[#3ecf8e]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3ecf8e]" />
                RLS ON
              </span>
            </div>
            <div className="grid grid-cols-3 border-b border-[#262626] px-2.5 py-1 text-[8.5px] text-[#7e7e7e]">
              <span>id</span>
              <span>region</span>
              <span className="text-right">latency</span>
            </div>
            <div className="grid grid-cols-3 border-b border-[#222222] px-2.5 py-1.5 text-[9.5px] text-[#d4d4d4]">
              <span className="text-[#3ecf8e]">usr_01</span>
              <span>us-east</span>
              <span className="text-right tabular-nums">4.2ms</span>
            </div>
            <div className="grid grid-cols-3 px-2.5 py-1.5 text-[9.5px] text-[#d4d4d4]">
              <span className="text-[#3ecf8e]">usr_02</span>
              <span>ap-sg</span>
              <span className="text-right tabular-nums">6.8ms</span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[6px] bg-[#3ecf8e] px-3 py-1.5 font-mono text-[10px] font-semibold text-[#0d1912]">
            <span>SELECT * FROM edge</span>
            <span>↵</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#2a2a2a] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#898989]">
          <span>EMERALD · SQL</span>
          <span>#3ECF8E</span>
        </div>
      </div>
    );
  }

  if (slug === "raycast") {
    return (
      <div
        style={{
          background:
            "radial-gradient(circle at 82% 16%, rgba(255,99,99,0.34) 0%, transparent 48%), radial-gradient(circle at 18% 82%, rgba(255,155,84,0.22) 0%, transparent 50%), linear-gradient(160deg, #111115 0%, #09090b 100%)",
          color: "#ffffff",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/12 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="tracking-[0.14em] text-white/55">{catalogNo}</span>
          <span className="rounded-[5px] border border-white/15 bg-white/[0.06] px-1.5 py-0.5 text-[9px] text-white/80">
            ⌥ SPACE
          </span>
        </div>

        <div className="my-auto py-1">
          <div
            style={{
              background:
                "linear-gradient(165deg, rgba(30,30,36,0.92) 0%, rgba(18,18,22,0.94) 100%)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              boxShadow: "0 18px 34px -12px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.14)",
            }}
            className="relative overflow-hidden rounded-[12px] border border-white/14 p-3"
          >
            <span
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, #ff6363 48%, rgba(255,155,84,0.4) 85%, transparent 100%)",
              }}
              className="pointer-events-none absolute top-0 right-0 left-0 h-px"
            />
            <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] text-white/85">
              <span className="inline-flex items-center gap-1.5">
                <span className="text-[#ff6363]">›</span>
                <span>Deploy build</span>
                <span className="inline-block h-3 w-[1.5px] bg-[#ff6363]" />
              </span>
              <span className="font-mono text-[8.5px] text-white/40">CMD</span>
            </div>

            <div className="mt-2 space-y-1 text-[10px]">
              <div className="flex items-center justify-between rounded-[7px] bg-white/[0.09] px-2 py-1.5 text-white">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-[3px] bg-gradient-to-br from-[#ff6363] to-[#ff9b54]" />
                  <span className="font-medium">Ship Production</span>
                </span>
                <span className="font-mono text-[9px] text-[#ff8a8a]">↵</span>
              </div>
              <div className="flex items-center justify-between px-2 py-1 text-white/55">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-[3px] bg-white/25" />
                  <span>Clipboard History</span>
                </span>
                <span className="font-mono text-[8.5px]">⌘⇧V</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-white/55">
          <span>COMMAND · GLOW</span>
          <span>#FF6363</span>
        </div>
      </div>
    );
  }

  if (slug === "discord") {
    return (
      <div
        style={{
          background:
            "radial-gradient(circle at 80% 18%, rgba(88,101,242,0.28) 0%, transparent 52%), linear-gradient(165deg, #2b2d31 0%, #1e1f22 100%)",
          color: "#f2f3f5",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/10 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="tracking-[0.14em] text-[#949ba4]">{catalogNo}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#23a55a]/18 px-2 py-0.5 text-[9px] text-[#45c47c]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#23a55a]" />
            LIVE · 12
          </span>
        </div>

        <div className="my-auto space-y-2.5 py-1">
          <div className="rounded-[10px] border border-white/8 bg-[#313338] p-3">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#b5bac1]">
              <span># design-stage</span>
              <span className="text-[9px] text-[#23a55a]">VOICE</span>
            </div>

            {/* Voice speakers row (pure geometric badges, zero mascot logo) */}
            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5865f2] font-mono text-[10px] font-bold text-white ring-2 ring-[#23a55a] ring-offset-2 ring-offset-[#313338]">
                  AK
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eb459e] font-mono text-[10px] font-bold text-white ring-2 ring-[#23a55a] ring-offset-2 ring-offset-[#313338]">
                  LN
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4e5058] font-mono text-[10px] font-semibold text-[#dbdee1]">
                  +9
                </span>
              </div>

              <div className="flex items-end gap-[2.5px]" aria-hidden="true">
                {[6, 13, 9, 15, 7].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}px` }}
                    className="w-[3px] rounded-full bg-[#23a55a]"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="flex-1 rounded-[8px] bg-[#5865f2] py-1.5 text-center text-[10.5px] font-semibold text-white shadow-[0_6px_14px_-6px_rgba(88,101,242,0.75)]">
              Join Stage
            </span>
            <span className="rounded-[8px] bg-[#383a40] px-2.5 py-1.5 font-mono text-[10px] text-[#dbdee1]">
              MIC
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#949ba4]">
          <span>BLURPLE · VOICE</span>
          <span>#5865F2</span>
        </div>
      </div>
    );
  }

  if (slug === "gov-uk") {
    return (
      <div
        style={{ backgroundColor: "#ffffff", color: "#0b0c0c" }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#0b0c0c]/18 ring-inset`}
      >
        {/* Iconic civic black top stripe */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-2 bg-[#0b0c0c]"
        />

        <div className="flex items-center justify-between pt-1">
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#505a5f]">
            {catalogNo}
          </span>
          <span className="bg-[#ffdd00] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#0b0c0c] shadow-[0_2px_0_#0b0c0c]">
            WCAG AAA
          </span>
        </div>

        <div className="my-auto space-y-3 py-1">
          <div className="text-[28px] leading-[1.02] font-bold tracking-[-0.03em] text-[#0b0c0c] sm:text-[31px]">
            Public
            <br />
            clarity.
          </div>

          {/* Signature high-visibility yellow focus ring */}
          <div className="border-2 border-[#0b0c0c] bg-white px-2.5 py-1.5 font-mono text-[10px] text-[#0b0c0c] shadow-[0_0_0_3px_#ffdd00]">
            REF: CIV-2048
          </div>

          <div className="flex items-center justify-between pt-0.5">
            <span
              style={{ boxShadow: "0 2px 0 #002d18" }}
              className="inline-flex items-center gap-2 bg-[#00703c] px-3 py-1.5 text-[11px] font-bold text-white"
            >
              <span>Start now</span>
              <span>›</span>
            </span>
            <span className="text-[10px] font-semibold text-[#1d70b8] underline underline-offset-2">
              Guidance
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t-2 border-[#1d70b8] pt-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#505a5f]">
          <span>CIVIC · 0PX</span>
          <span>#1D70B8</span>
        </div>
      </div>
    );
  }

  if (slug === "ant-design") {
    return (
      <div
        style={{
          background: "linear-gradient(160deg, #ffffff 0%, #f5f7fa 58%, #eef4ff 100%)",
          color: "#1f1f1f",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#1677ff]/15 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="tracking-[0.14em] text-[#8c8c8c]">{catalogNo}</span>
          <span className="rounded-[4px] border border-[#91caff] bg-[#e6f4ff] px-1.5 py-0.5 text-[9px] font-semibold text-[#1677ff]">
            V5 · TOKEN
          </span>
        </div>

        <div className="my-auto py-1">
          <div className="rounded-[8px] border border-[#e5e7eb] bg-white p-3.5 shadow-[0_6px_16px_-8px_rgba(22,119,255,0.16)]">
            {/* Compact enterprise step bar */}
            <div className="flex items-center gap-1.5 font-mono text-[9px]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1677ff] text-white">
                1
              </span>
              <span className="h-[1.5px] flex-1 bg-[#1677ff]" />
              <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#1677ff] text-[#1677ff]">
                2
              </span>
              <span className="h-[1.5px] flex-1 bg-[#e5e7eb]" />
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#f0f0f0] text-[#8c8c8c]">
                3
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between">
              <div>
                <div className="text-[9.5px] text-[#8c8c8c]">Cluster SLA</div>
                <div className="font-mono text-[20px] font-semibold tracking-[-0.03em] text-[#1f1f1f] tabular-nums">
                  99.94%
                </div>
              </div>
              <span className="rounded-[4px] border border-[#b7eb8f] bg-[#f6ffed] px-1.5 py-0.5 text-[9px] font-medium text-[#389e0d]">
                Healthy
              </span>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="flex-1 rounded-[6px] bg-[#1677ff] py-1 text-center text-[10px] font-medium text-white shadow-[0_2px_0_rgba(5,145,255,0.18)]">
                Approve
              </span>
              <span className="rounded-[6px] border border-[#d9d9d9] bg-white px-2.5 py-1 text-[10px] text-[#595959]">
                Diff
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#e5eaf2] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#8c8c8c]">
          <span>DAYBREAK · V5</span>
          <span>#1677FF</span>
        </div>
      </div>
    );
  }

  if (slug === "wise") {
    return (
      <div
        style={{
          background: "linear-gradient(155deg, #aef081 0%, #9fe870 55%, #8ce05a 100%)",
          color: "#163300",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#163300]/16 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="font-semibold tracking-[0.14em] text-[#163300]/75">{catalogNo}</span>
          <span className="rounded-full bg-[#163300] px-2 py-0.5 text-[9px] font-semibold text-[#9fe870]">
            MID-MARKET
          </span>
        </div>

        <div className="my-auto space-y-3 py-1">
          <div className="text-[31px] leading-[0.94] font-extrabold tracking-[-0.04em] text-[#163300] uppercase sm:text-[34px]">
            SEND
            <br />
            GLOBAL.
          </div>

          <div className="rounded-[12px] bg-white p-3 shadow-[0_10px_22px_-10px_rgba(22,51,0,0.35)]">
            <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#163300] tabular-nums">
              <span>1,000 EUR</span>
              <span className="text-[#4a6b30]">→</span>
              <span>1,086 USD</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-mono text-[9px] text-[#4a6b30]">FEE 0.38%</span>
              <span className="rounded-full bg-[#163300] px-2.5 py-0.5 text-[9.5px] font-semibold text-[#9fe870]">
                Transfer ↗
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#163300]/22 pt-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#163300]/80">
          <span>LIME · FOREST</span>
          <span>#9FE870</span>
        </div>
      </div>
    );
  }

  if (slug === "posthog") {
    return (
      <div
        style={{
          backgroundColor: "#eeefe9",
          backgroundImage:
            "linear-gradient(rgba(29,31,39,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(29,31,39,0.05) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
          color: "#1d1f27",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#1d1f27]/15 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="font-semibold tracking-[0.14em] text-[#5e616e]">{catalogNo}</span>
          <span className="rounded-[4px] border border-[#1d1f27] bg-[#f7a501] px-1.5 py-0.5 text-[9px] font-bold text-[#1d1f27]">
            FUNNEL
          </span>
        </div>

        <div className="my-auto space-y-2.5 py-1">
          <div
            style={{ boxShadow: "0 3px 0 #1d1f27" }}
            className="rounded-[8px] border-[1.5px] border-[#1d1f27] bg-[#fafaf7] p-3"
          >
            <div className="flex items-center justify-between font-mono text-[9px] font-semibold text-[#5e616e]">
              <span>SIGNUP → ACTIVE</span>
              <span className="text-[#1d1f27]">41.2%</span>
            </div>

            <div className="mt-2.5 grid grid-cols-3 items-end gap-2">
              <div className="space-y-1">
                <div className="h-12 rounded-[4px] border border-[#1d1f27] bg-[#1d4aff]" />
                <div className="text-center font-mono text-[8.5px] tabular-nums">100%</div>
              </div>
              <div className="space-y-1">
                <div className="h-8 rounded-[4px] border border-[#1d1f27] bg-[#f7a501]" />
                <div className="text-center font-mono text-[8.5px] tabular-nums">64%</div>
              </div>
              <div className="space-y-1">
                <div className="h-5 rounded-[4px] border border-[#1d1f27] bg-[#f54e00]" />
                <div className="text-center font-mono text-[8.5px] tabular-nums">41%</div>
              </div>
            </div>
          </div>

          <div
            style={{ boxShadow: "0 3px 0 #1d1f27" }}
            className="rounded-[6px] border-[1.5px] border-[#1d1f27] bg-[#f54e00] py-1.5 text-center font-mono text-[10px] font-bold text-white"
          >
            CAPTURE EVENT →
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#1d1f27]/18 pt-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#5e616e]">
          <span>PAPER · OPS</span>
          <span>#F54E00</span>
        </div>
      </div>
    );
  }

  if (slug === "the-verge") {
    return (
      <div
        style={{ backgroundColor: "#121212", color: "#ffffff" }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/14 ring-inset`}
      >
        {/* Acid editorial gradient accent bar */}
        <span
          aria-hidden="true"
          style={{ background: "linear-gradient(90deg, #5200ff 0%, #e5127d 55%, #3cff9e 100%)" }}
          className="pointer-events-none absolute top-0 right-0 left-0 h-1.5"
        />

        <div className="flex items-center justify-between pt-1 font-mono text-[10px]">
          <span className="tracking-[0.14em] text-white/60">{catalogNo}</span>
          <span className="bg-[#3cff9e] px-1.5 py-0.5 text-[9px] font-bold text-[#121212]">
            STREAM
          </span>
        </div>

        <div className="my-auto space-y-3 py-1">
          <div className="text-[36px] leading-[0.88] font-black tracking-[-0.05em] text-white uppercase sm:text-[40px]">
            THE
            <br />
            <span className="inline-block border-b-[4px] border-[#3cff9e] pb-0.5">FEED.</span>
          </div>

          <div className="border-l-[3px] border-[#e5127d] bg-[#1c1c1f] px-3 py-2">
            <div className="flex items-center justify-between font-mono text-[9px]">
              <span className="font-bold text-[#3cff9e]">09:42 · DISPATCH</span>
              <span className="text-[#a88bff]">#5200FF</span>
            </div>
            <div className="mt-1 text-[11px] leading-snug font-semibold text-white/90">
              High-voltage editorial newsprint.
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[10px] tracking-[0.12em] text-white/60">
          <span>ACID · ZINE</span>
          <span>#5200FF</span>
        </div>
      </div>
    );
  }

  if (slug === "pixel-arcade") {
    return (
      <div
        style={{
          backgroundColor: "#110b24",
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 4px)",
          color: "#ffffff",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-2 ring-[#00f5d4]/35 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] font-bold">
          <span className="tracking-[0.14em] text-[#00f5d4]">{catalogNo}</span>
          <span className="tracking-[0.1em] text-[#ffe600]">1UP · 9900</span>
        </div>

        <div className="my-auto space-y-3 py-1">
          {/* Crisp stepped 8-bit pixel hearts & coin SVG */}
          <div className="flex items-center justify-between px-1" aria-hidden="true">
            <div className="flex items-center gap-1.5">
              {[0, 1, 2].map((heart) => (
                <svg
                  key={heart}
                  viewBox="0 0 11 10"
                  className="h-4 w-4"
                  shapeRendering="crispEdges"
                >
                  <path
                    d="M2 0h2v1h1v1h1V1h1V0h2v1h1v1h1v3h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V2h1V1h1V0z"
                    fill={heart < 2 ? "#ff2a6d" : "#44366b"}
                  />
                </svg>
              ))}
            </div>
            <svg viewBox="0 0 10 10" className="h-4 w-4" shapeRendering="crispEdges">
              <rect x="2" y="0" width="6" height="10" fill="#ffe600" />
              <rect x="1" y="2" width="8" height="6" fill="#ffe600" />
              <rect x="4" y="2" width="2" height="6" fill="#ff9f1c" />
            </svg>
          </div>

          <div
            style={{ boxShadow: "4px 4px 0 #ff2a6d" }}
            className="border-2 border-[#00f5d4] bg-[#1c133b] px-3 py-3 text-center font-mono"
          >
            <div className="text-[15px] font-extrabold tracking-[0.14em] text-[#ffe600]">
              INSERT COIN
            </div>
            <div className="mt-2.5 flex items-center justify-center gap-1" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className={`h-2 w-2.5 ${i < 6 ? "bg-[#00f5d4]" : "bg-[#2f2359]"}`} />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t-2 border-[#00f5d4]/30 pt-3 font-mono text-[10px] font-bold tracking-[0.12em] text-[#00f5d4]">
          <span>8-BIT · CRT</span>
          <span>#FFE600</span>
        </div>
      </div>
    );
  }

  if (slug === "e-ink") {
    return (
      <div
        style={{
          backgroundColor: "#efede8",
          backgroundImage: "radial-gradient(rgba(26,26,26,0.06) 0.75px, transparent 0.75px)",
          backgroundSize: "6px 6px",
          color: "#1a1a1a",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#1a1a1a]/20 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-[#55534e]">
          <span className="tracking-[0.14em]">{catalogNo}</span>
          <span className="tracking-[0.1em]">300 PPI · 16G</span>
        </div>

        <div className="my-auto py-1">
          <div className="border border-[#1a1a1a] bg-[#f7f6f1] p-3.5">
            <div className="font-mono text-[8.5px] tracking-[0.16em] text-[#66645e] uppercase">
              CHAPTER IV
            </div>
            <div
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
              className="mt-1 text-[28px] leading-[1.02] font-normal tracking-[-0.015em] text-[#1a1a1a] sm:text-[30px]"
            >
              Matte
              <br />
              stillness.
            </div>
            <div className="mt-3 space-y-1.5 border-t border-[#1a1a1a]/20 pt-2.5">
              <div className="h-[2px] w-full bg-[#1a1a1a]/25" />
              <div className="h-[2px] w-4/5 bg-[#1a1a1a]/20" />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1" aria-hidden="true">
                {["#1a1a1a", "#595959", "#9e9e9e", "#dcdad4"].map((gray) => (
                  <span
                    key={gray}
                    style={{ backgroundColor: gray }}
                    className="h-2.5 w-3 border border-[#1a1a1a]/30"
                  />
                ))}
              </div>
              <span className="font-mono text-[9px] text-[#55534e] tabular-nums">p. 142 / 318</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#1a1a1a]/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#55534e]">
          <span>E-PAPER · MONO</span>
          <span>#EFEDE8</span>
        </div>
      </div>
    );
  }

  if (slug === "vaporwave") {
    return (
      <div
        style={{
          background: "linear-gradient(180deg, #110524 0%, #2a0c4a 52%, #180731 100%)",
          color: "#ffffff",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#ff71ce]/30 ring-inset`}
      >
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
          <span className="tracking-[0.14em] text-[#01cdfe]">{catalogNo}</span>
          <span className="tracking-[0.12em] text-[#ff71ce]">1984 · VHS</span>
        </div>

        <div className="relative z-10 my-auto flex flex-col items-center justify-center py-1">
          {/* Sliced synthwave sun + perspective neon horizon grid */}
          <svg viewBox="0 0 220 132" className="h-auto w-full max-w-[220px]" aria-hidden="true">
            <defs>
              <linearGradient id="tn-vap-sun" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff380" />
                <stop offset="52%" stopColor="#ff71ce" />
                <stop offset="100%" stopColor="#b967ff" />
              </linearGradient>
            </defs>
            <circle cx="110" cy="54" r="40" fill="url(#tn-vap-sun)" />
            {/* Retro horizontal scan slices */}
            <rect x="66" y="56" width="88" height="3.5" fill="#230a3d" />
            <rect x="66" y="65" width="88" height="4.5" fill="#21093a" />
            <rect x="66" y="75" width="88" height="5.5" fill="#1e0835" />
            <rect x="66" y="86" width="88" height="7" fill="#180731" />
            {/* Horizon line & perspective wireframe grid */}
            <line x1="6" y1="90" x2="214" y2="90" stroke="#01cdfe" strokeWidth="1.5" />
            <line x1="6" y1="100" x2="214" y2="100" stroke="rgba(1,205,254,0.55)" strokeWidth="1" />
            <line
              x1="6"
              y1="112"
              x2="214"
              y2="112"
              stroke="rgba(255,113,206,0.55)"
              strokeWidth="1"
            />
            <line
              x1="6"
              y1="126"
              x2="214"
              y2="126"
              stroke="rgba(255,113,206,0.75)"
              strokeWidth="1.2"
            />
            {[-75, -45, -20, 0, 20, 45, 75].map((dx, i) => (
              <line
                key={i}
                x1={110 + dx * 0.45}
                y1="90"
                x2={110 + dx * 1.45}
                y2="130"
                stroke="rgba(1,205,254,0.5)"
                strokeWidth="1"
              />
            ))}
          </svg>
          <div className="mt-1 font-mono text-[10px] font-bold tracking-[0.26em] text-[#01cdfe]">
            OUTRUN · 80S
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[#ff71ce]/30 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#ff71ce]">
          <span>SYNTH · GRID</span>
          <span>#FF71CE</span>
        </div>
      </div>
    );
  }

  if (slug === "y2k-chrome") {
    return (
      <div
        style={{
          background:
            "radial-gradient(circle at 24% 20%, rgba(165,180,252,0.28) 0%, transparent 48%), radial-gradient(circle at 80% 78%, rgba(204,255,0,0.16) 0%, transparent 48%), linear-gradient(150deg, #10151f 0%, #1d2636 52%, #0c1018 100%)",
          color: "#eef3fa",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/20 ring-inset`}
      >
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
          <span className="tracking-[0.14em] text-[#a7b6cc]">{catalogNo}</span>
          <span className="rounded-full bg-[#ccff00] px-2 py-0.5 text-[9px] font-bold text-[#0f141d]">
            Y2K · 00
          </span>
        </div>

        <div className="relative z-10 my-auto flex flex-col items-center justify-center py-2">
          {/* Elliptical cyber orbit + 4-point Y2K star */}
          <svg
            viewBox="0 0 200 112"
            className="pointer-events-none absolute inset-0 m-auto h-32 w-full opacity-80"
            aria-hidden="true"
          >
            <ellipse
              cx="100"
              cy="56"
              rx="86"
              ry="32"
              transform="rotate(-14 100 56)"
              fill="none"
              stroke="rgba(204,255,0,0.55)"
              strokeWidth="1.2"
            />
            <path
              d="M168 18 L171 27 L180 30 L171 33 L168 42 L165 33 L156 30 L165 27 Z"
              fill="#ccff00"
            />
            <path d="M32 76 L34 82 L40 84 L34 86 L32 92 L30 86 L24 84 L30 82 Z" fill="#e2e8f0" />
          </svg>

          {/* Liquid Chrome Specular Pill */}
          <div
            style={{
              background:
                "linear-gradient(180deg, #ffffff 0%, #c6d3e3 38%, #6c7a8e 52%, #dce5f2 78%, #ffffff 100%)",
              boxShadow:
                "inset 0 2px 3px rgba(255,255,255,0.95), inset 0 -2px 4px rgba(15,23,42,0.55), 0 12px 26px -6px rgba(0,0,0,0.65)",
            }}
            className="relative rounded-full border border-white/80 px-5 py-2.5 text-center"
          >
            <span className="font-mono text-[15px] font-black tracking-[0.14em] text-[#111827]">
              CHROME 2K
            </span>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/16 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#a7b6cc]">
          <span>ACID · SILVER</span>
          <span>#CCFF00</span>
        </div>
      </div>
    );
  }

  if (slug === "aurora-glass") {
    return (
      <div
        style={{
          background:
            "radial-gradient(circle at 20% 22%, rgba(52,211,153,0.44) 0%, transparent 48%), radial-gradient(circle at 82% 26%, rgba(56,189,248,0.42) 0%, transparent 50%), radial-gradient(circle at 55% 84%, rgba(167,139,250,0.44) 0%, transparent 52%), #070b18",
          color: "#ffffff",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/20 ring-inset`}
      >
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-white/75">
          <span className="tracking-[0.14em]">{catalogNo}</span>
          <span className="tracking-[0.12em]">68°N · FROST</span>
        </div>

        <div className="relative z-10 my-auto py-1">
          <div
            style={{
              background:
                "linear-gradient(150deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 100%)",
              backdropFilter: "blur(20px) saturate(1.6)",
              WebkitBackdropFilter: "blur(20px) saturate(1.6)",
              boxShadow:
                "inset 0 1px 1px rgba(255,255,255,0.5), 0 18px 34px -12px rgba(4,9,24,0.65)",
            }}
            className="rounded-[18px] border border-white/25 p-4"
          >
            <div className="text-[28px] leading-[1.02] font-semibold tracking-[-0.03em] text-white sm:text-[30px]">
              Polar
              <br />
              Light.
            </div>
            <div className="mt-3.5 h-1.5 w-full rounded-full bg-gradient-to-r from-[#34d399] via-[#38bdf8] to-[#a78bfa]" />
            <div className="mt-2.5 flex items-center justify-between font-mono text-[9.5px] text-white/75">
              <span>SPECTRAL BLUR</span>
              <span>Kp 5.4</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-3 font-mono text-[10px] tracking-[0.12em] text-white/75">
          <span>AURORA · GLASS</span>
          <span>#34D399</span>
        </div>
      </div>
    );
  }

  if (slug === "biophilic") {
    return (
      <div
        style={{
          background: "linear-gradient(155deg, #f7f4ec 0%, #efeae0 58%, #e5ded0 100%)",
          color: "#1f2b20",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#4a6741]/18 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-[#5c6858]">
          <span className="tracking-[0.14em]">{catalogNo}</span>
          <span className="inline-flex items-center gap-1.5 tracking-[0.12em]">
            <span className="h-2 w-2 rounded-full bg-[#4a6741]" />
            ORGANIC
          </span>
        </div>

        <div className="my-auto py-1">
          <div
            style={{ borderRadius: "28px 10px 28px 10px" }}
            className="relative flex items-center justify-between border border-[#4a6741]/22 bg-[#fbf9f4] px-4 py-4 shadow-[0_10px_24px_-14px_rgba(31,43,32,0.18)]"
          >
            <div className="space-y-2.5">
              <div
                style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                className="text-[28px] leading-[1.02] font-normal tracking-[-0.015em] text-[#1f2b20] sm:text-[31px]"
              >
                Living
                <br />
                Earth.
              </div>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-6 rounded-full bg-[#4a6741]" />
                <span className="h-2.5 w-4 rounded-full bg-[#b86b4b]" />
                <span className="h-2.5 w-3 rounded-full bg-[#c9bfa8]" />
              </div>
            </div>

            {/* Minimal botanical leaf arc SVG */}
            <svg viewBox="0 0 64 76" className="h-16 w-14 shrink-0" fill="none" aria-hidden="true">
              <path
                d="M14 66 C 14 34, 30 14, 54 10 C 52 38, 38 58, 14 66 Z"
                fill="#4a6741"
                fillOpacity="0.18"
                stroke="#4a6741"
                strokeWidth="1.6"
              />
              <path
                d="M14 66 C 26 48, 38 30, 52 12"
                stroke="#4a6741"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <circle cx="48" cy="56" r="8" fill="#b86b4b" fillOpacity="0.85" />
            </svg>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#d6cfc0] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5c6858]">
          <span>MOSS · LINEN</span>
          <span>#4A6741</span>
        </div>
      </div>
    );
  }

  if (slug === "memphis-pop") {
    return (
      <div
        style={{ backgroundColor: "#fffaf0", color: "#111111" }}
        className={`${SLEEVE_SHELL_CLASS} ring-2 ring-[#111111] ring-inset`}
      >
        {/* Playful geometric Memphis confetti backdrop */}
        <svg
          viewBox="0 0 240 240"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 54 L28 44 L38 54 L48 44 L58 54"
            stroke="#111111"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="196,42 216,74 176,74" fill="#3b82f6" stroke="#111111" strokeWidth="2" />
          <circle cx="38" cy="186" r="10" fill="#4ecdc4" stroke="#111111" strokeWidth="2" />
          <circle cx="204" cy="182" r="5" fill="#ff4d8d" />
          <circle cx="188" cy="192" r="3.5" fill="#111111" />
        </svg>

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] font-bold">
          <span className="tracking-[0.14em]">{catalogNo}</span>
          <span className="border-[1.5px] border-[#111111] bg-[#4ecdc4] px-1.5 py-0.5 text-[9px] text-[#111111]">
            MILANO · 81
          </span>
        </div>

        <div className="relative z-10 my-auto flex items-center justify-center py-2">
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 -left-2.5 h-full w-full -rotate-3 border-2 border-[#111111] bg-[#ffd93d]"
            />
            <div
              style={{ boxShadow: "4px 4px 0 #111111" }}
              className="relative border-2 border-[#111111] bg-[#ff4d8d] px-5 py-3.5 text-white"
            >
              <div className="text-[28px] leading-[0.94] font-black tracking-[-0.03em] sm:text-[32px]">
                POP
                <br />
                FORM!
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t-2 border-[#111111] pt-3 font-mono text-[10px] font-bold tracking-[0.12em]">
          <span>MEMPHIS · 1981</span>
          <span>#FF4D8D</span>
        </div>
      </div>
    );
  }

  if (slug === "dark-academia") {
    return (
      <div
        style={{
          background: "linear-gradient(160deg, #211914 0%, #17110d 58%, #110c09 100%)",
          color: "#e8dec8",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-[#c5a059]/30 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-[#c5a059]/85">
          <span className="tracking-[0.14em]">{catalogNo}</span>
          <span className="tracking-[0.16em]">EX LIBRIS</span>
        </div>

        <div className="my-auto py-1">
          <div className="border border-[#c5a059]/45 p-1.5">
            <div className="border border-[#c5a059]/22 bg-[#1c1510]/90 px-4 py-4">
              <div
                style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                className="text-[30px] leading-[1.0] font-normal tracking-[-0.01em] text-[#efe6d2] sm:text-[33px]"
              >
                Folio
                <br />
                <span className="text-[#c5a059] italic">Nocturne.</span>
              </div>

              <div className="mt-3.5 flex items-center justify-between border-t border-[#c5a059]/25 pt-2.5">
                <span className="font-mono text-[9px] tracking-[0.18em] text-[#b5a78e]">
                  MDCCCXCII
                </span>
                {/* Wax-seal oxblood medallion */}
                <span
                  aria-hidden="true"
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#6e262e] ring-1 ring-[#c5a059]/60"
                >
                  <span className="h-2 w-2 rounded-full border border-[#e8dec8]/65" />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#c5a059]/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#c5a059]/85">
          <span>FOLIO · BRASS</span>
          <span>#C5A059</span>
        </div>
      </div>
    );
  }

  if (slug === "analog-film") {
    return (
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(255,159,28,0.12) 0%, transparent 62%), #11100f",
          color: "#f2ece1",
        }}
        className={`${SLEEVE_SHELL_CLASS} ring-1 ring-white/12 ring-inset`}
      >
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="tracking-[0.14em] text-[#ff9f1c]/85">{catalogNo}</span>
          <span className="tracking-[0.12em] text-[#ff9f1c]/85">ISO 400 · 35MM</span>
        </div>

        <div className="my-auto py-1">
          {/* Authentic 35mm celluloid film strip frame */}
          <div className="rounded-[4px] border border-white/12 bg-[#0a0908] px-2 py-2">
            <div className="flex items-center justify-between gap-1.5 px-1" aria-hidden="true">
              {Array.from({ length: 7 }).map((_, i) => (
                <span key={i} className="h-2 w-3.5 rounded-[2px] bg-[#24211e]" />
              ))}
            </div>

            <div
              style={{
                background:
                  "radial-gradient(circle at 74% 34%, rgba(255,159,28,0.68) 0%, transparent 45%), linear-gradient(145deg, #241e1a 0%, #5c3a25 56%, #9f5b34 100%)",
              }}
              className="relative my-2 flex h-20 flex-col justify-between overflow-hidden rounded-[2px] border border-white/10 p-2.5"
            >
              <div className="flex items-center justify-between font-mono text-[8.5px] text-[#ffcf70]">
                <span>36A</span>
                <span className="inline-flex items-center gap-1 text-[#ff6b6b]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] shadow-[0_0_6px_#e63946]" />
                  EXP 24
                </span>
              </div>
              <div className="flex items-end justify-between font-mono text-[9.5px] tracking-[0.14em] text-white/90">
                <span>HALATION</span>
                <span className="text-[8.5px] text-[#ffcf70]">f/2.0</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-1.5 px-1" aria-hidden="true">
              {Array.from({ length: 7 }).map((_, i) => (
                <span key={i} className="h-2 w-3.5 rounded-[2px] bg-[#24211e]" />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/12 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#ff9f1c]/85">
          <span>35MM · DARKROOM</span>
          <span>#FF9F1C</span>
        </div>
      </div>
    );
  }

  // Fallback minimalist archive sleeve
  return (
    <div
      style={{ backgroundColor: "#ffffff", color: "#111110" }}
      className={`${SLEEVE_SHELL_CLASS} ring-1 ring-black/8 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#87867f]">{catalogNo}</span>
        <span className="h-2 w-2 rounded-full bg-[#111110]" />
      </div>
      <div className="my-auto text-[32px] font-medium tracking-[-0.03em] text-[#111110]">
        {slug}
      </div>
      <div className="flex items-center justify-between border-t border-black/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#87867f]">
        <span>TONENOTE · SPEC</span>
        <span>MIT</span>
      </div>
    </div>
  );
}

export function HomePage() {
  const { locale } = useGallery();
  const copy = getGalleryCopy(locale);
  const [filter, setFilter] = React.useState<CatalogFilter>("all");
  const [polarity, setPolarity] = React.useState<PolarityFilter>("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  React.useEffect(() => {
    document.title = copy.brand.docTitle;
  }, [copy.brand.docTitle]);

  const indexedBrands = React.useMemo(
    () =>
      tonenoteCatalog.brands.map((brand, idx) => {
        const zhShortTag = GALLERY_COPY.zh.home.shortTags[brand.slug] ?? "";
        const enShortTag = GALLERY_COPY.en.home.shortTags[brand.slug] ?? "";
        const searchHaystack = [
          brand.name.zh,
          brand.name.en,
          brand.slug,
          zhShortTag,
          enShortTag,
          brand.tagline.zh,
          brand.tagline.en,
          ...brand.signatureTraits.zh,
          ...brand.signatureTraits.en,
        ]
          .join(" ")
          .toLowerCase();
        return { brand, catalogIndex: idx + 1, searchHaystack };
      }),
    []
  );

  const searchTokens = React.useMemo(
    () => searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean),
    [searchQuery]
  );

  const scopedBySearchAndPolarity = React.useMemo(
    () =>
      indexedBrands.filter(({ brand, searchHaystack }) => {
        if (polarity !== "all" && brand.defaultMode !== polarity) {
          return false;
        }
        if (searchTokens.length > 0 && !searchTokens.every((t) => searchHaystack.includes(t))) {
          return false;
        }
        return true;
      }),
    [indexedBrands, polarity, searchTokens]
  );

  const counts = React.useMemo(() => {
    let brand = 0;
    let movement = 0;
    for (const { brand: entry } of scopedBySearchAndPolarity) {
      if (entry.kind === "movement") {
        movement += 1;
      } else {
        brand += 1;
      }
    }
    return { all: scopedBySearchAndPolarity.length, brand, movement };
  }, [scopedBySearchAndPolarity]);

  const visibleBrands = React.useMemo(
    () =>
      filter === "all"
        ? scopedBySearchAndPolarity
        : scopedBySearchAndPolarity.filter(({ brand }) => brand.kind === filter),
    [filter, scopedBySearchAndPolarity]
  );

  const hasActiveFilters = filter !== "all" || polarity !== "all" || searchTokens.length > 0;

  const resetAllFilters = React.useCallback(() => {
    setFilter("all");
    setPolarity("all");
    setSearchQuery("");
  }, []);

  const filterTabs: Array<{ id: CatalogFilter; label: string; count: number }> = [
    { id: "all", label: copy.home.filters.all, count: counts.all },
    { id: "brand", label: copy.home.filters.brand, count: counts.brand },
    { id: "movement", label: copy.home.filters.movement, count: counts.movement },
  ];

  const polarityOptions: Array<{
    id: PolarityFilter;
    label: string;
    icon?: React.ReactNode;
  }> = [
    { id: "all", label: copy.home.polarity.all },
    {
      id: "light",
      label: copy.home.polarity.light,
      icon: <Sun className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      id: "dark",
      label: copy.home.polarity.dark,
      icon: <Moon className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    },
  ];

  return (
    <div>
      <h1 className="sr-only">
        {copy.brand.fullName} — {copy.brand.slogan}
      </h1>

      {/* Compact Single-Row Filter & Instant Search Toolbar */}
      <section className="flex flex-col gap-2.5 pb-6 sm:pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label={copy.home.catalogTitle}
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-subtle)]/75 p-1"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={[
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-150 sm:px-3.5",
                    active
                      ? "bg-[var(--gallery-surface)] text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.06)] ring-1 ring-black/6"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]",
                  ].join(" ")}
                >
                  <span>{tab.label}</span>
                  <span
                    className={[
                      "font-mono text-[11px] tabular-nums",
                      active ? "text-[var(--gallery-muted)]" : "text-[var(--gallery-faint)]",
                    ].join(" ")}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label={copy.home.polarityLabel}
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-subtle)]/75 p-1"
          >
            {polarityOptions.map((opt) => {
              const active = polarity === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPolarity(opt.id)}
                  className={[
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-150 sm:px-3",
                    active
                      ? "bg-[var(--gallery-surface)] text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.06)] ring-1 ring-black/6"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]",
                  ].join(" ")}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Refined Instant Search Input */}
        <label className="group/search relative flex h-9 w-full min-w-0 items-center gap-2 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-3.5 transition-all duration-150 focus-within:border-[var(--gallery-border-strong)] focus-within:ring-2 focus-within:ring-[var(--gallery-ink)]/8 sm:w-72 lg:w-68">
          <Search
            className="h-3.5 w-3.5 shrink-0 text-[var(--gallery-faint)] transition-colors group-focus-within/search:text-[var(--gallery-ink)]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape" && searchQuery) {
                setSearchQuery("");
              }
            }}
            placeholder={copy.home.searchPlaceholder}
            aria-label={copy.home.searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-xs text-[var(--gallery-ink)] placeholder:text-[var(--gallery-faint)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {hasActiveFilters && !searchQuery && (
            <span className="shrink-0 font-mono text-[10px] text-[var(--gallery-faint)] tabular-nums">
              {visibleBrands.length}/{indexedBrands.length}
            </span>
          )}
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label={copy.home.clearSearch}
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[var(--gallery-faint)] transition-colors hover:bg-[var(--gallery-subtle)] hover:text-[var(--gallery-ink)]"
            >
              <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </label>
      </section>

      {/* Frameless Album Sleeve Cards — 3-column museum wall, whole card clickable */}
      {visibleBrands.length > 0 ? (
        <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">
          {visibleBrands.map(({ brand, catalogIndex }) => {
            const shortTag = copy.home.shortTags[brand.slug] ?? "";
            return (
              <Link
                key={brand.slug}
                to="/$lang/brands/$slug"
                params={{ lang: locale, slug: brand.slug }}
                style={{ contentVisibility: "auto", containIntrinsicSize: "auto 380px" }}
                className="group block min-w-0 rounded-[14px] focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--gallery-bg)] focus-visible:outline-none"
              >
                <BrandAlbumCover slug={brand.slug} index={catalogIndex} />

                <div className="mt-3.5 flex items-center justify-between gap-3 px-0.5">
                  <div className="flex min-w-0 items-baseline gap-2.5">
                    <span className="truncate text-[15px] font-medium tracking-tight text-[var(--gallery-ink)] transition-opacity group-hover:opacity-75">
                      {brand.name[locale]}
                    </span>
                    <span className="shrink-0 text-xs text-[var(--gallery-muted)]">{shortTag}</span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {brand.swatches.slice(0, 4).map((sw) => (
                      <span
                        key={sw.label}
                        title={`${sw.label} (${sw.hex})`}
                        style={{ backgroundColor: sw.hex }}
                        className="h-2.5 w-2.5 rounded-full border border-black/10"
                      />
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </section>
      ) : (
        <section className="flex flex-col items-center justify-center rounded-[14px] border border-dashed border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)]/70 px-6 py-16 text-center">
          <Search
            className="h-5 w-5 text-[var(--gallery-faint)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-medium text-[var(--gallery-ink)]">
            {copy.home.emptyTitle}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-4 py-1.5 text-xs font-medium text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.05)] transition-colors hover:bg-[var(--gallery-subtle)]"
          >
            {copy.home.resetFilters}
          </button>
        </section>
      )}
    </div>
  );
}
