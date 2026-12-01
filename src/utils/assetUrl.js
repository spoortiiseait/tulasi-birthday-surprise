/**
 * Resolves a root-relative asset path (such as '/photos/T1.jpeg') against
 * Vite's configured `import.meta.env.BASE_URL` so assets work both locally
 * and when hosted under a GitHub Pages subpath.
 */
export function resolveAssetUrl(path) {
  if (!path || /^(?:https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const basePrefix = normalizedBase.slice(1);

  if (basePrefix && cleanPath.startsWith(basePrefix)) {
    return `/${cleanPath}`;
  }

  return `${normalizedBase}${cleanPath}`;
}
