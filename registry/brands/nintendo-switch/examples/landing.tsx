import {
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Image as ImageIcon,
  Newspaper,
  Play,
  Power,
  Settings,
  ShoppingBag,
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
} from "../primitives";

interface ShelfGame {
  id: string;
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

export default function NintendoSwitchHomeLauncher({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const [activeDockId, setActiveDockId] = React.useState<string>("store");
  const [dockedMode, setDockedMode] = React.useState(false);
  const [launchedGame, setLaunchedGame] = React.useState<string | null>(null);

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
        {/* 1. Top HOME Status Header (Player Avatars + System Status) */}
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

          {/* Right Clock, Wi-Fi & Battery Status */}
          <div className="flex items-center gap-3">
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

        {/* 3. Signature Rounded-Square Game Tile Shelf w/ Pulsing Aqua Focus Ring */}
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

        {/* Focused Game Summary Banner or Launch Toast */}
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
        <div className="flex flex-wrap items-center justify-center gap-5 py-2 sm:gap-7">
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

        {/* 5. Matte Hairline Controller-Button Footer Legend */}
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
