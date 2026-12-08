// Harmonize DOM ChildNode methods with @cloudflare/workers-types HTMLRewriter Element
// when both lib.dom and @cloudflare/workers-types share apps/web/tsconfig.json.
interface Element {
  after(...nodes: (Node | string)[]): void;
  before(...nodes: (Node | string)[]): void;
  remove(): void;
  replaceWith(...nodes: (Node | string)[]): void;
}
