/**
 * Computes a clamped `right` pixel offset to optically center a floating overlay panel
 * beneath its header trigger button on viewports >= 640px (`sm`).
 */
export function computeAnchoredRight(
  triggerEl: HTMLElement | null,
  panelWidth: number
): number | null {
  if (typeof window === "undefined" || window.innerWidth < 640 || !triggerEl) return null;
  const rect = triggerEl.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return null;
  const triggerCenter = rect.left + rect.width / 2;
  const idealRight = Math.round(window.innerWidth - (triggerCenter + panelWidth / 2));
  const maxRight = Math.max(16, window.innerWidth - panelWidth - 16);
  return Math.max(16, Math.min(idealRight, maxRight));
}
