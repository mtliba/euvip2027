import edition from '@/edition.config'

function normalizeOrigin(input: string): string {
  const trimmed = input.trim().replace(/\/+$/, '')
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return `https://${trimmed}`
  return trimmed
}

/** Origin of the deployed site. NEXT_PUBLIC_SITE_URL overrides edition.config.ts. */
export function getSiteOrigin(): string {
  return normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL || edition.siteUrl || 'https://example.org')
}

export function getMetadataBase(): URL {
  return new URL(getSiteOrigin())
}

export function absoluteUrl(pathname: string): string {
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '')
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`
  return new URL(`${base}${path}`, getMetadataBase()).toString()
}
