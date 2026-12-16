const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Prefija una ruta con el BASE_URL de Astro.
 * Útil para GitHub Pages (deploy bajo subpath).
 */
export function withBase(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}
