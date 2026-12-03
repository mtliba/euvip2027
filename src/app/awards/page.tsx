import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { TBA } from '@/components/TBA'
import { awards } from '@/content/awards'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Awards', alternates: { canonical: '/awards/' } }

export default function AwardsPage() {
  return (
    <>
      <PageBanner title="Awards" image={site.banners.awards} />
      <section className="bg-background text-container-foreground">
        <div className="mx-auto w-full max-w-7xl px-4 py-6">
          {awards.length === 0 ? (
            <TBA text="Award winners will be announced at the closing ceremony." />
          ) : (
            <div className="mt-4 space-y-8">
              {awards.map((a) => (
                <div key={a.title} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
                  <h2 className="text-primary text-2xl font-bold md:text-3xl">{a.title}</h2>
                  <p className="mt-4 text-sm font-medium tracking-wider text-gray-500 uppercase">
                    {a.kind === 'demo' ? 'Awarded to' : 'Authors'}
                  </p>
                  <p className="mt-1 text-base leading-relaxed text-gray-800 md:text-lg">
                    {a.authors.map((p, i) => (
                      <span key={p.name}>
                        <span className="font-semibold">{p.name}</span>
                        <span className="text-gray-500"> ({p.affiliation})</span>
                        {i < a.authors.length - 1 && (i === a.authors.length - 2 ? ' & ' : '; ')}
                      </span>
                    ))}
                  </p>
                  <p className="mt-4 text-sm font-medium tracking-wider text-gray-500 uppercase">
                    {a.kind === 'demo' ? 'Demo' : 'Paper'}
                  </p>
                  <p className="text-primary mt-1 text-base font-semibold italic md:text-lg">{a.work}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
