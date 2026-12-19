import { detectHostFramework, VALID_KINDS, VALID_MODES } from "../constants.mjs";
import {
  CliRequestError,
  CliUsageError,
  displayWidth,
  fetchJson,
  normalizeOrigin,
  padEndDisplay,
  truncateText,
  validateCluster,
  validateSlug,
} from "../utils.mjs";

/**
 * @typedef {import("../cli.d.mts").ParsedCliOptions} ParsedCliOptions
 * @typedef {import("../constants.mjs").PackManifest} PackManifest
 * @typedef {import("../constants.mjs").RegistryIndexItem} RegistryIndexItem
 */

/**
 * @param {PackManifest[]} systems
 * @returns {string}
 */
export function formatSystemTable(systems) {
  const showCluster = systems.some((s) => Boolean(s.cluster));
  const headers = {
    slug: "SLUG",
    name: "NAME",
    kind: "KIND",
    mode: "MODE",
    category: "CATEGORY",
    cluster: "CLUSTER",
  };

  const rows = systems.map((s) => ({
    slug: s.slug ?? "",
    name: truncateText(s.name?.en ?? s.slug ?? "", 24),
    kind: s.kind ?? "brand",
    mode: s.defaultMode ?? "light",
    category: s.category ?? "",
    cluster: s.cluster ?? "-",
  }));

  const widths = {
    slug: Math.max(displayWidth(headers.slug), ...rows.map((r) => displayWidth(r.slug))),
    name: Math.max(displayWidth(headers.name), ...rows.map((r) => displayWidth(r.name))),
    kind: Math.max(displayWidth(headers.kind), ...rows.map((r) => displayWidth(r.kind))),
    mode: Math.max(displayWidth(headers.mode), ...rows.map((r) => displayWidth(r.mode))),
    category: Math.max(
      displayWidth(headers.category),
      ...rows.map((r) => displayWidth(r.category))
    ),
    cluster: Math.max(displayWidth(headers.cluster), ...rows.map((r) => displayWidth(r.cluster))),
  };

  /** @param {{ slug: string; name: string; kind: string; mode: string; category: string; cluster: string }} r */
  const formatRow = (r) => {
    const cols = [
      padEndDisplay(r.slug, widths.slug),
      padEndDisplay(r.name, widths.name),
      padEndDisplay(r.kind, widths.kind),
      padEndDisplay(r.mode, widths.mode),
      padEndDisplay(r.category, widths.category),
    ];
    if (showCluster) {
      cols.push(padEndDisplay(r.cluster, widths.cluster));
    }
    return cols.join("  ");
  };

  const sepCols = [
    "-".repeat(widths.slug),
    "-".repeat(widths.name),
    "-".repeat(widths.kind),
    "-".repeat(widths.mode),
    "-".repeat(widths.category),
  ];
  if (showCluster) {
    sepCols.push("-".repeat(widths.cluster));
  }
  const separator = sepCols.join("  ");

  return [formatRow(headers), separator, ...rows.map(formatRow)].join("\n");
}

/**
 * @param {string} origin
 * @param {{ q?: string; kind?: string; category?: string; cluster?: string; mode?: string }} [filters]
 * @returns {string}
 */
export function buildSystemsQueryUrl(origin, { q, kind, category, cluster, mode } = {}) {
  const url = new URL("/api/systems", origin);
  if (q) url.searchParams.set("q", q);
  if (kind && kind !== "all") url.searchParams.set("kind", kind);
  if (category && category !== "all") url.searchParams.set("category", category);
  if (cluster && cluster !== "all") url.searchParams.set("cluster", cluster);
  if (mode && mode !== "all") url.searchParams.set("mode", mode);
  return url.toString();
}

/**
 * @param {{ options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
export async function handleList({ options, fetchFn, stdout, timeoutMs }) {
  if (options.kind && !VALID_KINDS.has(options.kind)) {
    throw new CliUsageError(
      `Invalid --kind "${options.kind}". Expected one of: brand, theme, all.`
    );
  }
  if (options.mode && !VALID_MODES.has(options.mode)) {
    throw new CliUsageError(`Invalid --mode "${options.mode}". Expected one of: light, dark, all.`);
  }
  validateCluster(options.cluster);

  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
  const url = buildSystemsQueryUrl(origin, {
    kind: options.kind,
    category: options.category,
    cluster: options.cluster,
    mode: options.mode,
  });

  const payload = await fetchJson(fetchFn, url, "design systems catalog", timeoutMs);
  if (options.json) {
    stdout(`${JSON.stringify(payload, null, 2)}\n`);
    return 0;
  }

  const systems = Array.isArray(payload.systems) ? payload.systems : [];
  const activeFilters = [
    options.kind ? `kind=${options.kind}` : null,
    options.category ? `category=${options.category}` : null,
    options.cluster ? `cluster=${options.cluster}` : null,
    options.mode ? `mode=${options.mode}` : null,
  ].filter(Boolean);

  if (systems.length === 0) {
    const suffix = activeFilters.length > 0 ? ` (${activeFilters.join(", ")})` : "";
    stdout(`No design systems matched${suffix}.\n`);
    return 0;
  }

  const filterNote = activeFilters.length > 0 ? ` · ${activeFilters.join(", ")}` : "";
  stdout(`ToneNote Design Systems (${systems.length} systems${filterNote})\n\n`);
  stdout(`${formatSystemTable(systems)}\n\n`);
  stdout(`Tip: run "tonenote info <slug>" or "tonenote init <slug>" to inspect or set up.\n`);
  return 0;
}

/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
export async function handleSearch({ args, options, fetchFn, stdout, timeoutMs }) {
  const query = args.join(" ").trim();
  if (!query) {
    throw new CliUsageError('Missing search query. Usage: tonenote search "<query>"');
  }
  if (options.kind && !VALID_KINDS.has(options.kind)) {
    throw new CliUsageError(
      `Invalid --kind "${options.kind}". Expected one of: brand, theme, all.`
    );
  }
  if (options.mode && !VALID_MODES.has(options.mode)) {
    throw new CliUsageError(`Invalid --mode "${options.mode}". Expected one of: light, dark, all.`);
  }
  validateCluster(options.cluster);

  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
  const url = buildSystemsQueryUrl(origin, {
    q: query,
    kind: options.kind,
    category: options.category,
    cluster: options.cluster,
    mode: options.mode,
  });

  const payload = await fetchJson(fetchFn, url, `search "${query}"`, timeoutMs);
  if (options.json) {
    stdout(`${JSON.stringify(payload, null, 2)}\n`);
    return 0;
  }

  const systems = Array.isArray(payload.systems) ? payload.systems : [];
  if (systems.length === 0) {
    stdout(`No design systems found for "${query}".\n`);
    return 0;
  }

  stdout(`Search results for "${query}" (${systems.length} matched)\n\n`);
  stdout(`${formatSystemTable(systems)}\n\n`);
  stdout(`Tip: run "tonenote pull ${systems[0].slug}" to download the top match.\n`);
  return 0;
}

/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
export async function handleInfo({ args, options, fetchFn, stdout, timeoutMs }) {
  if (args.length === 0) {
    throw new CliUsageError("Missing required <slug>. Usage: tonenote info <slug>");
  }
  const slug = validateSlug(args[0]);
  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
  const url = `${origin}/packs/${slug}/pack.json`;

  /** @type {PackManifest} */
  let manifest;
  try {
    manifest = await fetchJson(fetchFn, url, `manifest for "${slug}"`, timeoutMs);
  } catch (error) {
    if (error instanceof CliRequestError && error.status === 404) {
      throw new CliRequestError(
        `Design system "${slug}" not found at ${origin} (HTTP 404). Run "tonenote search ${slug}" to browse available slugs.`,
        404
      );
    }
    throw error;
  }

  if (options.json) {
    stdout(`${JSON.stringify(manifest, null, 2)}\n`);
    return 0;
  }

  const nameEn = manifest.name?.en ?? slug;
  const nameZh = manifest.name?.zh && manifest.name.zh !== nameEn ? ` / ${manifest.name.zh}` : "";
  const modes = Array.isArray(manifest.supportsModes) ? manifest.supportsModes.join(", ") : "";
  const swatches = Array.isArray(manifest.swatches)
    ? manifest.swatches.map((s) => `${s.label} (${s.hex})`).join(" · ")
    : "";
  const traits = Array.isArray(manifest.signatureTraits?.en) ? manifest.signatureTraits.en : [];
  const scenes = Array.isArray(manifest.scenes) ? manifest.scenes : [];
  const base = `${origin}/packs/${slug}`;

  const lines = [
    `${nameEn}${nameZh} (${slug})`,
    manifest.tagline?.en ?? "",
    manifest.tagline?.zh ?? "",
    "",
    `Kind:       ${manifest.kind ?? "brand"}`,
    `Category:   ${manifest.category ?? "unknown"}`,
    manifest.cluster ? `Cluster:    ${manifest.cluster}` : "",
    `Polarity:   ${manifest.defaultMode ?? "light"}-first${modes ? ` (supports: ${modes})` : ""}`,
    swatches ? `Swatches:   ${swatches}` : "",
  ].filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""));

  if (traits.length > 0) {
    lines.push("", "Signature Traits:");
    for (const trait of traits) {
      lines.push(`  - ${trait}`);
    }
  }

  if (scenes.length > 0) {
    lines.push("", `Scenes (${scenes.length}):`);
    for (const scene of scenes) {
      lines.push(`  - ${scene.id} (${scene.file}) — ${scene.title?.en ?? scene.id}`);
    }
  }

  const toneRegistryLines =
    slug === "tone"
      ? [
          `  npx shadcn@latest add ${origin}/r/tone/base.json ${origin}/r/tone/button.json`,
          `  L0 Start Router:      ${origin}/r/tone/start.md`,
          `  Registry Index:       ${origin}/r/tone/registry.json`,
          `  Slim Component APIs:  ${origin}/r/tone/api/<name>.md`,
          `  Resolve Components:   tonenote add button dialog`,
        ]
      : [];

  lines.push(
    "",
    "Pack Endpoints:",
    `  pack.json:            ${base}/pack.json`,
    `  SKILL.md:             ${base}/SKILL.md`,
    `  DESIGN.md:            ${base}/DESIGN.md`,
    `  tokens.css:           ${base}/tokens.css`,
    `  tailwind-v4.css:      ${base}/tailwind-v4.css`,
    `  shadcn-theme.css:     ${base}/shadcn-theme.css`,
    `  tokens.json:          ${base}/tokens.json`,
    `  figma-variables.json: ${base}/figma-variables.json`,
    `  primitives.tsx:       ${base}/primitives.tsx`,
    `  bundle.zip:           ${base}/bundle.zip`,
    "",
    "Native Exports:",
    `  SwiftUI (iOS):        ${base}/native/Tokens.swift`,
    `  Compose (Android):    ${base}/native/Theme.kt`,
    `  Mini Program (WXSS):  ${base}/native/tokens.wxss`,
    "",
    "shadcn/ui Registry:",
    `  npx shadcn@latest add ${origin}/r/${slug}/theme.json`,
    ...toneRegistryLines,
    "",
    "Quick Pull & Init:",
    `  tonenote init ${slug}`,
    `  tonenote pull ${slug}`,
    `  tonenote pull ${slug} --cjk`,
    `  tonenote pull ${slug} --format native`
  );

  stdout(`${lines.join("\n")}\n`);
  return 0;
}

/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; cwd: string; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
export async function handleAdd({ args, options, fetchFn, cwd, stdout, timeoutMs }) {
  if (args.length === 0) {
    throw new CliUsageError(
      "Missing component name(s). Usage: tonenote add <component...> [--framework auto|react|vue|svelte|vanilla]"
    );
  }

  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
  const detectedFramework =
    options.frameworkExplicit && options.framework && options.framework !== "auto"
      ? options.framework
      : ((await detectHostFramework(cwd)) ?? "react");
  const framework = detectedFramework === "html" ? "vanilla" : detectedFramework;

  if (framework === "vanilla") {
    const cssUrl = `${origin}/packs/tone/tone.css`;
    const jsUrl = `${origin}/packs/tone/tone-vanilla.js`;
    const contractsUrl = `${origin}/r/tone/contracts.json`;
    const requested = args.map((raw) => validateSlug(raw).replace(/^tone-/, ""));
    if (options.json) {
      stdout(
        `${JSON.stringify(
          {
            slug: "tone",
            framework: "vanilla",
            origin,
            cssUrl,
            vanillaRuntimeUrl: jsUrl,
            contractsUrl,
            components: requested,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }
    stdout(
      [
        `Tone UI Pure HTML / Vanilla JS setup (${requested.join(", ")}):`,
        "",
        `  <link rel="stylesheet" href="${cssUrl}">`,
        `  <script type="module" src="${jsUrl}"></script>`,
        "",
        `DOM Contracts: ${contractsUrl}`,
      ].join("\n") + "\n"
    );
    return 0;
  }

  if (framework === "svelte") {
    const cssUrl = `${origin}/packs/tone/tone.css`;
    const tailwindUrl = `${origin}/packs/tone/tailwind-v4.css`;
    const contractsUrl = `${origin}/r/tone/contracts.json`;
    const svelteGuideUrl = `${origin}/r/tone/stacks/svelte.md`;
    const requested = args.map((raw) => validateSlug(raw).replace(/^tone-/, ""));
    if (options.json) {
      stdout(
        `${JSON.stringify(
          {
            slug: "tone",
            framework: "svelte",
            origin,
            cssUrl,
            tailwindUrl,
            contractsUrl,
            svelteGuideUrl,
            recommendedHeadless: "bits-ui",
            components: requested,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }
    stdout(
      [
        `Tone UI Svelte 5 setup (${requested.join(", ")}):`,
        "Svelte 5 uses the Pure Web Core CSS + Tone DOM Contract v1 (no React shadcn registry).",
        "",
        `  curl -fsSL ${cssUrl} -o src/styles/tone.css`,
        `  curl -fsSL ${tailwindUrl} -o src/styles/tone-tailwind.css`,
        "",
        `Svelte 5 Guide:   ${svelteGuideUrl}`,
        `DOM Contracts:    ${contractsUrl}`,
        "Headless Pairing: bits-ui (or @tone-ui/sdk/vanilla) + lucide-svelte",
      ].join("\n") + "\n"
    );
    return 0;
  }

  if (framework === "vue") {
    const vueRegistryUrl = `${origin}/r/tone-vue/registry.json`;
    /** @type {{ items?: RegistryIndexItem[] }} */
    const registry = await fetchJson(
      fetchFn,
      vueRegistryUrl,
      "Tone UI Vue 3 registry index",
      timeoutMs
    );
    const allItems = Array.isArray(registry?.items) ? registry.items : [];
    /** @type {Map<string, RegistryIndexItem>} */
    const itemByName = new Map(allItems.map((item) => [item.name.toLowerCase(), item]));
    /** @type {RegistryIndexItem[]} */
    const resolvedItems = [];
    /** @type {Set<string>} */
    const seenNames = new Set();

    for (const rawArg of args) {
      const cleaned = validateSlug(rawArg);
      const strippedTone = cleaned.startsWith("tone-") ? cleaned.slice(5) : cleaned;
      const match = itemByName.get(cleaned) ?? itemByName.get(strippedTone);
      if (!match) {
        throw new CliUsageError(
          `Unknown Tone UI Vue 3 registry component "${rawArg}". Inspect ${vueRegistryUrl} or load ${origin}/packs/tone/tone.css with reka-ui.`
        );
      }
      if (!seenNames.has(match.name)) {
        seenNames.add(match.name);
        resolvedItems.push(match);
      }
    }

    const registryUrls = resolvedItems.map((item) => `${origin}/r/tone-vue/${item.name}.json`);
    const shadcnVueCommand = `npx shadcn-vue@latest add ${registryUrls.join(" ")}`;
    if (options.json) {
      stdout(
        `${JSON.stringify(
          {
            slug: "tone-vue",
            framework: "vue",
            origin,
            registryUrl: vueRegistryUrl,
            cssUrl: `${origin}/packs/tone/tone.css`,
            components: resolvedItems.map((item) => ({
              name: item.name,
              type: item.type ?? "registry:ui",
              registryUrl: `${origin}/r/tone-vue/${item.name}.json`,
            })),
            shadcnVueCommand,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }

    stdout(
      [
        `Resolved ${resolvedItems.length} Tone UI Vue 3 registry item${resolvedItems.length === 1 ? "" : "s"}:`,
        "",
        ...resolvedItems.map(
          (item) => `  ✓ ${item.name.padEnd(20)}  ${origin}/r/tone-vue/${item.name}.json`
        ),
        "",
        "Install with shadcn-vue CLI:",
        `  ${shadcnVueCommand}`,
        "",
        `Pure CSS Core: ${origin}/packs/tone/tone.css`,
      ].join("\n") + "\n"
    );
    return 0;
  }

  const registryUrl = `${origin}/r/tone/registry.json`;
  /** @type {{ items?: RegistryIndexItem[] }} */
  const registry = await fetchJson(fetchFn, registryUrl, "Tone UI registry index", timeoutMs);
  const allItems = Array.isArray(registry?.items) ? registry.items : [];
  /** @type {Map<string, RegistryIndexItem>} */
  const itemByName = new Map(allItems.map((item) => [item.name.toLowerCase(), item]));

  /** @type {RegistryIndexItem[]} */
  const resolvedItems = [];
  /** @type {Set<string>} */
  const seenNames = new Set();

  for (const rawArg of args) {
    const cleaned = validateSlug(rawArg);
    const strippedTone = cleaned.startsWith("tone-") ? cleaned.slice(5) : cleaned;
    const match = itemByName.get(cleaned) ?? itemByName.get(strippedTone);
    if (!match) {
      const suggestions = allItems
        .map((item) => item.name)
        .filter((name) => name.includes(strippedTone) || strippedTone.includes(name))
        .slice(0, 6);
      const hint =
        suggestions.length > 0
          ? ` Did you mean: ${suggestions.join(", ")}?`
          : ` Inspect available items at ${registryUrl}.`;
      throw new CliUsageError(`Unknown Tone UI registry component "${rawArg}".${hint}`);
    }
    if (!seenNames.has(match.name)) {
      seenNames.add(match.name);
      resolvedItems.push(match);
    }
  }

  const registryUrls = resolvedItems.map((item) => `${origin}/r/tone/${item.name}.json`);
  const docUrls = resolvedItems.map((item) => `${origin}/r/tone/api/${item.name}.md`);
  const npmDependencies = [
    ...new Set(
      resolvedItems.flatMap((item) => (Array.isArray(item.dependencies) ? item.dependencies : []))
    ),
  ].sort();
  const shadcnCommand = `npx shadcn@latest add ${registryUrls.join(" ")}`;

  if (options.json) {
    stdout(
      `${JSON.stringify(
        {
          slug: "tone",
          origin,
          registryUrl,
          components: resolvedItems.map((item) => ({
            name: item.name,
            type: item.type ?? "registry:ui",
            layer: item.meta?.layer ?? null,
            registryUrl: `${origin}/r/tone/${item.name}.json`,
            docUrl: `${origin}/r/tone/api/${item.name}.md`,
            dependencies: item.dependencies ?? [],
          })),
          npmDependencies,
          shadcnCommand,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  const lines = [
    `Resolved ${resolvedItems.length} Tone UI registry item${resolvedItems.length === 1 ? "" : "s"}:`,
    "",
    ...resolvedItems.map((item) => {
      const layer = item.meta?.layer ? ` (${item.meta.layer})` : "";
      return `  ✓ ${item.name.padEnd(20)}${layer}  ${origin}/r/tone/api/${item.name}.md`;
    }),
    ...(npmDependencies.length > 0 ? ["", `npm Dependencies: ${npmDependencies.join(", ")}`] : []),
    "",
    "Install with shadcn/ui CLI:",
    `  ${shadcnCommand}`,
    "",
    `Slim API: ${docUrls[0]}`,
  ];
  stdout(`${lines.join("\n")}\n`);
  return 0;
}
