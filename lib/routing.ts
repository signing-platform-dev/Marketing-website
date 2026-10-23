// Preserve /marketing on the shared Signy EC2 host. Use "/" only for a
// dedicated marketing hostname (e.g. a Vercel custom domain).
export const publicBasePath =
  process.env.NEXT_PUBLIC_MARKETING_BASE_PATH === "/" ? "" : "/marketing";

export function withBasePath(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;

  if (normalized === "/") {
    return publicBasePath || "/";
  }

  return `${publicBasePath}${normalized}`;
}
