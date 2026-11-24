import { Eye, Filter, Layers, Star } from "lucide-react";
import * as React from "react";
import {
  LcaBadge,
  LcaButton,
  LcaDialScale,
  LcaPanel,
  OptikonMark,
  type LcaTone,
} from "../primitives";

type FilmProfile = "ALL" | "MONOCHROM" | "CHROME" | "CLASSIC";

interface ContactFrame {
  id: string;
  frameNo: string;
  titleZh: string;
  titleEn: string;
  locationZh: string;
  locationEn: string;
  profile: Exclude<FilmProfile, "ALL">;
  tone: LcaTone;
  focal: string;
  aperture: string;
  shutter: string;
  iso: string;
  studyKind: "arch" | "bridge" | "stair" | "colonnade" | "courtyard" | "horizon";
}

const CONTACT_FRAMES: ContactFrame[] = [
  {
    id: "f-01",
    frameNo: "01A",
    titleZh: "韦茨拉尔晨光廊柱",
    titleEn: "Wetzlar Morning Colonnade",
    locationZh: "韦茨拉尔 · 07:14",
    locationEn: "Wetzlar · 07:14",
    profile: "MONOCHROM",
    tone: "neutral",
    focal: "50mm",
    aperture: "f/2.0",
    shutter: "1/1000s",
    iso: "ISO 125",
    studyKind: "colonnade",
  },
  {
    id: "f-02",
    frameNo: "02A",
    titleZh: "雨后石板拱桥倒影",
    titleEn: "Lahn Stone Bridge After Rain",
    locationZh: "兰河 · 08:02",
    locationEn: "Lahn River · 08:02",
    profile: "CHROME",
    tone: "info",
    focal: "35mm",
    aperture: "f/2.8",
    shutter: "1/500s",
    iso: "ISO 200",
    studyKind: "bridge",
  },
  {
    id: "f-03",
    frameNo: "03A",
    titleZh: "美术馆螺旋楼梯侧影",
    titleEn: "Gallery Spiral Stair Shadow",
    locationZh: "柏林 · 11:38",
    locationEn: "Berlin · 11:38",
    profile: "MONOCHROM",
    tone: "neutral",
    focal: "28mm",
    aperture: "f/4.0",
    shutter: "1/250s",
    iso: "ISO 400",
    studyKind: "stair",
  },
  {
    id: "f-04",
    frameNo: "04A",
    titleZh: "黄昏庭院几何光束",
    titleEn: "Courtyard Dusk Diagonal",
    locationZh: "法兰克福 · 17:45",
    locationEn: "Frankfurt · 17:45",
    profile: "CLASSIC",
    tone: "brass",
    focal: "50mm",
    aperture: "f/1.4",
    shutter: "1/2000s",
    iso: "ISO 100",
    studyKind: "courtyard",
  },
  {
    id: "f-05",
    frameNo: "05A",
    titleZh: "混凝土拱顶与天窗",
    titleEn: "Concrete Vault & Oculus",
    locationZh: "慕尼黑 · 14:20",
    locationEn: "Munich · 14:20",
    profile: "MONOCHROM",
    tone: "neutral",
    focal: "35mm",
    aperture: "f/5.6",
    shutter: "1/125s",
    iso: "ISO 800",
    studyKind: "arch",
  },
  {
    id: "f-06",
    frameNo: "06A",
    titleZh: "北海雾线与灯塔轮廓",
    titleEn: "North Sea Fog Horizon",
    locationZh: "汉堡 · 19:08",
    locationEn: "Hamburg · 19:08",
    profile: "CHROME",
    tone: "info",
    focal: "90mm",
    aperture: "f/2.0",
    shutter: "1/500s",
    iso: "ISO 400",
    studyKind: "horizon",
  },
];

function PlateVisual({
  kind,
  profile,
  large = false,
}: {
  kind: ContactFrame["studyKind"];
  profile: ContactFrame["profile"];
  large?: boolean;
}) {
  const accent =
    profile === "CLASSIC"
      ? "var(--lca-hud-brass)"
      : profile === "CHROME"
        ? "var(--lca-hud-crimson)"
        : "var(--lca-hud-ink)";

  return (
    <svg
      viewBox="0 0 240 150"
      fill="none"
      className={large ? "h-48 w-full" : "h-28 w-full"}
      style={{ backgroundColor: "var(--lca-hud)" }}
      aria-hidden="true"
    >
      <rect x="0" y="0" width="240" height="150" fill="var(--lca-hud)" />
      {kind === "colonnade" ? (
        <>
          <rect x="24" y="16" width="16" height="118" fill="var(--lca-hud-grid)" />
          <rect x="64" y="16" width="16" height="118" fill="var(--lca-hud-grid)" />
          <rect x="104" y="16" width="16" height="118" fill="var(--lca-hud-grid)" />
          <path d="M120 16 L220 134 L120 134 Z" fill="var(--lca-hud-muted)" opacity="0.28" />
          <line x1="18" y1="134" x2="222" y2="134" stroke={accent} strokeWidth="1.4" />
        </>
      ) : null}
      {kind === "bridge" ? (
        <>
          <path d="M10 92 Q 70 42, 130 92 T 230 92" stroke="var(--lca-hud-ink)" strokeWidth="2" />
          <line x1="10" y1="92" x2="230" y2="92" stroke="var(--lca-hud-muted)" strokeWidth="1.2" />
          <path
            d="M10 96 Q 70 138, 130 96 T 230 96"
            stroke="var(--lca-hud-muted)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <circle cx="188" cy="36" r="10" stroke={accent} strokeWidth="1.5" />
        </>
      ) : null}
      {kind === "stair" ? (
        <>
          <circle cx="120" cy="75" r="56" stroke="var(--lca-hud-grid)" strokeWidth="1.5" />
          <circle cx="120" cy="75" r="36" stroke="var(--lca-hud-muted)" strokeWidth="1.5" />
          <circle cx="120" cy="75" r="16" stroke={accent} strokeWidth="1.5" />
          <line x1="120" y1="19" x2="120" y2="131" stroke="var(--lca-hud-grid)" strokeWidth="1" />
          <line x1="64" y1="75" x2="176" y2="75" stroke="var(--lca-hud-grid)" strokeWidth="1" />
        </>
      ) : null}
      {kind === "courtyard" ? (
        <>
          <polygon points="0,150 95,18 240,18 240,150" fill="var(--lca-hud-grid)" />
          <polygon
            points="95,18 158,150 240,150 240,18"
            fill="var(--lca-hud-muted)"
            opacity="0.22"
          />
          <line x1="95" y1="18" x2="158" y2="150" stroke={accent} strokeWidth="1.6" />
          <rect
            x="44"
            y="64"
            width="24"
            height="44"
            stroke="var(--lca-hud-ink)"
            strokeWidth="1.2"
          />
        </>
      ) : null}
      {kind === "arch" ? (
        <>
          <path
            d="M28 140 V74 A 92 64 0 0 1 212 74 V140"
            stroke="var(--lca-hud-ink)"
            strokeWidth="1.8"
          />
          <circle cx="120" cy="54" r="18" stroke={accent} strokeWidth="1.5" />
          <line
            x1="28"
            y1="140"
            x2="212"
            y2="140"
            stroke="var(--lca-hud-muted)"
            strokeWidth="1.2"
          />
        </>
      ) : null}
      {kind === "horizon" ? (
        <>
          <line x1="0" y1="96" x2="240" y2="96" stroke="var(--lca-hud-ink)" strokeWidth="1.4" />
          <line x1="0" y1="112" x2="240" y2="112" stroke="var(--lca-hud-grid)" strokeWidth="1" />
          <rect x="166" y="42" width="10" height="54" fill="var(--lca-hud-muted)" />
          <circle cx="171" cy="36" r="4" fill={accent} />
        </>
      ) : null}
    </svg>
  );
}

export default function LeicaKameraWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [profileFilter, setProfileFilter] = React.useState<FilmProfile>("ALL");
  const [selectedId, setSelectedId] = React.useState("f-01");
  const [keepers, setKeepers] = React.useState<Record<string, boolean>>({
    "f-01": true,
    "f-04": true,
  });
  const [evComp, setEvComp] = React.useState("+0.0");

  const visibleFrames = CONTACT_FRAMES.filter(
    (f) => profileFilter === "ALL" || f.profile === profileFilter
  );
  const selectedFrame =
    visibleFrames.find((f) => f.id === selectedId) ?? visibleFrames[0] ?? CONTACT_FRAMES[0];

  const toggleKeeper = (id: string) => {
    setKeepers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const keeperCount = Object.values(keepers).filter(Boolean).length;

  return (
    <div
      style={{
        backgroundColor: "var(--lca-bg)",
        color: "var(--lca-ink)",
        fontFamily: "var(--lca-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--lca-surface)",
          borderColor: "var(--lca-hairline)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <OptikonMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="lca-engraved text-[var(--lca-ink-muted)]">
                ROLL 042 · CONTACT SHEET & DARKROOM LOUPE
              </div>
              <h1
                style={{ fontFamily: "var(--lca-font-serif)" }}
                className="truncate text-base font-medium text-[var(--lca-ink)] sm:text-lg"
              >
                {isZh
                  ? "接触印样画廊、暗房放大镜与 EXIF 台账"
                  : "Contact-Sheet Gallery, Loupe & EXIF"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LcaBadge tone="crimson" dot mono>
              {keeperCount} {isZh ? "精选印样" : "KEEPERS"}
            </LcaBadge>
            <LcaBadge tone="neutral" mono>
              60MP DNG
            </LcaBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Profile Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs text-[var(--lca-ink-muted)]">
              <Filter size={13} />
              <span>{isZh ? "色调配置" : "Film Profile"}</span>
            </span>
            {(["ALL", "MONOCHROM", "CHROME", "CLASSIC"] as FilmProfile[]).map((prof) => {
              const active = profileFilter === prof;
              return (
                <button
                  key={prof}
                  type="button"
                  onClick={() => setProfileFilter(prof)}
                  style={{
                    backgroundColor: active ? "var(--lca-primary)" : "var(--lca-surface)",
                    color: active ? "var(--lca-on-primary)" : "var(--lca-ink-secondary)",
                    borderColor: active ? "var(--lca-primary)" : "var(--lca-line)",
                    borderRadius: "var(--lca-radius-xs)",
                    fontFamily: "var(--lca-font-mono)",
                  }}
                  className="lca-ctrl lca-focus cursor-pointer border px-2.5 py-1 text-[11px] font-semibold"
                >
                  {prof}
                </button>
              );
            })}
          </div>
          <span
            style={{ fontFamily: "var(--lca-font-mono)" }}
            className="lca-tabular text-xs text-[var(--lca-ink-muted)]"
          >
            {visibleFrames.length} / {CONTACT_FRAMES.length} {isZh ? "底片格" : "FRAMES"}
          </span>
        </div>

        {/* Main Split: 6-Frame Contact Sheet + Darkroom Loupe */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <LcaPanel
            className="lg:col-span-7"
            engravedLabel="CONTACT SHEET · 35MM ROLL"
            header={
              <span className="inline-flex items-center gap-2">
                <Layers size={14} style={{ color: "var(--lca-primary-ink)" }} />
                <span>{isZh ? "底片接触印样台" : "Archival Contact Sheet"}</span>
              </span>
            }
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visibleFrames.map((frame) => {
                const isSelected = frame.id === selectedFrame.id;
                const isKeeper = Boolean(keepers[frame.id]);
                return (
                  <div
                    key={frame.id}
                    style={{
                      backgroundColor: isSelected
                        ? "var(--lca-primary-soft)"
                        : "var(--lca-recessed)",
                      borderColor: isSelected ? "var(--lca-primary-border)" : "var(--lca-hairline)",
                      borderRadius: "var(--lca-radius-sm)",
                    }}
                    className="lca-ctrl overflow-hidden border p-2"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(frame.id)}
                      className="lca-focus block w-full cursor-pointer text-left"
                    >
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
                        <span
                          style={{
                            color: isSelected ? "var(--lca-primary-ink)" : "var(--lca-ink-muted)",
                          }}
                          className="lca-tabular font-bold"
                        >
                          {frame.frameNo} · {frame.focal}
                        </span>
                        <span className="lca-tabular text-[var(--lca-ink-muted)]">
                          {frame.aperture}
                        </span>
                      </div>
                      <div
                        style={{
                          borderColor: "var(--lca-line)",
                          borderRadius: "var(--lca-radius-xs)",
                        }}
                        className="overflow-hidden border"
                      >
                        <PlateVisual kind={frame.studyKind} profile={frame.profile} />
                      </div>
                      <div className="mt-2 truncate text-xs font-semibold text-[var(--lca-ink)]">
                        {isZh ? frame.titleZh : frame.titleEn}
                      </div>
                    </button>

                    <div className="mt-2 flex items-center justify-between gap-1">
                      <span className="truncate text-[10px] text-[var(--lca-ink-muted)]">
                        {isZh ? frame.locationZh : frame.locationEn}
                      </span>
                      <button
                        type="button"
                        aria-label={isKeeper ? "Unmark keeper" : "Mark as keeper"}
                        aria-pressed={isKeeper}
                        onClick={() => toggleKeeper(frame.id)}
                        style={{
                          color: isKeeper ? "var(--lca-primary-ink)" : "var(--lca-ink-muted)",
                        }}
                        className="lca-focus cursor-pointer rounded p-0.5"
                      >
                        <Star size={13} fill={isKeeper ? "currentColor" : "none"} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </LcaPanel>

          {/* Right: Darkroom Loupe Inspector */}
          <LcaPanel
            className="lg:col-span-5"
            tier="elevated"
            engravedLabel={`DARKROOM LOUPE · FRAME ${selectedFrame.frameNo}`}
            header={
              <span className="inline-flex items-center gap-2">
                <Eye size={14} style={{ color: "var(--lca-primary-ink)" }} />
                <span>{isZh ? selectedFrame.titleZh : selectedFrame.titleEn}</span>
              </span>
            }
            extra={
              <LcaBadge tone={selectedFrame.tone} mono>
                {selectedFrame.profile}
              </LcaBadge>
            }
          >
            <div className="space-y-4">
              <div
                style={{
                  borderColor: "var(--lca-line-strong)",
                  borderRadius: "var(--lca-radius-sm)",
                }}
                className="overflow-hidden border"
              >
                <PlateVisual kind={selectedFrame.studyKind} profile={selectedFrame.profile} large />
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  { k: "FOCAL", v: selectedFrame.focal },
                  { k: "APERTURE", v: selectedFrame.aperture },
                  { k: "SHUTTER", v: selectedFrame.shutter },
                  { k: "SENSITIVITY", v: selectedFrame.iso },
                ].map((item) => (
                  <div
                    key={item.k}
                    style={{
                      backgroundColor: "var(--lca-recessed)",
                      borderColor: "var(--lca-hairline)",
                      borderRadius: "var(--lca-radius-xs)",
                    }}
                    className="border px-2.5 py-2"
                  >
                    <div className="lca-engraved text-[var(--lca-ink-muted)]">{item.k}</div>
                    <div
                      style={{ fontFamily: "var(--lca-font-mono)" }}
                      className="lca-tabular mt-1 text-xs font-bold text-[var(--lca-ink)]"
                    >
                      {item.v}
                    </div>
                  </div>
                ))}
              </div>

              <LcaDialScale
                label={isZh ? "暗房曝光微调 EV COMP" : "DARKROOM EV COMPENSATION"}
                stops={["-1.0", "-0.3", "+0.0", "+0.3", "+1.0"]}
                value={evComp}
                onChange={setEvComp}
              />

              <div className="flex flex-wrap items-center gap-2">
                <LcaButton
                  variant={keepers[selectedFrame.id] ? "primary" : "outline"}
                  size="sm"
                  onClick={() => toggleKeeper(selectedFrame.id)}
                >
                  <Star size={12} />
                  <span>
                    {keepers[selectedFrame.id]
                      ? isZh
                        ? "已标为展览精选"
                        : "Marked Keeper"
                      : isZh
                        ? "标为展览精选"
                        : "Mark Keeper"}
                  </span>
                </LcaButton>
                <LcaButton variant="secondary" size="sm" onClick={() => setEvComp("+0.0")}>
                  {isZh ? "重置曝光" : "Reset EV"}
                </LcaButton>
              </div>
            </div>
          </LcaPanel>
        </div>

        {/* Scrollable EXIF Metadata Ledger Table */}
        <LcaPanel
          engravedLabel="EXIF OPTICAL EXPOSURE LEDGER"
          header={isZh ? "整卷 EXIF 曝光与镜头元数据台账" : "Roll EXIF Exposure & Lens Ledger"}
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] border-collapse text-left text-xs">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--lca-recessed)",
                    borderColor: "var(--lca-hairline)",
                  }}
                  className="border-b"
                >
                  <th className="lca-engraved px-3 py-2 text-[var(--lca-ink-muted)]">
                    {isZh ? "格号" : "FRAME"}
                  </th>
                  <th className="lca-engraved px-3 py-2 text-[var(--lca-ink-muted)]">
                    {isZh ? "图版标题" : "PLATE"}
                  </th>
                  <th className="lca-engraved px-3 py-2 text-[var(--lca-ink-muted)]">
                    {isZh ? "焦段" : "FOCAL"}
                  </th>
                  <th className="lca-engraved px-3 py-2 text-[var(--lca-ink-muted)]">
                    {isZh ? "曝光参数" : "EXPOSURE"}
                  </th>
                  <th className="lca-engraved px-3 py-2 text-[var(--lca-ink-muted)]">
                    {isZh ? "色调" : "PROFILE"}
                  </th>
                  <th className="lca-engraved px-3 py-2 text-[var(--lca-ink-muted)]">
                    {isZh ? "状态" : "PICK"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--lca-hairline)]">
                {visibleFrames.map((f) => {
                  const isKeeper = Boolean(keepers[f.id]);
                  return (
                    <tr key={f.id}>
                      <td
                        style={{ fontFamily: "var(--lca-font-mono)" }}
                        className="lca-tabular px-3 py-2.5 font-bold text-[var(--lca-ink)]"
                      >
                        {f.frameNo}
                      </td>
                      <td className="px-3 py-2.5 font-medium text-[var(--lca-ink)]">
                        {isZh ? f.titleZh : f.titleEn}
                      </td>
                      <td
                        style={{ fontFamily: "var(--lca-font-mono)" }}
                        className="lca-tabular px-3 py-2.5 text-[var(--lca-ink-secondary)]"
                      >
                        {f.focal}
                      </td>
                      <td
                        style={{ fontFamily: "var(--lca-font-mono)" }}
                        className="lca-tabular px-3 py-2.5 whitespace-nowrap text-[var(--lca-ink-secondary)]"
                      >
                        {f.aperture} · {f.shutter} · {f.iso}
                      </td>
                      <td className="px-3 py-2.5">
                        <LcaBadge tone={f.tone} mono>
                          {f.profile}
                        </LcaBadge>
                      </td>
                      <td className="px-3 py-2.5">
                        {isKeeper ? (
                          <LcaBadge tone="crimson" dot mono>
                            KEEPER
                          </LcaBadge>
                        ) : (
                          <span className="text-[var(--lca-ink-muted)]">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </LcaPanel>
      </main>
    </div>
  );
}
