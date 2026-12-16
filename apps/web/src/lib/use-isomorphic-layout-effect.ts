import * as React from "react";

/**
 * SSR-safe drop-in replacement for `React.useLayoutEffect`.
 * Runs synchronously before paint in browsers and falls back to `useEffect` during Node prerendering
 * to eliminate React SSR layout-effect warnings.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;
