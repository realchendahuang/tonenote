/* ==========================================================================
 * Tone UI Motion Audit Core — In-Browser Static CSS Stylesheet Scanner
 *
 * Traverses all accessible CSSStyleSheet rules (recursing into @media,
 * @layer, @supports) with `var(--token, fallback)` expansion and paren-aware
 * transition shorthand parsing so Tone UI's `--tone-dur-*` / `--tone-ease-*`
 * variables are accurately resolved:
 *   - Detects `transition: all`
 *   - Detects large-container layout reflow transitions (`width|height|top|left|right|bottom|inset`)
 *     while deliberately exempting `max-height`, `min-height`, and small controls (<= 5% viewport area)
 *   - Counts `@media (prefers-reduced-motion: ...)` coverage
 *   - Flags `@keyframes` scaling both axes from < 0.5
 * ========================================================================== */

export const AUDIT_STYLES_SCRIPT = String.raw`(() => {
  const layoutRe = /^(width|height|top|left|right|bottom|inset)$/i;
  const rootStyle = getComputedStyle(document.documentElement);

  const resolveVars = (input, depth = 0) => {
    if (!input || !input.includes("var(") || depth > 6) return input || "";
    let out = "";
    let i = 0;
    while (i < input.length) {
      const idx = input.indexOf("var(", i);
      if (idx < 0) {
        out += input.slice(i);
        break;
      }
      out += input.slice(i, idx);
      let pos = idx + 4;
      let paren = 1;
      while (pos < input.length && paren > 0) {
        if (input[pos] === "(") paren++;
        else if (input[pos] === ")") paren--;
        pos++;
      }
      const inner = input.slice(idx + 4, pos - 1);
      // Split custom property name from optional fallback at top-level comma
      let commaIdx = -1;
      let d = 0;
      for (let k = 0; k < inner.length; k++) {
        if (inner[k] === "(") d++;
        else if (inner[k] === ")") d = Math.max(0, d - 1);
        else if (inner[k] === "," && d === 0) {
          commaIdx = k;
          break;
        }
      }
      const varName = (commaIdx >= 0 ? inner.slice(0, commaIdx) : inner).trim();
      const fallback = commaIdx >= 0 ? inner.slice(commaIdx + 1).trim() : "";
      const rawVal = varName.startsWith("--") ? rootStyle.getPropertyValue(varName).trim() : "";
      const chosen = rawVal || fallback;
      out += chosen ? resolveVars(chosen, depth + 1) : input.slice(idx, pos);
      i = pos;
    }
    return out;
  };

  const effectiveScales = (transform, scaleProp) => {
    const out = [];
    for (const m of transform.matchAll(/scale(?:3d)?\(\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(?:,\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?))?/gi)) {
      const sx = Math.abs(+m[1]);
      const sy = m[2] === undefined ? sx : Math.abs(+m[2]);
      out.push(Math.max(sx, sy));
    }
    const sxM = /scaleX\(\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*\)/i.exec(transform);
    const syM = /scaleY\(\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*\)/i.exec(transform);
    if (sxM || syM) {
      out.push(Math.max(sxM ? Math.abs(+sxM[1]) : 1, syM ? Math.abs(+syM[1]) : 1));
    }
    for (const m of transform.matchAll(/matrix\(\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*,\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*,\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*,\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)/gi)) {
      out.push(Math.max(Math.hypot(+m[1], +m[2]), Math.hypot(+m[3], +m[4])));
    }
    for (const m of transform.matchAll(/matrix3d\(\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*,\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*,\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*,\s*[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?\s*,\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*,\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*,\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)/gi)) {
      out.push(Math.max(Math.hypot(+m[1], +m[2], +m[3]), Math.hypot(+m[4], +m[5], +m[6])));
    }
    if (scaleProp && scaleProp !== "none") {
      const v = scaleProp.split(/\s+/).map(Number).filter((n) => !isNaN(n));
      if (v.length) out.push(v.length === 1 ? Math.abs(v[0]) : Math.max(Math.abs(v[0]), Math.abs(v[1])));
    }
    return out;
  };

  const splitTop = (str, sepRe) => {
    const parts = [];
    let depth = 0;
    let cur = "";
    for (const ch of str) {
      if (ch === "(") depth++;
      else if (ch === ")") depth = Math.max(0, depth - 1);
      if (depth === 0 && sepRe.test(ch)) {
        if (cur.trim()) parts.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  };

  const parseTimeMs = (tok) => {
    const resolved = resolveVars(tok).trim();
    const m = /^([+-]?(?:\d+\.?\d*|\.\d+))(m?s)$/i.exec(resolved);
    if (!m) return null;
    return m[2].toLowerCase() === "ms" ? parseFloat(m[1]) : parseFloat(m[1]) * 1000;
  };

  const parseTransitions = (s) => {
    const rawProp = resolveVars(s.transitionProperty || "");
    const rawDur = resolveVars(s.transitionDuration || "");
    const rawTiming = resolveVars(s.transitionTimingFunction || "");
    const rawShort = resolveVars(s.transition || s.getPropertyValue("transition") || "");
    if (rawProp || rawDur) {
      const props = rawProp ? rawProp.split(",").map((p) => p.trim()).filter(Boolean) : ["all"];
      const durs = rawDur
        ? rawDur
            .split(",")
            .map((d) => d.trim())
            .filter(Boolean)
            .map((d) => {
              const parsed = parseTimeMs(d);
              return parsed === null ? -1 : parsed;
            })
        : [0];
      const timings = rawTiming ? splitTop(rawTiming, /,/) : [];
      const n = Math.max(props.length, durs.length);
      const items = [];
      for (let i = 0; i < n; i++) {
        items.push({
          prop: props[i % Math.max(1, props.length)] || "all",
          duration: durs[i % Math.max(1, durs.length)] ?? 0,
          timing: timings[i % Math.max(1, timings.length)] || "",
        });
      }
      return items;
    }
    if (!rawShort || /^\s*none\s*$/i.test(rawShort)) return [];
    const items = [];
    for (const seg of splitTop(rawShort, /,/)) {
      const toks = splitTop(seg, /\s/);
      if (!toks.length || toks.includes("none")) continue;
      let prop = "";
      let duration = null;
      let timing = "";
      for (const tok of toks) {
        const ms = parseTimeMs(tok);
        if (ms !== null) {
          if (duration === null) duration = ms;
          continue;
        }
        if (
          /^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)$/i.test(tok) ||
          /^(cubic-bezier|steps|linear)\(/i.test(tok)
        ) {
          timing = tok;
          continue;
        }
        if (/^var\(/i.test(tok)) {
          if (!timing) timing = tok;
          continue;
        }
        if (/^(normal|allow-discrete)$/i.test(tok)) continue;
        if (!prop) prop = tok;
      }
      if (!prop && duration !== null) prop = "all";
      if (prop || duration !== null) {
        items.push({ prop: prop || "all", duration: duration ?? -1, timing });
      }
    }
    return items;
  };

  const stripStatePseudos = (sel) =>
    sel
      .replace(/::?[a-z-]+(?:\([^)]*\))?/gi, (m) =>
        /^:(hover|focus|focus-visible|focus-within|active|visited|target)$/i.test(m) || /^::/.test(m)
          ? ""
          : m
      )
      .trim();

  const queryMatching = (sel) => {
    const found = [];
    for (const part of splitTop(sel, /,/)) {
      const clean = stripStatePseudos(part);
      if (!clean) continue;
      try {
        found.push(...document.querySelectorAll(clean));
      } catch {}
    }
    return [...new Set(found)];
  };

  const out = {
    transitionAll: [],
    scaleFromZero: [],
    layoutTransitions: [],
    reducedMotionRules: 0,
    unreadableSheets: 0,
  };

  const walk = (rules, inReduced) => {
    for (const rule of rules) {
      if (rule.type === CSSRule.MEDIA_RULE) {
        const rm = /prefers-reduced-motion/.test(rule.conditionText || rule.media?.mediaText || "");
        if (rm) out.reducedMotionRules++;
        walk(rule.cssRules, inReduced || rm);
        continue;
      }
      if (rule.cssRules && rule.type !== CSSRule.KEYFRAMES_RULE && rule.type !== CSSRule.STYLE_RULE) {
        walk(rule.cssRules, inReduced);
        continue;
      }
      if (rule.type === CSSRule.KEYFRAMES_RULE) {
        const scales = [];
        for (const k of rule.cssRules) {
          scales.push(...effectiveScales(k.style.transform || "", k.style.scale || ""));
        }
        if (scales.length && Math.min(...scales) < 0.5) {
          out.scaleFromZero.push("@keyframes " + rule.name);
        }
        continue;
      }
      if (rule.type !== CSSRule.STYLE_RULE || inReduced) {
        if (rule.cssRules) walk(rule.cssRules, inReduced);
        continue;
      }
      const s = rule.style;
      const sel = rule.selectorText || "";
      // Skip explicit instant-mode override blocks
      if (/data-tone-motion=["']?instant/i.test(sel)) continue;
      const trans = parseTransitions(s);
      const props = trans.map((t) => t.prop).filter(Boolean);
      const activeTrans = trans.filter((t) => t.duration > 0 || t.duration === -1);
      const hasActiveAll = activeTrans.some((t) => t.prop === "all");
      const rawShort = resolveVars(s.transition || s.getPropertyValue("transition") || "");
      const needsAllCheck =
        hasActiveAll ||
        (rawShort && /(^|[\s,])all([\s,]|$)/.test(rawShort) && !/\b0m?s\b/.test(rawShort)) ||
        (props.includes("all") && activeTrans.length > 0);
      const layoutItems = activeTrans.filter((t) => layoutRe.test(t.prop));
      // Defer DOM querySelectorAll until a rule actually defines transition:all or layout transitions
      if (needsAllCheck || layoutItems.length > 0) {
        const matchesPage = queryMatching(sel);
        if (needsAllCheck && (matchesPage.length > 0 || !sel.startsWith("."))) {
          out.transitionAll.push(sel);
        }
        if (layoutItems.length > 0) {
          const visibleBoxes = matchesPage
            .map((el) => {
              const r = el.getBoundingClientRect();
              return { w: el.offsetWidth || r.width, h: el.offsetHeight || r.height };
            })
            .filter((b) => b.w > 0 && b.h > 0);
          // Only flag stylesheets actually matched by large (> 5% viewport) visible elements on this page
          const hasLargeVisible = visibleBoxes.some(
            (b) => (b.w * b.h) / Math.max(1, innerWidth * innerHeight) > 0.05
          );
          if (hasLargeVisible) {
            out.layoutTransitions.push(
              sel + ": " + [...new Set(layoutItems.map((t) => t.prop))].join(", ")
            );
          }
        }
      }
      if (rule.cssRules) walk(rule.cssRules, inReduced);
    }
  };

  for (const sheet of document.styleSheets) {
    try {
      walk(sheet.cssRules, false);
    } catch {
      out.unreadableSheets++;
    }
  }
  out.transitionAll = [...new Set(out.transitionAll)];
  out.scaleFromZero = [...new Set(out.scaleFromZero)];
  out.layoutTransitions = [...new Set(out.layoutTransitions)];
  return out;
})()`;
