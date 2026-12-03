import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageBanner } from '@/components/PageBanner'
import { SectionHeading } from '@/components/Section'
import { DatesTable } from '@/components/ImportantDates'
import { Prose } from '@/components/Prose'
import { specialSessions } from '@/content/special-sessions'
import { site } from '@/lib/site'

// Static export needs at least one path: '_' is a placeholder page while the list is empty.
export function generateStaticParams() {
  return specialSessions.length ? specialSessions.map((s) => ({ slug: s.slug })) : [{ slug: '_' }]
}
export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const s = specialSessions.find((x) => x.slug === slug)
  return { title: s ? s.title : 'Special Sessions', robots: s ? undefined : { index: false } }
}

export default async function SpecialSessionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = specialSessions.find((x) => x.slug === slug)
  if (!s) {
    if (slug === '_') return <PageBanner title="Special Sessions" image={site.banners.specialSessions} />
    notFound()
  }

  return (
    <>
      <PageBanner title="Special Sessions" image={site.banners.specialSessions} />
      <article className="text-container-foreground mx-auto max-w-7xl px-6 py-10 md:px-8">
        <h1 className="text-3xl leading-tight font-extrabold tracking-tight md:text-4xl">{s.title}</h1>

        <div className="mt-10">
          <SectionHeading as="h3">Organizers</SectionHeading>
          <ul className="mt-6 space-y-2 text-lg">
            {s.organizers.map((o) => (
              <li key={o.name}>
                <span className="font-semibold">{o.name}</span> <span className="opacity-70">— {o.affiliation}</span>
              </li>
            ))}
          </ul>
        </div>

        {s.dates?.length ? (
          <div className="mt-12">
            <SectionHeading as="h3">Schedule</SectionHeading>
            <DatesTable rows={s.dates} className="bg-background mt-6 max-w-3xl shadow-md" />
          </div>
        ) : null}

        <div className="mt-12">
          <SectionHeading as="h3">Abstract</SectionHeading>
          <Prose className="mt-6">{s.abstract}</Prose>
          {s.topics?.length ? (
            <Prose className="mt-6">
              <p>Topics of interest include, but are not limited to:</p>
              <ul>
                {s.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Prose>
          ) : null}
        </div>

        {s.submission ? (
          <div className="mt-12">
            <SectionHeading as="h3">Submission</SectionHeading>
            <Prose className="mt-6">{s.submission}</Prose>
          </div>
        ) : null}
      </article>
    </>
  )
}
