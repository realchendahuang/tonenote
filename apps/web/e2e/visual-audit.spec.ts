import { expect, type Page, test } from "@playwright/test";

const AUDIT_ROUTES = [
  "/en",
  "/en/components",
  "/en/components/button",
  "/en/components/switch",
  "/en/components/checkbox",
  "/en/components/radio-group",
  "/en/components/slider",
  "/en/components/date-picker",
  "/en/components/time-picker",
  "/en/components/callout",
  "/en/components/alert",
  "/en/components/tabs",
  "/en/components/glass",
  "/en/components/number-keyboard",
  "/en/components/number-field",
  "/en/components/input",
  "/en/components/select",
  "/en/components/accordion",
  "/zh/system",
] as const;

const MOBILE_SPOT_ROUTES = [
  "/en",
  "/en/components",
  "/en/components/button",
  "/en/components/date-picker",
  "/en/components/time-picker",
  "/en/components/radio-group",
  "/en/components/input",
  "/zh/system",
] as const;

async function applyThemeMode(page: Page, mode: "light" | "dark"): Promise<void> {
  await page.evaluate((m) => {
    const html = document.documentElement;
    if (m === "dark") {
      html.classList.add("dark");
      html.setAttribute("data-theme", "dark");
      html.setAttribute("data-tone-mode", "dark");
      html.setAttribute("data-tn-mode", "dark");
    } else {
      html.classList.remove("dark");
      html.setAttribute("data-theme", "light");
      html.setAttribute("data-tone-mode", "light");
      html.setAttribute("data-tn-mode", "light");
    }
    html.setAttribute("data-tone-motion", "instant");
    void html.offsetHeight;
  }, mode);
}

test.describe("Tone UI Zero-Drift Real-Browser Physical Rendering Gate", () => {
  for (const mode of ["dark", "light"] as const) {
    test(`[${mode}] enforces 7 physical layout, contrast, optics, and CSS compilation invariants across core routes`, async ({
      page,
    }) => {
      const runtimeErrors: string[] = [];
      page.on("pageerror", (err) => runtimeErrors.push(`pageerror: ${err.message}`));
      page.on("console", (msg) => {
        if (msg.type() === "error") runtimeErrors.push(`console.error: ${msg.text()}`);
      });
      page.on("response", (res) => {
        if (res.status() >= 400 && !res.url().includes("favicon")) {
          runtimeErrors.push(`HTTP ${res.status()}: ${res.url()}`);
        }
      });

      const allFailures: string[] = [];

      for (const route of AUDIT_ROUTES) {
        await page.goto(route, { waitUntil: "networkidle" });
        await applyThemeMode(page, mode);
        await page.waitForTimeout(120);

        const routeFailures = await page.evaluate(
          ({ currentRoute, currentMode }) => {
            const failures: string[] = [];
            const isDark = currentMode === "dark";

            const parseColor = (raw: string | null | undefined) => {
              if (!raw) return null;
              const m = raw.match(
                /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[\s,/]+([\d.]+))?\s*\)/
              );
              if (m) {
                return {
                  r: Number(m[1]),
                  g: Number(m[2]),
                  b: Number(m[3]),
                  a: m[4] === undefined ? 1 : Number(m[4]),
                };
              }
              const hex = raw.trim().match(/^#([0-9a-f]{6})$/i);
              if (hex) {
                const h = hex[1]!;
                return {
                  r: Number.parseInt(h.slice(0, 2), 16),
                  g: Number.parseInt(h.slice(2, 4), 16),
                  b: Number.parseInt(h.slice(4, 6), 16),
                  a: 1,
                };
              }
              return null;
            };

            const relLum = (c: { r: number; g: number; b: number }) => {
              const lin = (v: number) => {
                const s = v / 255;
                return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
              };
              return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
            };

            const contrastRatio = (
              a: { r: number; g: number; b: number },
              b: { r: number; g: number; b: number }
            ) => {
              const la = relLum(a);
              const lb = relLum(b);
              return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
            };

            const resolveEffectiveBg = (
              el: Element | null
            ): { r: number; g: number; b: number } => {
              const layers: Array<{ r: number; g: number; b: number; a: number }> = [];
              let cur: Element | null = el;
              while (cur) {
                const c = parseColor(getComputedStyle(cur).backgroundColor);
                if (c && c.a > 0) {
                  layers.push(c);
                  if (c.a >= 0.999) break;
                }
                cur = cur.parentElement;
              }
              let out = isDark ? { r: 17, g: 17, b: 16 } : { r: 253, g: 253, b: 252 };
              for (let i = layers.length - 1; i >= 0; i--) {
                const l = layers[i]!;
                out = {
                  r: l.r * l.a + out.r * (1 - l.a),
                  g: l.g * l.a + out.g * (1 - l.a),
                  b: l.b * l.a + out.b * (1 - l.a),
                };
              }
              return out;
            };

            // CHECK 7: Horizontal overflow
            if (document.documentElement.scrollWidth > window.innerWidth + 1) {
              failures.push(
                `${currentRoute} [${currentMode}]: horizontal overflow scrollWidth=${document.documentElement.scrollWidth} > innerWidth=${window.innerWidth}`
              );
            }

            // CHECK 4A: Monotonic dark elevation ladder
            if (isDark) {
              const rootCs = getComputedStyle(document.documentElement);
              const bg = parseColor(rootCs.getPropertyValue("--tone-bg"));
              const recessed = parseColor(rootCs.getPropertyValue("--tone-bg-recessed"));
              const subtle = parseColor(rootCs.getPropertyValue("--tone-bg-subtle"));
              const surface = parseColor(rootCs.getPropertyValue("--tone-bg-surface"));
              const popover = parseColor(rootCs.getPropertyValue("--tone-bg-popover"));
              const elevated = parseColor(rootCs.getPropertyValue("--tone-bg-elevated"));
              if (bg && recessed && subtle && surface && popover && elevated) {
                const lBg = relLum(bg);
                const lRec = relLum(recessed);
                const lSub = relLum(subtle);
                const lSur = relLum(surface);
                const lPop = relLum(popover);
                const lElv = relLum(elevated);
                if (!(lBg < lRec && lRec <= lSub && lSub < lSur && lSur < lPop && lPop <= lElv)) {
                  failures.push(
                    `${currentRoute} [dark]: non-monotonic dark elevation ladder bg=${rootCs.getPropertyValue("--tone-bg").trim()} rec=${rootCs.getPropertyValue("--tone-bg-recessed").trim()} sub=${rootCs.getPropertyValue("--tone-bg-subtle").trim()} sur=${rootCs.getPropertyValue("--tone-bg-surface").trim()} pop=${rootCs.getPropertyValue("--tone-bg-popover").trim()} elv=${rootCs.getPropertyValue("--tone-bg-elevated").trim()}`
                  );
                }
              }

              // CHECK 4B: Sticky header backdrop zero glare gradient & zero brightness lift
              const hdrBackdrop = document.querySelector(".site-header-backdrop");
              if (hdrBackdrop) {
                const hcs = getComputedStyle(hdrBackdrop);
                if (hcs.backgroundImage !== "none") {
                  failures.push(
                    `${currentRoute} [dark]: .site-header-backdrop has non-none backgroundImage (${hcs.backgroundImage.slice(0, 80)})`
                  );
                }
                const bf = hcs.backdropFilter || hcs.webkitBackdropFilter || "";
                if (/brightness\(1\.[0-9]/.test(bf)) {
                  failures.push(
                    `${currentRoute} [dark]: .site-header-backdrop has brightness lift (${bf})`
                  );
                }
              }

              // CHECK 4C: Zero dark-mode backdrop brightness > 1 & zero harsh 0.35+ white inset neon bevel on dark elements
              for (const el of document.querySelectorAll("*")) {
                const rect = el.getBoundingClientRect();
                if (rect.width < 12 || rect.height < 12) continue;
                const cs = getComputedStyle(el);
                const bf = cs.backdropFilter || cs.webkitBackdropFilter || "";
                if (bf && bf !== "none" && /brightness\(1\.[0-9]/.test(bf)) {
                  // Ignore explicitly light-forced preview sub-stages
                  if (!el.closest('[data-tone-mode="light"], [data-theme="light"]')) {
                    failures.push(
                      `${currentRoute} [dark]: brightness(>1) backdrop-filter on <${el.tagName.toLowerCase()}> (${bf})`
                    );
                  }
                }
                if (cs.boxShadow && cs.boxShadow.includes("inset")) {
                  const m = cs.boxShadow.match(
                    /rgba\(255,\s*255,\s*255,\s*(0?\.\d+)\)\s+0px\s+1px\s+0px\s+0px\s+inset/
                  );
                  if (m && Number(m[1]) >= 0.35) {
                    const bgc = resolveEffectiveBg(el);
                    if (relLum(bgc) < 0.4) {
                      failures.push(
                        `${currentRoute} [dark]: harsh white inset top glow (${m[1]}) on dark <${el.tagName.toLowerCase()}> "${(el.textContent || "").trim().slice(0, 24)}"`
                      );
                    }
                  }
                }
              }
            }

            // CHECK 4D: Matte CTA button discipline (Light & Dark — zero glossy sheen gradient or shiny white top rim)
            for (const cta of document.querySelectorAll(".tone-bevel-cta")) {
              const r = cta.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) continue;
              const cs = getComputedStyle(cta);
              if (cs.backgroundImage !== "none") {
                failures.push(
                  `${currentRoute} [${currentMode}]: .tone-bevel-cta has glossy backgroundImage (${cs.backgroundImage.slice(0, 64)})`
                );
              }
              if (
                /rgba\(255,\s*255,\s*255,\s*0?\.[1-9]\d*\)\s+0px\s+1px\s+0px\s+0px\s+inset/.test(
                  cs.boxShadow
                )
              ) {
                failures.push(
                  `${currentRoute} [${currentMode}]: .tone-bevel-cta has shiny white top inset rim (${cs.boxShadow.slice(0, 64)})`
                );
              }
            }

            // CHECK 4E: Primary header nav uniform font-weight (zero horizontal jitter on switch) & zero gray box fill
            const navLinks = Array.from(
              document.querySelectorAll("header [data-nav-section]")
            ).filter((el) => {
              const r = el.getBoundingClientRect();
              return r.width > 0 && r.height > 0;
            });
            if (navLinks.length >= 2) {
              const weights = new Set(navLinks.map((el) => getComputedStyle(el).fontWeight));
              if (weights.size > 1) {
                failures.push(
                  `${currentRoute} [${currentMode}]: header [data-nav-section] uses mixed font-weights (${Array.from(weights).join(", ")}) which causes horizontal layout shift on tab switch`
                );
              }
              const navList = navLinks[0].closest("ul");
              if (navList) {
                const listBg = parseColor(getComputedStyle(navList).backgroundColor);
                if (listBg && listBg.a > 0.01) {
                  failures.push(
                    `${currentRoute} [${currentMode}]: header nav container has non-transparent background (${getComputedStyle(navList).backgroundColor})`
                  );
                }
              }
            }

            // CHECK 4F: Polarity-aware font smoothing (auto in Light, antialiased in Dark) & primary nav legibility (>= 8:1 WCAG)
            const htmlSmoothing = getComputedStyle(document.documentElement).getPropertyValue(
              "-webkit-font-smoothing"
            );
            const appWrapper = document.querySelector("#content")?.parentElement;
            const wrapperSmoothing = appWrapper
              ? getComputedStyle(appWrapper).getPropertyValue("-webkit-font-smoothing")
              : htmlSmoothing;
            if (
              !isDark &&
              (htmlSmoothing === "antialiased" || wrapperSmoothing === "antialiased")
            ) {
              failures.push(
                `${currentRoute} [light]: -webkit-font-smoothing must not be forced to antialiased in light mode (html=${htmlSmoothing}, wrapper=${wrapperSmoothing})`
              );
            }
            if (isDark && htmlSmoothing && htmlSmoothing !== "antialiased") {
              failures.push(
                `${currentRoute} [dark]: -webkit-font-smoothing should be antialiased in dark mode (got ${htmlSmoothing})`
              );
            }
            const primaryNavItems = document.querySelectorAll(
              "header [data-nav-section], aside nav a"
            );
            for (const link of primaryNavItems) {
              const r = link.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) continue;
              const fg = parseColor(getComputedStyle(link).color);
              if (!fg) continue;
              const bg = resolveEffectiveBg(link);
              const ratio = contrastRatio(fg, bg);
              if (ratio < 8.0) {
                failures.push(
                  `${currentRoute} [${currentMode}]: primary nav link "${(link.textContent || "").trim().slice(0, 24)}" contrast ${ratio.toFixed(2)}:1 < 8.0:1`
                );
              }
            }

            // CHECK 1: Single-line vertical alignment on interactive controls & callouts/alerts
            const alignCandidates = document.querySelectorAll(
              '[role="switch"], [role="checkbox"], [role="radio"], [data-tone-callout-variant], [role="alert"], [role="status"]'
            );
            for (const el of alignCandidates) {
              const r = el.getBoundingClientRect();
              if (r.width === 0 || r.height === 0 || r.height > 56) continue;
              const cs = getComputedStyle(el);
              if (cs.display !== "flex" && cs.display !== "inline-flex") continue;
              if (cs.flexDirection === "column") continue;
              const visibleChildren = Array.from(el.children).filter((c) => {
                const cr = c.getBoundingClientRect();
                const ccs = getComputedStyle(c);
                return (
                  cr.width > 0 &&
                  cr.height > 0 &&
                  ccs.position !== "absolute" &&
                  ccs.position !== "fixed" &&
                  cr.height <= 34
                );
              });
              if (visibleChildren.length < 2) continue;
              const mids = visibleChildren.map((c) => {
                const cr = c.getBoundingClientRect();
                return cr.top + cr.height / 2;
              });
              const spread = Math.max(...mids) - Math.min(...mids);
              if (spread > 2.2) {
                failures.push(
                  `${currentRoute} [${currentMode}]: vertical misalignment (${spread.toFixed(1)}px) on <${el.tagName.toLowerCase()} role="${el.getAttribute("role") ?? ""}"> "${(el.textContent || "").trim().slice(0, 32)}"`
                );
              }
            }

            // CHECK 2: Zero overlap & right-edge chevron anchoring on DatePicker / TimePicker
            if (currentRoute.includes("date-picker") || currentRoute.includes("time-picker")) {
              const triggers = document.querySelectorAll(
                "button[aria-haspopup], button[aria-expanded]"
              );
              for (const btn of triggers) {
                const br = btn.getBoundingClientRect();
                if (br.width < 140 || br.height === 0) continue;
                const svgs = Array.from(btn.querySelectorAll("svg"));
                const chevron = svgs[svgs.length - 1];
                if (chevron) {
                  const cr = chevron.getBoundingClientRect();
                  const distFromRight = br.right - cr.right;
                  if (distFromRight > 28) {
                    failures.push(
                      `${currentRoute} [${currentMode}]: picker chevron not right-anchored (distFromRight=${distFromRight.toFixed(1)}px, btnWidth=${br.width.toFixed(0)}px)`
                    );
                  }
                  // Check clear button next to trigger
                  const clearBtn = btn.parentElement?.querySelector(
                    'button[aria-label*="Clear"], button[aria-label*="清除"]'
                  );
                  if (clearBtn) {
                    const xr = clearBtn.getBoundingClientRect();
                    const overlapX = Math.min(xr.right, cr.right) - Math.max(xr.left, cr.left);
                    const overlapY = Math.min(xr.bottom, cr.bottom) - Math.max(xr.top, cr.top);
                    if (overlapX > 0 && overlapY > 0) {
                      failures.push(
                        `${currentRoute} [${currentMode}]: clear button overlaps picker chevron by ${overlapX.toFixed(1)}x${overlapY.toFixed(1)}px`
                      );
                    }
                  }
                }
              }
            }

            // CHECK 3: Real pixel contrast on checked radio dots, checked checkbox SVGs, switch/slider thumbs
            for (const radio of document.querySelectorAll(
              '[role="radio"][aria-checked="true"], [role="radio"][data-checked="true"], [role="radio"][data-checked=""]'
            )) {
              const dot = radio.querySelector('span[class*="h-1.5"]');
              if (dot) {
                const dr = dot.getBoundingClientRect();
                if (dr.width > 0 && dr.height > 0) {
                  const dotColor = parseColor(getComputedStyle(dot).backgroundColor);
                  const circleBg = resolveEffectiveBg(
                    dot.parentElement?.parentElement ?? dot.parentElement
                  );
                  if (dotColor && dotColor.a > 0.5) {
                    const ratio = contrastRatio(dotColor, circleBg);
                    if (ratio < 3.0) {
                      failures.push(
                        `${currentRoute} [${currentMode}]: checked radio dot contrast ${ratio.toFixed(2)}:1 < 3.0:1`
                      );
                    }
                  }
                }
              }
            }

            for (const thumb of document.querySelectorAll(
              ".tone-switch-thumb, .tone-slider-thumb"
            )) {
              const tr = thumb.getBoundingClientRect();
              if (tr.width === 0 || tr.height === 0) continue;
              const thumbCs = getComputedStyle(thumb);
              const thumbBg = resolveEffectiveBg(thumb);
              const trackBg = resolveEffectiveBg(thumb.parentElement);
              const ratio = contrastRatio(thumbBg, trackBg);
              const isCheckedSwitch = Boolean(
                thumb.closest(
                  '[role="switch"][aria-checked="true"], [role="switch"][data-checked="true"], [role="switch"][data-checked=""]'
                )
              );
              const hasVisibleBoundary =
                thumbCs.boxShadow !== "none" ||
                ((parseColor(thumbCs.borderColor)?.a ?? 0) >= 0.1 &&
                  Number.parseFloat(thumbCs.borderWidth) >= 0.5);
              if (isDark) {
                if (ratio < 2.2) {
                  const clsName = typeof thumb.className === "string" ? thumb.className : "";
                  failures.push(
                    `${currentRoute} [dark]: thumb contrast ${ratio.toFixed(2)}:1 < 2.2:1 on .${clsName.split(" ")[0] ?? ""}`
                  );
                }
              } else if (isCheckedSwitch && ratio < 3.0) {
                failures.push(
                  `${currentRoute} [light]: checked switch thumb contrast ${ratio.toFixed(2)}:1 < 3.0:1`
                );
              } else if (ratio < 1.35 && !hasVisibleBoundary) {
                failures.push(
                  `${currentRoute} [light]: thumb lacks contrast (${ratio.toFixed(2)}:1) and visible border/shadow`
                );
              }
            }

            // CHECK 5: Tailwind v4 dead arbitrary utility detector
            const loadedCssText: string[] = [];
            for (const sheet of Array.from(document.styleSheets)) {
              try {
                for (const rule of Array.from(sheet.cssRules)) {
                  loadedCssText.push(rule.cssText);
                }
              } catch {
                // Ignore cross-origin sheets if any
              }
            }
            const joinedCss = loadedCssText.join("\n");
            const checkedClasses = new Set<string>();
            for (const el of document.querySelectorAll("[class]")) {
              const rawCls = typeof el.className === "string" ? el.className : "";
              for (const tok of rawCls.split(/\s+/)) {
                if (!tok || !tok.includes("[") || !tok.includes("]")) continue;
                if (checkedClasses.has(tok)) continue;
                checkedClasses.add(tok);
                // Escape class token for CSS selector matching
                const escaped = CSS.escape(tok);
                if (!joinedCss.includes(`.${escaped}`)) {
                  failures.push(
                    `${currentRoute} [${currentMode}]: dead Tailwind arbitrary class "${tok}" not found in compiled stylesheets`
                  );
                }
              }
            }

            // CHECK 6: Collapsed .tone-collapse must hide focusable descendants
            for (const col of document.querySelectorAll('.tone-collapse[data-open="false"]')) {
              const ccs = getComputedStyle(col);
              if (ccs.visibility !== "hidden") {
                failures.push(
                  `${currentRoute} [${currentMode}]: collapsed .tone-collapse lacks visibility:hidden (got ${ccs.visibility})`
                );
              }
            }

            return failures;
          },
          { currentRoute: route, currentMode: mode }
        );

        allFailures.push(...routeFailures);
      }

      expect(runtimeErrors, `[${mode}] zero console/page/HTTP errors`).toEqual([]);
      expect(allFailures, `[${mode}] zero physical visual/DOM failures`).toEqual([]);
    });
  }

  test("mobile 390x844 viewport maintains zero horizontal overflow in dark & light modes", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const overflowFailures: string[] = [];

    for (const mode of ["dark", "light"] as const) {
      for (const route of MOBILE_SPOT_ROUTES) {
        await page.goto(route, { waitUntil: "networkidle" });
        await applyThemeMode(page, mode);
        await page.waitForTimeout(80);
        const overflow = await page.evaluate(() => ({
          sw: document.documentElement.scrollWidth,
          iw: window.innerWidth,
        }));
        if (overflow.sw > overflow.iw + 1) {
          overflowFailures.push(
            `${route} [mobile/${mode}]: scrollWidth=${overflow.sw} > innerWidth=${overflow.iw}`
          );
        }
      }
    }

    expect(overflowFailures).toEqual([]);
  });

  test("top nav underline glides smoothly without header unmount, text jitter, or ViewTransition freeze", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    // Start on bare `/` to also prove `/` -> `/en/components` -> `/en/system` -> `/zh/system` never unmounts <AppShell>
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(250);

    const setup = await page.evaluate(() => {
      const header = document.querySelector("header");
      const homeLink = document.querySelector<HTMLElement>('header [data-nav-section="home"]');
      const compLink = document.querySelector<HTMLElement>(
        'header [data-nav-section="components"]'
      );
      const sysLink = document.querySelector<HTMLElement>('header [data-nav-section="system"]');
      const indicator = document.querySelector<HTMLElement>("header [data-nav-underline]");
      if (!header || !homeLink || !compLink || !sysLink || !indicator) {
        return { ok: false as const };
      }
      (window as unknown as { __toneHeaderRef?: Element }).__toneHeaderRef = header;
      return {
        ok: true as const,
        homeLeft: homeLink.getBoundingClientRect().left,
        compLeft: compLink.getBoundingClientRect().left,
        sysLeft: sysLink.getBoundingClientRect().left,
        startX: indicator.getBoundingClientRect().left,
      };
    });
    expect(setup.ok).toBe(true);
    if (!setup.ok) return;

    // Warm chunks by hovering Components & System just like a real user, then click Components
    await page.locator('header [data-nav-section="components"]').hover();
    await page.locator('header [data-nav-section="system"]').hover();
    await page.waitForTimeout(150);

    // Sample underline X positions across rAF frames while clicking Components -> System
    const sampleGlide = async (targetSelector: string) => {
      const samplingPromise = page.evaluate(
        () =>
          new Promise<{ samples: number[]; activeVtSeen: boolean }>((resolve) => {
            const samples: number[] = [];
            let activeVtSeen = false;
            const start = performance.now();
            const tick = () => {
              const doc = document as Document & { activeViewTransition?: unknown };
              if (doc.activeViewTransition) activeVtSeen = true;
              const el = document.querySelector<HTMLElement>("header [data-nav-underline]");
              if (el) samples.push(Math.round(el.getBoundingClientRect().left * 10) / 10);
              if (performance.now() - start < 320) {
                requestAnimationFrame(tick);
              } else {
                resolve({ samples, activeVtSeen });
              }
            };
            requestAnimationFrame(tick);
          })
      );
      await page.locator(targetSelector).click();
      return samplingPromise;
    };

    const toComponents = await sampleGlide('header [data-nav-section="components"]');
    expect(toComponents.activeVtSeen, "header must not be frozen by activeViewTransition").toBe(
      false
    );
    const uniqueCompX = new Set(toComponents.samples);
    expect(
      uniqueCompX.size,
      `underline should glide through intermediate frames to Components (got ${Array.from(uniqueCompX).join(", ")})`
    ).toBeGreaterThanOrEqual(3);

    const toSystem = await sampleGlide('header [data-nav-section="system"]');
    expect(toSystem.activeVtSeen).toBe(false);
    const uniqueSysX = new Set(toSystem.samples);
    expect(
      uniqueSysX.size,
      `underline should glide through intermediate frames to System (got ${Array.from(uniqueSysX).join(", ")})`
    ).toBeGreaterThanOrEqual(3);

    // Verify <header> stayed the exact same DOM node & nav links never shifted horizontally
    const after = await page.evaluate(() => {
      const header = document.querySelector("header");
      const sameHeader =
        header !== null &&
        header === (window as unknown as { __toneHeaderRef?: Element }).__toneHeaderRef;
      const homeLink = document.querySelector<HTMLElement>('header [data-nav-section="home"]');
      const compLink = document.querySelector<HTMLElement>(
        'header [data-nav-section="components"]'
      );
      const sysLink = document.querySelector<HTMLElement>('header [data-nav-section="system"]');
      return {
        sameHeader,
        homeLeft: homeLink?.getBoundingClientRect().left ?? -1,
        compLeft: compLink?.getBoundingClientRect().left ?? -1,
        sysLeft: sysLink?.getBoundingClientRect().left ?? -1,
      };
    });
    expect(after.sameHeader, "<header> must remain mounted across `/` -> `/en/*` transitions").toBe(
      true
    );
    expect(Math.abs(after.homeLeft - setup.homeLeft)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(after.compLeft - setup.compLeft)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(after.sysLeft - setup.sysLeft)).toBeLessThanOrEqual(0.5);

    // Switch EN -> 中文 and confirm <header> STILL stays mounted (zero AppShell remount)
    await page.locator('header button[aria-label="简体中文"]').click();
    await page.waitForTimeout(150);
    const sameAfterLang = await page.evaluate(
      () =>
        document.querySelector("header") ===
        (window as unknown as { __toneHeaderRef?: Element }).__toneHeaderRef
    );
    expect(sameAfterLang, "<header> must remain mounted across EN <-> 中文 switch").toBe(true);
  });
});
