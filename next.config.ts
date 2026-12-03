import type { NextConfig } from 'next'

// Static export for GitHub Pages (or any static host).
// Set NEXT_PUBLIC_BASE_PATH only when the site is served from a sub-path,
// e.g. https://<org>.github.io/euvip2027 -> NEXT_PUBLIC_BASE_PATH=/euvip2027
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/+$/, '') || undefined

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
}

export default nextConfig
