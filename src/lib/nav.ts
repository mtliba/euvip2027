import { site } from '@/lib/site'
import { specialSessions } from '@/content/special-sessions'
import { authorsPages } from '@/content/authors'

export type NavChild = { href: string; label: string }
export type NavEntry = { href: string; label: string; match: string; children?: NavChild[] }

/** Menu built from edition.config.ts `pages` + content. Same order as the 2026 site. */
export function getNav(): NavEntry[] {
  const p = site.pages
  const nav: NavEntry[] = [{ href: '/', label: 'HOME', match: '/' }]

  if (p.committee) nav.push({ href: '/committee/', label: 'COMMITTEE', match: '/committee' })
  if (p.speakers) nav.push({ href: '/speakers/', label: 'SPEAKERS', match: '/speakers' })
  if (p.calls) nav.push({ href: '/calls/', label: 'CALLS', match: '/calls' })
  if (p.specialSessions) {
    nav.push({
      href: '/special-sessions/',
      label: 'SPECIAL SESSIONS',
      match: '/special-sessions',
      children: specialSessions.length
        ? specialSessions.map((s) => ({ href: `/special-sessions/${s.slug}/`, label: s.title.toUpperCase() }))
        : undefined,
    })
  }
  if (p.authors) {
    nav.push({
      href: '/information/important-dates/',
      label: 'FOR AUTHORS',
      match: '/information',
      children: [
        { href: '/information/important-dates/', label: 'IMPORTANT DATES' },
        ...authorsPages.map((a) => ({ href: `/information/${a.slug}/`, label: a.menuLabel.toUpperCase() })),
      ],
    })
  }
  if (p.programme) nav.push({ href: '/program/', label: 'PROGRAMME', match: '/program' })
  if (p.attend) nav.push({ href: '/attend/', label: 'ATTEND', match: '/attend' })
  if (p.contact) nav.push({ href: '/contact/', label: 'CONTACT', match: '/contact' })
  if (p.sponsors) nav.push({ href: '/sponsors/', label: 'SPONSORS', match: '/sponsors' })
  if (p.awards) nav.push({ href: '/awards/', label: 'AWARDS', match: '/awards' })

  return nav
}

/** Every static route, for the sitemap. */
export function getRoutes(): string[] {
  const routes = new Set<string>(['/'])
  for (const entry of getNav()) {
    routes.add(entry.href)
    entry.children?.forEach((c) => routes.add(c.href))
  }
  return [...routes]
}
