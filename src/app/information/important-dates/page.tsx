import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { DatesTable } from '@/components/ImportantDates'
import { importantDates } from '@/content/dates'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Important Dates', alternates: { canonical: '/information/important-dates/' } }

export default function ImportantDatesPage() {
  return (
    <>
      <PageBanner title="Important Dates" image={site.banners.authors} />
      <div className="mx-auto w-full max-w-7xl px-4 py-6">
        <p className="text-container-foreground mx-auto mt-4 max-w-3xl text-base opacity-80 md:text-lg">
          All deadlines are 23:59 Anywhere on Earth (AoE).
        </p>
        <DatesTable rows={importantDates} />
      </div>
    </>
  )
}
