import {
  ChevronRight,
  FileCode2,
  FileImage,
  FileText,
  Folder,
  FolderOpen,
  HardDrive,
  Music,
  RotateCcw,
  Search,
} from "lucide-react";
import * as React from "react";
import {
  AeroBadge,
  AeroButton,
  AeroIcon,
  AeroInput,
  AeroProgressBar,
  AeroWindow,
  type AeroLocale,
} from "../primitives";

type LibraryKey = "all" | "documents" | "pictures" | "music" | "packages";

interface LibraryItem {
  id: string;
  name: string;
  library: Exclude<LibraryKey, "all">;
  kind: { zh: string; en: string };
  size: string;
  modified: string;
  author: string;
  tags: string[];
  notes: { zh: string; en: string };
}

const ITEMS: LibraryItem[] = [
  {
    id: "dwm-spec",
    name: "Aero_Glass_Refraction_Spec.docx",
    library: "documents",
    kind: { zh: "设计规范", en: "Design Spec" },
    size: "1.42 MB",
    modified: "2009-10-22 09:40",
    author: "Lin Xi",
    tags: ["DWM", "Glass"],
    notes: {
      zh: "详述 7px 窗体玻璃外框、1px 纯白内棱线与斜向反光层的双极光学配方。",
      en: "Optical specification for 7px translucent window rims, 1px white inner edges, and diagonal glint bands.",
    },
  },
  {
    id: "aurora-wp",
    name: "Sky_Aurora_1920x1080.png",
    library: "pictures",
    kind: { zh: "极光壁纸", en: "Aurora Wallpaper" },
    size: "4.18 MB",
    modified: "2009-10-21 18:12",
    author: "Prism Visual",
    tags: ["Wallpaper", "1080p"],
    notes: {
      zh: "面向宽屏 LCD 校准的净室晴空极光丝带壁纸，适配浅色与午夜石墨双模式。",
      en: "Clean-room widescreen aurora ribbon wallpaper calibrated for both Sky and Midnight Slate glass chrome.",
    },
  },
  {
    id: "superbar-theme",
    name: "PrismGlass_MidnightSlate.theme",
    library: "packages",
    kind: { zh: "主题归档", en: "Theme Archive" },
    size: "860 KB",
    modified: "2009-10-22 10:55",
    author: "Shell Lab",
    tags: ["Dark", "Slate"],
    notes: {
      zh: "深色午夜石墨玻璃主题包，包含红宝石关闭键发光曲线与熏黑任务栏色阶。",
      en: "Midnight Slate glass skin pack containing ruby caption bloom values and smoked Superbar luminance stops.",
    },
  },
  {
    id: "glass-chime",
    name: "PrismGlass_Logon_Chime.flac",
    library: "music",
    kind: { zh: "无损音效", en: "FLAC Audio" },
    size: "6.40 MB",
    modified: "2009-10-19 14:22",
    author: "Acoustic Desk",
    tags: ["Audio", "24-bit"],
    notes: {
      zh: "清澈玻璃竖琴与弦乐泛音交织的开机提示音，呼应透明晶体的轻盈质感。",
      en: "Crystalline glass harp and soft string harmonic startup chime matching the refractive desktop mood.",
    },
  },
  {
    id: "uac-policy",
    name: "Elevation_Dialog_Guidelines.pdf",
    library: "documents",
    kind: { zh: "安全文档", en: "Security PDF" },
    size: "540 KB",
    modified: "2009-10-20 11:08",
    author: "Trust Team",
    tags: ["UAC", "WCAG"],
    notes: {
      zh: "定义提权验证弹窗的盾牌标识、错误提示边界与高对比度键盘聚焦规范。",
      en: "Defines shield iconography, accessible error states, and keyboard focus rings for elevation dialogs.",
    },
  },
  {
    id: "gadget-kit",
    name: "Sidebar_Gadget_Manifest.json",
    library: "packages",
    kind: { zh: "小工具清单", en: "Gadget Manifest" },
    size: "32 KB",
    modified: "2009-10-22 08:15",
    author: "Shell Lab",
    tags: ["Gadgets", "JSON"],
    notes: {
      zh: "描述 CPU 表盘、气象片与便签小工具的半透明玻璃边框和刷新周期。",
      en: "Declares refresh cadence and frosted glass chrome dimensions for CPU, Weather, and Sticky Note gadgets.",
    },
  },
];

function getItemIcon(lib: LibraryItem["library"]) {
  if (lib === "pictures") return FileImage;
  if (lib === "music") return Music;
  if (lib === "packages") return FileCode2;
  return FileText;
}

export default function Win7AeroGlassWorkspace({ locale = "zh" }: { locale?: AeroLocale }) {
  const isZh = locale === "zh";
  const [library, setLibrary] = React.useState<LibraryKey>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(ITEMS[0].id);

  const filtered = ITEMS.filter((item) => {
    const matchLib = library === "all" || item.library === library;
    const q = query.trim().toLowerCase();
    const matchQ =
      q.length === 0 ||
      item.name.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q));
    return matchLib && matchQ;
  });

  const selected = filtered.find((i) => i.id === selectedId) ?? filtered[0] ?? null;

  const NAV_ITEMS: { key: LibraryKey; label: string; count: number }[] = [
    { key: "all", label: isZh ? "全部库文件" : "All Libraries", count: ITEMS.length },
    {
      key: "documents",
      label: isZh ? "文档" : "Documents",
      count: ITEMS.filter((i) => i.library === "documents").length,
    },
    {
      key: "pictures",
      label: isZh ? "图片" : "Pictures",
      count: ITEMS.filter((i) => i.library === "pictures").length,
    },
    {
      key: "music",
      label: isZh ? "音乐" : "Music",
      count: ITEMS.filter((i) => i.library === "music").length,
    },
    {
      key: "packages",
      label: isZh ? "系统主题包" : "Theme Packs",
      count: ITEMS.filter((i) => i.library === "packages").length,
    },
  ];

  return (
    <div className="w7a-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8">
        <AeroWindow
          title={
            isZh
              ? "凌镜库资源管理器 — Libraries\\PrismGlass"
              : "Aero Libraries Explorer — Libraries\\PrismGlass"
          }
          commandBar={
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <AeroButton
                  size="sm"
                  onClick={() => {
                    setLibrary("all");
                    setQuery("");
                  }}
                >
                  <AeroIcon icon={FolderOpen} size="xs" />
                  <span>{isZh ? "组织" : "Organize"}</span>
                </AeroButton>
                <AeroButton size="sm" onClick={() => setLibrary("packages")}>
                  <span>{isZh ? "仅看主题包" : "Theme Packs"}</span>
                </AeroButton>
              </div>
              <div className="flex min-w-0 items-center gap-2">
                <div className="relative w-48 sm:w-60">
                  <AeroInput
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={isZh ? "搜索库文件或标签..." : "Search Libraries..."}
                    aria-label={isZh ? "搜索库文件" : "Search Libraries"}
                    className="h-8 pr-7 text-xs"
                  />
                  <AeroIcon
                    icon={Search}
                    size="xs"
                    className="pointer-events-none absolute top-2 right-2 text-[var(--w7a-ink-muted)]"
                  />
                </div>
              </div>
            </div>
          }
          statusLeft={
            isZh
              ? `${filtered.length} 个项目 · 库索引状态：已同步`
              : `${filtered.length} items · Library index synchronized`
          }
          statusRight="C:\\Users\\LinXi\\Libraries"
        >
          {/* Breadcrumb Address Bar */}
          <div
            style={{
              borderColor: "var(--w7a-rule)",
              backgroundColor: "var(--w7a-bg-surface)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2 text-xs"
          >
            <div
              style={{
                borderColor: "var(--w7a-rule-strong)",
                backgroundColor: "var(--w7a-bg-client)",
              }}
              className="flex min-w-0 flex-1 items-center gap-1.5 rounded-[3px] border px-2.5 py-1 text-[var(--w7a-ink)]"
            >
              <AeroIcon icon={HardDrive} size="xs" className="text-[var(--w7a-accent-text)]" />
              <span className="font-medium">{isZh ? "库" : "Libraries"}</span>
              <AeroIcon icon={ChevronRight} size="xs" className="text-[var(--w7a-ink-muted)]" />
              <span className="truncate font-semibold text-[var(--w7a-accent-text)]">
                {NAV_ITEMS.find((n) => n.key === library)?.label}
              </span>
            </div>
            <AeroBadge tone="accent">
              {isZh ? "本地磁盘 C: 68% 可用" : "Local Disk C: 68% Free"}
            </AeroBadge>
          </div>

          {/* Two-Column Libraries Tree + Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Navigation Pane */}
            <aside
              style={{
                borderColor: "var(--w7a-rule)",
                backgroundColor: "var(--w7a-bg-surface)",
              }}
              className="min-w-0 space-y-4 border-b p-3 lg:col-span-3 lg:border-r lg:border-b-0"
            >
              <div>
                <div className="mb-2 px-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--w7a-ink-muted)]">
                  {isZh ? "凌镜库导航" : "Libraries"}
                </div>
                <div className="space-y-1">
                  {NAV_ITEMS.map((nav) => {
                    const active = library === nav.key;
                    return (
                      <button
                        key={nav.key}
                        type="button"
                        onClick={() => setLibrary(nav.key)}
                        style={{
                          backgroundColor: active ? "var(--w7a-accent-soft)" : "transparent",
                          borderColor: active ? "var(--w7a-accent)" : "transparent",
                          color: active ? "var(--w7a-accent-text)" : "var(--w7a-ink-secondary)",
                        }}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-[3px] border px-2.5 py-1.5 text-left text-xs font-medium hover:bg-[var(--w7a-accent-soft)] focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <AeroIcon icon={active ? FolderOpen : Folder} size="xs" />
                          <span className="truncate">{nav.label}</span>
                        </span>
                        <span className="w7a-mono text-[10px]">{nav.count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  borderColor: "var(--w7a-rule)",
                  backgroundColor: "var(--w7a-bg-client)",
                }}
                className="rounded-[4px] border p-3"
              >
                <AeroProgressBar value={68} label={isZh ? "本地卷 C: 空间" : "Local Volume C:"} />
                <div className="w7a-mono mt-1.5 text-[10.5px] text-[var(--w7a-ink-muted)]">
                  170.4 GB / 250.0 GB
                </div>
              </div>
            </aside>

            {/* Right File Table & Empty State */}
            <div className="min-w-0 lg:col-span-9">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                  <AeroIcon icon={Search} size="lg" className="text-[var(--w7a-ink-muted)]" />
                  <div className="text-sm font-bold text-[var(--w7a-ink)]">
                    {isZh ? "当前库中未匹配到文件" : "No items match your search"}
                  </div>
                  <p className="max-w-sm text-xs text-[var(--w7a-ink-muted)]">
                    {isZh
                      ? "请清除关键词或切回全部库视图以恢复文件列表。"
                      : "Clear the search filter or return to All Libraries to view every item."}
                  </p>
                  <AeroButton
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setLibrary("all");
                      setQuery("");
                    }}
                  >
                    <AeroIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置筛选条件" : "Reset Filters"}</span>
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
                        <th className="px-3 py-2">{isZh ? "名称" : "Name"}</th>
                        <th className="px-3 py-2">{isZh ? "类型" : "Type"}</th>
                        <th className="px-3 py-2">{isZh ? "修改日期" : "Date modified"}</th>
                        <th className="px-3 py-2 text-right">{isZh ? "大小" : "Size"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => {
                        const isSel = selected?.id === item.id;
                        const RowIcon = getItemIcon(item.library);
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
                              </div>
                            </td>
                            <td className="px-3 py-2.5 text-[var(--w7a-ink-secondary)]">
                              {isZh ? item.kind.zh : item.kind.en}
                            </td>
                            <td className="w7a-mono px-3 py-2.5 text-[11px] text-[var(--w7a-ink-muted)]">
                              {item.modified}
                            </td>
                            <td className="w7a-mono px-3 py-2.5 text-right text-[11px] font-medium text-[var(--w7a-ink-secondary)]">
                              {item.size}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Classic Bottom Details Pane */}
              {selected ? (
                <div
                  style={{
                    borderColor: "var(--w7a-rule)",
                    backgroundColor: "var(--w7a-bg-surface)",
                  }}
                  className="grid grid-cols-1 gap-3 border-t p-4 sm:grid-cols-12"
                >
                  <div className="min-w-0 sm:col-span-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[var(--w7a-ink)]">
                        {selected.name}
                      </span>
                      {selected.tags.map((t) => (
                        <AeroBadge key={t} tone="neutral">
                          {t}
                        </AeroBadge>
                      ))}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--w7a-ink-secondary)]">
                      {isZh ? selected.notes.zh : selected.notes.en}
                    </p>
                  </div>
                  <div className="w7a-mono min-w-0 space-y-1 text-[11px] text-[var(--w7a-ink-muted)] sm:col-span-4 sm:text-right">
                    <div>
                      {isZh ? "作者: " : "Author: "}
                      <span className="font-semibold text-[var(--w7a-ink)]">{selected.author}</span>
                    </div>
                    <div>
                      {isZh ? "大小: " : "Size: "}
                      <span className="font-semibold text-[var(--w7a-ink)]">{selected.size}</span>
                    </div>
                    <div>{selected.modified}</div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </AeroWindow>
      </div>
    </div>
  );
}
