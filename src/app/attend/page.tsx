import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { Section } from '@/components/Section'
import { Prose } from '@/components/Prose'
import { TBA } from '@/components/TBA'
import { accommodation, practical, registration, travel } from '@/content/attend'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Attend', alternates: { canonical: '/attend/' } }

export default function AttendPage() {
  const blocks = [
    { id: 'registration', title: 'Registration', body: registration },
    { id: 'travel', title: 'Getting There', body: travel },
    { id: 'accommodation', title: 'Accommodation', body: accommodation },
    { id: 'practical', title: `Practical Information`, body: practical },
  ]
  return (
    <>
      <PageBanner title="Attend" image={site.banners.attend} />
      {blocks.map((b, i) => (
        <Section key={b.id} id={b.id} title={b.title} tone={i % 2 === 0 ? 'background' : 'container'}>
          {b.body ? <Prose className="mt-8 max-w-5xl">{b.body}</Prose> : <TBA className="mt-8 text-lg text-gray-500 italic" />}
        </Section>
      ))}
    </>
  )
}
