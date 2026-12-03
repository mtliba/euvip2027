import type { Metadata } from 'next'
import Link from 'next/link'
import { PageBanner } from '@/components/PageBanner'
import { TBA } from '@/components/TBA'
import { specialSessions } from '@/content/special-sessions'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Special Sessions', alternates: { canonical: '/special-sessions/' } }

export default function SpecialSessionsIndex() {
  return (
    <>
      <PageBanner title="Special Sessions" image={site.banners.specialSessions} />
      <section className="text-container-foreground mx-auto max-w-7xl px-4 py-10">
        {specialSessions.length === 0 ? (
          <TBA />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {specialSessions.map((s) => (
              <Link
                key={s.slug}
                href={`/special-sessions/${s.slug}/`}
                className="border-information bg-container hover:bg-container/80 block border p-6 shadow-sm transition"
              >
                <h2 className="text-xl leading-tight font-bold">{s.title}</h2>
                <p className="mt-3 text-sm opacity-80">{s.organizers.map((o) => o.name).join(', ')}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
