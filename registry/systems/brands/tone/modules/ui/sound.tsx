"use client";

import * as React from "react";
import {
  isToneSoundEnabled,
  setToneSoundEnabled,
  subscribeToneSoundEnabled,
  type ToneSoundKind,
  type ToneSoundOptions,
  triggerToneSound,
} from "../format";

export interface ToneSoundContextValue {
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  toggle: () => void;
  play: (kind?: ToneSoundKind, options?: ToneSoundOptions) => boolean;
}

const ToneSoundContext = React.createContext<ToneSoundContextValue | null>(null);

/**
 * Optional micro-acoustics preferences provider wrapping `./format` Web Audio cues
 * (`isToneSoundEnabled` / `setToneSoundEnabled` / `triggerToneSound`). Default `false` (strict opt-in).
 */
export function ToneSoundProvider({
  defaultEnabled = false,
  enabled: controlledEnabled,
  onEnabledChange,
  syncGlobal = false,
  children,
}: {
  defaultEnabled?: boolean;
  enabled?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
  /** Opt in to mirroring this provider's state to the global module singleton (disabled by default to isolate nested/sibling providers). */
  syncGlobal?: boolean;
  children: React.ReactNode;
}) {
  const [uncontrolled, setUncontrolled] = React.useState<boolean>(() =>
    controlledEnabled !== undefined ? controlledEnabled : defaultEnabled
  );
  const enabled = controlledEnabled !== undefined ? controlledEnabled : uncontrolled;

  React.useEffect(() => {
    if (syncGlobal) {
      setToneSoundEnabled(enabled);
    }
  }, [enabled, syncGlobal]);

  const setEnabled = React.useCallback(
    (next: boolean) => {
      if (syncGlobal) setToneSoundEnabled(next);
      if (controlledEnabled === undefined) setUncontrolled(next);
      onEnabledChange?.(next);
    },
    [controlledEnabled, onEnabledChange, syncGlobal]
  );

  const toggle = React.useCallback(() => {
    setEnabled(!enabled);
  }, [enabled, setEnabled]);

  const play = React.useCallback(
    (kind: ToneSoundKind = "tick", options?: ToneSoundOptions) => {
      if (!enabled && !options?.force && !options?.allowGlobal) return false;
      return triggerToneSound(kind, {
        ...options,
        allowGlobal: options?.allowGlobal ?? enabled,
      });
    },
    [enabled]
  );

  const ctxValue = React.useMemo<ToneSoundContextValue>(
    () => ({ enabled, setEnabled, toggle, play }),
    [enabled, setEnabled, toggle, play]
  );

  return <ToneSoundContext.Provider value={ctxValue}>{children}</ToneSoundContext.Provider>;
}

/**
 * Reads and toggles optional Tone UI micro-acoustics (`ToneSoundProvider` or module-level state).
 */
export function useToneSound(): ToneSoundContextValue {
  const ctx = React.useContext(ToneSoundContext);
  const [fallbackEnabled, setFallbackEnabled] = React.useState<boolean>(() => isToneSoundEnabled());

  React.useEffect(() => {
    if (ctx) return;
    setFallbackEnabled(isToneSoundEnabled());
    return subscribeToneSoundEnabled(setFallbackEnabled);
  }, [ctx]);

  const setFallback = React.useCallback((next: boolean) => {
    setToneSoundEnabled(next);
    setFallbackEnabled(next);
  }, []);

  const toggleFallback = React.useCallback(() => {
    const next = !isToneSoundEnabled();
    setToneSoundEnabled(next);
    setFallbackEnabled(next);
  }, []);

  const playFallback = React.useCallback(
    (kind: ToneSoundKind = "tick", options?: ToneSoundOptions) => triggerToneSound(kind, options),
    []
  );

  return React.useMemo(
    () =>
      ctx ?? {
        enabled: fallbackEnabled,
        setEnabled: setFallback,
        toggle: toggleFallback,
        play: playFallback,
      },
    [ctx, fallbackEnabled, setFallback, toggleFallback, playFallback]
  );
}
