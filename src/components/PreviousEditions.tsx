import { ArrowUpRight } from 'lucide-react'
import pastEditions from '@/content/past-editions.json'
import { ordinal, site } from '@/lib/site'

type Past = { n: number; year: number; city: string; country: string; website?: string | null; archiveUrl?: string | null }

/** Strip of the most recent editions + link to the series site. */
export function PreviousEditions({ count = 4 }: { count?: number }) {
  const list = (pastEditions as Past[])
    .filter((e) => e.year < site.year)
    .sort((a, b) => b.year - a.year)
    .slice(0, count)

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((e) => {
          const own = e.website || e.archiveUrl
          const href = own || `${site.seriesUrl.replace(/\/+$/, '')}/editions/#euvip-${e.year}`
          return (
            <a
              key={e.year}
              href={href}
              target={own ? '_blank' : undefined}
              rel={own ? 'noopener noreferrer' : undefined}
              className="group border-information bg-container hover:border-accent/40 flex flex-col border p-6 shadow-sm transition"
            >
              <span className="text-sm font-semibold tracking-wider uppercase opacity-60">{ordinal(e.n)} edition</span>
              <span className="mt-2 text-2xl font-extrabold tracking-tight">EUVIP {e.year}</span>
              <span className="mt-1 text-base opacity-80">
                {e.city}, {e.country}
              </span>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold">
                {e.website ? 'Visit website' : e.archiveUrl ? 'Archived website' : 'Details'}
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          )
        })}
      </div>
      <div className="mt-8">
        <a
          href={site.seriesUrl}
          className="border-muted bg-background hover:bg-background/80 inline-flex items-center gap-2 border px-4 py-2 text-sm font-semibold shadow-sm transition"
        >
          All EUVIP editions since {Math.min(...(pastEditions as Past[]).map((e) => e.year))}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </>
  )
}

