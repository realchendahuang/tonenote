/* ==========================================================================
 * Tone UI Motion Audit Core — Self-Contained Browser Probe Scripts
 *
 * Preloaded / evaluated inside target pages over CDP (both Node 22+ native
 * WebSocket CDP and Playwright CDPSession):
 *   - RAF_CLOCK_SCRIPT: aligns requestAnimationFrame timestamps with
 *     performance.now() so Animation.setPlaybackRate(0.1) never causes negative
 *     elapsed progress in JS rAF animations.
 *   - LOAF_OBSERVER_SCRIPT: records Long Animation Frames (>50ms).
 *   - DESCRIBE_ANIMATION_SCRIPT / DESCRIBE_NODE_SCRIPT: resolves target label,
 *     animated props, minScale, origin-translate exemption, non-uniform aspect
 *     distortion (>= 1.35x on >= 80px content containers), scroll flash-replay,
 *     iframe & Escape-overlay isolation.
 *   - DISCOVER_COMPONENTS_SCRIPT: Tone UI `[data-slot]` + generic ARIA/HTML
 *     discovery for overlays, tabs, accordions, and above-the-fold buttons.
 *   - OVERLAY_API_SCRIPT / OVERLAY_INFO_SCRIPT: fresh overlay detection,
 *     rAF visual-signature tracker for script-driven motion, focus/scroll-lock
 *     & anchor-gap sampling.
 * ========================================================================== */

export const RAF_CLOCK_SCRIPT = String.raw`(() => {
  if (window.__toneMotionRafPatched) return;
  window.__toneMotionRafPatched = true;
  const origRaf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (cb) => origRaf(() => cb(performance.now()));
})()`;

export const LOAF_OBSERVER_SCRIPT = String.raw`(() => {
  if (window.__toneLongFrames) return;
  window.__toneLongFrames = [];
  window.__toneMotionMuteWindows = [];
  try {
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        window.__toneLongFrames.push({
          duration: Math.round(entry.duration),
          blocking: Math.round(typeof entry.blockingDuration === "number" ? entry.blockingDuration : entry.duration),
          start: entry.startTime,
          end: entry.startTime + entry.duration,
        });
      }
    }).observe({ type: "long-animation-frame", buffered: true });
  } catch {}
})()`;

export const DESCRIBE_ANIMATION_SCRIPT = String.raw`function () {
  const effect = this.effect;
  const el = effect && effect.target;
  if (!el || !el.getBoundingClientRect) return {};
  let inIframe = false;
  try { inIframe = (el.ownerDocument?.defaultView || window) !== window.top; } catch { inIframe = true; }
  let fixedOrSticky = false;
  for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
    const pos = getComputedStyle(n).position;
    if (pos === "fixed" || pos === "sticky") { fixedOrSticky = true; break; }
  }
  const inEscOverlay = Boolean(el.closest && el.closest("[data-tone-mc-esc-target]"));
  const r = el.getBoundingClientRect();
  const name = el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + [...el.classList].slice(0, 2).map((c) => "." + c).join("");
  const text = (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 24);
  const tag = el.tagName.toLowerCase();
  const cls = typeof el.className === "string" ? el.className : "";
  const isCore = !inIframe && el.getAttribute("aria-hidden") !== "true" && !/^(img|picture|svg|canvas|video)$/.test(tag) && Boolean(text) && !/(bg|plate|fg|backdrop|marquee|blob)/i.test(cls) && (/^(h[1-6]|p|a|button|label|li|span|strong|em)$/.test(tag) || el.matches("[role=button], [class*=title], [class*=lead], [class*=copy], [class*=cta], [class*=action], [class*=sub], [class*=eyebrow], [class*=kicker], [class*=badge]"));
  const w = el.offsetWidth || r.width;
  const h = el.offsetHeight || r.height;
  const hasContent = Boolean((el.innerText || "").trim()) || /^(img|picture|video|canvas|svg|iframe)$/i.test(el.tagName) || Boolean(el.querySelector("img, picture, video, canvas, svg, iframe")) || [...el.children].some((c) => { const cs = getComputedStyle(c); const cr = c.getBoundingClientRect(); return cs.display !== "none" && cs.visibility !== "hidden" && cr.width > 4 && cr.height > 4; });
  const frames = effect.getKeyframes ? effect.getKeyframes() : [];
  const props = new Set();
  let minScale = null;
  let hasOriginTranslate = false;
  let nonUniform = null;
  const checkPair = (sx, sy) => {
    if (inIframe || Math.max(w, h) < 80 || !hasContent) return;
    const ax = Math.abs(sx), ay = Math.abs(sy);
    if (Math.max(ax, ay) <= 0.05) return;
    const ratio = Math.max(Math.max(ax, 0.01) / Math.max(ay, 0.01), Math.max(ay, 0.01) / Math.max(ax, 0.01));
    if (ratio >= 1.35 && (!nonUniform || ratio > nonUniform.ratio)) {
      nonUniform = { ratio: Number(ratio.toFixed(2)), sx: Number(ax.toFixed(2)), sy: Number(ay.toFixed(2)) };
    }
  };
  const translateDist = (s, trProp) => {
    let best = 0;
    for (const m of s.matchAll(/translate(?:3d)?\(\s*(-?[\d.]+)px(?:\s*,\s*(-?[\d.]+)px)?/g)) best = Math.max(best, Math.hypot(+m[1], +(m[2] || 0)));
    for (const m of s.matchAll(/translate[XY]\(\s*(-?[\d.]+)px/g)) best = Math.max(best, Math.abs(+m[1]));
    for (const m of s.matchAll(/matrix\(\s*-?[\d.e-]+\s*,\s*-?[\d.e-]+\s*,\s*-?[\d.e-]+\s*,\s*-?[\d.e-]+\s*,\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)/g)) best = Math.max(best, Math.hypot(+m[1], +m[2]));
    for (const m of s.matchAll(/matrix3d\((?:\s*-?[\d.e-]+\s*,){12}\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)/g)) best = Math.max(best, Math.hypot(+m[1], +m[2]));
    if (trProp && trProp !== "none") {
      const nums = String(trProp).split(/\s+/).map((x) => parseFloat(x) || 0);
      best = Math.max(best, Math.hypot(nums[0] || 0, nums[1] || 0));
    }
    return best;
  };
  for (const f of frames) {
    let frameMinScale = null;
    const frameTr = translateDist(String(f.transform || ""), f.translate);
    for (const [k, v] of Object.entries(f)) {
      if (["offset", "easing", "composite", "computedOffset"].includes(k)) continue;
      props.add(k);
      const s = String(v);
      const scales = [];
      for (const m of s.matchAll(/scale(3d)?\(\s*(-?[\d.]+)\s*(?:,\s*(-?[\d.]+))?/g)) {
        const sx = +m[2], sy = m[3] === undefined ? +m[2] : +m[3];
        scales.push(Math.max(Math.abs(sx), Math.abs(sy)));
        checkPair(sx, sy);
      }
      const sxM = /scaleX\(\s*(-?[\d.]+)\s*\)/i.exec(s);
      const syM = /scaleY\(\s*(-?[\d.]+)\s*\)/i.exec(s);
      if (sxM || syM) checkPair(sxM ? +sxM[1] : 1, syM ? +syM[1] : 1);
      for (const m of s.matchAll(/matrix\(\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)/g)) {
        const sx = Math.hypot(+m[1], +m[2]), sy = Math.hypot(+m[3], +m[4]);
        scales.push(Math.max(sx, sy));
        checkPair(sx, sy);
      }
      for (const m of s.matchAll(/matrix3d\(\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)\s*,\s*-?[\d.e-]+\s*,\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)/g)) {
        const sx = Math.hypot(+m[1], +m[2], +m[3]), sy = Math.hypot(+m[4], +m[5], +m[6]);
        scales.push(Math.max(sx, sy));
        checkPair(sx, sy);
      }
      if (k === "scale" && s !== "none") {
        const nums = s.split(/\s+/).map(Number).filter((n) => !isNaN(n));
        if (nums.length) {
          scales.push(nums.length === 1 ? Math.abs(nums[0]) : Math.max(Math.abs(nums[0]), Math.abs(nums[1])));
          if (nums.length >= 2) checkPair(nums[0], nums[1]);
        }
      }
      for (const n of scales) {
        minScale = minScale === null ? n : Math.min(minScale, n);
        frameMinScale = frameMinScale === null ? n : Math.min(frameMinScale, n);
      }
    }
    if (frameMinScale !== null && frameMinScale < 0.5 && frameTr >= 24) hasOriginTranslate = true;
  }
  const op0 = frames.length && frames[0].opacity !== undefined ? parseFloat(frames[0].opacity) : NaN;
  const op1 = frames.length && frames[frames.length - 1].opacity !== undefined ? parseFloat(frames[frames.length - 1].opacity) : NaN;
  const wasVis = Boolean(window.__toneMotionWasVisible && window.__toneMotionWasVisible.has(el));
  const flashReplay = Boolean(!inIframe && !fixedOrSticky && wasVis && !isNaN(op0) && !isNaN(op1) && op0 < 0.25 && op1 > 0.75);
  if (this.transitionProperty) props.add(this.transitionProperty);
  return {
    target: name + (text ? ' "' + text + '"' : ""),
    props: [...props],
    minScale,
    hasOriginTranslate,
    nonUniform,
    flashReplay,
    inEscOverlay,
    area: (w * h) / Math.max(1, innerWidth * innerHeight),
    top: r.top + scrollY,
    inIframe,
    fixedOrSticky,
    isCore,
  };
}`;

export const DESCRIBE_NODE_SCRIPT = String.raw`function (name, type) {
  const el = this.nodeType === 1 ? this : this.parentElement;
  if (!el) return {};
  let inIframe = false;
  try { inIframe = (el.ownerDocument?.defaultView || window) !== window.top; } catch { inIframe = true; }
  let fixedOrSticky = false;
  for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
    const pos = getComputedStyle(n).position;
    if (pos === "fixed" || pos === "sticky") { fixedOrSticky = true; break; }
  }
  const r = el.getBoundingClientRect();
  const label = el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + [...el.classList].slice(0, 2).map((c) => "." + c).join("");
  const text = (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 24);
  const tag = el.tagName.toLowerCase();
  const cls = typeof el.className === "string" ? el.className : "";
  const isCore = !inIframe && el.getAttribute("aria-hidden") !== "true" && !/^(img|picture|svg|canvas|video)$/.test(tag) && Boolean(text) && !/(bg|plate|fg|backdrop|marquee|blob)/i.test(cls) && (/^(h[1-6]|p|a|button|label|li|span|strong|em)$/.test(tag) || el.matches("[role=button], [class*=title], [class*=lead], [class*=copy], [class*=cta], [class*=action], [class*=sub], [class*=eyebrow], [class*=kicker], [class*=badge]"));
  const props = new Set();
  let minScale = null;
  let hasOriginTranslate = false;
  let nonUniform = null;
  let startOpacity = null;
  let endOpacity = null;
  const inEscOverlay = Boolean(el.closest && el.closest("[data-tone-mc-esc-target]"));
  const w = el.offsetWidth || r.width;
  const h = el.offsetHeight || r.height;
  const hasContent = Boolean((el.innerText || "").trim()) || /^(img|picture|video|canvas|svg|iframe)$/i.test(el.tagName) || Boolean(el.querySelector("img, picture, video, canvas, svg, iframe")) || [...el.children].some((c) => { const cs = getComputedStyle(c); const cr = c.getBoundingClientRect(); return cs.display !== "none" && cs.visibility !== "hidden" && cr.width > 4 && cr.height > 4; });
  const checkPair = (sx, sy) => {
    if (inIframe || Math.max(w, h) < 80 || !hasContent) return;
    const ax = Math.abs(sx), ay = Math.abs(sy);
    if (Math.max(ax, ay) <= 0.05) return;
    const ratio = Math.max(Math.max(ax, 0.01) / Math.max(ay, 0.01), Math.max(ay, 0.01) / Math.max(ax, 0.01));
    if (ratio >= 1.35 && (!nonUniform || ratio > nonUniform.ratio)) {
      nonUniform = { ratio: Number(ratio.toFixed(2)), sx: Number(ax.toFixed(2)), sy: Number(ay.toFixed(2)) };
    }
  };
  const translateDist = (v) => {
    let best = 0;
    for (const m of v.matchAll(/translate(?:3d)?\(\s*(-?[\d.]+)px(?:\s*,\s*(-?[\d.]+)px)?/g)) best = Math.max(best, Math.hypot(+m[1], +(m[2] || 0)));
    for (const m of v.matchAll(/translate[XY]\(\s*(-?[\d.]+)px/g)) best = Math.max(best, Math.abs(+m[1]));
    for (const m of v.matchAll(/matrix\(\s*-?[\d.e-]+\s*,\s*-?[\d.e-]+\s*,\s*-?[\d.e-]+\s*,\s*-?[\d.e-]+\s*,\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)/g)) best = Math.max(best, Math.hypot(+m[1], +m[2]));
    return best;
  };
  const inspectScaleStr = (prop, v) => {
    const found = [];
    for (const m of v.matchAll(/scale(3d)?\(\s*(-?[\d.]+)\s*(?:,\s*(-?[\d.]+))?/g)) {
      const sx = +m[2], sy = m[3] === undefined ? +m[2] : +m[3];
      found.push(Math.max(Math.abs(sx), Math.abs(sy)));
      checkPair(sx, sy);
    }
    const sxM = /scaleX\(\s*(-?[\d.]+)\s*\)/i.exec(v);
    const syM = /scaleY\(\s*(-?[\d.]+)\s*\)/i.exec(v);
    if (sxM || syM) checkPair(sxM ? +sxM[1] : 1, syM ? +syM[1] : 1);
    for (const m of v.matchAll(/matrix\(\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)/g)) {
      const sx = Math.hypot(+m[1], +m[2]), sy = Math.hypot(+m[3], +m[4]);
      found.push(Math.max(sx, sy));
      checkPair(sx, sy);
    }
    for (const m of v.matchAll(/matrix3d\(\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)\s*,\s*-?[\d.e-]+\s*,\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)\s*,\s*(-?[\d.e-]+)/g)) {
      const sx = Math.hypot(+m[1], +m[2], +m[3]), sy = Math.hypot(+m[4], +m[5], +m[6]);
      found.push(Math.max(sx, sy));
      checkPair(sx, sy);
    }
    if (prop === "scale" && v !== "none") {
      const n = v.split(/\s+/).map(Number).filter((x) => !isNaN(x));
      if (n.length) {
        found.push(n.length === 1 ? Math.abs(n[0]) : Math.max(Math.abs(n[0]), Math.abs(n[1])));
        if (n.length >= 2) checkPair(n[0], n[1]);
      }
    }
    for (const n of found) minScale = minScale === null ? n : Math.min(minScale, n);
    if (found.some((n) => n < 0.5) && translateDist(v) >= 24) hasOriginTranslate = true;
  };
  if (type === "CSSTransition") props.add(name);
  else {
    const visit = (rules) => {
      for (const rule of rules) {
        if (rule.type === CSSRule.KEYFRAMES_RULE && rule.name === name) {
          const krs = [...rule.cssRules];
          krs.forEach((k, idx) => {
            for (let i = 0; i < k.style.length; i++) {
              const prop = k.style[i];
              props.add(prop);
              const v = k.style.getPropertyValue(prop);
              inspectScaleStr(prop, v);
              if (prop === "opacity") {
                const num = parseFloat(v);
                if (!isNaN(num)) {
                  if (idx === 0) startOpacity = num;
                  if (idx === krs.length - 1) endOpacity = num;
                }
              }
            }
          });
        } else if (rule.cssRules) visit(rule.cssRules);
      }
    };
    for (const sheet of document.styleSheets) {
      try { visit(sheet.cssRules); } catch {}
    }
  }
  const wasVis = Boolean(window.__toneMotionWasVisible && window.__toneMotionWasVisible.has(el));
  const flashReplay = Boolean(!inIframe && !fixedOrSticky && wasVis && startOpacity !== null && endOpacity !== null && startOpacity < 0.25 && endOpacity > 0.75);
  return {
    target: label + (text ? ' "' + text + '"' : ""),
    props: [...props],
    minScale,
    hasOriginTranslate,
    nonUniform,
    flashReplay,
    inEscOverlay,
    area: (w * h) / Math.max(1, innerWidth * innerHeight),
    top: r.top + scrollY,
    inIframe,
    fixedOrSticky,
    isCore,
  };
}`;

export const DISCOVER_COMPONENTS_SCRIPT = String.raw`((rootSelector) => {
  const scope = rootSelector ? document.querySelector(rootSelector) : document;
  if (!scope) return { overlays: [], tabs: [], accordions: [], buttons: [] };
  const visible = (el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return s.display !== "none" && s.visibility !== "hidden" && Number(s.opacity) > 0.05 && r.width > 4 && r.height > 4;
  };
  const sel = (el) => {
    if (el.id && document.querySelectorAll("#" + CSS.escape(el.id)).length === 1) return "#" + CSS.escape(el.id);
    const parts = [];
    for (let n = el; n && n !== document.body && parts.length < 8; n = n.parentElement) {
      let part = n.tagName.toLowerCase();
      const same = n.parentElement ? [...n.parentElement.children].filter((c) => c.tagName === n.tagName) : [];
      if (same.length > 1) part += ":nth-of-type(" + (same.indexOf(n) + 1) + ")";
      parts.unshift(part);
      const anchor = n.parentElement && n.parentElement !== document.body && n.parentElement.id
        ? "#" + CSS.escape(n.parentElement.id) + " > "
        : n.parentElement === document.body
          ? "body > "
          : "";
      const candidate = anchor + parts.join(" > ");
      const hits = anchor ? document.querySelectorAll(candidate) : [];
      if (anchor && hits.length === 1 && hits[0] === el) return candidate;
    }
    const full = "body > " + parts.join(" > ");
    try {
      return document.querySelector(full) === el ? full : null;
    } catch {
      return null;
    }
  };
  const label = (el) => (el.getAttribute("aria-label") || el.innerText || el.title || "").trim().replace(/\s+/g, " ").slice(0, 24);
  const OPEN_WORDS = /(菜单|更多|设置|分享|打开|新建|筛选|选择|详情|编辑|删除|登录|注册|弹窗|抽屉|menu|more|open|share|filter|settings|options|select|edit|delete|new|create|sign|login|dialog|modal|sheet|drawer|popover|⋯|…|\.\.\.)/i;
  const LEAVE_WORDS = /(退出|登出|注销|log ?out|sign ?out|github|twitter|sponsor|copy|复制)/i;

  const toneOverlayTriggers = "[data-slot=dialog-trigger], [data-slot=sheet-trigger], [data-slot=drawer-trigger], [data-slot=popover-trigger], [data-slot=dropdown-menu-trigger], [data-tone-dialog-trigger], [data-tone-popover-trigger], [data-theme-studio-trigger]";
  const clickables = [
    ...scope.querySelectorAll(
      toneOverlayTriggers +
        ", button, [role=button], a[href^='#'], summary, [aria-haspopup], [aria-expanded], [aria-controls], [popovertarget], [commandfor], [data-bs-toggle], [data-toggle], [data-modal], [data-dialog], [data-drawer], [data-preview]"
    ),
  ].filter(
    (el) =>
      visible(el) &&
      !el.disabled &&
      el.getAttribute("aria-disabled") !== "true" &&
      el.getAttribute("aria-hidden") !== "true" &&
      !el.closest("[aria-hidden='true']") &&
      !el.closest("[data-tone-inspector-root]")
  );

  const uniqueClickables = [...new Set(clickables)];
  const overlays = [];
  const seen = new Set();
  const seenCardKind = new Set();

  for (const el of uniqueClickables) {
    if (el.closest("[role=tablist]") || el.tagName === "SUMMARY") continue;
    if (el.matches("[data-slot=accordion-trigger], [data-slot=collapsible-trigger]")) continue;
    const isToneTrigger = el.matches(toneOverlayTriggers);
    const isCardPreview = el.matches("[data-modal], [data-dialog], [data-drawer], [data-preview]");
    const hinted =
      isToneTrigger ||
      isCardPreview ||
      el.hasAttribute("aria-haspopup") ||
      el.hasAttribute("popovertarget") ||
      el.hasAttribute("commandfor") ||
      el.hasAttribute("data-bs-toggle") ||
      el.hasAttribute("data-toggle");
    if (LEAVE_WORDS.test(label(el))) continue;
    if (!hinted && !OPEN_WORDS.test(label(el))) continue;
    if (isCardPreview) {
      const kindKey = el.tagName + ":" + [...el.classList].sort().join(".");
      if (seenCardKind.has(kindKey)) continue;
      seenCardKind.add(kindKey);
    }
    const s = sel(el);
    if (!s || seen.has(s)) continue;
    seen.add(s);
    overlays.push({ selector: s, label: label(el) });
  }

  const tabs = [...scope.querySelectorAll("[role=tablist]")]
    .filter(visible)
    .map((list) => {
      const items = [...list.querySelectorAll("[role=tab]")].filter((t) => visible(t) && !t.disabled && t.getAttribute("aria-disabled") !== "true");
      const target = items.find((t) => t.getAttribute("aria-selected") !== "true") || items[1];
      const s = target && sel(target);
      return s ? { selector: s, label: label(target) } : null;
    })
    .filter(Boolean);

  const accordions = [
    ...scope.querySelectorAll(
      "[data-slot=accordion-trigger], [data-slot=collapsible-trigger], details > summary, [aria-expanded][aria-controls]"
    ),
  ]
    .filter(
      (el) =>
        visible(el) &&
        !el.disabled &&
        el.getAttribute("aria-disabled") !== "true" &&
        (el.tagName === "SUMMARY" ||
          el.matches("[data-slot=accordion-trigger], [data-slot=collapsible-trigger]") ||
          (!el.hasAttribute("aria-haspopup") && !el.matches(toneOverlayTriggers)))
    )
    .slice(0, 4)
    .map((el) => ({ selector: sel(el), label: label(el) }))
    .filter((x) => Boolean(x.selector));

  const accSet = new Set(accordions.map((a) => a.selector));
  const buttons = [
    ...scope.querySelectorAll("button, [role=button], a.button, a.btn, a[class*=button], a[class*=btn]"),
  ]
    .filter((el) => {
      if (!visible(el) || el.disabled || el.getAttribute("aria-disabled") === "true") return false;
      if (el.getAttribute("role") === "tab" || el.closest("[role=tablist]")) return false;
      if (el.closest("[data-tone-inspector-root]")) return false;
      const r = el.getBoundingClientRect();
      return r.top < innerHeight && r.bottom > 0 && r.width >= 56;
    })
    .slice(0, 6)
    .map((el) => ({ selector: sel(el), label: label(el) }))
    .filter((x) => Boolean(x.selector));

  return {
    overlays: overlays.filter((o) => !accSet.has(o.selector)).slice(0, 10),
    tabs: tabs.slice(0, 4),
    accordions,
    buttons,
  };
})`;

export const OVERLAY_API_SCRIPT = String.raw`(() => {
  const OV = 'dialog, [role=dialog], [role=alertdialog], [role=menu], [role=listbox], [role=tooltip], [popover], [aria-modal=true], [data-tone-floating-popup="true"], .tone-popup-motion, .tone-dialog-motion, .tone-drawer-motion, [data-slot=dialog-content], [data-slot=sheet-content], [data-slot=drawer-content], [data-slot=popover-content], [class*=modal], [class*=Modal], [class*=drawer], [class*=Drawer], [class*=sheet], [class*=Sheet], [class*=popover], [class*=Popover], [class*=dropdown], [class*=Dropdown], [class*=menu], [class*=Menu], [class*=dialog], [class*=Dialog], [class*=toast], [class*=Toast]';
  const visible = (el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return s.display !== "none" && s.visibility !== "hidden" && Number(s.opacity) > 0.02 && r.width > 8 && r.height > 8;
  };
  const floating = (el) => {
    if (el.getAttribute("role") === "presentation") return false;
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return (s.position === "fixed" || s.position === "absolute") && r.width * r.height > innerWidth * innerHeight * 0.01;
  };
  const near = (el) => {
    const r = el.getBoundingClientRect();
    return r.bottom > -innerHeight && r.top < innerHeight * 2 && r.right > -innerWidth && r.left < innerWidth * 2;
  };
  const candidates = () => [
    ...new Set([
      ...document.querySelectorAll(OV),
      ...[...document.body.querySelectorAll("*")].filter(floating),
    ]),
  ].filter((el) => !el.closest("[data-tone-inspector-root]"));
  const fresh = () =>
    candidates().filter(
      (el) => !el.dataset.toneMcSeen && !el.dataset.toneMcNoise && near(el) && (visible(el) || el.getAnimations().length > 0)
    );
  const sig = (el) => {
    if (!el.isConnected) return "gone";
    let o = 1;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.display === "none" || s.visibility === "hidden") return "hidden";
      o *= Number(s.opacity);
    }
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return [o.toFixed(2), r.left.toFixed(1), r.top.toFixed(1), r.width.toFixed(1), r.height.toFixed(1), s.clipPath, s.filter].join("|");
  };
  let watching = null;
  return {
    mark() {
      for (const el of candidates()) if (visible(el)) el.dataset.toneMcSeen = "1";
    },
    noise() {
      for (const el of fresh()) el.dataset.toneMcNoise = "1";
    },
    find() {
      const f = fresh();
      const top = f.filter((el) => !f.some((o) => o !== el && o.contains(el)));
      const isSemantic = (el) =>
        el.matches('dialog,[role=dialog],[role=alertdialog],[aria-modal=true],[role=menu],[role=listbox],[data-tone-floating-popup="true"],.tone-popup-motion,.tone-dialog-motion,.tone-drawer-motion,[data-slot=dialog-content],[data-slot=sheet-content],[data-slot=drawer-content],[data-slot=popover-content]')
          ? 1
          : 0;
      top.sort(
        (a, b) =>
          isSemantic(b) - isSemantic(a) ||
          b.getBoundingClientRect().width * b.getBoundingClientRect().height -
            a.getBoundingClientRect().width * a.getBoundingClientRect().height
      );
      return top;
    },
    watch(getEls, ms = 1500) {
      if (watching) watching.on = false;
      const stats = new Map();
      const state = { stats, on: true };
      const t0 = performance.now();
      let scanned = -1e9;
      watching = state;
      const tick = () => {
        if (!state.on) return;
        const now = performance.now();
        if (now - scanned > (stats.size ? 100 : 30)) {
          scanned = now;
          for (const el of getEls()) {
            if (el && !stats.has(el) && stats.size < 8) {
              stats.set(el, { last: null, changes: 0, from: 0, to: 0 });
            }
          }
        }
        for (const [el, st] of stats) {
          const g = sig(el);
          if (st.last === null) st.last = g;
          else if (g !== st.last) {
            st.last = g;
            if (!st.changes) st.from = now;
            st.changes++;
            st.to = now;
          }
        }
        if (now - t0 < ms) requestAnimationFrame(tick);
        else state.on = false;
      };
      requestAnimationFrame(tick);
    },
    motionOf(ov) {
      if (!watching) return null;
      let best = null;
      for (const [el, st] of watching.stats) {
        if (ov && !(el === ov || ov.contains(el) || el.contains(ov))) continue;
        const m = { changes: st.changes, ms: st.changes ? Math.round(st.to - st.from) + 16 : 0 };
        if (!best || m.changes > best.changes) best = m;
      }
      return best;
    },
  };
})()`;

export const OVERLAY_INFO_SCRIPT = String.raw`((triggerSel, phase) => {
  const api = window.__toneMcOverlay;
  if (!api) return null;
  const trigger = document.querySelector(triggerSel);
  let ov = document.querySelector("[data-tone-mc-overlay]");
  if (!ov && phase === "open") {
    const found = api.find();
    ov = found[0] || null;
    if (ov) ov.dataset.toneMcOverlay = "1";
  }
  if (!ov) return null;
  const anims = document.getAnimations().filter(
    (a) =>
      a.effect &&
      a.effect.target &&
      (a.effect.target === ov ||
        ov.contains(a.effect.target) ||
        (a.effect.target.contains && a.effect.target.contains(ov)) ||
        (getComputedStyle(a.effect.target).position === "fixed" &&
          a.effect.target.getBoundingClientRect().width >= innerWidth * 0.9))
  );
  const scales = [];
  for (const a of anims) {
    for (const f of a.effect.getKeyframes()) {
      const t = String(f.transform || "") + " " + String(f.scale || "");
      for (const m of t.matchAll(/scale(?:3d)?\(\s*([\d.]+)\s*(?:,\s*([\d.]+))?/gi)) {
        scales.push(Math.max(+m[1], m[2] === undefined ? +m[1] : +m[2]));
      }
      if (f.scale && f.scale !== "none") {
        const v = String(f.scale).split(/\s+/).map(Number).filter((n) => !isNaN(n));
        if (v.length) scales.push(v.length === 1 ? Math.abs(v[0]) : Math.max(Math.abs(v[0]), Math.abs(v[1])));
      }
    }
  }
  const timings = anims
    .map((a) => {
      const t = a.effect.getTiming();
      return (Number(t.delay) || 0) + (Number(t.duration) || 0);
    })
    .filter((d) => d > 0);
  const r = ov.getBoundingClientRect();
  const tr = trigger ? trigger.getBoundingClientRect() : null;
  const s = getComputedStyle(ov);
  const explicitNonModal = ov.getAttribute("aria-modal") === "false";
  const modal =
    !explicitNonModal &&
    (ov.matches(
      "dialog:modal, [aria-modal=true], [role=dialog], [role=alertdialog], [data-slot=dialog-content], [data-slot=sheet-content], [data-slot=drawer-content], [class*=modal], [class*=Modal], [class*=drawer], [class*=Drawer], [class*=sheet], [class*=Sheet]"
    ) ||
      r.width * r.height > innerWidth * innerHeight * 0.25);
  const gap = tr
    ? Math.max(
        0,
        Math.max(r.left - tr.right, tr.left - r.right, 0) +
          Math.max(r.top - tr.bottom, tr.top - r.bottom, 0)
      )
    : null;
  const visibleNow =
    s.display !== "none" &&
    s.visibility !== "hidden" &&
    Number(s.opacity) > 0.02 &&
    r.width > 8 &&
    r.height > 8 &&
    ov.isConnected;
  const root = document.scrollingElement || document.documentElement;
  const locked =
    ["hidden", "clip"].includes(getComputedStyle(document.body).overflowY) ||
    ["hidden", "clip"].includes(getComputedStyle(document.documentElement).overflowY) ||
    Boolean(document.querySelector("dialog:modal"));
  const name =
    ov.tagName.toLowerCase() +
    (ov.id ? "#" + ov.id : "") +
    [...ov.classList].slice(0, 2).map((c) => "." + c).join("") +
    (ov.getAttribute("role") ? "[role=" + ov.getAttribute("role") + "]" : "");
  return {
    name,
    modal,
    gap: gap === null ? null : Math.round(gap),
    animations: anims.length,
    maxMs: Math.round(Math.max(0, ...timings)),
    minScale: scales.length ? Math.min(...scales) : null,
    focusInside: ov.contains(document.activeElement),
    focusOnTrigger: document.activeElement === trigger,
    visible: visibleNow,
    locked,
    scrollable: root.scrollHeight > innerHeight + 10,
    js: api.motionOf(ov),
  };
})`;

export const SNAPSHOT_STYLE_SCRIPT = String.raw`((selector) => {
  const el = document.querySelector(selector);
  if (!el) return "";
  const pick = (e) => {
    const s = getComputedStyle(e);
    return [s.transform, s.scale, s.translate, s.backgroundColor, s.boxShadow, s.opacity, s.filter, s.color, s.borderColor].join("|");
  };
  return [el, ...el.querySelectorAll("*")].slice(0, 20).map(pick).join("§");
})`;

export const MARK_SCROLL_VISIBLE_SCRIPT = String.raw`(() => {
  const set = new WeakSet();
  const effOpacity = (el) => {
    let o = 1;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.display === "none" || s.visibility === "hidden") return 0;
      o *= Number(s.opacity);
    }
    return o;
  };
  for (const el of document.body.querySelectorAll("*")) {
    const r = el.getBoundingClientRect();
    if (r.width <= 4 || r.height <= 4) continue;
    if (r.top + scrollY < innerHeight * 0.45) continue;
    let fixed = false;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const pos = getComputedStyle(n).position;
      if (pos === "fixed" || pos === "sticky") { fixed = true; break; }
    }
    if (fixed) continue;
    if (effOpacity(el) > 0.8) set.add(el);
  }
  window.__toneMotionWasVisible = set;
  return true;
})()`;
