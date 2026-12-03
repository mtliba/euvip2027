import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { Speaker } from '@/components/Speaker'
import { TBA } from '@/components/TBA'
import { speakers } from '@/content/speakers'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Speakers', alternates: { canonical: '/speakers/' } }

export default function SpeakersPage() {
  return (
    <>
      <PageBanner title="Keynote Speakers" image={site.banners.speakers} />
      <section className="text-container-foreground mx-auto max-w-7xl px-4 pb-16">
        <div className="mt-10 space-y-6">
          {speakers.length === 0 ? <TBA /> : speakers.map((s) => <Speaker key={s.name} speaker={s} />)}
        </div>
      </section>
    </>
  )
}
