Upgrade or implement [Component/Interaction Name] following these exact ToneNote specifications.

## 0. Respect the Existing Codebase First
- Inspect the project's existing design system, CSS variables / Tailwind theme tokens, and component primitives before writing code.
- If the component already exists, refine it in place while preserving its public props, TypeScript types, and accessibility attributes—do not invent a duplicate wrapper unless none exists.

## 1. Visual & Token Constraints
- Use the project's semantic tokens (or ToneNote `--tn-*` CSS custom properties) instead of hard-coded hex colors or arbitrary glowing shadows.
- Preserve clear visual hierarchy and contrast across both light and dark themes.

## 2. Interaction & State Rules
- Implement distinct, coordinated states for `rest`, `hover`, `active/pressed`, `focus-visible`, and `disabled`.
- Keep transition durations snappy (`120ms–180ms`) and respect `@media (prefers-reduced-motion: reduce)`.

## 3. Edge Cases & Verification
- Handle long labels, mixed CJK/Latin typography, and narrow mobile viewports without clipping or layout shift.
- Before finishing, list the files modified and confirm keyboard navigation and reduced-motion behavior remain intact.
