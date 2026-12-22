import Link from "next/link";
import type { ComponentProps } from "react";

// In the static preview the site is served under an unknown path prefix, so
// internal links become plain relative anchors resolved against a <base> tag.
// In production this is a normal Next.js <Link>.
const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";

export function toPreviewHref(href: string): string {
  if (!href.startsWith("/")) return href;
  const [path, hash] = href.split("#");
  let rel = path.replace(/^\/+/, "");
  if (rel && !rel.endsWith("/")) rel += "/";
  return (rel || "./") + (hash ? `#${hash}` : "");
}

export function SmartLink({ href, ...rest }: ComponentProps<"a"> & { href: string }) {
  if (PREVIEW) return <a href={toPreviewHref(href)} {...rest} />;
  return <Link href={href} {...rest} />;
}
