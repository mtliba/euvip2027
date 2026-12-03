import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { getMetadataBase } from '@/lib/seo'
import { getNav } from '@/lib/nav'
import { asset, site } from '@/lib/site'
import './globals.css'

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
})

const title = `${site.shortName} - ${site.city}`
const description = `${site.fullTitle} (${site.shortName}), ${site.dateLine}, ${site.place}.`

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: { default: title, template: `%s | ${site.shortName}` },
  description,
  icons: { icon: asset('/brand/favicon.svg') },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.shortName,
    title,
    description,
    images: [{ url: site.hero.image || '/brand/logo.png' }],
  },
  twitter: { card: 'summary', title, description, images: [site.hero.image || '/brand/logo.png'] },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${roboto.variable} flex min-h-screen flex-col antialiased`}>
        <Header nav={getNav()} homeLabel={site.shortName} />
        <main className="mt-20 flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
