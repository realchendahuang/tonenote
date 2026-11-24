import {
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Heart,
  Image as ImageIcon,
  Newspaper,
  Play,
  Power,
  Settings,
  ShoppingBag,
  Sparkles,
  Users,
  Wifi,
} from "lucide-react";
import * as React from "react";
import {
  KiboDockMark,
  NswActionLegend,
  NswAlert,
  NswBadge,
  NswButton,
  NswGameTile,
  NswIcon,
  NswSystemIconBtn,
  NswTileArt,
  type NswTileArtId,
} from "../primitives";

interface ShelfGame {
  id: NswTileArtId;
  title: { zh: string; en: string };
  publisher: string;
  tag: string;
  accentTone: "aqua" | "crimson" | "success" | "warning";
  inserted: boolean;
  playtime: string;
  version: string;
  blurb: { zh: string; en: string };
}

const SHELF_GAMES: ShelfGame[] = [
  {
    id: "breeze-island",
    title: { zh: "微风岛物语：灯笼工坊", en: "Breeze Island: Lantern Craft" },
    publisher: "Kibō Atelier",
    tag: "COZY",
    accentTone: "aqua",
    inserted: true,
    playtime: "64h",
    version: "Ver. 2.1.0",
    blurb: {
      zh: "在海风吹拂的群岛建造纸灯笼小镇，支持 1–4 人本地同屏与在线拜访。",
      en: "Craft paper-lantern coastal villages with 1–4 player local co-op and island visits.",
    },
  },
  {
    id: "prism-kart",
    title: { zh: "棱镜卡丁车 极速版", en: "Prism Kart Turbo" },
    publisher: "Velvet Circuit",
    tag: "RACE",
    accentTone: "crimson",
    inserted: false,
    playtime: "38h",
    version: "Ver. 1.8.4",
    blurb: {
      zh: "拆下左右手柄即可双人分屏飘移，包含 36 条彩虹赛道与重力加速弯道。",
      en: "Snap off twin grips for instant 2-player split-screen drifting across 36 tracks.",
    },
  },
  {
    id: "starlight-kitchen",
    title: { zh: "星光厨房大作战", en: "Starlight Kitchen Co-op" },
    publisher: "Mochi Works",
    tag: "PARTY",
    accentTone: "warning",
    inserted: false,
    playtime: "22h",
    version: "Ver. 1.3.1",
    blurb: {
      zh: "欢乐沙发合作料理派对，与好友在漂浮列车上默契传菜拿三星。",
      en: "Joyful couch co-op cooking party aboard drifting sky trains.",
    },
  },
  {
    id: "tidepool-tactics",
    title: { zh: "潮汐战棋：珊瑚纪元", en: "Tidepool Tactics" },
    publisher: "Harbor Grid",
    tag: "SRPG",
    accentTone: "success",
    inserted: false,
    playtime: "51h",
    version: "Ver. 1.1.0",
    blurb: {
      zh: "清爽回合制海洋方格战棋，掌机触屏与方向键均可单手畅玩。",
      en: "Crisp turn-based coastal grid strategy built for touch or D-pad play.",
    },
  },
  {
    id: "acorn-rhythm",
    title: { zh: "橡果节奏大合奏 DX", en: "Acorn Rhythm DX" },
    publisher: "Pinecone Sound",
    tag: "MUSIC",
    accentTone: "aqua",
    inserted: false,
    playtime: "14h",
    version: "Ver. 1.0.5",
    blurb: {
      zh: "利用体感震动跟随森林乐团打拍子，解锁 80 首治愈原创曲目。",
      en: "Tap along with tactile rumble cues across 80 original woodland tracks.",
    },
  },
];

interface EshopDeal {
  id: NswTileArtId;
  title: { zh: string; en: string };
  discount: string;
  price: string;
  origPrice: string;
  goldPoints: string;
}

const ESHOP_DEALS: EshopDeal[] = [
  {
    id: "prism-kart",
    title: { zh: "棱镜卡丁车 赛道通行证", en: "Prism Kart Booster Pass" },
    discount: "-33%",
    price: "$19.99",
    origPrice: "$29.99",
    goldPoints: "+100 pts",
  },
  {
    id: "starlight-kitchen",
    title: { zh: "星光厨房 · 全 DLC 豪华包", en: "Starlight Kitchen Deluxe" },
    discount: "-40%",
    price: "$23.99",
    origPrice: "$39.99",
    goldPoints: "+120 pts",
  },
  {
    id: "acorn-rhythm",
    title: { zh: "橡果节奏 DX · 秋日曲包", en: "Acorn Rhythm Autumn Pack" },
    discount: "-20%",
    price: "$15.99",
    origPrice: "$19.99",
    goldPoints: "+80 pts",
  },
];

const NEWS_ITEMS = [
  {
    id: "nw1",
    artId: "breeze-island" as NswTileArtId,
    channel: { zh: "微风岛官方频道", en: "Breeze Island News" },
    headline: {
      zh: "夏日花火节活动开启：登录领取限定纸灯笼蓝图",
      en: "Summer Lantern Festival live: claim the festival blueprint",
    },
    time: { zh: "今天", en: "Today" },
  },
  {
    id: "nw2",
    artId: "prism-kart" as NswTileArtId,
    channel: { zh: "周末在线锦标赛", en: "Weekend Online Cup" },
    headline: {
      zh: "彩虹杯 200cc 极速赛周五晚 20:00 开放报名",
      en: "Rainbow Cup 200cc grand prix opens Friday at 20:00",
    },
    time: { zh: "昨天", en: "Yesterday" },
  },
];

export default function NintendoSwitchHomeLauncher({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const [activeDockId, setActiveDockId] = React.useState<string>("store");
  const [dockedMode, setDockedMode] = React.useState(false);
  const [launchedGame, setLaunchedGame] = React.useState<string | null>(null);
  const [wishlist, setWishlist] = React.useState<string[]>(["prism-kart"]);
  const [gripOrder, setGripOrder] = React.useState<"attached" | "split">("attached");

  const focusedGame = SHELF_GAMES[selectedIdx] ?? SHELF_GAMES[0];

  const moveFocus = (delta: number) => {
    setSelectedIdx((prev) => (prev + delta + SHELF_GAMES.length) % SHELF_GAMES.length);
    setLaunchedGame(null);
  };

  const handleShelfKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      moveFocus(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      moveFocus(-1);
    }
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nsw-bg)",
        color: "var(--nsw-ink)",
        fontFamily: "var(--nsw-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-5">
        {/* 1. Top HOME Status Header (Player Avatars + Joy-Con Mode + System Status) */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDockedMode((v) => !v)}
              style={{
                backgroundColor: "var(--nsw-surface)",
                borderColor: "var(--nsw-border-focus)",
                borderRadius: "var(--nsw-radius-pill)",
                boxShadow: "var(--nsw-shadow-tile)",
              }}
              className="nsw-btn-motion nsw-focus-ring flex cursor-pointer items-center gap-2 border-2 py-1 pr-3 pl-1"
            >
              <span
                style={{
                  backgroundColor: "var(--nsw-aqua)",
                  color: "var(--nsw-ink-on-aqua)",
                  borderRadius: "var(--nsw-radius-pill)",
                }}
                className="flex h-8 w-8 items-center justify-center text-[13px] font-extrabold"
              >
                M
              </span>
              <div className="text-left">
                <div className="text-[12.5px] leading-tight font-extrabold">
                  {isZh ? "美咲 · 在线" : "Misaki · Online"}
                </div>
                <div
                  style={{ color: "var(--nsw-aqua-ink)", fontFamily: "var(--nsw-font-mono)" }}
                  className="text-[10px] font-bold"
                >
                  {dockedMode
                    ? isZh
                      ? "TV 底座模式"
                      : "TV DOCKED"
                    : isZh
                      ? "掌机便携模式"
                      : "HANDHELD"}
                </div>
              </div>
            </button>

            <span
              style={{
                backgroundColor: "var(--nsw-surface)",
                borderColor: "var(--nsw-border)",
                borderRadius: "var(--nsw-radius-pill)",
                color: "var(--nsw-ink-muted)",
              }}
              className="hidden items-center gap-1.5 border px-2.5 py-1 text-[11.5px] font-bold sm:inline-flex"
            >
              <NswIcon icon={Users} size="xs" />
              {isZh ? "3 位好友在线" : "3 Friends Online"}
            </span>
          </div>

          {/* Right Clock, Joy-Con Indicator, Wi-Fi & Battery Status */}
          <div className="flex items-center gap-2.5">
            <span
              style={{
                backgroundColor: "var(--nsw-surface)",
                borderColor: "var(--nsw-border)",
                borderRadius: "var(--nsw-radius-pill)",
              }}
              className="hidden items-center gap-1.5 border px-2.5 py-1 text-[11px] font-bold md:inline-flex"
            >
              <span
                style={{ backgroundColor: "var(--nsw-brand-aqua)" }}
                className="h-2.5 w-2.5 rounded-full"
              />
              <span
                style={{ backgroundColor: "var(--nsw-brand-crimson)" }}
                className="h-2.5 w-2.5 rounded-full"
              />
              <span style={{ color: "var(--nsw-ink-secondary)" }}>
                {gripOrder === "attached"
                  ? isZh
                    ? "双轨已插合"
                    : "Grips Attached"
                  : isZh
                    ? "2P 分享模式"
                    : "2P Split"}
              </span>
            </span>
            <span
              style={{ fontFamily: "var(--nsw-font-mono)" }}
              className="nsw-tabular text-[14px] font-bold"
            >
              19:42
            </span>
            <NswIcon icon={Wifi} size="sm" />
            <span
              style={{
                backgroundColor: "var(--nsw-surface)",
                borderColor: "var(--nsw-border)",
                borderRadius: "var(--nsw-radius-pill)",
                fontFamily: "var(--nsw-font-mono)",
              }}
              className="nsw-tabular inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11.5px] font-bold"
            >
              <NswIcon icon={BatteryCharging} size="xs" />
              86%
            </span>
          </div>
        </header>

        {/* 2. Floating Focused Software Title Bar + D-Pad Stepper */}
        <div className="flex flex-wrap items-end justify-between gap-3 pt-1">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <NswBadge tone="aqua" mono>
                {focusedGame.inserted
                  ? isZh
                    ? "已插实体卡带"
                    : "GAME CARD"
                  : isZh
                    ? "数字下载版"
                    : "DIGITAL"}
              </NswBadge>
              <NswBadge tone="neutral" mono>
                {focusedGame.version}
              </NswBadge>
              <span
                style={{ color: "var(--nsw-ink-muted)", fontFamily: "var(--nsw-font-mono)" }}
                className="nsw-tabular text-[11.5px] font-bold"
              >
                {focusedGame.publisher} · {focusedGame.playtime}
              </span>
            </div>
            <h1
              style={{ color: "var(--nsw-aqua-ink)" }}
              className="text-[22px] leading-[1.15] font-extrabold tracking-[-0.02em] sm:text-[26px]"
            >
              {isZh ? focusedGame.title.zh : focusedGame.title.en}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <NswButton
              variant="surface"
              size="sm"
              aria-label={isZh ? "上一个游戏" : "Previous game"}
              onClick={() => moveFocus(-1)}
            >
              <NswIcon icon={ChevronLeft} size="sm" />
            </NswButton>
            <NswButton
              variant="surface"
              size="sm"
              aria-label={isZh ? "下一个游戏" : "Next game"}
              onClick={() => moveFocus(1)}
            >
              <NswIcon icon={ChevronRight} size="sm" />
            </NswButton>
            <NswButton
              variant="crimson"
              size="md"
              onClick={() => setLaunchedGame(isZh ? focusedGame.title.zh : focusedGame.title.en)}
            >
              <NswIcon icon={Play} size="sm" />
              {isZh ? "按下 A 启动" : "Start (A)"}
            </NswButton>
          </div>
        </div>

        {/* 3. Signature Rounded-Square Vector Game Tile Shelf w/ Pulsing Cyan Focus Ring */}
        <div
          tabIndex={0}
          role="region"
          aria-label={
            isZh ? "游戏磁贴架（支持左右方向键切换）" : "Game tile shelf (Left/Right arrow keys)"
          }
          onKeyDown={handleShelfKeyDown}
          className="nsw-focus-ring grid grid-cols-2 gap-4 rounded-[16px] p-2 sm:grid-cols-3 lg:grid-cols-5"
        >
          {SHELF_GAMES.map((game, idx) => (
            <NswGameTile
              key={game.id}
              title={isZh ? game.title.zh : game.title.en}
              tag={game.tag}
              accentTone={game.accentTone}
              artId={game.id}
              inserted={game.inserted}
              playtime={game.playtime}
              focused={idx === selectedIdx}
              onSelect={() => {
                setSelectedIdx(idx);
                setLaunchedGame(null);
              }}
            />
          ))}
        </div>

        {/* Focused Game Blurb or Launch Confirmation */}
        {launchedGame ? (
          <div className="nsw-tile-in">
            <NswAlert
              tone="success"
              title={isZh ? `正在启动《${launchedGame}》` : `Launching ${launchedGame}`}
            >
              {isZh
                ? "已检查云端存档与最新补丁，左右分体手柄就绪，祝您游玩愉快！"
                : "Cloud save backup verified and twin grips ready. Have a great play session!"}
            </NswAlert>
          </div>
        ) : (
          <div
            style={{
              backgroundColor: "var(--nsw-surface)",
              borderColor: "var(--nsw-border)",
              borderRadius: "var(--nsw-radius-tile)",
              boxShadow: "var(--nsw-shadow-tile)",
            }}
            className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
          >
            <p
              style={{ color: "var(--nsw-ink-secondary)" }}
              className="min-w-0 flex-1 text-[13px] leading-[1.55] font-semibold"
            >
              {isZh ? focusedGame.blurb.zh : focusedGame.blurb.en}
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <KiboDockMark className="h-6 w-6" />
              <span
                style={{ color: "var(--nsw-ink-muted)", fontFamily: "var(--nsw-font-mono)" }}
                className="text-[11px] font-bold"
              >
                {dockedMode ? "1080P · 60FPS" : "720P · OLED"}
              </span>
            </div>
          </div>
        )}

        {/* 4. Centered Circular HOME System Utility Dock */}
        <div className="flex flex-wrap items-center justify-center gap-5 py-1 sm:gap-7">
          <NswSystemIconBtn
            icon={Newspaper}
            label={isZh ? "游戏新闻" : "News"}
            badgeDot
            active={activeDockId === "news"}
            onClick={() => setActiveDockId("news")}
          />
          <NswSystemIconBtn
            icon={ShoppingBag}
            label={isZh ? "数字商店" : "eShop"}
            tone="crimson"
            active={activeDockId === "store"}
            onClick={() => setActiveDockId("store")}
          />
          <NswSystemIconBtn
            icon={ImageIcon}
            label={isZh ? "相册" : "Album"}
            tone="aqua"
            active={activeDockId === "album"}
            onClick={() => setActiveDockId("album")}
          />
          <NswSystemIconBtn
            icon={Gamepad2}
            label={isZh ? "手柄" : "Controllers"}
            active={activeDockId === "controllers"}
            onClick={() => setActiveDockId("controllers")}
          />
          <NswSystemIconBtn
            icon={Settings}
            label={isZh ? "系统设置" : "Settings"}
            active={activeDockId === "settings"}
            onClick={() => setActiveDockId("settings")}
          />
          <NswSystemIconBtn
            icon={Power}
            label={isZh ? "休眠模式" : "Sleep"}
            active={activeDockId === "sleep"}
            onClick={() => setActiveDockId("sleep")}
          />
        </div>

        {/* 5. Interactive Switch Dock Shelf (eShop Deals w/ #FF7A00 Price Pills, News, Album, Controllers) */}
        <section
          style={{
            backgroundColor: "var(--nsw-surface)",
            borderColor: "var(--nsw-border)",
            borderRadius: "var(--nsw-radius-tile)",
            boxShadow: "var(--nsw-shadow-tile)",
          }}
          className="nsw-tile-in overflow-hidden border"
        >
          <div
            style={{
              backgroundColor:
                activeDockId === "store"
                  ? "var(--nsw-eshop-orange)"
                  : "var(--nsw-surface-elevated)",
              color: activeDockId === "store" ? "#1f1100" : "var(--nsw-ink)",
              borderColor: "var(--nsw-divider)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
          >
            <div className="flex items-center gap-2 text-[13.5px] font-extrabold">
              <NswIcon
                icon={
                  activeDockId === "news"
                    ? Newspaper
                    : activeDockId === "album"
                      ? ImageIcon
                      : activeDockId === "controllers"
                        ? Gamepad2
                        : ShoppingBag
                }
                size="sm"
              />
              <span>
                {activeDockId === "news"
                  ? isZh
                    ? "Switch 新闻频道 · 最新推送"
                    : "Featured News Channel"
                  : activeDockId === "album"
                    ? isZh
                      ? "最近 720p 游戏截图相册"
                      : "Recent Capture Album"
                    : activeDockId === "controllers"
                      ? isZh
                        ? "手柄连接与握持方式"
                        : "Controllers & Grip Order"
                      : activeDockId === "settings" || activeDockId === "sleep"
                        ? isZh
                          ? "主机快捷状态"
                          : "Console Quick Actions"
                        : isZh
                          ? "数字商店特惠 · eShop 橙标直降"
                          : "eShop Featured Deals & Gold Points"}
              </span>
            </div>
            <span
              style={{ fontFamily: "var(--nsw-font-mono)" }}
              className="nsw-tabular text-[11px] font-bold"
            >
              {activeDockId === "store"
                ? isZh
                  ? `心愿单 ${wishlist.length} 款`
                  : `${wishlist.length} Wishlisted`
                : isZh
                  ? "点击上方圆形图标切换"
                  : "Tap dock icons to switch"}
            </span>
          </div>

          <div className="p-4">
            {activeDockId === "news" ? (
              <div className="grid gap-3 md:grid-cols-2">
                {NEWS_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: "var(--nsw-surface-inset)",
                      borderColor: "var(--nsw-border)",
                      borderRadius: "var(--nsw-radius-md)",
                    }}
                    className="flex items-center gap-3 border p-3"
                  >
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[8px]">
                      <NswTileArt artId={item.artId} />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <NswBadge tone="crimson">{item.channel[locale]}</NswBadge>
                        <span
                          style={{
                            color: "var(--nsw-ink-muted)",
                            fontFamily: "var(--nsw-font-mono)",
                          }}
                          className="text-[10.5px] font-bold"
                        >
                          {item.time[locale]}
                        </span>
                      </div>
                      <div className="line-clamp-2 text-[13px] leading-snug font-extrabold">
                        {item.headline[locale]}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : activeDockId === "controllers" ? (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    style={{ backgroundColor: "var(--nsw-brand-aqua)", color: "#051d24" }}
                    className="flex h-12 w-7 items-center justify-center rounded-l-[12px] rounded-r-[4px] font-mono text-[11px] font-black"
                  >
                    L
                  </span>
                  <span
                    style={{ backgroundColor: "var(--nsw-brand-crimson)", color: "#ffffff" }}
                    className="flex h-12 w-7 items-center justify-center rounded-l-[4px] rounded-r-[12px] font-mono text-[11px] font-black"
                  >
                    R
                  </span>
                  <div className="space-y-0.5">
                    <div className="text-[13.5px] font-extrabold">
                      {gripOrder === "attached"
                        ? isZh
                          ? "双侧 Joy-Con 握持已配对（电量 92% / 88%）"
                          : "Twin Joy-Con Paired (92% / 88% Battery)"
                        : isZh
                          ? "双人横握分享模式已就绪（1P 水蓝 · 2P 绯红）"
                          : "2-Player Sideways Share Active (1P Aqua · 2P Red)"}
                    </div>
                    <p style={{ color: "var(--nsw-ink-muted)" }} className="text-[12px]">
                      {isZh
                        ? "随时拆下左右手柄即可在桌面模式开始双人同屏对战。"
                        : "Slide off both rails anytime for instant tabletop 2-player play."}
                    </p>
                  </div>
                </div>
                <NswButton
                  variant="aqua"
                  size="sm"
                  onClick={() => setGripOrder((g) => (g === "attached" ? "split" : "attached"))}
                >
                  {gripOrder === "attached"
                    ? isZh
                      ? "切换 2P 横握"
                      : "Switch to 2P Split"
                    : isZh
                      ? "合并双轨"
                      : "Combine Rails"}
                </NswButton>
              </div>
            ) : activeDockId === "album" ? (
              <div className="grid grid-cols-3 gap-3">
                {(["breeze-island", "prism-kart", "starlight-kitchen"] as const).map((art, i) => (
                  <div
                    key={art}
                    style={{
                      borderColor: "var(--nsw-border)",
                      borderRadius: "var(--nsw-radius-md)",
                    }}
                    className="relative aspect-[16/10] overflow-hidden border"
                  >
                    <NswTileArt artId={art} />
                    <span
                      style={{
                        backgroundColor: "rgba(15, 23, 30, 0.78)",
                        color: "#ffffff",
                        fontFamily: "var(--nsw-font-mono)",
                      }}
                      className="absolute right-2 bottom-2 rounded-full px-2 py-0.5 text-[9.5px] font-bold"
                    >
                      19:{34 + i * 3}
                    </span>
                  </div>
                ))}
              </div>
            ) : activeDockId === "settings" || activeDockId === "sleep" ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <NswIcon icon={Sparkles} size="md" />
                  <span className="text-[13px] font-bold">
                    {activeDockId === "sleep"
                      ? isZh
                        ? "短按电源键即可将当前游戏挂起并进入低功耗休眠。"
                        : "Tap Power to suspend active software into instant sleep mode."
                      : isZh
                        ? "系统版本 19.0.1 · 剩余 microSD 空间 148.6 GB。"
                        : "System Ver. 19.0.1 · 148.6 GB free on microSDXC."}
                  </span>
                </div>
                <NswButton variant="crimson" size="sm" onClick={() => setActiveDockId("store")}>
                  {isZh ? "回到 eShop 特惠" : "Back to eShop"}
                </NswButton>
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-3">
                {ESHOP_DEALS.map((deal) => {
                  const saved = wishlist.includes(deal.id);
                  return (
                    <div
                      key={deal.id}
                      style={{
                        backgroundColor: "var(--nsw-surface-inset)",
                        borderColor: "var(--nsw-border)",
                        borderRadius: "var(--nsw-radius-md)",
                      }}
                      className="flex flex-col justify-between gap-3 border p-3"
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[8px]">
                          <NswTileArt artId={deal.id} />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="line-clamp-2 text-[12.5px] leading-snug font-extrabold">
                            {deal.title[locale]}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span
                              style={{
                                backgroundColor: "var(--nsw-primary)",
                                color: "var(--nsw-ink-on-primary)",
                                fontFamily: "var(--nsw-font-mono)",
                              }}
                              className="rounded-full px-1.5 py-0.5 text-[9.5px] font-extrabold"
                            >
                              {deal.discount}
                            </span>
                            <span
                              style={{
                                color: "var(--nsw-ink-muted)",
                                fontFamily: "var(--nsw-font-mono)",
                              }}
                              className="text-[10.5px] line-through"
                            >
                              {deal.origPrice}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span
                            style={{
                              backgroundColor: "var(--nsw-eshop-pill)",
                              color: "var(--nsw-ink-on-eshop)",
                              fontFamily: "var(--nsw-font-mono)",
                            }}
                            className="nsw-tabular rounded-full px-2.5 py-1 text-[11.5px] font-extrabold"
                          >
                            {deal.price}
                          </span>
                          <span
                            style={{
                              color: "var(--nsw-warning-ink)",
                              fontFamily: "var(--nsw-font-mono)",
                            }}
                            className="text-[10px] font-bold"
                          >
                            {deal.goldPoints}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(deal.id)}
                          aria-pressed={saved}
                          aria-label={isZh ? "收藏至心愿单" : "Toggle wishlist"}
                          style={{
                            backgroundColor: saved
                              ? "var(--nsw-primary-soft)"
                              : "var(--nsw-surface)",
                            color: saved ? "var(--nsw-primary-ink)" : "var(--nsw-ink-muted)",
                            borderColor: saved ? "var(--nsw-primary)" : "var(--nsw-border)",
                          }}
                          className="nsw-btn-motion nsw-focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border"
                        >
                          <NswIcon icon={Heart} size="xs" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 6. Matte Hairline Controller-Button Footer Legend */}
        <NswActionLegend
          leftNote={
            isZh ? "双轨便携模式 · 按左右键移动焦点" : "HANDHELD READY · ARROW KEYS TO NAVIGATE"
          }
          items={[
            { keyCap: "+", label: isZh ? "软件选项" : "Options" },
            { keyCap: "X", label: isZh ? "关闭软件" : "Close" },
            { keyCap: "A", label: isZh ? "启动" : "Start" },
          ]}
        />
      </div>
    </div>
  );
}
