## Background

Explain what generic AI-generated implementations usually get wrong for this component or interaction detail.

## When to Use & When Not to Use

### Best suited for
- Case 1
- Case 2

### Avoid when
- Anti-pattern 1
- Anti-pattern 2

## Design Rules

1. **Surface & Hierarchy**: Define how the element consumes `--tn-*` semantic tokens without visual clutter.
2. **States & Physics**: Specify transitions across rest, hover, pressed, focus-visible, and disabled states.
3. **Accessibility & Edge Cases**: Keyboard navigation, `prefers-reduced-motion` fallback, and CJK/long-label resilience.

## Reference Parameters

| Parameter | Value | Notes |
| :--- | :--- | :--- |
| Interaction timing | `--tn-duration-fast` (`120ms`) | Keep micro-feedback crisp and responsive |
| Focus indicator | `2px solid var(--tn-ring)` | Visible only on `:focus-visible` |
