import type { Locale } from "@tonenote/core";
import type { EXTRA_SCENE_TRANSLATIONS, LocalizedSceneCopy } from "./scenes";

type ExtraScenesMap = typeof EXTRA_SCENE_TRANSLATIONS;

let cachedExtraScenes: ExtraScenesMap | null = null;
let pendingLoad: Promise<ExtraScenesMap | null> | null = null;
const listeners = new Set<() => void>();

function notifyListeners(): void {
  for (const listener of listeners) {
    listener();
  }
}

export function needsExtraSceneTranslations(locale: Locale): boolean {
  return locale !== "en" && locale !== "zh" && locale !== "ja";
}

export function subscribeExtraSceneTranslations(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export async function ensureExtraSceneTranslations(locale: Locale): Promise<void> {
  if (!needsExtraSceneTranslations(locale) || cachedExtraScenes) return;
  if (!pendingLoad) {
    pendingLoad = import("./scenes")
      .then((m) => {
        cachedExtraScenes = m.EXTRA_SCENE_TRANSLATIONS;
        pendingLoad = null;
        notifyListeners();
        return cachedExtraScenes;
      })
      .catch(() => {
        pendingLoad = null;
        return null;
      });
  }
  await pendingLoad;
}

export function getExtraSceneCopy(locale: Locale, sceneId: string): LocalizedSceneCopy | undefined {
  if (!needsExtraSceneTranslations(locale) || !cachedExtraScenes) return undefined;
  const table = cachedExtraScenes[locale as keyof ExtraScenesMap];
  return table?.[sceneId];
}
