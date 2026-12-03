export function resolveAssetUrl(path: string): string {
  if (!path) return path;
  if (
    path.startsWith('data:') ||
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('blob:')
  ) {
    return path;
  }

  const rawBase = import.meta.env.BASE_URL || '/';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  if (path.startsWith('/')) {
    if (normalizedBase !== '/' && path.startsWith(normalizedBase)) {
      return path;
    }
    return `${normalizedBase.slice(0, -1)}${path}`;
  }

  return path;
}
