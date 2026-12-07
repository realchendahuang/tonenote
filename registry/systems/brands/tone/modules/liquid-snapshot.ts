// Tone UI Liquid Glass — Lightweight Canvas 2D DOM Snapshotter
// Paints a bounded DOM subtree into a Canvas 2D context for WebGL2 optical refraction and
// surrounding-color edge mirroring (MIRROR), with CORS taint safety, rigid-scroll detection,
// node-budget circuit breaking, and staggered settle-recapture scheduling.

export type ToneSnapshotRect = {
  left: number;
  top: number;
  right: number;
  bottom: number;
};

export type ToneSnapshotFound = {
  pinned: Element[];
  touched: boolean;
  loose: boolean;
  truncated: boolean;
};

export type ToneDomSnapshotOptions = {
  /** Viewport coordinates mapped to canvas (0, 0) in CSS px. */
  origin: { left: number; top: number };
  /** Only elements intersecting this viewport rect are visited. */
  region?: ToneSnapshotRect;
  /** Viewport rect where fixed/sticky elements are allowed to paint. */
  pinnedIn?: ToneSnapshotRect;
  /** Skip predicate for glass hosts and excluded siblings. */
  skip?: (element: Element) => boolean;
  /** Invoked when an async image or inline SVG finishes loading. */
  onStale?: () => void;
  /** Theme/cache invalidation key for inline SVG colorization. */
  cacheKey?: string;
  /** Maximum visited elements before circuit-breaking to protect main-thread frame budget. */
  maxNodes?: number;
  /** When true (used by full-viewport page sweeps), also composite live WebGL2 glass canvases in exact CSS z-order. */
  includeGlassCanvases?: boolean;
  /** Diagnostics filled during walk for rigid-scroll cache reuse. */
  found?: ToneSnapshotFound;
};

type SnapBox = { x: number; y: number; w: number; h: number };
type SnapDrawable = HTMLImageElement | HTMLCanvasElement | HTMLVideoElement;

const isSnapVisibleColor = (color: string) =>
  Boolean(color) &&
  color !== "transparent" &&
  !/rgba\(.*,\s*0\)$/.test(color) &&
  !/\/\s*0\)$/.test(color);

function splitTopLevel(text: string, separator: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "(") depth++;
    else if (ch === ")") depth--;
    else if (ch === separator && depth === 0) {
      parts.push(text.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(text.slice(start));
  return parts.map((p) => p.trim()).filter(Boolean);
}

const snapLengthOf = (token: string, span: number) =>
  token.endsWith("%") ? (span * parseFloat(token)) / 100 : parseFloat(token) || 0;

function snapAlong(token: string | undefined, free: number): number {
  if (!token) return free / 2;
  const calc = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(token);
  if (calc) {
    return (free * Number(calc[1])) / 100 + (calc[2] === "-" ? -1 : 1) * Number(calc[3]);
  }
  if (/^-?[\d.]/.test(token)) return snapLengthOf(token, free);
  return token === "left" || token === "top"
    ? 0
    : token === "right" || token === "bottom"
      ? free
      : free / 2;
}

function snapPlaceOf(position: string, freeX: number, freeY: number): [number, number] {
  let [a, b, c, d] = splitTopLevel(position, " ");
  if (d) {
    return [
      a === "right" ? freeX - snapAlong(b, freeX) : snapAlong(b, freeX),
      c === "bottom" ? freeY - snapAlong(d, freeY) : snapAlong(d, freeY),
    ];
  }
  if (a === "top" || a === "bottom" || b === "left" || b === "right") [a, b] = [b, a];
  return [snapAlong(a, freeX), snapAlong(b, freeY)];
}

/* ── CORS-clean source probing & caching ──────────────────────────────────── */

const snapVerdicts = new WeakMap<SnapDrawable, { key: string; ok: boolean }>();

function isSnapClean(source: SnapDrawable, key = ""): boolean {
  const known = snapVerdicts.get(source);
  if (known && known.key === key) return known.ok;
  let ok = false;
  try {
    const probe = document.createElement("canvas");
    probe.width = probe.height = 1;
    const ctx = probe.getContext("2d", { willReadFrequently: true });
    if (ctx) {
      ctx.drawImage(source, 0, 0, 1, 1);
      ctx.getImageData(0, 0, 1, 1);
      ok = true;
    }
  } catch {
    // Tainted cross-origin media or broken source.
  }
  snapVerdicts.set(source, { key, ok });
  return ok;
}

const snapWaiting = new WeakMap<HTMLImageElement, Set<() => void>>();

function isSnapLoaded(image: HTMLImageElement, onStale?: () => void): boolean {
  if (image.complete) return image.naturalWidth > 0;
  if (!onStale) return false;
  let cbs = snapWaiting.get(image);
  if (!cbs) {
    const pending = (cbs = new Set<() => void>());
    snapWaiting.set(image, pending);
    image.addEventListener(
      "load",
      () => {
        snapWaiting.delete(image);
        pending.forEach((notify) => notify());
      },
      { once: true }
    );
  }
  cbs.add(onStale);
  return false;
}

const isSnapSameOrigin = (src: string): boolean => {
  try {
    const url = new URL(src, window.location.href);
    return (
      url.protocol === "data:" ||
      url.protocol === "blob:" ||
      url.origin === window.location.origin
    );
  } catch {
    return false;
  }
};

const snapImageCopies = new Map<string, HTMLImageElement>();

function snapImageCopy(src: string): HTMLImageElement {
  let image = snapImageCopies.get(src);
  if (!image) {
    if (snapImageCopies.size > 160) snapImageCopies.clear();
    image = new Image();
    if (!isSnapSameOrigin(src)) image.crossOrigin = "anonymous";
    image.decoding = "async";
    image.src = src;
    snapImageCopies.set(src, image);
  }
  return image;
}

function drawSnapFitted(
  ctx: CanvasRenderingContext2D,
  source: SnapDrawable,
  sw: number,
  sh: number,
  box: SnapBox,
  radius: number,
  style: CSSStyleDeclaration
) {
  const fit = style.objectFit;
  let w = box.w;
  let h = box.h;
  if (fit !== "fill") {
    const contain = Math.min(box.w / sw, box.h / sh);
    const k =
      fit === "cover"
        ? Math.max(box.w / sw, box.h / sh)
        : fit === "none"
          ? 1
          : fit === "scale-down"
            ? Math.min(1, contain)
            : contain;
    w = sw * k;
    h = sh * k;
  }
  const [ox, oy] = snapPlaceOf(style.objectPosition, box.w - w, box.h - h);
  const clips = radius > 0 || w > box.w + 0.5 || h > box.h + 0.5;
  if (clips) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(box.x, box.y, box.w, box.h, radius);
    ctx.clip();
  }
  ctx.drawImage(source, box.x + ox, box.y + oy, w, h);
  if (clips) ctx.restore();
}

const snapSvgCache = new WeakMap<Element, { key: string; image: HTMLImageElement }>();
let snapSvgTaints = false;

function drawSnapSvg(
  ctx: CanvasRenderingContext2D,
  svg: SVGSVGElement,
  color: string,
  box: SnapBox,
  onStale: (() => void) | undefined,
  cacheKey: string
) {
  if (snapSvgTaints) return;
  const key = `${color}|${cacheKey}|${Math.round(box.w)}x${Math.round(box.h)}`;
  let entry = snapSvgCache.get(svg);
  if (!entry || entry.key !== key) {
    const clone = svg.cloneNode(true) as SVGSVGElement;
    const originals = [svg, ...svg.querySelectorAll("*")];
    const clones = [clone, ...clone.querySelectorAll("*")];
    originals.forEach((original, i) => {
      const style = window.getComputedStyle(original);
      const target = clones[i] as SVGElement;
      target.removeAttribute("class");
      target.style.fill = style.fill;
      target.style.stroke = style.stroke;
      target.style.animation = "none";
    });
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", String(box.w));
    clone.setAttribute("height", String(box.h));
    clone.style.color = color;
    const image = new Image();
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
      new XMLSerializer().serializeToString(clone)
    )}`;
    entry = { key, image };
    snapSvgCache.set(svg, entry);
  }
  if (!isSnapLoaded(entry.image, onStale)) return;
  if (isSnapClean(entry.image)) ctx.drawImage(entry.image, box.x, box.y, box.w, box.h);
  else snapSvgTaints = true;
}

/* ── CSS background gradients & image layers ──────────────────────────────── */

type SnapStop = { color: string; at: number | null; px: boolean };
type SnapGradient =
  | { kind: "linear"; repeating: boolean; stops: SnapStop[]; angle: number; corner: string }
  | {
      kind: "radial";
      repeating: boolean;
      stops: SnapStop[];
      circle: boolean;
      extent: string;
      size: string[];
      at: string;
    };
type SnapBackgroundLayer = { kind: "url"; src: string } | SnapGradient;

function parseSnapStops(args: string[], currentColor: string): SnapStop[] | null {
  const stops: SnapStop[] = [];
  for (const arg of args) {
    const tokens = splitTopLevel(arg, " ");
    const positions: string[] = [];
    while (tokens.length && /^-?[\d.]+(%|px)$/.test(tokens[tokens.length - 1])) {
      positions.unshift(tokens.pop() as string);
    }
    if (!tokens.length) continue;
    const color = tokens.join(" ").replace(/currentcolor/gi, currentColor);
    if (!positions.length) stops.push({ color, at: null, px: false });
    for (const pos of positions) {
      stops.push({ color, at: parseFloat(pos), px: pos.endsWith("px") });
    }
  }
  return stops.length > 1 ? stops : null;
}

function parseSnapBgLayer(text: string, currentColor: string): SnapBackgroundLayer | null {
  const url = /^url\((['"]?)(.*)\1\)$/.exec(text);
  if (url) return { kind: "url", src: url[2] };
  const gradient = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(text);
  if (!gradient) return null;
  const repeating = Boolean(gradient[1]);
  const args = splitTopLevel(gradient[3], ",");
  const first = args[0] ?? "";
  const head = first.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim();
  const spaceOnly = head === "" && first !== "";
  if (gradient[2] === "linear") {
    let angle = Math.PI;
    let corner = "";
    let isDirection = spaceOnly;
    if (/^to\s/.test(head)) {
      const v = /top/.test(head) ? "t" : /bottom/.test(head) ? "b" : "";
      const hz = /left/.test(head) ? "l" : /right/.test(head) ? "r" : "";
      if (v && hz) corner = v + hz;
      else {
        angle =
          ({ t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 } as Record<string, number>)[
            v || hz
          ] ?? Math.PI;
      }
      isDirection = true;
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(head)) {
      const n = parseFloat(head);
      angle = head.endsWith("turn")
        ? n * Math.PI * 2
        : head.endsWith("grad")
          ? (n * Math.PI) / 200
          : head.endsWith("rad")
            ? n
            : (n * Math.PI) / 180;
      isDirection = true;
    }
    const stops = parseSnapStops(isDirection ? args.slice(1) : args, currentColor);
    return stops && { kind: "linear", repeating, stops, angle, corner };
  }
  const isShape = spaceOnly || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(head);
  const [shape = "", at = "center"] = isShape ? head.split(/\s*\bat\s+/) : [];
  const size = shape.match(/-?[\d.]+(px|%)/g) ?? [];
  const stops = parseSnapStops(isShape ? args.slice(1) : args, currentColor);
  return (
    stops && {
      kind: "radial",
      repeating,
      stops,
      circle: /circle/.test(shape) || size.length === 1,
      extent: /(closest|farthest)-(side|corner)/.exec(shape)?.[0] ?? "farthest-corner",
      size,
      at,
    }
  );
}

const snapParsedBgs = new Map<string, (SnapBackgroundLayer | null)[]>();

function snapBgLayersOf(style: CSSStyleDeclaration): (SnapBackgroundLayer | null)[] {
  const value = style.backgroundImage;
  const key = /currentcolor/i.test(value) ? `${value}|${style.color}` : value;
  let layers = snapParsedBgs.get(key);
  if (!layers) {
    if (snapParsedBgs.size > 240) snapParsedBgs.clear();
    layers = splitTopLevel(value, ",").map((item) => parseSnapBgLayer(item, style.color));
    snapParsedBgs.set(key, layers);
  }
  return layers;
}

function snapClearOf(color: string): string {
  const legacy = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(color);
  if (legacy) return `rgba(${legacy[1]}, ${legacy[2]}, ${legacy[3]}, 0)`;
  const modern = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(color);
  return modern ? `${modern[1]} / 0)` : color;
}

function snapRampOf(stops: SnapStop[], length: number, repeating: boolean, reach = 1) {
  const at = stops.map((stop) =>
    stop.at === null ? null : stop.px ? stop.at / Math.max(length, 1e-6) : stop.at / 100
  );
  if (at[0] === null) at[0] = 0;
  if (at[at.length - 1] === null) at[at.length - 1] = 1;
  for (let i = 1; i < at.length; i++) {
    if (at[i] === null) {
      let j = i;
      while (at[j] === null) j++;
      const a = at[i - 1] as number;
      const b = Math.max(at[j] as number, a);
      for (let k = i; k < j; k++) at[k] = a + ((b - a) * (k - i + 1)) / (j - i + 1);
    }
    at[i] = Math.max(at[i] as number, at[i - 1] as number);
  }
  let list: [number, string][] = [];
  stops.forEach((stop, i) => {
    const p = at[i] as number;
    const before = stops[i - 1];
    const after = stops[i + 1];
    const fades = !isSnapVisibleColor(stop.color);
    const fromBefore = fades && Boolean(before) && isSnapVisibleColor(before.color);
    const toAfter = fades && Boolean(after) && isSnapVisibleColor(after.color);
    if (fromBefore) list.push([p, snapClearOf(before.color)]);
    if (toAfter) list.push([p, snapClearOf(after.color)]);
    if (!fromBefore && !toAfter) list.push([p, stop.color]);
  });
  let from = list[0][0];
  let to = list[list.length - 1][0];
  const period = to - from;
  if (repeating && period > 1e-4) {
    const first = Math.floor(-from / period);
    const count = Math.ceil((reach - from) / period) - first;
    if (count > 200) return null;
    const one = list;
    list = [];
    for (let k = first; k < first + count; k++) {
      for (const [p, color] of one) list.push([p + k * period, color]);
    }
    from += first * period;
    to = from + count * period;
  }
  const span = Math.max(to - from, 0.02 / Math.max(length, 1e-6));
  return {
    from,
    to: from + span,
    stops: list.map(([p, color]): [number, string] => [
      Math.min(1, Math.max(0, (p - from) / span)),
      color,
    ]),
  };
}

function fillSnapGradient(
  ctx: CanvasRenderingContext2D,
  gradient: SnapGradient,
  w: number,
  h: number
) {
  if (gradient.kind === "linear") {
    let angle = gradient.angle;
    if (gradient.corner) {
      const base = Math.atan2(h, w);
      angle =
        ({ tr: base, br: Math.PI - base, bl: Math.PI + base, tl: -base } as Record<string, number>)[
          gradient.corner
        ] ?? base;
    }
    const sin = Math.sin(angle);
    const cos = Math.cos(angle);
    const length = Math.abs(w * sin) + Math.abs(h * cos);
    const ramp = snapRampOf(gradient.stops, length, gradient.repeating);
    if (!ramp) return;
    const x = (t: number) => w / 2 + sin * length * (t - 0.5);
    const y = (t: number) => h / 2 - cos * length * (t - 0.5);
    const fill = ctx.createLinearGradient(x(ramp.from), y(ramp.from), x(ramp.to), y(ramp.to));
    for (const [p, color] of ramp.stops) fill.addColorStop(p, color);
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, w, h);
    return;
  }
  const [cx, cy] = snapPlaceOf(gradient.at, w, h);
  const dx = [Math.abs(cx), Math.abs(w - cx)];
  const dy = [Math.abs(cy), Math.abs(h - cy)];
  const pick = gradient.extent.startsWith("closest") ? Math.min : Math.max;
  let rx = pick(...dx);
  let ry = pick(...dy);
  if (gradient.size.length) {
    rx = snapLengthOf(gradient.size[0], w);
    ry = gradient.size[1] ? snapLengthOf(gradient.size[1], h) : rx;
  } else if (gradient.circle) {
    rx = ry = gradient.extent.endsWith("corner") ? Math.hypot(rx, ry) : pick(rx, ry);
  } else if (gradient.extent.endsWith("corner")) {
    rx *= Math.SQRT2;
    ry *= Math.SQRT2;
  }
  if (rx < 0.01 || ry < 0.01) return;
  const ramp = snapRampOf(
    gradient.stops,
    rx,
    gradient.repeating,
    Math.hypot(Math.max(...dx) / rx, Math.max(...dy) / ry)
  );
  if (!ramp) return;
  const inner = Math.max(0, rx * ramp.from);
  const fill = ctx.createRadialGradient(0, 0, inner, 0, 0, Math.max(rx * ramp.to, inner + 1e-3));
  for (const [p, color] of ramp.stops) fill.addColorStop(p, color);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, ry / rx);
  ctx.fillStyle = fill;
  ctx.fillRect(-cx, (-cy * rx) / ry, w, (h * rx) / ry);
  ctx.restore();
}

function paintSnapBackgrounds(
  ctx: CanvasRenderingContext2D,
  style: CSSStyleDeclaration,
  area: SnapBox,
  bounds: SnapBox,
  onStale?: () => void
) {
  const images = snapBgLayersOf(style);
  const sizes = splitTopLevel(style.backgroundSize, ",");
  const positions = splitTopLevel(style.backgroundPosition, ",");
  const repeats = splitTopLevel(style.backgroundRepeat, ",");
  for (let n = images.length - 1; n >= 0; n--) {
    const image = images[n];
    if (!image) continue;
    let source: HTMLImageElement | null = null;
    let tw = area.w;
    let th = area.h;
    if (image.kind === "url") {
      source = snapImageCopy(image.src);
      if (!isSnapLoaded(source, onStale) || !isSnapClean(source)) continue;
      tw = source.naturalWidth;
      th = source.naturalHeight;
    }
    const size = sizes[n % sizes.length] ?? "auto";
    if (size === "cover" || size === "contain") {
      const k = (size === "cover" ? Math.max : Math.min)(area.w / tw, area.h / th);
      tw *= k;
      th *= k;
    } else {
      const [sw = "auto", sh = "auto"] = splitTopLevel(size, " ");
      const ratio = tw / th;
      if (sw !== "auto") tw = snapLengthOf(sw, area.w);
      if (sh !== "auto") th = snapLengthOf(sh, area.h);
      if (source && sw !== "auto" && sh === "auto") th = tw / ratio;
      if (source && sw === "auto" && sh !== "auto") tw = th * ratio;
    }
    if (!(tw >= 0.5 && th >= 0.5)) continue;
    const [ox, oy] = snapPlaceOf(
      positions[n % positions.length] ?? "0% 0%",
      area.w - tw,
      area.h - th
    );
    const repeat = repeats[n % repeats.length] ?? "repeat";
    const [repeatX, repeatY = repeatX] = repeat.split(" ");
    const tilesX = repeat !== "repeat-y" && repeatX !== "no-repeat";
    const tilesY = repeat !== "repeat-x" && repeatY !== "no-repeat";
    const x0 = area.x + ox;
    const y0 = area.y + oy;
    const i0 = tilesX ? Math.floor((bounds.x - x0) / tw) : 0;
    const i1 = tilesX ? Math.floor((bounds.x + bounds.w - x0 - 0.01) / tw) : 0;
    const j0 = tilesY ? Math.floor((bounds.y - y0) / th) : 0;
    const j1 = tilesY ? Math.floor((bounds.y + bounds.h - y0 - 0.01) / th) : 0;
    if ((i1 - i0 + 1) * (j1 - j0 + 1) > 512) continue;
    try {
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          ctx.save();
          ctx.translate(x0 + i * tw, y0 + j * th);
          if (source) ctx.drawImage(source, 0, 0, tw, th);
          else fillSnapGradient(ctx, image as SnapGradient, tw, th);
          ctx.restore();
        }
      }
    } catch {
      ctx.restore();
    }
  }
}

/* ── Text painting & nested backdrop blur ─────────────────────────────────── */

function drawSnapText(
  ctx: CanvasRenderingContext2D,
  node: Text,
  style: CSSStyleDeclaration,
  originX: number,
  originY: number,
  lang: string | undefined,
  isVisible: (rect: DOMRect) => boolean,
  range: Range
) {
  const raw = node.textContent ?? "";
  let text = raw.replace(/\s+/g, " ").trim();
  if (!text) return;
  range.selectNodeContents(node);
  const lines = [...range.getClientRects()].filter((rect) => rect.width > 0.5);
  if (!lines.some(isVisible)) return;
  const transform = style.textTransform;
  if (transform === "uppercase") text = text.toLocaleUpperCase(lang);
  else if (transform === "lowercase") text = text.toLocaleLowerCase(lang);
  else if (transform === "capitalize") {
    text = text.replace(
      /(^|\s)(\S)/g,
      (_, gap: string, letter: string) => gap + letter.toUpperCase()
    );
  }
  const rtl = style.direction === "rtl";
  ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
  }
  ctx.direction = rtl ? "rtl" : "ltr";
  ctx.textAlign = "left";
  ctx.fillStyle = style.color;
  ctx.textBaseline = "alphabetic";
  const metrics = ctx.measureText("Hg中");
  const ascent = metrics.fontBoundingBoxAscent;
  const descent = metrics.fontBoundingBoxDescent;
  const space = ctx.measureText(" ").width;
  const words = text.split(" ");
  let next = 0;
  lines.forEach((rect, i) => {
    let line = "";
    if (i === lines.length - 1) line = words.slice(next).join(" ");
    else {
      while (next < words.length) {
        const candidate = line ? `${line} ${words[next]}` : words[next];
        if (line && ctx.measureText(candidate).width > rect.width + 1) break;
        line = candidate;
        next++;
      }
    }
    if (!line || !isVisible(rect)) return;
    const lead =
      i === 0 && !rtl && /^\s/.test(raw) && rect.width - ctx.measureText(line).width > space * 0.5
        ? space
        : 0;
    const baseline = rect.top - originY + (rect.height - (ascent + descent)) / 2 + ascent;
    ctx.fillText(line, rect.left - originX + lead, baseline);
  });
}

let snapBlurScratch: HTMLCanvasElement | undefined;

function blurSnapBackdrop(
  ctx: CanvasRenderingContext2D,
  box: SnapBox,
  radius: number,
  blurPx: number
) {
  const matrix = ctx.getTransform();
  const scale = matrix.a;
  const scaleY = matrix.d;
  const left = Math.max(0, Math.floor(box.x * scale + matrix.e));
  const top = Math.max(0, Math.floor(box.y * scaleY + matrix.f));
  const w = Math.min(ctx.canvas.width, Math.ceil((box.x + box.w) * scale + matrix.e)) - left;
  const h = Math.min(ctx.canvas.height, Math.ceil((box.y + box.h) * scaleY + matrix.f)) - top;
  if (w < 1 || h < 1) return;
  const pad = Math.ceil(blurPx * scale * 2.5);
  snapBlurScratch ??= document.createElement("canvas");
  snapBlurScratch.width = w + 2 * pad;
  snapBlurScratch.height = h + 2 * pad;
  const copy = snapBlurScratch.getContext("2d");
  if (!copy) return;
  copy.imageSmoothingEnabled = false;
  copy.drawImage(ctx.canvas, left, top, w, h, pad, pad, w, h);
  copy.drawImage(snapBlurScratch, pad, pad, 1, h, 0, pad, pad, h);
  copy.drawImage(snapBlurScratch, pad + w - 1, pad, 1, h, pad + w, pad, pad, h);
  copy.drawImage(snapBlurScratch, 0, pad, w + 2 * pad, 1, 0, 0, w + 2 * pad, pad);
  copy.drawImage(snapBlurScratch, 0, pad + h - 1, w + 2 * pad, 1, 0, pad + h, w + 2 * pad, pad);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, radius);
  ctx.clip();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.clearRect(left, top, w, h);
  ctx.filter = `blur(${blurPx * scale}px)`;
  ctx.drawImage(snapBlurScratch, left - pad, top - pad);
  ctx.restore();
}

/* ── CSS stacking walk with circuit breaker ───────────────────────────────── */

function snapLayerOf(style: CSSStyleDeclaration, inFlexOrGrid: boolean): [layer: number, z: number] {
  const positioned = style.position !== "static";
  const z =
    (positioned || inFlexOrGrid) && style.zIndex !== "auto" ? parseInt(style.zIndex, 10) || 0 : 0;
  if (z) return [z < 0 ? 0 : 3, z];
  const stacks =
    positioned ||
    style.opacity !== "1" ||
    style.transform !== "none" ||
    style.filter !== "none" ||
    style.isolation === "isolate" ||
    (style.backdropFilter || "none") !== "none";
  return [stacks ? 2 : 1, 0];
}

function snapClipShape(value: string, box: SnapBox): Path2D | null {
  if (!value || value === "none") return null;
  const path = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(value);
  if (path) {
    const shape = new Path2D();
    shape.addPath(new Path2D(path[1]), new DOMMatrix().translate(box.x, box.y));
    return shape;
  }
  const inset = /^inset\((.*)\)$/s.exec(value);
  if (!inset) return null;
  const [sides, round = ""] = inset[1].split(/\s+round\s+/);
  const len = (token: string, of: number) =>
    token.endsWith("%") ? (parseFloat(token) / 100) * of : parseFloat(token) || 0;
  const t = sides.trim().split(/\s+/);
  const top = len(t[0], box.h);
  const right = len(t[1] ?? t[0], box.w);
  const bottom = len(t[2] ?? t[0], box.h);
  const left = len(t[3] ?? t[1] ?? t[0], box.w);
  const w = Math.max(0, box.w - left - right);
  const h = Math.max(0, box.h - top - bottom);
  const shape = new Path2D();
  shape.roundRect(
    box.x + left,
    box.y + top,
    w,
    h,
    Math.min(round ? len(round.trim().split(/\s+/)[0], Math.min(w, h)) : 0, w / 2, h / 2)
  );
  return shape;
}

const isSnapEmptyRect = (rect: DOMRect) =>
  rect.width <= 0 || rect.height <= 0 || (rect.width <= 1 && rect.height <= 1);

let snapLocaleCache: { of: string; is: string | undefined } | undefined;
function snapLocaleOf(lang: string): string | undefined {
  if (snapLocaleCache?.of === lang) return snapLocaleCache.is;
  let is: string | undefined;
  try {
    is = Intl.getCanonicalLocales(lang)[0];
  } catch {
    // ignore malformed lang tags
  }
  snapLocaleCache = { of: lang, is };
  return is;
}

/**
 * Renders a bounded DOM subtree into `ctx` (pre-scaled so 1 unit = 1 CSS px).
 * Enforces a node visit budget (`maxNodes`, default 420) so large app DOM trees never stall a frame.
 */
export function drawToneDomSnapshot(
  ctx: CanvasRenderingContext2D,
  root: Element,
  options: ToneDomSnapshotOptions
) {
  const {
    origin,
    region,
    pinnedIn,
    skip,
    onStale,
    cacheKey = `${document.documentElement.className}|${document.documentElement.getAttribute("data-theme") ?? ""}|${document.documentElement.getAttribute("data-tone-mode") ?? ""}|${document.documentElement.getAttribute("data-tn-mode") ?? ""}`,
    maxNodes = 640,
    includeGlassCanvases = false,
    found,
  } = options;
  const originX = origin.left;
  const originY = origin.top;
  const deferred: { element: Element; opacity: number }[] = [];
  const intersects = (rect: DOMRect) =>
    !region ||
    (rect.right > region.left &&
      rect.left < region.right &&
      rect.bottom > region.top &&
      rect.top < region.bottom);
  const lang = snapLocaleOf(document.documentElement.lang);
  const range = document.createRange();
  let visited = 0;

  const walk = (
    element: Element,
    parentOpacity: number,
    isDeferred = false,
    style = window.getComputedStyle(element),
    measured?: DOMRect
  ) => {
    if (visited >= maxNodes) {
      if (found) found.truncated = true;
      return;
    }
    if (skip?.(element)) return;
    if (style.display === "none" || style.visibility === "hidden") return;
    const opacity = parentOpacity * Number(style.opacity);
    if (opacity < 0.01) return;
    if (
      !isDeferred &&
      element !== root &&
      (style.position === "fixed" || style.position === "sticky")
    ) {
      deferred.push({ element, opacity: parentOpacity });
      found?.pinned.push(element);
      return;
    }
    visited++;

    const drawChildren = () => {
      const inFlexOrGrid = /flex|grid/.test(style.display);
      const children: {
        node: Node;
        childStyle: CSSStyleDeclaration | null;
        layer: number;
        z: number;
        rect?: DOMRect;
      }[] = [];
      for (const node of element.childNodes) {
        if (!(node instanceof Element)) {
          children.push({ node, childStyle: null, layer: 1, z: 0 });
          continue;
        }
        const childStyle = window.getComputedStyle(node);
        let rect: DOMRect | undefined;
        if (
          childStyle.position !== "fixed" &&
          childStyle.position !== "sticky" &&
          childStyle.display !== "contents"
        ) {
          rect = node.getBoundingClientRect();
          if (isSnapEmptyRect(rect) || !intersects(rect)) continue;
        }
        const [layer, z] = snapLayerOf(childStyle, inFlexOrGrid);
        children.push({ node, childStyle, layer, z, rect });
      }
      children.sort((a, b) => a.layer - b.layer || a.z - b.z);
      for (const { node, childStyle, rect } of children) {
        if (visited >= maxNodes) {
          if (found) found.truncated = true;
          break;
        }
        if (childStyle) walk(node as Element, opacity, false, childStyle, rect);
        else if (node.nodeType === Node.TEXT_NODE) {
          ctx.globalAlpha = opacity;
          drawSnapText(ctx, node as Text, style, originX, originY, lang, intersects, range);
        }
      }
    };

    if (style.display === "contents") {
      drawChildren();
      return;
    }
    const rect = measured ?? element.getBoundingClientRect();
    if (isSnapEmptyRect(rect) || !intersects(rect)) return;
    if (found) {
      if (isDeferred) found.touched = true;
      else if (!found.loose) {
        const inline = (element as HTMLElement).style as CSSStyleDeclaration | undefined;
        found.loose =
          style.animationName !== "none" ||
          (style.backgroundImage !== "none" && style.backgroundAttachment.includes("fixed")) ||
          (Boolean(inline) &&
            Boolean(inline?.transform || inline?.translate || inline?.rotate || inline?.scale));
      }
    }
    const box: SnapBox = {
      x: rect.left - originX,
      y: rect.top - originY,
      w: rect.width,
      h: rect.height,
    };
    const shape = snapClipShape(style.clipPath, box);
    if (shape) {
      ctx.save();
      ctx.clip(shape);
    }
    try {
      paintBox(element, style, rect, box, opacity, drawChildren);
    } finally {
      if (shape) ctx.restore();
    }
  };

  const paintBox = (
    element: Element,
    style: CSSStyleDeclaration,
    rect: DOMRect,
    box: SnapBox,
    opacity: number,
    drawChildren: () => void
  ) => {
    const rawRadius = style.borderTopLeftRadius;
    const parsedRadius = rawRadius.endsWith("%")
      ? (Math.min(rect.width, rect.height) * (parseFloat(rawRadius) || 0)) / 100
      : parseFloat(rawRadius) || 0;
    const radius = Math.min(parsedRadius, rect.width / 2, rect.height / 2);
    const backdropBlur = /blur\(([\d.]+)px\)/.exec(style.backdropFilter);
    if (backdropBlur) {
      blurSnapBackdrop(ctx, box, radius, Number(backdropBlur[1]));
    } else if (
      style.backdropFilter.includes("url(") &&
      element.hasAttribute("data-tone-glass-tier")
    ) {
      // Parent glass uses SVG Snell refraction url(#...) — apply soft backdrop frost so nested WebGL2 lenses refract frosted depth
      blurSnapBackdrop(ctx, box, radius, 8);
    }
    ctx.globalAlpha = opacity;
    const hasBox = style.backgroundClip !== "text";
    if (hasBox && isSnapVisibleColor(style.backgroundColor)) {
      ctx.beginPath();
      ctx.roundRect(box.x, box.y, box.w, box.h, radius);
      ctx.fillStyle = style.backgroundColor;
      ctx.fill();
    }
    if (hasBox && style.backgroundImage !== "none") {
      const bounds = { ...box };
      if (region) {
        bounds.x = Math.max(box.x, region.left - originX);
        bounds.y = Math.max(box.y, region.top - originY);
        bounds.w = Math.min(box.x + box.w, region.right - originX) - bounds.x;
        bounds.h = Math.min(box.y + box.h, region.bottom - originY) - bounds.y;
      }
      const area: SnapBox = style.backgroundAttachment.includes("fixed")
        ? { x: -originX, y: -originY, w: window.innerWidth, h: window.innerHeight }
        : box;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(box.x, box.y, box.w, box.h, radius);
      ctx.clip();
      paintSnapBackgrounds(ctx, style, area, bounds, onStale);
      ctx.restore();
    }
    const borderWidth = parseFloat(style.borderTopWidth) || 0;
    if (
      borderWidth > 0 &&
      style.borderTopStyle !== "none" &&
      isSnapVisibleColor(style.borderTopColor)
    ) {
      ctx.beginPath();
      ctx.roundRect(
        box.x + borderWidth / 2,
        box.y + borderWidth / 2,
        box.w - borderWidth,
        box.h - borderWidth,
        Math.max(0, radius - borderWidth / 2)
      );
      ctx.lineWidth = borderWidth;
      ctx.strokeStyle = style.borderTopColor;
      ctx.setLineDash(style.borderTopStyle === "dashed" ? [4, 3] : []);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (element instanceof SVGSVGElement) {
      drawSnapSvg(ctx, element, style.color, box, onStale, cacheKey);
      return;
    }
    if (element instanceof HTMLCanvasElement) {
      if (
        (includeGlassCanvases || !element.hasAttribute("data-tone-glass-skip")) &&
        element.width &&
        element.height &&
        isSnapClean(element)
      ) {
        ctx.drawImage(element, box.x, box.y, box.w, box.h);
      }
      return;
    }
    if (element instanceof HTMLImageElement) {
      const src = element.currentSrc || element.src;
      if (!src) return;
      const image =
        element.complete && element.naturalWidth && isSnapClean(element, src)
          ? element
          : snapImageCopy(src);
      if (isSnapLoaded(image, onStale) && isSnapClean(image, src)) {
        drawSnapFitted(ctx, image, image.naturalWidth, image.naturalHeight, box, radius, style);
      }
      return;
    }
    if (element instanceof HTMLVideoElement) {
      if (element.readyState >= 2 && element.videoWidth && isSnapClean(element)) {
        drawSnapFitted(ctx, element, element.videoWidth, element.videoHeight, box, radius, style);
      }
      return;
    }
    const clips =
      element !== root &&
      (style.overflowX === "hidden" ||
        style.overflowY === "hidden" ||
        style.overflowX === "clip" ||
        style.overflowY === "clip" ||
        style.overflowX === "scroll" ||
        style.overflowY === "scroll" ||
        style.overflowX === "auto" ||
        style.overflowY === "auto");
    if (clips) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(box.x, box.y, box.w, box.h, radius);
      ctx.clip();
    }
    drawChildren();
    if (clips) ctx.restore();
  };

  walk(root, 1);

  for (const item of deferred) {
    if (pinnedIn) {
      const b = item.element.getBoundingClientRect();
      if (
        !(
          b.right > pinnedIn.left &&
          b.left < pinnedIn.right &&
          b.bottom > pinnedIn.top &&
          b.top < pinnedIn.bottom
        )
      ) {
        continue;
      }
    }
    walk(item.element, item.opacity, true);
  }
  ctx.globalAlpha = 1;
}

/**
 * Paints the surrounding area around a glass surface into a compact context for edge mirroring (MIRROR).
 */
export function drawToneAroundSnapshot(
  ctx: CanvasRenderingContext2D,
  root: Element,
  box: { left: number; top: number; width: number; height: number },
  reach: number,
  options: Omit<ToneDomSnapshotOptions, "origin" | "region"> = {}
) {
  drawToneDomSnapshot(ctx, root, {
    ...options,
    origin: { left: box.left, top: box.top },
    region: {
      left: box.left - reach,
      top: box.top - reach,
      right: box.left + box.width + reach,
      bottom: box.top + box.height + reach,
    },
    maxNodes: options.maxNodes ?? 220,
  });
}

/* ── Global staggered settle recapture queue (prevents multi-glass spikes) ── */

const TONE_LIQUID_SETTLE = { after: 120, apart: 50 };
let toneLiquidSettleFrom = 0;
let toneLiquidMovedAt = 0;

export function markToneLiquidMoved(now = performance.now()) {
  toneLiquidMovedAt = now;
}

export function scheduleToneLiquidSettle(hold: (timer: number) => void, take: () => void) {
  const attempt = () => {
    const wait = Math.max(toneLiquidSettleFrom, toneLiquidMovedAt + TONE_LIQUID_SETTLE.after) - performance.now();
    if (wait > 0) {
      hold(window.setTimeout(attempt, wait));
      return;
    }
    toneLiquidSettleFrom = performance.now() + TONE_LIQUID_SETTLE.apart;
    hold(0);
    take();
  };
  hold(window.setTimeout(attempt, TONE_LIQUID_SETTLE.after));
}
