/**
 * Point every backend upload link at the API host this frontend is
 * configured to talk to (runtimeConfig.public.apiBase).
 *
 * The backend builds the absolute URL it returns right after an upload
 * from the request's own host headers (x-forwarded-host / Host), so behind
 * a proxy it can name a host other than the public API domain - an
 * internal container hostname, or the old `http://localhost:3002` default
 * from an earlier misconfigured deploy. The page's CSP img-src only trusts
 * apiBase's origin, so any other host is blocked and the photo shows as
 * "Image unavailable" even though the upload itself succeeded.
 *
 * So: any URL whose path is the backend's `/uploads/...` or `/files/...`
 * route is re-rooted onto apiBase, keeping its path and query (the
 * exp/sig signature) untouched. Direct cloud-storage links (S3, Azure
 * Blob) and any other URL are returned as-is.
 */
const BACKEND_FILE_PATH = /^\/(?:uploads|files)\//
const CLOUD_STORAGE_HOST = /(?:amazonaws\.com|blob\.core\.windows\.net)$/i

export function normalizeUploadUrl(
  url: string | null | undefined,
  apiBase: string,
): string {
  if (!url) return ''
  const trimmed = url.trim()
  if (!trimmed) return ''
  const base = (apiBase || '').replace(/\/+$/, '')

  // Bare relative /uploads/... or /files/... path - prefix with apiBase so
  // <img> hits the backend, not the frontend's own origin.
  if (BACKEND_FILE_PATH.test(trimmed)) {
    return base ? `${base}${trimmed}` : trimmed
  }

  if (!base || !/^https?:\/\//i.test(trimmed)) return trimmed

  let parsed: URL
  try {
    parsed = new URL(trimmed)
  } catch {
    return trimmed
  }
  if (CLOUD_STORAGE_HOST.test(parsed.hostname)) return trimmed
  if (!BACKEND_FILE_PATH.test(parsed.pathname)) return trimmed

  return `${base}${parsed.pathname}${parsed.search}${parsed.hash}`
}

/**
 * The bare `/uploads/<bucket>/<file>` form to save back to the backend
 * (e.g. PUT property-images). Strips apiBase (absolute or the dev
 * `/__backend` proxy prefix), any host, and the exp/sig query, so the
 * backend never stores a host-bound or expiring URL. Anything that isn't
 * a backend upload is returned unchanged.
 */
export function toStoredUploadPath(url: string, apiBase: string): string {
  const base = (apiBase || '').replace(/\/+$/, '')
  let path = url.trim()
  if (base && path.startsWith(`${base}/`)) {
    path = path.slice(base.length)
  } else if (/^https?:\/\//i.test(path)) {
    try {
      const parsed = new URL(path)
      if (CLOUD_STORAGE_HOST.test(parsed.hostname)) return url
      path = parsed.pathname + parsed.search
    } catch {
      return url
    }
  }
  if (!path.startsWith('/uploads/')) return url
  return path.split(/[?#]/)[0]
}

/** Apply to an array of upload URLs; drops empty results. */
export function normalizeUploadUrls(
  urls: (string | null | undefined)[] | null | undefined,
  apiBase: string,
): string[] {
  if (!Array.isArray(urls)) return []
  return urls.map((u) => normalizeUploadUrl(u, apiBase)).filter(Boolean)
}
