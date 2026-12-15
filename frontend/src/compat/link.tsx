import React from "react";
import { Link as RouterLink } from "react-router-dom";
export default React.forwardRef<HTMLAnchorElement, any>(function Link(
  { href, children, replace, prefetch, scroll, ...props },
  ref,
) {
  const url = typeof href === "string" ? href : href?.pathname || "/";
  return /^(https?:|mailto:|tel:|#|\/\/)/i.test(url) ||
    props.target === "_blank" ||
    props.download ? (
    <a ref={ref} href={url} {...props}>
      {children}
    </a>
  ) : (
    <RouterLink ref={ref} to={url} replace={replace} {...props}>
      {children}
    </RouterLink>
  );
});
