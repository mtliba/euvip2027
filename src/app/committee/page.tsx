import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { SectionHeading } from '@/components/Section'
import { CommitteeMember } from '@/components/CommitteeMember'
import { committee } from '@/content/committee'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Committee', alternates: { canonical: '/committee/' } }

export default function CommitteePage() {
  return (
    <>
      <PageBanner title="Organizing Committee" image={site.banners.committee} />
      <div className="text-container-foreground">
        {committee.map((group, i) => (
          <section key={group.title} className={`py-10 md:py-12 ${i % 2 === 0 ? 'bg-background' : 'bg-container'}`}>
            <div className="mx-auto max-w-7xl px-6 md:px-8">
              <div className="mb-8">
                <SectionHeading as="h2">{group.title}</SectionHeading>
              </div>
              {group.members.length === 0 ? (
                <p className="py-6 text-lg text-gray-500 italic">To be announced soon.</p>
              ) : (
                <div className="flex flex-wrap justify-center gap-x-10 gap-y-16">
                  {group.members.map((m) => (
                    <div key={`${m.firstName}-${m.lastName}`} className="w-full sm:w-[260px]">
                      <CommitteeMember person={m} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
