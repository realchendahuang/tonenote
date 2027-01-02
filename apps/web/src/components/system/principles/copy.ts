import type { TonePrincipleId } from "@tonenote/core";

export interface PrincipleEssayCopy {
  readonly zhThesis: string;
  readonly enThesis: string;
  readonly zhBody: string;
  readonly enBody: string;
  readonly deepDiveSlug?: string;
}

export const PRINCIPLE_ESSAY_COPY: Record<TonePrincipleId, PrincipleEssayCopy> = {
  "occams-razor": {
    zhThesis: "拿掉后不影响理解和操作的，就不必放上去。",
    enThesis: "If removing an element leaves comprehension and action intact, leave it out.",
    zhBody:
      "标题前的图标框、凑数的「推荐」标签、把状态再复读一遍的底栏，都会分散注意力。把它们删掉，重点一眼就清楚。",
    enBody:
      "Boxed title icons, filler badges, and footer rows that repeat the same status all drain attention. Strip them away and what matters becomes obvious at a glance.",
  },
  "separation-of-concerns": {
    zhThesis: "一页只专心做好一件事，别让无关的事来打扰。",
    enThesis: "Let each page do one job well without unrelated noise.",
    zhBody:
      "查今天去哪玩时，上面压着租车促销，底下又挂着房费账单，脑子就得在几件事之间来回跳。行程归行程、住宿归住宿、开销归开销，分开摆清楚，用着才省心。",
    enBody:
      "Checking today's stops while a rental-car promo sits above and hotel bills sit below forces constant mental switching. Keep itinerary, lodging, and spending in separate views.",
    deepDiveSlug: "layout",
  },
  "progressive-disclosure": {
    zhThesis: "常用的摆在手边，不常用的收起来，系统能自己猜的就别吵人。",
    enThesis: "Keep daily choices handy, fold rare ones away, and stay quiet about defaults.",
    zhBody:
      "一进设置就横着一条「已自动切换东京时间」，下面还摊开保险单号、离线缓存一堆少用的项，想改个常用选项都费劲。常用的放外面，偶尔要填的点开再说。",
    enBody:
      "A banner announcing that Tokyo time was detected—followed by insurance IDs and cache knobs—gets in the way of a simple preference. Keep frequent controls up front and tuck rare details away.",
    deepDiveSlug: "settings",
  },
  "space-and-material": {
    zhThesis: "靠留白和对齐分清层次，纸面保持实底，液态玻璃只留给真正浮起的导航与浮层。",
    enThesis:
      "Group with space and alignment; keep paper surfaces opaque and reserve Liquid Glass for floating chrome and overlays.",
    zhBody:
      "外框套灰框再套描边小卡，页面一下就被线条切碎了。去掉多余套框，靠留白和细线分开就行；卡片、表格和输入框保持实心纸底，只有真正浮在内容之上的导航栏、弹窗、气泡与胶囊才使用统一液态玻璃。",
    enBody:
      "Nested bordered boxes chop a screen into noisy frames. Drop the extra chrome, keep cards, tables, and fields cleanly opaque paper, and reserve unified Liquid Glass strictly for floating bars, overlays, and glass pills.",
    deepDiveSlug: "materials",
  },
  "single-focus-restraint": {
    zhThesis: "一块区域只突出一个主按钮，颜色留给真正要紧的地方。",
    enThesis: "Spotlight one primary button per section and save color for what truly matters.",
    zhBody:
      "九成纸面保持素净，黑白灰稳住文字和线条，一点颜色只留给最该点的按钮和真正的提醒。别把三个按钮全涂成一样重，不然谁都不知道先点哪个。",
    enBody:
      "Keep ninety percent of the view calm paper, nine percent neutral ink, and reserve color for one primary action or real alert—never three equally loud buttons fighting for the same click.",
    deepDiveSlug: "color",
  },
  "intuition-first": {
    zhThesis: "能靠设计和图标一眼点到的，就别用文字解释。",
    enThesis: "If layout or an icon lets people click on instinct, leave the explanation out.",
    zhBody:
      "好设计靠人的直觉，不需要附说明书。能用位置、样子和通用图标直接看懂的，就别再补一句说明；真要靠文字教用户怎么用，说明设计本身还没到位。",
    enBody:
      "Good controls work on instinct without a manual. Let placement, shape, and familiar icons do the talking; save words for concepts people cannot guess or actions with real risk.",
    deepDiveSlug: "icons",
  },
  "recognition-and-clarity": {
    zhThesis: "把选项直接摆出来让人选，按钮写清点下去会干嘛。",
    enThesis: "Put real choices in plain sight and name every button after what it does.",
    zhBody:
      "别让人靠记性去背代号，把可选的路线直接摆在眼前。也别在标题上头挂「01 · 路线配置」这类假大空眉标、底下再垫一句废话解释，按钮直接写「选定电车路线」。",
    enBody:
      "Show actual routes to pick instead of asking for memorized codes. Cut numbered eyebrows and filler subtitles, and label buttons with the exact action—like 'Use train route'.",
    deepDiveSlug: "writing",
  },
  "consistency-and-conventions": {
    zhThesis: "大家用顺手的快捷键照着用，站内按钮的位置和说法别前后打架。",
    enThesis:
      "Stick to familiar shortcuts and keep button order and wording consistent everywhere.",
    zhBody:
      "⌘K 搜景点、Esc 关弹窗这些顺手习惯直接沿用。自己产品里固定「左取消、右确认」，把随时能加回来的「移出今日」和找不回来的「彻底删除」分清楚，学一次就能通用全站。",
    enBody:
      "Honor habits everyone already knows—⌘K to search, Esc to close. Keep Cancel on the left and the main action on the right, and separate reversible 'Remove' from permanent 'Delete'.",
    deepDiveSlug: "keyboards",
  },
  "responsive-feedback": {
    zhThesis: "点下去立刻有回响，位置稳住不乱跳，别让人怀疑是不是卡住了。",
    enThesis:
      "Acknowledge every tap right away and keep controls steady so people never wonder if it froze.",
    zhBody:
      "设个「提醒我」，点下去却半天没动静，人就会以为没点上而忍不住连点。立刻给个加载态、按钮锁宽不抖、展开干脆不挤跑按钮，用起来才踏实。",
    enBody:
      "Tap 'Remind me' and get dead silence for a second, and anyone taps again thinking it broke. Show progress immediately, lock button width, and keep toggles snappy and anchored in place.",
    deepDiveSlug: "motion",
  },
  "forgiving-recovery": {
    zhThesis: "能反悔的事直接办完再给「撤销」，真找不回来的才弹窗提醒。",
    enThesis:
      "Let reversible actions happen right away with Undo; save dialogs for permanent loss.",
    zhBody:
      "下午下雨不想逛「哲学之道」了，顺手划掉这种随时能加回来的小事，别弹窗拦着盘问，直接划掉递个「撤销」就好。只有清空整趟行程这种大事，才弹窗把后果讲清楚。",
    enBody:
      "Crossing off a rainy-day stop is easy to undo, so do it immediately and offer Undo instead of nagging. Reserve confirmation dialogs for permanent loss with clear consequences.",
    deepDiveSlug: "modality",
  },
  "accessible-by-default": {
    zhThesis: "鼠标、键盘、手机单手点和中文输入法，都得一样顺手。",
    enThesis: "Mouse, keyboard, one-handed mobile taps, and CJK IME should all feel effortless.",
    zhBody:
      "白天强光和夜里深色都要看得清，键盘按 Tab 焦点框不丢，手机按钮至少留足 44px，中文输入法回车选词时别把拼音直接发出。",
    enBody:
      "Keep text legible in daylight and dark mode, show clear keyboard focus rings, give mobile taps at least 44px, and guard CJK IME Enter with isComposing so raw pinyin never submits early.",
    deepDiveSlug: "accessibility",
  },
};

export function padTwo(n: number): string {
  return String(n).padStart(2, "0");
}
