import { useLinkProps, type UseLinkPropsOptions } from "@tanstack/react-router";
import * as React from "react";

export type PlainLinkProps = Omit<UseLinkPropsOptions, "activeProps" | "inactiveProps"> & {
  children?: React.ReactNode;
};

/**
 * SPA navigation link that omits TanStack Router's automatic `aria-current="page"` and
 * `data-status="active"` decoration. Use for non-current-page chrome (brand logos, footer
 * directory links, back/CTA links, breadcrumbs) so screen readers only encounter
 * `aria-current="page"` on genuine active navigation links.
 */
export const PlainLink = React.forwardRef<HTMLAnchorElement, PlainLinkProps>(function PlainLink(
  { children, activeOptions, ...rest },
  ref
) {
  const {
    "aria-current": _ariaCurrent,
    "data-status": _dataStatus,
    ...linkProps
  } = useLinkProps(
    {
      ...rest,
      activeProps: {},
      activeOptions: { exact: true, ...activeOptions },
    },
    ref as React.ForwardedRef<Element>
  ) as React.ComponentPropsWithRef<"a"> & { "data-status"?: string };

  return <a {...linkProps}>{children}</a>;
});
