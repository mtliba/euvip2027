import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { CallsBoard } from '@/components/CallsBoard'
import { calls } from '@/content/calls'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Calls', alternates: { canonical: '/calls/' } }

export default function CallsPage() {
  return (
    <>
      <PageBanner title="Calls" image={site.banners.calls} />
      <CallsBoard calls={calls} />
    </>
  )
}
