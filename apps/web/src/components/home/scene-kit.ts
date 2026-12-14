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
  readonly act: 1 | 2 | 3 | 4;
  readonly beats: number;
  readonly labelZh: string;
  readonly labelEn: string;
}

export const SCENE_CATALOG = [
  // Act 1 — Foundations & Optics
  {
    id: "geometry",
    act: 1,
    beats: 2,
    labelZh: "第 1 景 · 超椭圆",
    labelEn: "Scene 1 · Geometry",
  },
  {
    id: "color",
    act: 1,
    beats: 3,
    labelZh: "第 2 景 · OKLCH 色彩",
    labelEn: "Scene 2 · OKLCH Color",
  },
  {
    id: "typography",
    act: 1,
    beats: 2,
    labelZh: "第 3 景 · 双语排印",
    labelEn: "Scene 3 · Typography",
  },
  {
    id: "material",
    act: 1,
    beats: 3,
    labelZh: "第 4 景 · 液态玻璃",
    labelEn: "Scene 4 · Liquid Glass",
  },
  {
    id: "elevation",
    act: 1,
    beats: 2,
    labelZh: "第 5 景 · 层次与弹簧物理",
    labelEn: "Scene 5 · Elevation & Springs",
  },
  // Act 2 — Craft, Icons & Inputs
  {
    id: "icons",
    act: 2,
    beats: 2,
    labelZh: "第 6 景 · 微动效图标",
    labelEn: "Scene 6 · Animated Icons",
  },
  {
    id: "instruments",
    act: 2,
    beats: 2,
    labelZh: "第 7 景 · 精密旋钮与滚轮",
    labelEn: "Scene 7 · Precision Instruments",
  },
  {
    id: "tactile",
    act: 2,
    beats: 2,
    labelZh: "第 8 景 · 触觉确认与密度",
    labelEn: "Scene 8 · Tactile Confirmation",
  },
  {
    id: "keypad",
    act: 2,
    beats: 2,
    labelZh: "第 9 景 · 硬件键盘与验证码",
    labelEn: "Scene 9 · Keypad & PIN",
  },
  {
    id: "inputs",
    act: 2,
    beats: 2,
    labelZh: "第 10 景 · 评分、标签与快捷键",
    labelEn: "Scene 10 · Precision Inputs",
  },
  // Act 3 — Fluid Surfaces & Patterns
  {
    id: "fluid-dock",
    act: 3,
    beats: 4,
    labelZh: "第 11 景 · 液态坞栏与灵动岛",
    labelEn: "Scene 11 · Liquid Dock & Pill",
  },
  {
    id: "fluid-tray",
    act: 3,
    beats: 3,
    labelZh: "第 12 景 · 单面流体形变托盘",
    labelEn: "Scene 12 · Fluid Morph Tray",
  },
  {
    id: "spatial",
    act: 3,
    beats: 2,
    labelZh: "第 13 景 · 日历、分栏与形变卡",
    labelEn: "Scene 13 · Calendar, Split & Morph",
  },
  {
    id: "gestures",
    act: 3,
    beats: 2,
    labelZh: "第 14 景 · 手势行与步骤进度",
    labelEn: "Scene 14 · Swipe Rows & Stepper",
  },
  // Act 4 — Data & AI-Native Systems
  {
    id: "charts",
    act: 4,
    beats: 3,
    labelZh: "第 15 景 · 联动图表",
    labelEn: "Scene 15 · Synced Charts",
  },
  {
    id: "telemetry",
    act: 4,
    beats: 2,
    labelZh: "第 16 景 · 指标卡与热力矩阵",
    labelEn: "Scene 16 · KPI & Heatmap",
  },
  {
    id: "ai-governance",
    act: 4,
    beats: 2,
    labelZh: "第 17 景 · AI 思考树与审批门",
    labelEn: "Scene 17 · AI Agent Tree & Approval",
  },
  {
    id: "ai-workbench",
    act: 4,
    beats: 2,
    labelZh: "第 18 景 · AI 原生工作台",
    labelEn: "Scene 18 · AI Workbench",
  },
] as const satisfies readonly SceneCatalogEntry[];

export type SceneId = (typeof SCENE_CATALOG)[number]["id"];
