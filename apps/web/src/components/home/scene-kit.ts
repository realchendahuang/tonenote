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
  readonly captionZh: string;
  readonly captionEn: string;
  readonly captionLeadZh: string;
  readonly captionTailZh: string;
  readonly captionLeadEn: string;
  readonly captionTailEn: string;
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
    captionZh: "直线自然融进曲线，里外每一层弧度都彼此呼应。",
    captionEn: "Lines melt into curves—nested corners stay effortlessly in sync.",
    captionLeadZh: "直线自然融进曲线，",
    captionTailZh: "里外每一层弧度都彼此呼应。",
    captionLeadEn: "Lines melt into curves—",
    captionTailEn: "nested corners stay effortlessly in sync.",
  },
  {
    id: "color",
    act: 1,
    beats: 3,
    systemTopic: "color",
    labelZh: "第 2 景 · 色彩配比",
    labelEn: "Scene 2 · Color",
    captionZh: "九成留白，一分点睛，无论怎么换色都清晰不刺眼。",
    captionEn: "Mostly quiet canvas, a touch of accent—always crisp in any tint.",
    captionLeadZh: "九成留白，一分点睛，",
    captionTailZh: "无论怎么换色都清晰不刺眼。",
    captionLeadEn: "Mostly quiet canvas, a touch of accent—",
    captionTailEn: "always crisp in any tint.",
  },
  {
    id: "typography",
    act: 1,
    beats: 2,
    systemTopic: "typography",
    labelZh: "第 3 景 · 双语字形",
    labelEn: "Scene 3 · Typography",
    captionZh: "笔画轻重有度，字距随形舒展，中英混排一样从容。",
    captionEn: "Weight shifts, spacing breathes—Chinese and Latin in one calm rhythm.",
    captionLeadZh: "笔画轻重有度，字距随形舒展，",
    captionTailZh: "中英混排一样从容。",
    captionLeadEn: "Weight shifts, spacing breathes—",
    captionTailEn: "Chinese and Latin in one calm rhythm.",
  },
  {
    id: "material",
    act: 1,
    beats: 3,
    systemTopic: "materials",
    labelZh: "第 4 景 · 浮层玻璃",
    labelEn: "Scene 4 · Liquid Glass",
    captionZh: "透出背后的光影层次，却绝不模糊眼前要读的字。",
    captionEn: "Lets the backdrop softly breathe through, never clouding a word.",
    captionLeadZh: "透出背后的光影层次，",
    captionTailZh: "却绝不模糊眼前要读的字。",
    captionLeadEn: "Lets the backdrop softly breathe through,",
    captionTailEn: "never clouding a word.",
  },
  {
    id: "elevation",
    act: 1,
    beats: 2,
    systemTopic: "elevation",
    labelZh: "第 5 景 · 层次回弹",
    labelEn: "Scene 5 · Elevation & Springs",
    captionZh: "光影分出远近，自然回弹赋予界面真实的重量。",
    captionEn: "Subtle light builds depth; natural spring gives every motion real weight.",
    captionLeadZh: "光影分出远近，",
    captionTailZh: "自然回弹赋予界面真实的重量。",
    captionLeadEn: "Subtle light builds depth;",
    captionTailEn: "natural spring gives every motion real weight.",
  },
  {
    id: "dark-density",
    act: 1,
    beats: 3,
    systemTopic: "dark-mode",
    labelZh: "第 6 景 · 深色与密度",
    labelEn: "Scene 6 · Dark Optics & Density",
    captionZh: "深浅模式同样舒服，紧凑或宽松，一键切换。",
    captionEn: "Easy on the eyes in light or dark—tight or airy in one tap.",
    captionLeadZh: "深浅模式同样舒服，",
    captionTailZh: "紧凑或宽松，一键切换。",
    captionLeadEn: "Easy on the eyes in light or dark—",
    captionTailEn: "tight or airy in one tap.",
  },
  // Act 2 — Craft, Icons & Inputs
  {
    id: "icons",
    act: 2,
    beats: 2,
    systemTopic: "icons",
    labelZh: "第 7 景 · 动态图标",
    labelEn: "Scene 7 · Animated Icons",
    captionZh: "不抢戏的小符号，只在被你点亮的一刻轻轻动起来。",
    captionEn: "Quiet at rest, alive at a tap—every icon answers with a tiny gesture.",
    captionLeadZh: "不抢戏的小符号，",
    captionTailZh: "只在被你点亮的一刻轻轻动起来。",
    captionLeadEn: "Quiet at rest, alive at a tap—",
    captionTailEn: "every icon answers with a tiny gesture.",
  },
  {
    id: "instruments",
    act: 2,
    beats: 2,
    systemTopic: "touch-gestures",
    labelZh: "第 8 景 · 旋钮滚轮",
    labelEn: "Scene 8 · Precision Instruments",
    captionZh: "把旋钮与拨轮的精密手感带进屏幕，一转一拨全凭直觉。",
    captionEn: "The feel of real dials and wheels, translated straight to your fingertips.",
    captionLeadZh: "把旋钮与拨轮的精密手感带进屏幕，",
    captionTailZh: "一转一拨全凭直觉。",
    captionLeadEn: "The feel of real dials and wheels,",
    captionTailEn: "translated straight to your fingertips.",
  },
  {
    id: "tactile",
    act: 2,
    beats: 2,
    systemTopic: "undo-destructive",
    labelZh: "第 9 景 · 触觉确认",
    labelEn: "Scene 9 · Tactile Confirmation",
    captionZh: "重要决定滑过才算数，每次拨动都清脆笃定。",
    captionEn: "Important actions ask for a deliberate slide—crisp, tactile, never accidental.",
    captionLeadZh: "重要决定滑过才算数，",
    captionTailZh: "每次拨动都清脆笃定。",
    captionLeadEn: "Important actions ask for a deliberate slide—",
    captionTailEn: "crisp, tactile, never accidental.",
  },
  {
    id: "keypad",
    act: 2,
    beats: 2,
    systemTopic: "privacy",
    labelZh: "第 10 景 · 密码键盘",
    labelEn: "Scene 10 · Keypad & PIN",
    captionZh: "手感利落如实体按键，随时打乱键位，守住每一串秘密。",
    captionEn: "Keys that press like hardware, shuffling on cue to keep passcodes private.",
    captionLeadZh: "手感利落如实体按键，",
    captionTailZh: "随时打乱键位，守住每一串秘密。",
    captionLeadEn: "Keys that press like hardware,",
    captionTailEn: "shuffling on cue to keep passcodes private.",
  },
  {
    id: "inputs",
    act: 2,
    beats: 2,
    systemTopic: "entering-data",
    labelZh: "第 11 景 · 精细输入",
    labelEn: "Scene 11 · Precision Inputs",
    captionZh: "细到半颗星，轻到随手贴标签，零碎输入也一样讲究。",
    captionEn: "From half-star ratings to instant shortcuts, even tiny inputs feel crafted.",
    captionLeadZh: "细到半颗星，轻到随手贴标签，",
    captionTailZh: "零碎输入也一样讲究。",
    captionLeadEn: "From half-star ratings to instant shortcuts,",
    captionTailEn: "even tiny inputs feel crafted.",
  },
  // Act 3 — Fluid Surfaces, Transitions & Feedback
  {
    id: "fluid-dock",
    act: 3,
    beats: 4,
    systemTopic: "layering",
    labelZh: "第 12 景 · 液态导航",
    labelEn: "Scene 12 · Liquid Dock & Pill",
    captionZh: "导航像水一样流动，需要时舒展铺开，用完轻巧隐去。",
    captionEn: "Navigation that moves like water—expanding on cue, tucking away when done.",
    captionLeadZh: "导航像水一样流动，",
    captionTailZh: "需要时舒展铺开，用完轻巧隐去。",
    captionLeadEn: "Navigation that moves like water—",
    captionTailEn: "expanding on cue, tucking away when done.",
  },
  {
    id: "fluid-tray",
    act: 3,
    beats: 3,
    systemTopic: "modality",
    labelZh: "第 13 景 · 变形托盘",
    labelEn: "Scene 13 · Fluid Morph Tray",
    captionZh: "同一张面板随步骤自在伸缩，告别打断思绪的连环弹窗。",
    captionEn: "One continuous surface that reshapes with each step—no jarring pop-ups.",
    captionLeadZh: "同一张面板随步骤自在伸缩，",
    captionTailZh: "告别打断思绪的连环弹窗。",
    captionLeadEn: "One continuous surface that reshapes with each step—",
    captionTailEn: "no jarring pop-ups.",
  },
  {
    id: "spatial",
    act: 3,
    beats: 2,
    systemTopic: "layout",
    labelZh: "第 14 景 · 空间编排",
    labelEn: "Scene 14 · Calendar, Split & Morph",
    captionZh: "像打理真实桌面一样，自由推拉视野、就地摊开细节。",
    captionEn: "Shape your screen like a real desk—drag dates, split views, unfold in place.",
    captionLeadZh: "像打理真实桌面一样，",
    captionTailZh: "自由推拉视野、就地摊开细节。",
    captionLeadEn: "Shape your screen like a real desk—",
    captionTailEn: "drag dates, split views, unfold in place.",
  },
  {
    id: "gestures",
    act: 3,
    beats: 2,
    systemTopic: "states",
    labelZh: "第 15 景 · 轻滑手势",
    labelEn: "Scene 15 · Swipe Rows & Stepper",
    captionZh: "轻轻一划即可整理，做到哪一步，始终清清楚楚。",
    captionEn: "Swipe once to tidy up, glance once to know where you stand.",
    captionLeadZh: "轻轻一划即可整理，",
    captionTailZh: "做到哪一步，始终清清楚楚。",
    captionLeadEn: "Swipe once to tidy up,",
    captionTailEn: "glance once to know where you stand.",
  },
  {
    id: "transitions-loading",
    act: 3,
    beats: 4,
    systemTopic: "transitions",
    labelZh: "第 16 景 · 转场与加载",
    labelEn: "Scene 16 · Spatial Transitions & Loading",
    captionZh: "切页面顺着方向走，加载完界面也不乱跳。",
    captionEn: "Pages move with clear direction—and never jump when data arrives.",
    captionLeadZh: "切页面顺着方向走，",
    captionTailZh: "加载完界面也不乱跳。",
    captionLeadEn: "Pages move with clear direction—",
    captionTailEn: "and never jump when data arrives.",
  },
  {
    id: "feedback-acoustics",
    act: 3,
    beats: 2,
    systemTopic: "feedback",
    labelZh: "第 17 景 · 静默与微声",
    labelEn: "Scene 17 · Quiet Feedback & Acoustics",
    captionZh: "不靠花哨色块抢眼，细线图标和轻提示音就够清楚。",
    captionEn: "No loud colored badges—crisp line icons and quiet sounds are enough.",
    captionLeadZh: "不靠花哨色块抢眼，",
    captionTailZh: "细线图标和轻提示音就够清楚。",
    captionLeadEn: "No loud colored badges—",
    captionTailEn: "crisp line icons and quiet sounds are enough.",
  },
  // Act 4 — Data & AI-Native Systems
  {
    id: "charts",
    act: 4,
    beats: 3,
    systemTopic: "charting",
    labelZh: "第 18 景 · 联动图表",
    labelEn: "Scene 18 · Synced Charts",
    captionZh: "轻触任意一刻，多张图表同步呼应，让变化自己说话。",
    captionEn: "Hover a single moment and every chart answers in unison.",
    captionLeadZh: "轻触任意一刻，",
    captionTailZh: "多张图表同步呼应，让变化自己说话。",
    captionLeadEn: "Hover a single moment",
    captionTailEn: "and every chart answers in unison.",
  },
  {
    id: "telemetry",
    act: 4,
    beats: 2,
    systemTopic: "writing",
    labelZh: "第 19 景 · 全年热力",
    labelEn: "Scene 19 · KPI & Heatmap",
    captionZh: "把一年的起伏收进方寸色块，冷暖疏密，一眼看清脉络。",
    captionEn: "A full year of rhythm distilled into light and shade—clear at a glance.",
    captionLeadZh: "把一年的起伏收进方寸色块，",
    captionTailZh: "冷暖疏密，一眼看清脉络。",
    captionLeadEn: "A full year of rhythm distilled into light and shade—",
    captionTailEn: "clear at a glance.",
  },
  {
    id: "ai-governance",
    act: 4,
    beats: 2,
    systemTopic: "generative-ai",
    labelZh: "第 20 景 · AI 审批门",
    labelEn: "Scene 20 · AI Agent Tree & Approval",
    captionZh: "让 AI 的每步思考透明可见，关键决定始终等你拍板。",
    captionEn: "Every AI thought stays out in the open, pausing for your nod when it matters.",
    captionLeadZh: "让 AI 的每步思考透明可见，",
    captionTailZh: "关键决定始终等你拍板。",
    captionLeadEn: "Every AI thought stays out in the open,",
    captionTailEn: "pausing for your nod when it matters.",
  },
  {
    id: "ai-workbench",
    act: 4,
    beats: 2,
    systemTopic: "generative-ai",
    labelZh: "第 21 景 · AI 工作台",
    labelEn: "Scene 21 · AI Workbench",
    captionZh: "让 AI 成为安静趁手的伙伴，从灵感到落地，一屏完成。",
    captionEn: "Where AI works quietly beside you—from first thought to finished craft.",
    captionLeadZh: "让 AI 成为安静趁手的伙伴，",
    captionTailZh: "从灵感到落地，一屏完成。",
    captionLeadEn: "Where AI works quietly beside you—",
    captionTailEn: "from first thought to finished craft.",
  },
  // Act 5 — Resilience, Accessibility & Multi-Platform
  {
    id: "resilience-i18n",
    act: 5,
    beats: 3,
    systemTopic: "accessibility",
    labelZh: "第 22 景 · 无障碍与多语言",
    labelEn: "Scene 22 · Accessibility & RTL",
    captionZh: "换语言、改字号、关特效，界面照样整整齐齐。",
    captionEn: "Switch languages, scale text, or turn off effects—the layout stays tidy.",
    captionLeadZh: "换语言、改字号、关特效，",
    captionTailZh: "界面照样整整齐齐。",
    captionLeadEn: "Switch languages, scale text, or turn off effects—",
    captionTailEn: "the layout stays tidy.",
  },
  {
    id: "platforms-audit",
    act: 5,
    beats: 2,
    systemTopic: "platforms",
    labelZh: "第 23 景 · 多端与合规",
    labelEn: "Scene 23 · Multi-Platform & Audit",
    captionZh: "写一套规范，多端保持一致，上线前自动帮你查错。",
    captionEn: "One spec across every platform—checked automatically before you ship.",
    captionLeadZh: "写一套规范，多端保持一致，",
    captionTailZh: "上线前自动帮你查错。",
    captionLeadEn: "One spec across every platform—",
    captionTailEn: "checked automatically before you ship.",
  },
] as const satisfies readonly SceneCatalogEntry[];

export type SceneId = (typeof SCENE_CATALOG)[number]["id"];
