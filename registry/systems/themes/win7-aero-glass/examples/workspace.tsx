import {
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Disc,
  FileArchive,
  FileImage,
  FileSpreadsheet,
  FileText,
  Film,
  Folder,
  FolderOpen,
  FolderPlus,
  HardDrive,
  Library,
  Music,
  RotateCcw,
  Search,
  Share2,
  Star,
  X,
} from "lucide-react";
import * as React from "react";
import {
  AeroAuroraBackdrop,
  AeroBadge,
  AeroButton,
  AeroIcon,
  AeroProgressBar,
  AeroWindow,
  type AeroLocale,
} from "../primitives";

type LocationKey = "favorites" | "pictures" | "documents" | "music" | "videos" | "disk-c";
type SortField = "name" | "modified" | "sizeKb";

interface ExplorerFile {
  id: string;
  name: string;
  location: Exclude<LocationKey, "favorites">;
  favorite?: boolean;
  kind: { zh: string; en: string };
  sizeLabel: string;
  sizeKb: number;
  modified: string;
  author: string;
  specLabel: { zh: string; en: string };
  specValue: string;
  tags: string[];
  rating: number;
  thumbKind: "photo" | "audio" | "doc" | "sheet" | "video" | "installer" | "folder";
  shared?: boolean;
}

const INITIAL_FILES: ExplorerFile[] = [
  {
    id: "lake-sunset",
    name: "IMG_0428_Lake_Sunset.jpg",
    location: "pictures",
    favorite: true,
    kind: { zh: "JPEG 图像", en: "JPEG Image" },
    sizeLabel: "3.84 MB",
    sizeKb: 3932,
    modified: "2009-08-19 19:24",
    author: "Lin Xi",
    specLabel: { zh: "分辨率", en: "Dimensions" },
    specValue: "3888 × 2592 · EOS 450D",
    tags: ["Summer 2009", "Lake"],
    rating: 5,
    thumbKind: "photo",
  },
  {
    id: "kyoto-autumn",
    name: "Kyoto_Temple_Morning.jpg",
    location: "pictures",
    favorite: true,
    kind: { zh: "JPEG 图像", en: "JPEG Image" },
    sizeLabel: "4.12 MB",
    sizeKb: 4219,
    modified: "2009-08-14 08:42",
    author: "Lin Xi",
    specLabel: { zh: "分辨率", en: "Dimensions" },
    specValue: "4272 × 2848 · f/4.0",
    tags: ["Summer 2009", "Travel"],
    rating: 4,
    thumbKind: "photo",
  },
  {
    id: "rainier-camp",
    name: "Mt_Rainier_Campfire.jpg",
    location: "pictures",
    kind: { zh: "JPEG 图像", en: "JPEG Image" },
    sizeLabel: "2.95 MB",
    sizeKb: 3021,
    modified: "2009-08-03 21:11",
    author: "Maya Chen",
    specLabel: { zh: "分辨率", en: "Dimensions" },
    specValue: "3456 × 2304 · ISO 400",
    tags: ["Summer 2009", "Camping"],
    rating: 4,
    thumbKind: "photo",
  },
  {
    id: "budget-q3",
    name: "Q3_Household_Budget_2009.xlsx",
    location: "documents",
    favorite: true,
    kind: { zh: "电子表格", en: "Spreadsheet" },
    sizeLabel: "184 KB",
    sizeKb: 184,
    modified: "2009-10-18 20:05",
    author: "Lin Xi",
    specLabel: { zh: "工作表", en: "Sheets" },
    specValue: "3 Tabs · Monthly Ledger",
    tags: ["Finance", "2009"],
    rating: 4,
    thumbKind: "sheet",
  },
  {
    id: "lease-draft",
    name: "Apartment_Lease_Renewal.docx",
    location: "documents",
    kind: { zh: "Word 文档", en: "Document" },
    sizeLabel: "92 KB",
    sizeKb: 92,
    modified: "2009-10-11 14:36",
    author: "Westside Realty",
    specLabel: { zh: "页数", en: "Pages" },
    specValue: "6 Pages · 1,840 words",
    tags: ["Housing", "Signed"],
    rating: 3,
    thumbKind: "doc",
  },
  {
    id: "midnight-drive",
    name: "02_Midnight_Drive_Acoustic.mp3",
    location: "music",
    favorite: true,
    kind: { zh: "MP3 音频", en: "MP3 Audio" },
    sizeLabel: "5.60 MB",
    sizeKb: 5734,
    modified: "2009-09-27 22:18",
    author: "Harbor Acoustic Trio",
    specLabel: { zh: "比特率", en: "Bit rate" },
    specValue: "320 kbps · 04:08",
    tags: ["Acoustic", "Night"],
    rating: 5,
    thumbKind: "audio",
  },
  {
    id: "rain-porch",
    name: "05_Rain_On_The_Porch.mp3",
    location: "music",
    kind: { zh: "MP3 音频", en: "MP3 Audio" },
    sizeLabel: "4.92 MB",
    sizeKb: 5038,
    modified: "2009-09-21 17:44",
    author: "Claire & The Pines",
    specLabel: { zh: "比特率", en: "Bit rate" },
    specValue: "256 kbps · 03:45",
    tags: ["Indie", "Calm"],
    rating: 4,
    thumbKind: "audio",
  },
  {
    id: "skatepark-clip",
    name: "Harbor_Skatepark_720p.wmv",
    location: "videos",
    kind: { zh: "Windows 媒体视频", en: "WMV Video" },
    sizeLabel: "84.2 MB",
    sizeKb: 86220,
    modified: "2009-09-06 16:30",
    author: "Sam Park",
    specLabel: { zh: "帧速率", en: "Frame rate" },
    specValue: "1280 × 720 · 30 fps · 01:54",
    tags: ["Camcorder", "HD"],
    rating: 4,
    thumbKind: "video",
  },
  {
    id: "codec-installer",
    name: "Prism_Codec_Suite_7.2_Setup.exe",
    location: "disk-c",
    kind: { zh: "应用程序安装包", en: "Application Installer" },
    sizeLabel: "18.6 MB",
    sizeKb: 19046,
    modified: "2009-10-20 10:12",
    author: "Northstar Multimedia",
    specLabel: { zh: "数字签名", en: "Signature" },
    specValue: "Verified · Build 7.2.410",
    tags: ["Installer", "Media"],
    rating: 5,
    thumbKind: "installer",
  },
];

function getFileIcon(kind: ExplorerFile["thumbKind"]) {
  if (kind === "photo") return FileImage;
  if (kind === "audio") return Music;
  if (kind === "sheet") return FileSpreadsheet;
  if (kind === "video") return Film;
  if (kind === "installer") return FileArchive;
  if (kind === "folder") return Folder;
  return FileText;
}

function FileThumbnailPreview({ kind }: { kind: ExplorerFile["thumbKind"] }) {
  if (kind === "photo") {
    return (
      <svg
        viewBox="0 0 88 64"
        className="h-15 w-20 shrink-0 rounded-[3px] border border-[var(--w7a-rule-strong)] shadow-xs"
      >
        <defs>
          <linearGradient id="w7a-th-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b6cb8" />
            <stop offset="55%" stopColor="#6ac0f2" />
            <stop offset="100%" stopColor="#ffd79e" />
          </linearGradient>
        </defs>
        <rect width="88" height="64" fill="url(#w7a-th-sky)" />
        <circle cx="64" cy="22" r="9" fill="#fff4cf" opacity="0.92" />
        <path d="M0 44 L24 28 L46 42 L68 30 L88 44 L88 64 L0 64 Z" fill="#1b4d78" />
        <rect x="0" y="47" width="88" height="17" fill="#133a5e" opacity="0.88" />
        <line x1="48" y1="53" x2="76" y2="53" stroke="#ffd79e" strokeWidth="2" opacity="0.65" />
      </svg>
    );
  }
  if (kind === "audio") {
    return (
      <svg
        viewBox="0 0 88 64"
        className="h-15 w-20 shrink-0 rounded-[3px] border border-[var(--w7a-rule-strong)] shadow-xs"
      >
        <rect width="88" height="64" fill="#102a46" />
        <circle cx="44" cy="32" r="22" fill="#2376c2" stroke="#9ad8ff" strokeWidth="2" />
        <circle cx="44" cy="32" r="14" fill="#0d447a" />
        <circle cx="44" cy="32" r="5" fill="#e6f5ff" />
        <path
          d="M26 24 C34 14, 54 14, 62 24"
          stroke="#ffffff"
          strokeWidth="2"
          opacity="0.55"
          fill="none"
        />
      </svg>
    );
  }
  if (kind === "video") {
    return (
      <svg
        viewBox="0 0 88 64"
        className="h-15 w-20 shrink-0 rounded-[3px] border border-[var(--w7a-rule-strong)] shadow-xs"
      >
        <rect width="88" height="64" fill="#13253a" />
        <rect x="10" y="8" width="68" height="48" rx="2" fill="#205080" />
        <polygon points="38,22 38,42 56,32" fill="#e8f6ff" />
        {[12, 24, 36, 48, 60, 72].map((x) => (
          <rect key={x} x={x} y="3" width="5" height="3" fill="#8cbbe4" />
        ))}
      </svg>
    );
  }
  if (kind === "folder") {
    return (
      <div
        style={{
          backgroundColor: "var(--w7a-amber-soft)",
          borderColor: "var(--w7a-amber)",
          color: "var(--w7a-amber-text)",
        }}
        className="flex h-15 w-20 shrink-0 items-center justify-center rounded-[3px] border"
      >
        <AeroIcon icon={FolderOpen} size="lg" />
      </div>
    );
  }
  return (
    <div
      style={{
        backgroundColor: "var(--w7a-accent-soft)",
        borderColor: "var(--w7a-rule-strong)",
        color: "var(--w7a-accent-text)",
      }}
      className="flex h-15 w-20 shrink-0 items-center justify-center rounded-[3px] border"
    >
      <AeroIcon icon={getFileIcon(kind)} size="lg" />
    </div>
  );
}

export default function Win7AeroGlassWorkspace({ locale = "zh" }: { locale?: AeroLocale }) {
  const isZh = locale === "zh";
  const [files, setFiles] = React.useState<ExplorerFile[]>(INITIAL_FILES);
  const [history, setHistory] = React.useState<LocationKey[]>(["pictures"]);
  const [historyIdx, setHistoryIdx] = React.useState(0);
  const [includeAll, setIncludeAll] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortField>("name");
  const [sortAsc, setSortAsc] = React.useState(true);
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_FILES[0].id);
  const [burnQueue, setBurnQueue] = React.useState<string[]>([]);
  const [commandNote, setCommandNote] = React.useState<string | null>(null);
  const [folderCounter, setFolderCounter] = React.useState(1);

  const location = history[historyIdx];

  function navigateTo(next: LocationKey) {
    setIncludeAll(false);
    if (next === location) return;
    const trimmed = history.slice(0, historyIdx + 1);
    setHistory([...trimmed, next]);
    setHistoryIdx(trimmed.length);
  }

  function goBack() {
    if (historyIdx > 0) {
      setHistoryIdx((idx) => idx - 1);
      setIncludeAll(false);
    }
  }

  function goForward() {
    if (historyIdx < history.length - 1) {
      setHistoryIdx((idx) => idx + 1);
      setIncludeAll(false);
    }
  }

  const LOCATION_META: Record<
    LocationKey,
    { label: string; crumbParent: string; crumbSub?: string }
  > = {
    favorites: {
      label: isZh ? "收藏夹" : "Favorites",
      crumbParent: isZh ? "收藏夹" : "Favorites",
      crumbSub: isZh ? "常用项目" : "Pinned Items",
    },
    pictures: {
      label: isZh ? "图片" : "Pictures",
      crumbParent: isZh ? "库" : "Libraries",
      crumbSub: isZh ? "Summer 2009" : "Summer 2009",
    },
    documents: {
      label: isZh ? "文档" : "Documents",
      crumbParent: isZh ? "库" : "Libraries",
      crumbSub: isZh ? "个人文档" : "My Documents",
    },
    music: {
      label: isZh ? "音乐" : "Music",
      crumbParent: isZh ? "库" : "Libraries",
      crumbSub: isZh ? "民谣与原声" : "Acoustic & Indie",
    },
    videos: {
      label: isZh ? "视频" : "Videos",
      crumbParent: isZh ? "库" : "Libraries",
      crumbSub: isZh ? "摄像机短片" : "Camcorder Clips",
    },
    "disk-c": {
      label: isZh ? "本地磁盘 (C:)" : "Local Disk (C:)",
      crumbParent: isZh ? "计算机" : "Computer",
      crumbSub: isZh ? "下载与安装" : "Downloads",
    },
  };

  const filtered = files
    .filter((item) => {
      const matchLoc = includeAll
        ? true
        : location === "favorites"
          ? Boolean(item.favorite)
          : item.location === location;
      const q = query.trim().toLowerCase();
      const matchQ =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchLoc && matchQ;
    })
    .slice()
    .sort((a, b) => {
      let cmp = 0;
      if (sortBy === "name") cmp = a.name.localeCompare(b.name);
      else if (sortBy === "modified") cmp = a.modified.localeCompare(b.modified);
      else cmp = a.sizeKb - b.sizeKb;
      return sortAsc ? cmp : -cmp;
    });

  const selected = filtered.find((i) => i.id === selectedId) ?? filtered[0] ?? null;

  function toggleSort(field: SortField) {
    if (sortBy === field) {
      setSortAsc((v) => !v);
    } else {
      setSortBy(field);
      setSortAsc(true);
    }
  }

  function handleCreateFolder() {
    const targetLoc: Exclude<LocationKey, "favorites"> =
      location === "favorites" ? "pictures" : location;
    const newId = `folder-${folderCounter}`;
    const folderName = isZh ? `新建文件夹 (${folderCounter})` : `New Folder (${folderCounter})`;
    const created: ExplorerFile = {
      id: newId,
      name: folderName,
      location: targetLoc,
      kind: { zh: "文件夹", en: "File folder" },
      sizeLabel: "—",
      sizeKb: 0,
      modified: "2009-10-22 11:07",
      author: "Lin Xi",
      specLabel: { zh: "包含项", en: "Contains" },
      specValue: isZh ? "0 个文件" : "0 items",
      tags: ["New"],
      rating: 0,
      thumbKind: "folder",
    };
    setFiles((prev) => [created, ...prev]);
    setFolderCounter((c) => c + 1);
    setSelectedId(newId);
    setCommandNote(isZh ? `已创建文件夹 “${folderName}”。` : `Created "${folderName}".`);
  }

  function handleShareSelected() {
    if (!selected) return;
    setFiles((prev) => prev.map((f) => (f.id === selected.id ? { ...f, shared: !f.shared } : f)));
    setCommandNote(
      selected.shared
        ? isZh
          ? `已取消 ${selected.name} 的家庭组共享。`
          : `Stopped HomeGroup sharing for ${selected.name}.`
        : isZh
          ? `已将 ${selected.name} 共享至家庭组 (只读)。`
          : `Shared ${selected.name} with HomeGroup (Read).`
    );
  }

  function handleToggleBurn() {
    if (!selected) return;
    const exists = burnQueue.includes(selected.id);
    const next = exists
      ? burnQueue.filter((id) => id !== selected.id)
      : [...burnQueue, selected.id];
    setBurnQueue(next);
    setCommandNote(
      exists
        ? isZh
          ? `已从 DVD-R 刻录队列移出 ${selected.name}。`
          : `Removed ${selected.name} from DVD-R burn queue.`
        : isZh
          ? `已添加至 DVD-R 刻录队列（共 ${next.length} 项）。`
          : `Queued for DVD-R burn (${next.length} item${next.length > 1 ? "s" : ""}).`
    );
  }

  function handleRate(stars: number) {
    if (!selected) return;
    setFiles((prev) => prev.map((f) => (f.id === selected.id ? { ...f, rating: stars } : f)));
  }

  const TREE_GROUPS: {
    heading: string;
    items: { key: LocationKey; label: string; icon: typeof Folder; count: number }[];
  }[] = [
    {
      heading: isZh ? "收藏夹" : "Favorites",
      items: [
        {
          key: "favorites",
          label: isZh ? "常用收藏" : "Quick Favorites",
          icon: Star,
          count: files.filter((f) => f.favorite).length,
        },
      ],
    },
    {
      heading: isZh ? "库" : "Libraries",
      items: [
        {
          key: "documents",
          label: isZh ? "文档" : "Documents",
          icon: FileText,
          count: files.filter((f) => f.location === "documents").length,
        },
        {
          key: "music",
          label: isZh ? "音乐" : "Music",
          icon: Music,
          count: files.filter((f) => f.location === "music").length,
        },
        {
          key: "pictures",
          label: isZh ? "图片" : "Pictures",
          icon: FileImage,
          count: files.filter((f) => f.location === "pictures").length,
        },
        {
          key: "videos",
          label: isZh ? "视频" : "Videos",
          icon: Film,
          count: files.filter((f) => f.location === "videos").length,
        },
      ],
    },
    {
      heading: isZh ? "计算机" : "Computer",
      items: [
        {
          key: "disk-c",
          label: isZh ? "本地磁盘 (C:)" : "Local Disk (C:)",
          icon: HardDrive,
          count: files.filter((f) => f.location === "disk-c").length,
        },
      ],
    },
  ];

  const locMeta = LOCATION_META[location];

  return (
    <div className="w7a-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-3 py-4 sm:px-6 sm:py-6">
        <div
          style={{ borderColor: "var(--w7a-glass-border)" }}
          className="relative overflow-hidden rounded-[8px] border p-3 shadow-xl sm:p-5"
        >
          <div className="absolute inset-0">
            <AeroAuroraBackdrop />
          </div>

          <div className="relative z-10">
            <AeroWindow
              title={
                includeAll
                  ? isZh
                    ? "库 — 全部索引文件"
                    : "Libraries — All Indexed Files"
                  : isZh
                    ? `${locMeta.label} — 资源管理器`
                    : `${locMeta.label} — Libraries Explorer`
              }
              icon={<AeroIcon icon={Library} size="sm" className="text-[var(--w7a-accent-text)]" />}
              onMinimize={() =>
                setCommandNote(isZh ? "已折叠状态提示。" : "Cleared explorer notice.")
              }
              onMaximize={() => setIncludeAll((v) => !v)}
              onClose={() => {
                setQuery("");
                setIncludeAll(false);
                navigateTo("pictures");
              }}
              headerExtras={
                /* Authentic Win7 Glass Back/Forward Orbs + Translucent Breadcrumb Address Bar + Instant Search */
                <div className="flex flex-wrap items-center gap-2 px-0.5">
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      disabled={historyIdx === 0}
                      onClick={goBack}
                      aria-label={isZh ? "后退" : "Back"}
                      style={{
                        backgroundImage:
                          historyIdx > 0
                            ? "radial-gradient(circle at 35% 28%, #9be4ff 0%, #1c7fd8 56%, #0c488a 100%)"
                            : "linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(176,204,230,0.5) 100%)",
                        borderColor: "var(--w7a-cap-border)",
                      }}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border text-white shadow-xs transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)] disabled:cursor-not-allowed disabled:text-[var(--w7a-ink-muted)] disabled:opacity-60"
                    >
                      <AeroIcon icon={ArrowLeft} size="xs" />
                    </button>
                    <button
                      type="button"
                      disabled={historyIdx >= history.length - 1}
                      onClick={goForward}
                      aria-label={isZh ? "前进" : "Forward"}
                      style={{
                        backgroundImage:
                          historyIdx < history.length - 1
                            ? "radial-gradient(circle at 35% 28%, #9be4ff 0%, #1c7fd8 56%, #0c488a 100%)"
                            : "linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(176,204,230,0.5) 100%)",
                        borderColor: "var(--w7a-cap-border)",
                      }}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border text-white shadow-xs transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)] disabled:cursor-not-allowed disabled:text-[var(--w7a-ink-muted)] disabled:opacity-60"
                    >
                      <AeroIcon icon={ArrowRight} size="xs" />
                    </button>
                  </div>

                  {/* Translucent Breadcrumb Address Bar */}
                  <div
                    style={{
                      borderColor: "var(--w7a-rule-strong)",
                      backgroundColor: "var(--w7a-bg-client)",
                    }}
                    className="flex h-7.5 min-w-[200px] flex-1 items-center gap-1 overflow-hidden rounded-[3px] border px-2 text-xs shadow-[inset_0_1px_2px_rgba(10,30,54,0.1)]"
                  >
                    <AeroIcon
                      icon={FolderOpen}
                      size="xs"
                      className="text-[var(--w7a-accent-text)]"
                    />
                    <button
                      type="button"
                      onClick={() => setIncludeAll(true)}
                      className="cursor-pointer rounded-[2px] px-1 py-0.5 font-medium text-[var(--w7a-ink)] hover:bg-[var(--w7a-accent-soft)]"
                    >
                      {locMeta.crumbParent}
                    </button>
                    <AeroIcon
                      icon={ChevronRight}
                      size="xs"
                      className="text-[var(--w7a-ink-muted)]"
                    />
                    <button
                      type="button"
                      onClick={() => setIncludeAll(false)}
                      className="cursor-pointer truncate rounded-[2px] px-1 py-0.5 font-medium text-[var(--w7a-ink)] hover:bg-[var(--w7a-accent-soft)]"
                    >
                      {includeAll ? (isZh ? "全部库" : "All Libraries") : locMeta.label}
                    </button>
                    {!includeAll && locMeta.crumbSub ? (
                      <>
                        <AeroIcon
                          icon={ChevronRight}
                          size="xs"
                          className="text-[var(--w7a-ink-muted)]"
                        />
                        <span className="truncate font-semibold text-[var(--w7a-accent-text)]">
                          {locMeta.crumbSub}
                        </span>
                      </>
                    ) : null}
                  </div>

                  {/* Instant Search Input */}
                  <div className="relative w-full sm:w-56">
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={isZh ? `搜索 ${locMeta.label}...` : `Search ${locMeta.label}...`}
                      aria-label={isZh ? "搜索库文件" : "Search libraries"}
                      style={{
                        borderColor: "var(--w7a-rule-strong)",
                        backgroundColor: "var(--w7a-bg-client)",
                        color: "var(--w7a-ink)",
                      }}
                      className="h-7.5 w-full rounded-[3px] border pr-7 pl-2.5 text-xs placeholder:text-[var(--w7a-ink-muted)] focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                    />
                    {query ? (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        aria-label={isZh ? "清空搜索" : "Clear search"}
                        className="absolute top-1.5 right-2 cursor-pointer text-[var(--w7a-ink-muted)] hover:text-[var(--w7a-ink)]"
                      >
                        <AeroIcon icon={X} size="xs" />
                      </button>
                    ) : (
                      <AeroIcon
                        icon={Search}
                        size="xs"
                        className="pointer-events-none absolute top-2 right-2 text-[var(--w7a-ink-muted)]"
                      />
                    )}
                  </div>
                </div>
              }
              commandBar={
                /* Authentic Metallic Explorer Command Bar */
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <AeroButton
                      size="sm"
                      onClick={() => {
                        const order: SortField[] = ["name", "modified", "sizeKb"];
                        const next = order[(order.indexOf(sortBy) + 1) % order.length];
                        setSortBy(next);
                        setCommandNote(
                          isZh
                            ? `已按 ${next === "name" ? "名称" : next === "modified" ? "修改日期" : "大小"} 排序。`
                            : `Sorted by ${next === "name" ? "Name" : next === "modified" ? "Date modified" : "Size"}.`
                        );
                      }}
                    >
                      <AeroIcon icon={ArrowDownUp} size="xs" />
                      <span>{isZh ? "组织 ▾" : "Organize ▾"}</span>
                    </AeroButton>
                    <AeroButton
                      size="sm"
                      variant={includeAll ? "primary" : "default"}
                      onClick={() => {
                        setIncludeAll((v) => !v);
                        setCommandNote(
                          !includeAll
                            ? isZh
                              ? "已汇总显示全部库目录。"
                              : "Showing items included across all libraries."
                            : isZh
                              ? `已返回 ${locMeta.label}。`
                              : `Returned to ${locMeta.label}.`
                        );
                      }}
                    >
                      <AeroIcon icon={Library} size="xs" />
                      <span>{isZh ? "包含到库中" : "Include in library"}</span>
                    </AeroButton>
                    <AeroButton size="sm" onClick={handleShareSelected} disabled={!selected}>
                      <AeroIcon icon={Share2} size="xs" />
                      <span>{isZh ? "共享" : "Share with"}</span>
                    </AeroButton>
                    <AeroButton size="sm" onClick={handleToggleBurn} disabled={!selected}>
                      <AeroIcon icon={Disc} size="xs" />
                      <span>
                        {isZh ? "刻录" : "Burn"}
                        {burnQueue.length > 0 ? ` (${burnQueue.length})` : ""}
                      </span>
                    </AeroButton>
                    <AeroButton size="sm" onClick={handleCreateFolder}>
                      <AeroIcon icon={FolderPlus} size="xs" />
                      <span>{isZh ? "新建文件夹" : "New folder"}</span>
                    </AeroButton>
                  </div>

                  {commandNote ? (
                    <span className="truncate text-[11px] font-medium text-[var(--w7a-accent-text)]">
                      {commandNote}
                    </span>
                  ) : null}
                </div>
              }
              statusLeft={
                isZh
                  ? `${filtered.length} 个项目${selected ? ` · 已选定 ${selected.name}` : ""}`
                  : `${filtered.length} items${selected ? ` · Selected ${selected.name}` : ""}`
              }
              statusRight={
                burnQueue.length > 0
                  ? isZh
                    ? `DVD-R 队列: ${burnQueue.length}`
                    : `DVD-R Queue: ${burnQueue.length}`
                  : "C:\\Users\\LinXi"
              }
            >
              {/* Two-Column Libraries Tree + Sortable File Table */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Navigation Tree */}
                <aside
                  style={{
                    borderColor: "var(--w7a-rule)",
                    backgroundColor: "var(--w7a-bg-surface)",
                  }}
                  className="min-w-0 space-y-4 border-b p-3 lg:col-span-3 lg:border-r lg:border-b-0"
                >
                  {TREE_GROUPS.map((group) => (
                    <div key={group.heading}>
                      <div className="mb-1.5 px-2 text-[11px] font-bold tracking-[0.05em] text-[var(--w7a-ink-muted)] uppercase">
                        {group.heading}
                      </div>
                      <div className="space-y-0.5">
                        {group.items.map((nav) => {
                          const active = !includeAll && location === nav.key;
                          return (
                            <button
                              key={nav.key}
                              type="button"
                              onClick={() => navigateTo(nav.key)}
                              style={{
                                backgroundColor: active ? "var(--w7a-accent-soft)" : "transparent",
                                borderColor: active ? "var(--w7a-accent)" : "transparent",
                                color: active
                                  ? "var(--w7a-accent-text)"
                                  : "var(--w7a-ink-secondary)",
                              }}
                              className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-[3px] border px-2.5 py-1.5 text-left text-xs font-medium hover:bg-[var(--w7a-accent-soft)] focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                            >
                              <span className="flex min-w-0 items-center gap-2">
                                <AeroIcon icon={nav.icon} size="xs" />
                                <span className="truncate">{nav.label}</span>
                              </span>
                              <span className="w7a-mono text-[10px]">{nav.count}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  <div
                    style={{
                      borderColor: "var(--w7a-rule)",
                      backgroundColor: "var(--w7a-bg-client)",
                    }}
                    className="rounded-[4px] border p-3"
                  >
                    <AeroProgressBar
                      value={53}
                      label={isZh ? "本地磁盘 (C:)" : "Local Disk (C:)"}
                    />
                    <div className="w7a-mono mt-1.5 text-[10.5px] text-[var(--w7a-ink-muted)]">
                      118 GB free / 250 GB
                    </div>
                  </div>
                </aside>

                {/* Right File Table & Empty State + Details Pane */}
                <div className="flex min-w-0 flex-col justify-between lg:col-span-9">
                  {filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
                      <AeroIcon icon={Search} size="lg" className="text-[var(--w7a-ink-muted)]" />
                      <div className="text-sm font-bold text-[var(--w7a-ink)]">
                        {isZh ? "当前文件夹中未找到匹配文件" : "No items match your search"}
                      </div>
                      <p className="max-w-sm text-xs text-[var(--w7a-ink-muted)]">
                        {isZh
                          ? "请清除关键词或切换到全部库视图以浏览文件。"
                          : "Clear your search filter or show all libraries to browse every file."}
                      </p>
                      <AeroButton
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          setQuery("");
                          setIncludeAll(true);
                        }}
                      >
                        <AeroIcon icon={RotateCcw} size="xs" />
                        <span>{isZh ? "重置筛选" : "Reset Filters"}</span>
                      </AeroButton>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                        <thead>
                          <tr
                            style={{
                              borderColor: "var(--w7a-rule)",
                              backgroundColor: "var(--w7a-bg-surface)",
                            }}
                            className="border-b text-[11px] font-semibold text-[var(--w7a-ink-muted)]"
                          >
                            <th className="px-3 py-2">
                              <button
                                type="button"
                                onClick={() => toggleSort("name")}
                                className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--w7a-ink)]"
                              >
                                <span>{isZh ? "名称" : "Name"}</span>
                                {sortBy === "name" ? <span>{sortAsc ? "▴" : "▾"}</span> : null}
                              </button>
                            </th>
                            <th className="px-3 py-2">
                              <button
                                type="button"
                                onClick={() => toggleSort("modified")}
                                className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--w7a-ink)]"
                              >
                                <span>{isZh ? "修改日期" : "Date modified"}</span>
                                {sortBy === "modified" ? <span>{sortAsc ? "▴" : "▾"}</span> : null}
                              </button>
                            </th>
                            <th className="px-3 py-2">{isZh ? "类型" : "Type"}</th>
                            <th className="px-3 py-2 text-right">
                              <button
                                type="button"
                                onClick={() => toggleSort("sizeKb")}
                                className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--w7a-ink)]"
                              >
                                <span>{isZh ? "大小" : "Size"}</span>
                                {sortBy === "sizeKb" ? <span>{sortAsc ? "▴" : "▾"}</span> : null}
                              </button>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filtered.map((item) => {
                            const isSel = selected?.id === item.id;
                            const RowIcon = getFileIcon(item.thumbKind);
                            const queuedBurn = burnQueue.includes(item.id);
                            return (
                              <tr
                                key={item.id}
                                onClick={() => setSelectedId(item.id)}
                                style={{
                                  borderColor: "var(--w7a-rule)",
                                  backgroundColor: isSel ? "var(--w7a-accent-soft)" : "transparent",
                                }}
                                className="cursor-pointer border-b transition-colors hover:bg-[var(--w7a-accent-soft)]"
                              >
                                <td className="px-3 py-2.5 font-medium text-[var(--w7a-ink)]">
                                  <div className="flex items-center gap-2">
                                    <AeroIcon
                                      icon={RowIcon}
                                      size="xs"
                                      className="text-[var(--w7a-accent-text)]"
                                    />
                                    <span className="truncate">{item.name}</span>
                                    {item.shared ? (
                                      <AeroBadge tone="emerald">
                                        {isZh ? "已共享" : "Shared"}
                                      </AeroBadge>
                                    ) : null}
                                    {queuedBurn ? <AeroBadge tone="amber">DVD-R</AeroBadge> : null}
                                  </div>
                                </td>
                                <td className="w7a-mono px-3 py-2.5 text-[11px] text-[var(--w7a-ink-muted)]">
                                  {item.modified}
                                </td>
                                <td className="px-3 py-2.5 text-[var(--w7a-ink-secondary)]">
                                  {isZh ? item.kind.zh : item.kind.en}
                                </td>
                                <td className="w7a-mono px-3 py-2.5 text-right text-[11px] font-medium text-[var(--w7a-ink-secondary)]">
                                  {item.sizeLabel}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Classic Bottom Glass Details Pane with Thumbnail, Star Rating & Metadata */}
                  {selected ? (
                    <div
                      style={{
                        borderColor: "var(--w7a-rule)",
                        backgroundColor: "var(--w7a-bg-surface)",
                      }}
                      className="flex flex-wrap items-center gap-4 border-t p-4"
                    >
                      <FileThumbnailPreview kind={selected.thumbKind} />

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="truncate text-sm font-bold text-[var(--w7a-ink)]">
                            {selected.name}
                          </span>
                          {selected.tags.map((t) => (
                            <AeroBadge key={t} tone="neutral">
                              {t}
                            </AeroBadge>
                          ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--w7a-ink-secondary)]">
                          <span>{isZh ? selected.kind.zh : selected.kind.en}</span>
                          <span
                            className="flex items-center gap-0.5"
                            aria-label={isZh ? "评分" : "Rating"}
                          >
                            {[1, 2, 3, 4, 5].map((starVal) => (
                              <button
                                key={starVal}
                                type="button"
                                onClick={() => handleRate(starVal)}
                                aria-label={`${starVal} / 5`}
                                className="cursor-pointer p-0.5 text-[var(--w7a-amber-text)] hover:scale-110 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                              >
                                <Star
                                  size={13}
                                  strokeWidth={1.75}
                                  fill={starVal <= selected.rating ? "currentColor" : "none"}
                                />
                              </button>
                            ))}
                          </span>
                        </div>
                      </div>

                      <div className="w7a-mono grid grid-cols-2 gap-x-5 gap-y-1 text-[11px] text-[var(--w7a-ink-muted)]">
                        <div>
                          {isZh ? selected.specLabel.zh : selected.specLabel.en}:{" "}
                          <span className="font-semibold text-[var(--w7a-ink)]">
                            {selected.specValue}
                          </span>
                        </div>
                        <div>
                          {isZh ? "作者: " : "Author: "}
                          <span className="font-semibold text-[var(--w7a-ink)]">
                            {selected.author}
                          </span>
                        </div>
                        <div>
                          {isZh ? "大小: " : "Size: "}
                          <span className="font-semibold text-[var(--w7a-ink)]">
                            {selected.sizeLabel}
                          </span>
                        </div>
                        <div>
                          {isZh ? "修改: " : "Modified: "}
                          <span className="font-semibold text-[var(--w7a-ink)]">
                            {selected.modified}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </AeroWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
