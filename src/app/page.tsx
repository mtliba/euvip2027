import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Section, Lead } from '@/components/Section'
import { Announcements } from '@/components/Announcements'
import { ImportantDatesCountdown } from '@/components/ImportantDates'
import { Venue } from '@/components/Venue'
import { PreviousEditions } from '@/components/PreviousEditions'
import { SponsorStrip } from '@/components/SponsorStrip'
import { about, broadeningParticipation } from '@/content/about'
import { announcements } from '@/content/announcements'
import { importantDates } from '@/content/dates'
import { sponsorTiers } from '@/content/sponsors'
import { site } from '@/lib/site'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function Home() {
  // Sections alternate white / grey automatically, whichever are shown.
  const sections: { key: string; title: string; body: React.ReactNode }[] = [
    { key: 'about', title: `About ${site.shortName}`, body: <Lead>{about}</Lead> },
    { key: 'announcements', title: 'Announcements', body: <Announcements items={announcements} /> },
    {
      key: 'dates',
      title: 'Important Dates',
      body: (
        <>
          {importantDates.every((d) => !d.date) ? (
            <Lead>
              <p>
                Deadlines will be published together with the call for papers.
                {site.socials.length ? ' Follow us on social media to stay updated.' : ''}
              </p>
            </Lead>
          ) : null}
          <ImportantDatesCountdown rows={importantDates} />
        </>
      ),
    },
    ...(broadeningParticipation
      ? [{ key: 'bp', title: 'Broadening Participation (BP)', body: <Lead>{broadeningParticipation}</Lead> }]
      : []),
    { key: 'venue', title: 'Conference Venue', body: <Venue /> },
    ...(sponsorTiers.length ? [{ key: 'sponsors', title: 'Sponsors', body: <SponsorStrip tiers={sponsorTiers} /> }] : []),
    { key: 'previous', title: 'Previous Editions', body: <PreviousEditions /> },
  ]

  return (
    <>
      <Hero />
      {sections.map((s, i) => (
        <Section key={s.key} id={s.key} title={s.title} tone={i % 2 === 0 ? 'container' : 'background'}>
          {s.body}
        </Section>
      ))}
    </>
  )
}
