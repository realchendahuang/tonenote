/* ==========================================================================
 * Shared Markdown Formatting Helpers for `scripts/`
 * ========================================================================== */

/**
 * Escapes pipe characters and flattens newlines for safe Markdown table cells.
 */
export function escapeMdCell(value: string): string {
  return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
}
