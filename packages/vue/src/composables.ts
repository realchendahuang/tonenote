import {
  applyToneTheme,
  getToneDensity,
  getToneMode,
  isToneSoundEnabled,
  isToneViewTransitionSupported,
  resolveToneMotionMode,
  resolveToneNavDirection,
  setToneDensity,
  setToneFontSize,
  setToneMode,
  setToneMotionMode,
  setToneSoundEnabled,
  setToneSurfaceMode,
  startToneViewTransition,
  subscribeToneMotionMode,
  subscribeToneSoundEnabled,
  subscribeToneVisualViewport,
  triggerToneSound,
  type ToneColorMode,
  type ToneDensity,
  type ToneFontSize,
  type ToneMotionMode,
  type TonePageTransitionKind,
  type ToneSoundKind,
  type ToneSoundOptions,
  type ToneSurfaceMode,
  type ToneThemeConfig,
  type ToneVisualViewportState,
} from "@tonenote/core";
import { onMounted, onUnmounted, ref } from "vue";

export function useToneTheme() {
  const mode = ref<ToneColorMode>(getToneMode());
  const density = ref<ToneDensity>(getToneDensity());

  const updateMode = (next: ToneColorMode) => {
    setToneMode(next);
    mode.value = next;
  };

  const toggleMode = () => {
    updateMode(mode.value === "dark" ? "light" : "dark");
  };

  const updateDensity = (next: ToneDensity) => {
    setToneDensity(next);
    density.value = next;
  };

  return {
    mode,
    density,
    setMode: updateMode,
    toggleMode,
    setDensity: updateDensity,
    setMotionMode: (next: "normal" | "instant") => setToneMotionMode(next),
    setSurfaceMode: (next: ToneSurfaceMode) => setToneSurfaceMode(next),
    setFontSize: (next: ToneFontSize) => setToneFontSize(next),
    applyTheme: (config: ToneThemeConfig) => applyToneTheme(config),
  };
}

export function useToneMotionMode() {
  const mode = ref<ToneMotionMode>(resolveToneMotionMode());
  let stop: (() => void) | null = null;

  onMounted(() => {
    stop = subscribeToneMotionMode((next) => {
      mode.value = next;
    });
  });

  onUnmounted(() => {
    stop?.();
  });

  return mode;
}

export function useToneSound() {
  const enabled = ref<boolean>(isToneSoundEnabled());
  let stop: (() => void) | null = null;

  onMounted(() => {
    stop = subscribeToneSoundEnabled((next) => {
      enabled.value = next;
    });
  });

  onUnmounted(() => {
    stop?.();
  });

  return {
    enabled,
    setEnabled: (next: boolean) => setToneSoundEnabled(next),
    play: (kind: ToneSoundKind = "tick", options?: ToneSoundOptions) =>
      triggerToneSound(kind, options),
  };
}

export function useToneViewTransition() {
  const isSupported = ref(false);

  onMounted(() => {
    isSupported.value = isToneViewTransitionSupported();
  });

  return {
    isSupported,
    resolveDirection: resolveToneNavDirection,
    start: (
      update: () => void | Promise<void>,
      options?: { kind?: TonePageTransitionKind; types?: string[] }
    ) => startToneViewTransition(update, options),
  };
}

export function useToneVisualViewport(options?: { enabled?: boolean; writeCssVar?: boolean }) {
  const state = ref<ToneVisualViewportState>({
    keyboardInset: 0,
    height: 0,
    offsetTop: 0,
    isKeyboardOpen: false,
  });
  let stop: (() => void) | null = null;

  onMounted(() => {
    stop = subscribeToneVisualViewport((next) => {
      state.value = next;
    }, options);
  });

  onUnmounted(() => {
    stop?.();
  });

  return state;
}
