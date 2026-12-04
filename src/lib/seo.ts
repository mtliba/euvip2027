import edition from '@/edition.config'

function normalizeOrigin(input: string): string {
  const trimmed = input.trim().replace(/\/+$/, '')
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return `https://${trimmed}`
  return trimmed
}

/** Origin of the deployed site. NEXT_PUBLIC_SITE_URL overrides edition.config.ts. */
export function getSiteOrigin(): string {
  return new URL(normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL || edition.siteUrl || 'https://example.org')).origin
}

/** Origin + base path, so relative metadata URLs (Open Graph image…) resolve inside the site. */
export function getMetadataBase(): URL {
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '')
  return new URL(`${getSiteOrigin()}${base}/`)
}

export function absoluteUrl(pathname: string): string {
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '')
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`
  return new URL(`${base}${path}`, getMetadataBase()).toString()
}
