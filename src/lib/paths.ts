// Single source of truth for the app's basePath.
// Must match `basePath` in next.config.ts. Keep them in sync.
//
// Next's <Link> and <Image> add basePath automatically. Raw fetch('/api/...')
// does NOT — use `api('/api/foo')` below to prefix it correctly.

export const BASE_PATH = '/rockbottom';

/** Prepend the app's basePath to a root-relative URL (for fetch calls). */
export function api(path: string): string {
  if (!path.startsWith('/')) path = '/' + path;
  return `${BASE_PATH}${path}`;
}
