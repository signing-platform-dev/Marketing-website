export const publicBasePath = "/marketing";

export function withBasePath(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;

  if (normalized === "/") {
    return publicBasePath;
  }

  return `${publicBasePath}${normalized}`;
}
