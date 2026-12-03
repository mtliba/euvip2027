import { site } from '@/lib/site'

export function Venue() {
  const v = site.venue
  const query = v?.mapQuery || `${site.city}, ${site.country}`
  const q = encodeURIComponent(query)

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
      <div className="max-w-2xl">
        {v ? (
          <>
            <p className="text-base leading-relaxed opacity-80 md:text-lg">The conference will take place at:</p>
            <p className="mt-4 text-xl font-extrabold md:text-2xl">{v.name}</p>
            <p className="mt-1 text-base font-semibold opacity-80 md:text-lg">{v.place}</p>
            {v.description ? <p className="mt-6 text-base leading-relaxed opacity-80 md:text-lg">{v.description}</p> : null}
          </>
        ) : (
          <>
            <p className="text-xl font-extrabold md:text-2xl">{site.place}</p>
            <p className="mt-4 text-base leading-relaxed opacity-80 md:text-lg">
              The exact venue in {site.city} will be announced soon, together with travel and accommodation information.
            </p>
          </>
        )}
        <a
          className="border-muted bg-background hover:bg-background/80 mt-6 inline-flex items-center gap-2 border px-4 py-2 text-sm font-semibold shadow-sm transition"
          href={`https://www.google.com/maps/search/?api=1&query=${q}`}
          target="_blank"
          rel="noreferrer"
        >
          Open in Google Maps
        </a>
      </div>

      <div className="border-muted bg-background overflow-hidden rounded-xs border shadow-sm">
        <div className="aspect-4/3 w-full">
          <iframe
            title={`${v?.name ?? site.city} map`}
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  )
}
