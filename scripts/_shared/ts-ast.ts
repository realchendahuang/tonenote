/* ==========================================================================
 * Shared TypeScript AST Helpers for `scripts/`
 *
 * Replaces brittle regex/string-based TS/TSX source manipulation and comment
 * stripping across `build-framework-core.ts`, `tone-bundler.ts`, and
 * `validate-registry.ts` with official TypeScript Compiler API traversal.
 * ========================================================================== */

import ts from "typescript";

export interface SourceSpanEdit {
  start: number;
  end: number;
  replacement: string;
}

export function applySpanEdits(source: string, edits: readonly SourceSpanEdit[]): string {
  if (edits.length === 0) return source;
  const sorted = [...edits].sort((a, b) => b.start - a.start || b.end - a.end);
  let out = source;
  for (const edit of sorted) {
    out = out.slice(0, edit.start) + edit.replacement + out.slice(edit.end);
  }
  return out;
}

export function scriptKindForFile(fileName: string): ts.ScriptKind {
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".tsx")) return ts.ScriptKind.TSX;
  if (lower.endsWith(".jsx")) return ts.ScriptKind.JSX;
  if (lower.endsWith(".js") || lower.endsWith(".mjs") || lower.endsWith(".cjs")) {
    return ts.ScriptKind.JS;
  }
  return ts.ScriptKind.TS;
}

export type ModuleSpecifierKind = "import" | "export" | "dynamic-import" | "require";

export interface ModuleSpecifierContext {
  kind: ModuleSpecifierKind;
  isTypeOnly: boolean;
  statement: ts.Statement | null;
  node: ts.Node;
  sourceFile: ts.SourceFile;
}

/**
 * Rewrites module specifiers in `ImportDeclaration`, `ExportDeclaration`,
 * `import("...")`, and `require("...")` using exact TypeScript AST spans.
 *
 * Transform return semantics:
 * - `undefined`: keep unchanged
 * - `string`: rewrite specifier literal to the new specifier (preserving quote style)
 * - `null`: remove the entire enclosing `ImportDeclaration` / `ExportDeclaration`
 */
export function rewriteModuleSpecifiersAst(
  source: string,
  fileName: string,
  transform: (specifier: string, ctx: ModuleSpecifierContext) => string | null | undefined
): string {
  const sf = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    true,
    scriptKindForFile(fileName)
  );
  const edits: SourceSpanEdit[] = [];

  const removeStatementSpan = (stmt: ts.Statement): SourceSpanEdit => {
    let start = stmt.getStart(sf);
    let end = stmt.getEnd();
    // Consume leading horizontal whitespace on the same line
    while (start > 0 && (source[start - 1] === " " || source[start - 1] === "\t")) {
      start--;
    }
    // Consume trailing newline if the statement occupied its own line
    if (source[end] === "\r" && source[end + 1] === "\n") {
      end += 2;
    } else if (source[end] === "\n") {
      end += 1;
    }
    return { start, end, replacement: "" };
  };

  const replaceLiteral = (lit: ts.StringLiteral, nextSpec: string): SourceSpanEdit => {
    const raw = lit.getText(sf);
    const quote = raw.startsWith("'") ? "'" : '"';
    const escaped =
      quote === "'"
        ? nextSpec.replace(/\\/g, "\\\\").replace(/'/g, "\\'")
        : nextSpec.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    return {
      start: lit.getStart(sf),
      end: lit.getEnd(),
      replacement: `${quote}${escaped}${quote}`,
    };
  };

  const visit = (node: ts.Node): void => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      const spec = node.moduleSpecifier.text;
      const isTypeOnly = Boolean(node.importClause?.isTypeOnly);
      const next = transform(spec, {
        kind: "import",
        isTypeOnly,
        statement: node,
        node,
        sourceFile: sf,
      });
      if (next === null) {
        edits.push(removeStatementSpan(node));
        return;
      }
      if (typeof next === "string" && next !== spec) {
        edits.push(replaceLiteral(node.moduleSpecifier, next));
      }
      return;
    }

    if (
      ts.isExportDeclaration(node) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      const spec = node.moduleSpecifier.text;
      const next = transform(spec, {
        kind: "export",
        isTypeOnly: node.isTypeOnly,
        statement: node,
        node,
        sourceFile: sf,
      });
      if (next === null) {
        edits.push(removeStatementSpan(node));
        return;
      }
      if (typeof next === "string" && next !== spec) {
        edits.push(replaceLiteral(node.moduleSpecifier, next));
      }
      return;
    }

    if (
      ts.isCallExpression(node) &&
      node.arguments.length >= 1 &&
      ts.isStringLiteral(node.arguments[0]!)
    ) {
      const arg = node.arguments[0]!;
      const isDynamicImport = node.expression.kind === ts.SyntaxKind.ImportKeyword;
      const isRequire = ts.isIdentifier(node.expression) && node.expression.text === "require";
      if (isDynamicImport || isRequire) {
        const spec = arg.text;
        const next = transform(spec, {
          kind: isDynamicImport ? "dynamic-import" : "require",
          isTypeOnly: false,
          statement: null,
          node,
          sourceFile: sf,
        });
        if (typeof next === "string" && next !== spec) {
          edits.push(replaceLiteral(arg, next));
        }
      }
    }

    ts.forEachChild(node, visit);
  };

  visit(sf);
  return applySpanEdits(source, edits);
}

/**
 * Inserts lines immediately after the first top-level `ImportDeclaration` whose
 * module specifier matches `anchorPredicate`. Throws if no matching import exists
 * so refactoring source imports never causes silent missing-import corruption.
 */
export function insertAfterImportAst(
  source: string,
  fileName: string,
  anchorPredicate: (specifier: string) => boolean,
  linesToInsert: readonly string[],
  anchorDescription: string
): string {
  const sf = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    true,
    scriptKindForFile(fileName)
  );
  let targetStmt: ts.ImportDeclaration | null = null;
  for (const stmt of sf.statements) {
    if (
      ts.isImportDeclaration(stmt) &&
      ts.isStringLiteral(stmt.moduleSpecifier) &&
      anchorPredicate(stmt.moduleSpecifier.text)
    ) {
      targetStmt = stmt;
      break;
    }
  }
  if (!targetStmt) {
    throw new Error(
      `[ts-ast] Expected anchor import (${anchorDescription}) not found in ${fileName}`
    );
  }
  const insertAt = targetStmt.getEnd();
  const block = `\n${linesToInsert.join("\n")}`;
  return source.slice(0, insertAt) + block + source.slice(insertAt);
}

/**
 * Removes specific named import bindings from an `ImportDeclaration` matching
 * `specifierPredicate` via AST. If all bindings are removed (and there is no
 * default/namespace binding), removes the entire `ImportDeclaration`.
 */
export function stripNamedImportsAst(
  source: string,
  fileName: string,
  specifierPredicate: (specifier: string) => boolean,
  namesToStrip: ReadonlySet<string>
): string {
  const sf = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    true,
    scriptKindForFile(fileName)
  );
  const edits: SourceSpanEdit[] = [];

  for (const stmt of sf.statements) {
    if (!ts.isImportDeclaration(stmt) || !ts.isStringLiteral(stmt.moduleSpecifier)) continue;
    if (!specifierPredicate(stmt.moduleSpecifier.text)) continue;
    const clause = stmt.importClause;
    if (!clause || !clause.namedBindings || !ts.isNamedImports(clause.namedBindings)) continue;

    const elements = clause.namedBindings.elements;
    const kept = elements.filter((el) => !namesToStrip.has(el.name.text));
    if (kept.length === elements.length) continue;

    if (kept.length === 0 && !clause.name) {
      let start = stmt.getStart(sf);
      let end = stmt.getEnd();
      while (start > 0 && (source[start - 1] === " " || source[start - 1] === "\t")) start--;
      if (source[end] === "\r" && source[end + 1] === "\n") end += 2;
      else if (source[end] === "\n") end += 1;
      edits.push({ start, end, replacement: "" });
      continue;
    }

    const prefix = clause.isTypeOnly ? "type " : "";
    const defaultPart = clause.name ? `${clause.name.text}${kept.length > 0 ? ", " : ""}` : "";
    const namedPart = kept.length > 0 ? `{ ${kept.map((el) => el.getText(sf)).join(", ")} }` : "";
    const specRaw = stmt.moduleSpecifier.getText(sf);
    edits.push({
      start: stmt.getStart(sf),
      end: stmt.getEnd(),
      replacement: `import ${prefix}${defaultPart}${namedPart} from ${specRaw};`,
    });
  }

  return applySpanEdits(source, edits);
}

/**
 * Strips TypeScript/TSX comments using the official TypeScript scanner so JSX text
 * apostrophes (`Don't`, `It's`), template literals, and regex literals can never
 * desync comment stripping. Preserves newlines for accurate line-number reporting.
 */
export function stripTsCommentsAst(source: string, fileName = "file.tsx"): string {
  const sf = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    false,
    scriptKindForFile(fileName)
  );
  const ranges: Array<{ pos: number; end: number }> = [];
  const seen = new Set<number>();

  const recordRanges = (list: ts.CommentRange[] | undefined): void => {
    if (!list) return;
    for (const r of list) {
      if (!seen.has(r.pos)) {
        seen.add(r.pos);
        ranges.push({ pos: r.pos, end: r.end });
      }
    }
  };

  // Scan leading/trailing trivia across every AST token in source order
  const visit = (node: ts.Node): void => {
    recordRanges(ts.getLeadingCommentRanges(source, node.pos));
    recordRanges(ts.getTrailingCommentRanges(source, node.end));
    ts.forEachChild(node, visit);
  };
  visit(sf);
  // Also catch file-trailing comments before EOF
  recordRanges(ts.getLeadingCommentRanges(source, sf.endOfFileToken.pos));

  if (ranges.length === 0) return source;
  ranges.sort((a, b) => a.pos - b.pos);

  let out = "";
  let cursor = 0;
  for (const r of ranges) {
    if (r.pos < cursor) continue;
    out += source.slice(cursor, r.pos);
    const commentText = source.slice(r.pos, r.end);
    // Preserve newline count so downstream line reporting stays exact
    out += commentText.replace(/[^\r\n]/g, " ");
    cursor = r.end;
  }
  out += source.slice(cursor);
  return out;
}

function collectStringLiteralsFromTypeNode(node: ts.TypeNode, out: string[]): boolean {
  if (ts.isParenthesizedTypeNode(node)) {
    return collectStringLiteralsFromTypeNode(node.type, out);
  }
  if (ts.isLiteralTypeNode(node) && ts.isStringLiteral(node.literal)) {
    out.push(node.literal.text);
    return true;
  }
  if (ts.isUnionTypeNode(node)) {
    let ok = true;
    for (const member of node.types) {
      if (!collectStringLiteralsFromTypeNode(member, out)) {
        ok = false;
      }
    }
    return ok && out.length > 0;
  }
  return false;
}

/**
 * Extracts all string literal members from `export type <typeName> = "a" | "b" ...`
 * via TypeScript AST (handles multiline declarations, comments, optional semicolons).
 */
export function extractTsStringUnionMembersAst(
  source: string,
  typeName: string,
  fileName = "file.ts"
): string[] | null {
  const sf = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    false,
    scriptKindForFile(fileName)
  );
  for (const stmt of sf.statements) {
    if (ts.isTypeAliasDeclaration(stmt) && stmt.name.text === typeName) {
      const members: string[] = [];
      if (collectStringLiteralsFromTypeNode(stmt.type, members)) {
        return members;
      }
      return null;
    }
  }
  return null;
}

/**
 * Extracts string literal values declared in optional property signatures (`propName?: "a" | "b"`)
 * across interfaces and type literals via TypeScript AST, also resolving same-file type aliases.
 */
export function extractTsOptionalPropLiteralsAst(
  source: string,
  propName: string,
  fileName = "file.tsx"
): string[] {
  const sf = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    false,
    scriptKindForFile(fileName)
  );
  const typeAliases = new Map<string, ts.TypeNode>();
  for (const stmt of sf.statements) {
    if (ts.isTypeAliasDeclaration(stmt)) {
      typeAliases.set(stmt.name.text, stmt.type);
    }
  }

  const found: string[] = [];
  const collectAnyLiterals = (node: ts.TypeNode, visited: Set<string>): void => {
    if (ts.isParenthesizedTypeNode(node)) {
      collectAnyLiterals(node.type, visited);
      return;
    }
    if (ts.isLiteralTypeNode(node) && ts.isStringLiteral(node.literal)) {
      found.push(node.literal.text);
      return;
    }
    if (ts.isUnionTypeNode(node)) {
      for (const member of node.types) {
        collectAnyLiterals(member, visited);
      }
      return;
    }
    if (ts.isTypeReferenceNode(node) && ts.isIdentifier(node.typeName)) {
      const aliasName = node.typeName.text;
      if (!visited.has(aliasName)) {
        const target = typeAliases.get(aliasName);
        if (target) {
          visited.add(aliasName);
          collectAnyLiterals(target, visited);
        }
      }
    }
  };

  const visit = (node: ts.Node): void => {
    if (
      ts.isPropertySignature(node) &&
      node.questionToken &&
      node.type &&
      ((ts.isIdentifier(node.name) && node.name.text === propName) ||
        (ts.isStringLiteral(node.name) && node.name.text === propName))
    ) {
      collectAnyLiterals(node.type, new Set<string>());
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return found;
}

function unwrapTypeAssertions(expr: ts.Expression): ts.Expression {
  let cur = expr;
  while (
    ts.isAsExpression(cur) ||
    ts.isSatisfiesExpression(cur) ||
    ts.isParenthesizedExpression(cur)
  ) {
    cur = cur.expression;
  }
  return cur;
}

/**
 * Extracts all string literal elements from a top-level `export const <constName> = [...]`
 * declaration via TypeScript AST (handles `as const`, `satisfies`, multiline arrays, and comments).
 */
export function extractExportedStringArrayAst(
  source: string,
  constName: string,
  fileName = "file.ts"
): string[] | null {
  const sf = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    false,
    scriptKindForFile(fileName)
  );
  for (const stmt of sf.statements) {
    if (!ts.isVariableStatement(stmt)) continue;
    const isExported = stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    if (!isExported) continue;
    for (const decl of stmt.declarationList.declarations) {
      if (!ts.isIdentifier(decl.name) || decl.name.text !== constName || !decl.initializer) {
        continue;
      }
      const init = unwrapTypeAssertions(decl.initializer);
      if (!ts.isArrayLiteralExpression(init)) return null;
      const items: string[] = [];
      for (const el of init.elements) {
        if (ts.isStringLiteral(el) || ts.isNoSubstitutionTemplateLiteral(el)) {
          items.push(el.text);
        } else {
          return null;
        }
      }
      return items;
    }
  }
  return null;
}

/**
 * Extracts declared property names of `interface <interfaceName> { ... }` via AST.
 */
export function extractTsInterfacePropNamesAst(
  source: string,
  interfaceName: string,
  fileName = "file.ts"
): Set<string> | null {
  const sf = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    false,
    scriptKindForFile(fileName)
  );
  for (const stmt of sf.statements) {
    if (ts.isInterfaceDeclaration(stmt) && stmt.name.text === interfaceName) {
      const props = new Set<string>();
      for (const member of stmt.members) {
        if (ts.isPropertySignature(member) || ts.isMethodSignature(member)) {
          if (ts.isIdentifier(member.name) || ts.isStringLiteral(member.name)) {
            props.add(member.name.text);
          }
        }
      }
      return props;
    }
  }
  return null;
}

/**
 * Extracts all imported/re-exported/dynamically-imported/required module specifiers
 * from a TypeScript/JavaScript source file via AST (immune to comments & string literals).
 */
export function collectModuleSpecifiersAst(
  source: string,
  fileName = "file.ts"
): Array<{ specifier: string; kind: ModuleSpecifierKind; isTypeOnly: boolean; line: number }> {
  const sf = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    true,
    scriptKindForFile(fileName)
  );
  const found: Array<{
    specifier: string;
    kind: ModuleSpecifierKind;
    isTypeOnly: boolean;
    line: number;
  }> = [];

  const lineOf = (pos: number) => sf.getLineAndCharacterOfPosition(pos).line + 1;

  const visit = (node: ts.Node): void => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      found.push({
        specifier: node.moduleSpecifier.text,
        kind: "import",
        isTypeOnly: Boolean(node.importClause?.isTypeOnly),
        line: lineOf(node.getStart(sf)),
      });
    } else if (
      ts.isExportDeclaration(node) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      found.push({
        specifier: node.moduleSpecifier.text,
        kind: "export",
        isTypeOnly: node.isTypeOnly,
        line: lineOf(node.getStart(sf)),
      });
    } else if (
      ts.isCallExpression(node) &&
      node.arguments.length >= 1 &&
      ts.isStringLiteral(node.arguments[0]!)
    ) {
      const isDyn = node.expression.kind === ts.SyntaxKind.ImportKeyword;
      const isReq = ts.isIdentifier(node.expression) && node.expression.text === "require";
      if (isDyn || isReq) {
        found.push({
          specifier: node.arguments[0]!.text,
          kind: isDyn ? "dynamic-import" : "require",
          isTypeOnly: false,
          line: lineOf(node.getStart(sf)),
        });
      }
    }
    ts.forEachChild(node, visit);
  };

  visit(sf);
  return found;
}

/**
 * Validates that a generated TypeScript/TSX snippet parses cleanly with zero syntax errors.
 * Returns an array of formatted diagnostic strings (empty when valid).
 */
export function checkTypeScriptSyntax(source: string, fileName: string): string[] {
  const res = ts.transpileModule(source, {
    fileName,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ESNext,
      module: ts.ModuleKind.ESNext,
      jsx:
        fileName.endsWith(".tsx") || fileName.endsWith(".jsx")
          ? ts.JsxEmit.ReactJSX
          : ts.JsxEmit.Preserve,
    },
  });
  const diagnostics = res.diagnostics ?? [];
  return diagnostics
    .filter((d) => d.category === ts.DiagnosticCategory.Error)
    .map((d) => {
      const msg = ts.flattenDiagnosticMessageText(d.messageText, " ");
      if (d.file && typeof d.start === "number") {
        const lc = d.file.getLineAndCharacterOfPosition(d.start);
        return `${fileName}:${lc.line + 1}:${lc.character + 1} TS${d.code}: ${msg}`;
      }
      return `${fileName} TS${d.code}: ${msg}`;
    });
}
