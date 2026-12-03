import { site } from '@/lib/site'

export function Footer() {
  return (
    <footer className="bg-background text-container-foreground border-muted w-full border-t">
      <div className="mx-auto flex min-h-[88px] max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center sm:flex-row sm:py-0 sm:text-left">
        <p className="text-sm font-semibold tracking-tight">
          {site.shortName} · {site.city}
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm" aria-label="Footer">
          <a href={site.seriesUrl} className="font-medium underline-offset-4 hover:underline">
            All EUVIP editions
          </a>
          {site.contactEmail ? (
            <a href={`mailto:${site.contactEmail}`} className="underline-offset-4 hover:underline">
              {site.contactEmail}
            </a>
          ) : null}
          {site.socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {s.label}
            </a>
          ))}
        </nav>
        <p className="text-sm opacity-70">© {site.year} EUVIP. All rights reserved.</p>
      </div>
    </footer>
  )
}
