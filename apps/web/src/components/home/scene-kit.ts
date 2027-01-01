import { useToneMediaQuery } from "@registry/systems/brands/tone/modules/runtime";
import type { Locale } from "@tonenote/core";
import { useMotionValueEvent, useSpring } from "motion/react";
import * as React from "react";

export interface HomeSceneProps {
  locale: Locale;
  beat?: number;
  direction?: 1 | -1;
}

export const SILKY_EASE = [0.22, 1, 0.36, 1] as const;

export function useKineticNumber(
  initial: number,
  disabled: boolean,
  springConfig: { stiffness?: number; damping?: number; mass?: number } = {
    stiffness: 150,
    damping: 24,
    mass: 0.95,
  }
): {
  target: number;
  animated: number;
  setSmooth: (next: number) => void;
  setImmediate: (next: number) => void;
} {
  const spring = useSpring(initial, springConfig);
  const [target, setTarget] = React.useState(initial);
  const [rendered, setRendered] = React.useState(initial);

  useMotionValueEvent(spring, "change", (latest) => {
    if (!disabled) {
      setRendered(latest);
    }
  });

  React.useEffect(() => {
    if (disabled) {
      spring.jump(target);
      setRendered(target);
    }
  }, [disabled, spring, target]);

  const setSmooth = React.useCallback(
    (next: number) => {
      setTarget(next);
      if (disabled) {
        spring.jump(next);
        setRendered(next);
      } else {
        spring.set(next);
      }
    },
    [disabled, spring]
  );

  const setImmediate = React.useCallback(
    (next: number) => {
      setTarget(next);
      spring.jump(next);
      setRendered(next);
    },
    [spring]
  );

  return {
    target,
    animated: disabled ? target : rendered,
    setSmooth,
    setImmediate,
  };
}

export function useIsCompactViewport(maxWidthPx = 639): boolean {
  return useToneMediaQuery(`(max-width: ${maxWidthPx}px)`);
}

export interface SceneCatalogEntry {
  readonly id: string;
  readonly act: 1 | 2 | 3 | 4 | 5;
  readonly beats: number;
  readonly systemTopic: string;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly labelJa: string;
  readonly captionZh: string;
  readonly captionEn: string;
  readonly captionJa: string;
  readonly captionLeadZh: string;
  readonly captionTailZh: string;
  readonly captionLeadEn: string;
  readonly captionTailEn: string;
  readonly captionLeadJa: string;
  readonly captionTailJa: string;
}

export const SCENE_CATALOG = [
  // Act 1 — Foundations & Optics
  {
    id: "geometry",
    act: 1,
    beats: 2,
    systemTopic: "shape",
    labelZh: "第 1 景 · 圆角几何",
    labelEn: "Scene 1 · Geometry",
    labelJa: "シーン 1 · 連続曲率と角丸",
    captionZh: "直线自然融进曲线，里外每一层弧度都彼此呼应。",
    captionEn: "Lines melt into curves—nested corners stay effortlessly in sync.",
    captionJa: "直線がなめらかに曲線へ溶け込み、入れ子の角丸がすべて響き合います。",
    captionLeadZh: "直线自然融进曲线，",
    captionTailZh: "里外每一层弧度都彼此呼应。",
    captionLeadEn: "Lines melt into curves—",
    captionTailEn: "nested corners stay effortlessly in sync.",
    captionLeadJa: "直線がなめらかに曲線へ溶け込み、",
    captionTailJa: "入れ子の角丸がすべて響き合います。",
  },
  {
    id: "color",
    act: 1,
    beats: 3,
    systemTopic: "color",
    labelZh: "第 2 景 · 色彩配比",
    labelEn: "Scene 2 · Color",
    labelJa: "シーン 2 · 90/9/1 色彩設計",
    captionZh: "九成留白，一分点睛，无论怎么换色都清晰不刺眼。",
    captionEn: "Mostly quiet canvas, a touch of accent—always crisp in any tint.",
    captionJa: "静かな余白を九割、彩りをひとさじ。どの色相でも澄んだ視認性を保ちます。",
    captionLeadZh: "九成留白，一分点睛，",
    captionTailZh: "无论怎么换色都清晰不刺眼。",
    captionLeadEn: "Mostly quiet canvas, a touch of accent—",
    captionTailEn: "always crisp in any tint.",
    captionLeadJa: "静かな余白を九割、彩りをひとさじ。",
    captionTailJa: "どの色相でも澄んだ視認性を保ちます。",
  },
  {
    id: "typography",
    act: 1,
    beats: 2,
    systemTopic: "typography",
    labelZh: "第 3 景 · 双语字形",
    labelEn: "Scene 3 · Typography",
    labelJa: "シーン 3 · 多言語タイポグラフィ",
    captionZh: "笔画轻重有度，字距随形舒展，中英混排一样从容。",
    captionEn: "Weight shifts, spacing breathes—Chinese and Latin in one calm rhythm.",
    captionJa: "太さに抑揚を、字間に呼吸を。多言語混植でも穏やかなリズムを刻みます。",
    captionLeadZh: "笔画轻重有度，字距随形舒展，",
    captionTailZh: "中英混排一样从容。",
    captionLeadEn: "Weight shifts, spacing breathes—",
    captionTailEn: "Chinese and Latin in one calm rhythm.",
    captionLeadJa: "太さに抑揚を、字間に呼吸を。",
    captionTailJa: "多言語混植でも穏やかなリズムを刻みます。",
  },
  {
    id: "material",
    act: 1,
    beats: 3,
    systemTopic: "materials",
    labelZh: "第 4 景 · 浮层玻璃",
    labelEn: "Scene 4 · Overlay Glass",
    labelJa: "シーン 4 · オーバーレイガラス",
    captionZh: "透出背后的光影层次，却绝不模糊眼前要读的字。",
    captionEn: "Lets the backdrop softly breathe through, never clouding a word.",
    captionJa: "背面の光と奥行きをほのかに通しつつ、目の前の文字は決して曇らせません。",
    captionLeadZh: "透出背后的光影层次，",
    captionTailZh: "却绝不模糊眼前要读的字。",
    captionLeadEn: "Lets the backdrop softly breathe through,",
    captionTailEn: "never clouding a word.",
    captionLeadJa: "背面の光と奥行きをほのかに通しつつ、",
    captionTailJa: "目の前の文字は決して曇らせません。",
  },
  {
    id: "elevation",
    act: 1,
    beats: 2,
    systemTopic: "shape",
    labelZh: "第 5 景 · 层次回弹",
    labelEn: "Scene 5 · Elevation & Springs",
    labelJa: "シーン 5 · 階層とスプリング物理",
    captionZh: "光影分出远近，自然回弹赋予界面真实的重量。",
    captionEn: "Subtle light builds depth; natural spring gives every motion real weight.",
    captionJa: "微かな光影が奥行きを生み、自然なバネが操作に確かな手応えを与えます。",
    captionLeadZh: "光影分出远近，",
    captionTailZh: "自然回弹赋予界面真实的重量。",
    captionLeadEn: "Subtle light builds depth;",
    captionTailEn: "natural spring gives every motion real weight.",
    captionLeadJa: "微かな光影が奥行きを生み、",
    captionTailJa: "自然なバネが操作に確かな手応えを与えます。",
  },
  {
    id: "dark-density",
    act: 1,
    beats: 3,
    systemTopic: "color",
    labelZh: "第 6 景 · 深色与密度",
    labelEn: "Scene 6 · Dark Optics & Density",
    labelJa: "シーン 6 · ダーク光学と情報密度",
    captionZh: "深浅模式同样舒服，紧凑或宽松，一键切换。",
    captionEn: "Easy on the eyes in light or dark—tight or airy in one tap.",
    captionJa: "ライトでもダークでも目にやさしく、コンパクトにもゆったりにも自在に切替。",
    captionLeadZh: "深浅模式同样舒服，",
    captionTailZh: "紧凑或宽松，一键切换。",
    captionLeadEn: "Easy on the eyes in light or dark—",
    captionTailEn: "tight or airy in one tap.",
    captionLeadJa: "ライトでもダークでも目にやさしく、",
    captionTailJa: "コンパクトにもゆったりにも自在に切替。",
  },
  // Act 2 — Craft, Icons & Inputs
  {
    id: "icons",
    act: 2,
    beats: 2,
    systemTopic: "icons",
    labelZh: "第 7 景 · 动态图标",
    labelEn: "Scene 7 · Animated Icons",
    labelJa: "シーン 7 · マイクロモーションアイコン",
    captionZh: "不抢戏的小符号，只在被你点亮的一刻轻轻动起来。",
    captionEn: "Quiet at rest, alive at a tap—every icon answers with a tiny gesture.",
    captionJa: "静止時は静かに佇み、触れた瞬間だけささやかな所作で応えます。",
    captionLeadZh: "不抢戏的小符号，",
    captionTailZh: "只在被你点亮的一刻轻轻动起来。",
    captionLeadEn: "Quiet at rest, alive at a tap—",
    captionTailEn: "every icon answers with a tiny gesture.",
    captionLeadJa: "静止時は静かに佇み、",
    captionTailJa: "触れた瞬間だけささやかな所作で応えます。",
  },
  {
    id: "instruments",
    act: 2,
    beats: 2,
    systemTopic: "touch-gestures",
    labelZh: "第 8 景 · 旋钮滚轮",
    labelEn: "Scene 8 · Precision Instruments",
    labelJa: "シーン 8 · 精密ダイヤルとホイール",
    captionZh: "把旋钮与拨轮的精密手感带进屏幕，一转一拨全凭直觉。",
    captionEn: "The feel of real dials and wheels, translated straight to your fingertips.",
    captionJa: "実物のダイヤルやホイールの精緻な感触を、そのまま指先へ届けます。",
    captionLeadZh: "把旋钮与拨轮的精密手感带进屏幕，",
    captionTailZh: "一转一拨全凭直觉。",
    captionLeadEn: "The feel of real dials and wheels,",
    captionTailEn: "translated straight to your fingertips.",
    captionLeadJa: "実物のダイヤルやホイールの精緻な感触を、",
    captionTailJa: "そのまま指先へ届けます。",
  },
  {
    id: "tactile",
    act: 2,
    beats: 2,
    systemTopic: "touch-gestures",
    labelZh: "第 9 景 · 触觉确认",
    labelEn: "Scene 9 · Tactile Confirmation",
    labelJa: "シーン 9 · タクタイル確認",
    captionZh: "重要决定滑过才算数，每次拨动都清脆笃定。",
    captionEn: "Important actions ask for a deliberate slide—crisp, tactile, never accidental.",
    captionJa: "大切な判断は確かなスライドで。誤操作を防ぎ、心地よい区切りを生みます。",
    captionLeadZh: "重要决定滑过才算数，",
    captionTailZh: "每次拨动都清脆笃定。",
    captionLeadEn: "Important actions ask for a deliberate slide—",
    captionTailEn: "crisp, tactile, never accidental.",
    captionLeadJa: "大切な判断は確かなスライドで。",
    captionTailJa: "誤操作を防ぎ、心地よい区切りを生みます。",
  },
  {
    id: "keypad",
    act: 2,
    beats: 2,
    systemTopic: "entering-data",
    labelZh: "第 10 景 · 密码键盘",
    labelEn: "Scene 10 · Keypad & PIN",
    labelJa: "シーン 10 · テンキーと PIN 保護",
    captionZh: "手感利落如实体按键，随时打乱键位，守住每一串秘密。",
    captionEn: "Keys that press like hardware, shuffling on cue to keep passcodes private.",
    captionJa: "物理キーのようなキレのある押し心地。配列シャッフルで暗証番号を守ります。",
    captionLeadZh: "手感利落如实体按键，",
    captionTailZh: "随时打乱键位，守住每一串秘密。",
    captionLeadEn: "Keys that press like hardware,",
    captionTailEn: "shuffling on cue to keep passcodes private.",
    captionLeadJa: "物理キーのようなキレのある押し心地。",
    captionTailJa: "配列シャッフルで暗証番号を守ります。",
  },
  {
    id: "inputs",
    act: 2,
    beats: 2,
    systemTopic: "entering-data",
    labelZh: "第 11 景 · 精细输入",
    labelEn: "Scene 11 · Precision Inputs",
    labelJa: "シーン 11 · 精緻な入力コントロール",
    captionZh: "细到半颗星，轻到随手贴标签，零碎输入也一样讲究。",
    captionEn: "From half-star ratings to instant shortcuts, even tiny inputs feel crafted.",
    captionJa: "半星評価からタグ付けまで、細かな入力のひとつひとつに気を配りました。",
    captionLeadZh: "细到半颗星，轻到随手贴标签，",
    captionTailZh: "零碎输入也一样讲究。",
    captionLeadEn: "From half-star ratings to instant shortcuts,",
    captionTailEn: "even tiny inputs feel crafted.",
    captionLeadJa: "半星評価からタグ付けまで、",
    captionTailJa: "細かな入力のひとつひとつに気を配りました。",
  },
  // Act 3 — Fluid Surfaces, Transitions & Feedback
  {
    id: "fluid-dock",
    act: 3,
    beats: 4,
    systemTopic: "materials",
    labelZh: "第 12 景 · 液态导航",
    labelEn: "Scene 12 · Liquid Dock & Pill",
    labelJa: "シーン 12 · フルイドドック",
    captionZh: "导航像水一样流动，需要时舒展铺开，用完轻巧隐去。",
    captionEn: "Navigation that moves like water—expanding on cue, tucking away when done.",
    captionJa: "水のように流れるナビゲーション。必要なときだけ広がり、静かに収まります。",
    captionLeadZh: "导航像水一样流动，",
    captionTailZh: "需要时舒展铺开，用完轻巧隐去。",
    captionLeadEn: "Navigation that moves like water—",
    captionTailEn: "expanding on cue, tucking away when done.",
    captionLeadJa: "水のように流れるナビゲーション。",
    captionTailJa: "必要なときだけ広がり、静かに収まります。",
  },
  {
    id: "fluid-tray",
    act: 3,
    beats: 3,
    systemTopic: "modality",
    labelZh: "第 13 景 · 变形托盘",
    labelEn: "Scene 13 · Fluid Morph Tray",
    labelJa: "シーン 13 · モーフィングトレイ",
    captionZh: "同一张面板随步骤自在伸缩，告别打断思绪的连环弹窗。",
    captionEn: "One continuous surface that reshapes with each step—no jarring pop-ups.",
    captionJa: "ひとつの面が手順に沿って伸縮し、思考を断ち切る連続モーダルをなくします。",
    captionLeadZh: "同一张面板随步骤自在伸缩，",
    captionTailZh: "告别打断思绪的连环弹窗。",
    captionLeadEn: "One continuous surface that reshapes with each step—",
    captionTailEn: "no jarring pop-ups.",
    captionLeadJa: "ひとつの面が手順に沿って伸縮し、",
    captionTailJa: "思考を断ち切る連続モーダルをなくします。",
  },
  {
    id: "spatial",
    act: 3,
    beats: 2,
    systemTopic: "layout",
    labelZh: "第 14 景 · 空间编排",
    labelEn: "Scene 14 · Calendar, Split & Morph",
    labelJa: "シーン 14 · 空間レイアウト",
    captionZh: "像打理真实桌面一样，自由推拉视野、就地摊开细节。",
    captionEn: "Shape your screen like a real desk—drag dates, split views, unfold in place.",
    captionJa: "本物のデスクのように画面を整え、視野を区切り、その場で詳細を開けます。",
    captionLeadZh: "像打理真实桌面一样，",
    captionTailZh: "自由推拉视野、就地摊开细节。",
    captionLeadEn: "Shape your screen like a real desk—",
    captionTailEn: "drag dates, split views, unfold in place.",
    captionLeadJa: "本物のデスクのように画面を整え、",
    captionTailJa: "視野を区切り、その場で詳細を開けます。",
  },
  {
    id: "gestures",
    act: 3,
    beats: 2,
    systemTopic: "touch-gestures",
    labelZh: "第 15 景 · 轻滑手势",
    labelEn: "Scene 15 · Swipe Rows & Stepper",
    labelJa: "シーン 15 · スワイプとステッパー",
    captionZh: "轻轻一划即可整理，做到哪一步，始终清清楚楚。",
    captionEn: "Swipe once to tidy up, glance once to know where you stand.",
    captionJa: "ひと払いで整理が完了し、現在の進捗もひと目でつかめます。",
    captionLeadZh: "轻轻一划即可整理，",
    captionTailZh: "做到哪一步，始终清清楚楚。",
    captionLeadEn: "Swipe once to tidy up,",
    captionTailEn: "glance once to know where you stand.",
    captionLeadJa: "ひと払いで整理が完了し、",
    captionTailJa: "現在の進捗もひと目でつかめます。",
  },
  {
    id: "transitions-loading",
    act: 3,
    beats: 4,
    systemTopic: "motion",
    labelZh: "第 16 景 · 转场与加载",
    labelEn: "Scene 16 · Spatial Transitions & Loading",
    labelJa: "シーン 16 · 空間トランジションと読み込み",
    captionZh: "切页面顺着方向走，加载完界面也不乱跳。",
    captionEn: "Pages move with clear direction—and never jump when data arrives.",
    captionJa: "画面遷移は方向感覚を保ち、データが揃ってもレイアウトは揺らぎません。",
    captionLeadZh: "切页面顺着方向走，",
    captionTailZh: "加载完界面也不乱跳。",
    captionLeadEn: "Pages move with clear direction—",
    captionTailEn: "and never jump when data arrives.",
    captionLeadJa: "画面遷移は方向感覚を保ち、",
    captionTailJa: "データが揃ってもレイアウトは揺らぎません。",
  },
  {
    id: "feedback-acoustics",
    act: 3,
    beats: 2,
    systemTopic: "feedback",
    labelZh: "第 17 景 · 静默与微声",
    labelEn: "Scene 17 · Quiet Feedback & Acoustics",
    labelJa: "シーン 17 · 静かなフィードバックと音響",
    captionZh: "不靠花哨色块抢眼，细线图标和轻提示音就够清楚。",
    captionEn: "No loud colored badges—crisp line icons and quiet sounds are enough.",
    captionJa: "派手なバッジに頼らず、繊細な線アイコンと控えめな音だけで十分伝わります。",
    captionLeadZh: "不靠花哨色块抢眼，",
    captionTailZh: "细线图标和轻提示音就够清楚。",
    captionLeadEn: "No loud colored badges—",
    captionTailEn: "crisp line icons and quiet sounds are enough.",
    captionLeadJa: "派手なバッジに頼らず、",
    captionTailJa: "繊細な線アイコンと控えめな音だけで十分伝わります。",
  },
  // Act 4 — Data & AI-Native Systems
  {
    id: "charts",
    act: 4,
    beats: 3,
    systemTopic: "charting",
    labelZh: "第 18 景 · 联动图表",
    labelEn: "Scene 18 · Synced Charts",
    labelJa: "シーン 18 · 連動チャート",
    captionZh: "轻触任意一刻，多张图表同步呼应，让变化自己说话。",
    captionEn: "Hover a single moment and every chart answers in unison.",
    captionJa: "一瞬に触れるだけで複数チャートが同期し、変化の脈絡が自然と浮かびます。",
    captionLeadZh: "轻触任意一刻，",
    captionTailZh: "多张图表同步呼应，让变化自己说话。",
    captionLeadEn: "Hover a single moment",
    captionTailEn: "and every chart answers in unison.",
    captionLeadJa: "一瞬に触れるだけで複数チャートが同期し、",
    captionTailJa: "変化の脈絡が自然と浮かびます。",
  },
  {
    id: "telemetry",
    act: 4,
    beats: 2,
    systemTopic: "charting",
    labelZh: "第 19 景 · 全年热力",
    labelEn: "Scene 19 · KPI & Heatmap",
    labelJa: "シーン 19 · KPI とヒートマップ",
    captionZh: "把一年的起伏收进方寸色块，冷暖疏密，一眼看清脉络。",
    captionEn: "A full year of rhythm distilled into light and shade—clear at a glance.",
    captionJa: "一年の起伏を濃淡のマスに凝縮し、活動の密度をひと目で読み解けます。",
    captionLeadZh: "把一年的起伏收进方寸色块，",
    captionTailZh: "冷暖疏密，一眼看清脉络。",
    captionLeadEn: "A full year of rhythm distilled into light and shade—",
    captionTailEn: "clear at a glance.",
    captionLeadJa: "一年の起伏を濃淡のマスに凝縮し、",
    captionTailJa: "活動の密度をひと目で読み解けます。",
  },
  {
    id: "ai-governance",
    act: 4,
    beats: 2,
    systemTopic: "generative-ai",
    labelZh: "第 20 景 · AI 审批门",
    labelEn: "Scene 20 · AI Agent Tree & Approval",
    labelJa: "シーン 20 · AI エージェント承認ゲート",
    captionZh: "让 AI 的每步思考透明可见，关键决定始终等你拍板。",
    captionEn: "Every AI thought stays out in the open, pausing for your nod when it matters.",
    captionJa: "AI の推論手順をすべて可視化し、重要な実行前には必ず人の承認を待ちます。",
    captionLeadZh: "让 AI 的每步思考透明可见，",
    captionTailZh: "关键决定始终等你拍板。",
    captionLeadEn: "Every AI thought stays out in the open,",
    captionTailEn: "pausing for your nod when it matters.",
    captionLeadJa: "AI の推論手順をすべて可視化し、",
    captionTailJa: "重要な実行前には必ず人の承認を待ちます。",
  },
  {
    id: "ai-workbench",
    act: 4,
    beats: 2,
    systemTopic: "generative-ai",
    labelZh: "第 21 景 · AI 工作台",
    labelEn: "Scene 21 · AI Workbench",
    labelJa: "シーン 21 · AI ワークベンチ",
    captionZh: "让 AI 成为安静趁手的伙伴，从灵感到落地，一屏完成。",
    captionEn: "Where AI works quietly beside you—from first thought to finished craft.",
    captionJa: "着想から仕上げまで、AI が静かに寄り添うひとつの作業空間です。",
    captionLeadZh: "让 AI 成为安静趁手的伙伴，",
    captionTailZh: "从灵感到落地，一屏完成。",
    captionLeadEn: "Where AI works quietly beside you—",
    captionTailEn: "from first thought to finished craft.",
    captionLeadJa: "着想から仕上げまで、",
    captionTailJa: "AI が静かに寄り添うひとつの作業空間です。",
  },
  // Act 5 — Resilience, Accessibility & Multi-Platform
  {
    id: "resilience-i18n",
    act: 5,
    beats: 3,
    systemTopic: "accessibility",
    labelZh: "第 22 景 · 无障碍与多语言",
    labelEn: "Scene 22 · Accessibility & RTL",
    labelJa: "シーン 22 · アクセシビリティと多言語・RTL",
    captionZh: "换语言、改字号、关特效，界面照样整整齐齐。",
    captionEn: "Switch languages, scale text, or turn off effects—the layout stays tidy.",
    captionJa: "言語切替、文字拡大、視覚効果オフや RTL でも、整った秩序を保ちます。",
    captionLeadZh: "换语言、改字号、关特效，",
    captionTailZh: "界面照样整整齐齐。",
    captionLeadEn: "Switch languages, scale text, or turn off effects—",
    captionTailEn: "the layout stays tidy.",
    captionLeadJa: "言語切替、文字拡大、視覚効果オフや RTL でも、",
    captionTailJa: "整った秩序を保ちます。",
  },
  {
    id: "platforms-audit",
    act: 5,
    beats: 2,
    systemTopic: "platforms",
    labelZh: "第 23 景 · 多端与合规",
    labelEn: "Scene 23 · Multi-Platform & Audit",
    labelJa: "シーン 23 · マルチプラットフォームと監査",
    captionZh: "写一套规范，多端保持一致，上线前自动帮你查错。",
    captionEn: "One spec across every platform—checked automatically before you ship.",
    captionJa: "ひとつの仕様を各環境へ展開し、公開前に自動で品質基準を検証します。",
    captionLeadZh: "写一套规范，多端保持一致，",
    captionTailZh: "上线前自动帮你查错。",
    captionLeadEn: "One spec across every platform—",
    captionTailEn: "checked automatically before you ship.",
    captionLeadJa: "ひとつの仕様を各環境へ展開し、",
    captionTailJa: "公開前に自動で品質基準を検証します。",
  },
] as const satisfies readonly SceneCatalogEntry[];

export type SceneId = (typeof SCENE_CATALOG)[number]["id"];
