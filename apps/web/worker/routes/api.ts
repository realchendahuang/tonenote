import { auditBrandComplianceRules, TONE_AUDIT_RULES_CATALOG } from "@tonenote/core";
import { tonenoteManifestIndex } from "@tonenote/core/manifests";
import { Hono } from "hono";
import { z } from "zod";
import {
  baseHeaders,
  buildEtag,
  checkNotModified,
  filterSystems,
  getSystemCluster,
  META_CACHE_CONTROL,
  readPackAssetText,
  resolveAllowedOrigin,
  securityHeaders,
  type AppContext,
  type Bindings,
} from "../lib/shared.ts";

const AUDIT_MAX_BODY_BYTES = 256 * 1024;
const AUDIT_MAX_FILES = 40;

const auditFileItemSchema = z.object({
  path: z.string().optional(),
  code: z.string().optional(),
  css: z.string().optional(),
});

const auditRequestSchema = z
  .object({
    slug: z.string().optional(),
    filename: z.string().optional(),
    code: z.string().optional(),
    css: z.string().optional(),
    files: z.array(auditFileItemSchema).max(AUDIT_MAX_FILES).optional(),
  })
  .refine((data) => data.files !== undefined || data.code !== undefined || data.css !== undefined, {
    message: "Provide `code`, `css`, or a `files` array to audit.",
  });

const AUDIT_RULES_CATALOG = TONE_AUDIT_RULES_CATALOG;

async function loadDeclaredToneVars(c: AppContext, slug: string): Promise<Set<string> | undefined> {
  if (slug.toLowerCase() !== "tone") return undefined;
  const tokensCss = await readPackAssetText(c, "tone/tokens.css");
  if (!tokensCss) return undefined;
  const declared = new Set<string>();
  for (const m of tokensCss.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)) {
    declared.add(m[1]!);
  }
  return declared.size > 0 ? declared : undefined;
}

async function readLimitedJsonBody(
  req: Request,
  maxBytes: number
): Promise<{ ok: true; value: unknown } | { ok: false; status: 400 | 413; error: string }> {
  const declaredLength = req.headers.get("content-length");
  if (declaredLength !== null) {
    const parsedLength = Number(declaredLength);
    if (Number.isFinite(parsedLength) && parsedLength > maxBytes) {
      return { ok: false, status: 413, error: `Request body exceeds ${maxBytes} bytes limit.` };
    }
  }

  const stream = req.body;
  let rawText = "";
  if (stream) {
    const reader = stream.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        try {
          await reader.cancel();
        } catch {
          // ignore
        }
        return { ok: false, status: 413, error: `Request body exceeds ${maxBytes} bytes limit.` };
      }
      chunks.push(value);
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      merged.set(chunk, offset);
      offset += chunk.byteLength;
    }
    rawText = new TextDecoder().decode(merged);
  } else {
    rawText = await req.text();
    if (new TextEncoder().encode(rawText).byteLength > maxBytes) {
      return { ok: false, status: 413, error: `Request body exceeds ${maxBytes} bytes limit.` };
    }
  }

  try {
    return { ok: true, value: JSON.parse(rawText) };
  } catch {
    return { ok: false, status: 400, error: "Invalid JSON request body." };
  }
}

function handleAuditRules(c: AppContext) {
  const etag = buildEtag(`audit-rules-${AUDIT_RULES_CATALOG.length}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  return c.json(
    {
      systemId: "TN-BRAND-111",
      contentHash: tonenoteManifestIndex.contentHash,
      rules: AUDIT_RULES_CATALOG,
    },
    200,
    baseHeaders("application/json; charset=utf-8", etag, META_CACHE_CONTROL)
  );
}

async function handleAuditPost(c: AppContext) {
  const noStoreHeaders = {
    "Cache-Control": "no-store",
    ...securityHeaders(),
  };

  const parsed = await readLimitedJsonBody(c.req.raw, AUDIT_MAX_BODY_BYTES);
  if (!parsed.ok) {
    return c.json({ error: parsed.error }, parsed.status, noStoreHeaders);
  }

  const body = parsed.value;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return c.json({ error: "Expected a JSON object payload." }, 400, noStoreHeaders);
  }

  const validated = auditRequestSchema.safeParse(body);
  if (!validated.success) {
    const issue = validated.error.issues[0];
    const message = issue?.message ?? "Invalid audit request payload.";
    return c.json({ error: message }, 400, noStoreHeaders);
  }

  const record = validated.data;
  const slug = record.slug?.trim() || "tone";
  const declaredVars = await loadDeclaredToneVars(c, slug);

  if (record.files !== undefined) {
    const fileResults = record.files.map((fileObj, idx) => {
      const filePath = fileObj.path?.trim() || `file-${idx + 1}`;
      const res = auditBrandComplianceRules({
        slug,
        code: fileObj.code,
        css: fileObj.css,
        declaredVars,
      });
      return {
        path: filePath,
        ...res,
      };
    });

    const mustCount = fileResults.reduce((acc, item) => acc + item.mustCount, 0);
    const shouldCount = fileResults.reduce((acc, item) => acc + item.shouldCount, 0);
    const cleanFiles = fileResults.filter((item) => item.passed).length;

    return c.json(
      {
        slug,
        contentHash: tonenoteManifestIndex.contentHash,
        passed: mustCount === 0,
        mustCount,
        shouldCount,
        filesChecked: fileResults.length,
        cleanFiles,
        dirtyFiles: fileResults.length - cleanFiles,
        files: fileResults,
      },
      200,
      noStoreHeaders
    );
  }

  const result = auditBrandComplianceRules({
    slug,
    code: record.code,
    css: record.css,
    declaredVars,
  });
  return c.json(
    {
      slug,
      contentHash: tonenoteManifestIndex.contentHash,
      ...(record.filename ? { filename: record.filename } : {}),
      ...result,
    },
    200,
    noStoreHeaders
  );
}

function handleSystemsCatalog(c: AppContext) {
  const url = new URL(c.req.url);
  const origin = resolveAllowedOrigin(url);
  const q = c.req.query("q");
  const kind = c.req.query("kind");
  const mode = c.req.query("mode");
  const category = c.req.query("category");
  const cluster = c.req.query("cluster");

  const filterSig = `${q ?? ""}|${kind ?? ""}|${mode ?? ""}|${category ?? ""}|${cluster ?? ""}|${origin}`;
  const etag = buildEtag(`systems-${filterSig}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const filtered = filterSystems({ q, kind, mode, category, cluster });

  return c.json(
    {
      generatedAt: tonenoteManifestIndex.generatedAt,
      contentHash: tonenoteManifestIndex.contentHash,
      total: filtered.length,
      systems: filtered.map((s) => {
        const systemCluster = getSystemCluster(s);
        return {
          id: s.id,
          slug: s.slug,
          name: s.name,
          tagline: s.tagline,
          kind: s.kind,
          category: s.category,
          ...(systemCluster ? { cluster: systemCluster } : {}),
          defaultMode: s.defaultMode,
          supportsModes: s.supportsModes,
          ...(s.modeProvenance ? { modeProvenance: s.modeProvenance } : {}),
          ...(s.sourceSurface ? { sourceSurface: s.sourceSurface } : {}),
          ...(s.openSource ? { openSource: s.openSource } : {}),
          ...(s.references && s.references.length > 0 ? { references: s.references } : {}),
          swatches: s.swatches,
          signatureTraits: s.signatureTraits,
          scenes: s.scenes,
          pageUrl:
            s.slug === "tone"
              ? `${origin}/en/system`
              : `${origin}/en/${s.kind === "theme" ? "themes" : "brands"}/${s.slug}`,
          ...(s.slug === "tone"
            ? { enPageUrl: `${origin}/en/system`, zhPageUrl: `${origin}/zh/system` }
            : {}),
          endpoints: {
            packJson: `${origin}/packs/${s.slug}/pack.json`,
            skillMd: `${origin}/packs/${s.slug}/SKILL.md`,
            designMd: `${origin}/packs/${s.slug}/DESIGN.md`,
            tokensCss: `${origin}/packs/${s.slug}/tokens.css`,
            tailwindV4Css: `${origin}/packs/${s.slug}/tailwind-v4.css`,
            shadcnThemeCss: `${origin}/packs/${s.slug}/shadcn-theme.css`,
            shadcnThemeRegistry: `${origin}/r/${s.slug}/theme.json`,
            tokensJson: `${origin}/packs/${s.slug}/tokens.json`,
            figmaVariablesJson: `${origin}/packs/${s.slug}/figma-variables.json`,
            primitivesTsx: `${origin}/packs/${s.slug}/primitives.tsx`,
            bundleZip: `${origin}/packs/${s.slug}/bundle.zip`,
            ogImage: `${origin}/og/${s.slug}.svg`,
            ...(s.slug === "tone"
              ? {
                  skillWellKnown: `${origin}/.well-known/skills/index.json`,
                  skillInstallSh: `${origin}/skill/install.sh`,
                  auditApi: `${origin}/api/audit`,
                }
              : {}),
            native: {
              swiftui: `${origin}/packs/${s.slug}/native/Tokens.swift`,
              compose: `${origin}/packs/${s.slug}/native/Theme.kt`,
              miniprogram: `${origin}/packs/${s.slug}/native/tokens.wxss`,
            },
          },
        };
      }),
    },
    200,
    baseHeaders("application/json; charset=utf-8", etag, META_CACHE_CONTROL)
  );
}

export const apiRouter = new Hono<{ Bindings: Bindings }>();

apiRouter.get("/systems.json", handleSystemsCatalog);
apiRouter.get("/systems", handleSystemsCatalog);
apiRouter.post("/audit", handleAuditPost);
apiRouter.get("/audit/rules", handleAuditRules);

// Explicit 404 guard for unknown /api/* endpoints
apiRouter.all("/*", (c) =>
  c.json(
    { error: "API endpoint not found", path: new URL(c.req.url).pathname },
    404,
    securityHeaders()
  )
);
