import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { Schedule } from '@/components/Schedule'
import { TBA } from '@/components/TBA'
import scheduleData from '@/content/schedule.json'
import { socialEvents } from '@/content/social'
import type { ScheduleDay } from '@/lib/types'
import { asset, site } from '@/lib/site'

export const metadata: Metadata = { title: 'Programme', alternates: { canonical: '/program/' } }

const days = (scheduleData as { days: ScheduleDay[] }).days

export default function ProgramPage() {
  return (
    <>
      <PageBanner title="Programme Schedule" image={site.banners.programme} />

      <section className="bg-background text-container-foreground">
        <div className="mx-auto w-full max-w-7xl px-4 py-6">
          {days.length === 0 ? (
            <TBA text="The programme will be published once paper decisions are out." />
          ) : (
            <>
              <p className="mt-4 text-base leading-relaxed md:text-lg">
                The conference programme is available below. All times are shown in {site.localTimeLabel}.
              </p>
              {socialEvents.length ? (
                <nav className="mt-6 flex gap-3" aria-label="Programme sections">
                  <a href="#schedule" className="border-primary text-primary border-b-2 px-4 py-2 text-sm font-semibold hover:bg-black/5">
                    Schedule
                  </a>
                  <a
                    href="#social-programme"
                    className="hover:border-primary/40 border-b-2 border-transparent px-4 py-2 text-sm font-semibold hover:bg-black/5"
                  >
                    Social Programme
                  </a>
                </nav>
              ) : null}
            </>
          )}
        </div>
      </section>

      {days.length ? (
        <section id="schedule" className="bg-background scroll-mt-24 py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Schedule days={days} />
          </div>
        </section>
      ) : null}

      {socialEvents.length ? (
        <section id="social-programme" className="bg-container scroll-mt-24 py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-primary text-3xl font-extrabold tracking-tight md:text-4xl">Social Programme</h2>
            <div className="bg-primary mt-3 h-1 w-16" aria-hidden="true" />
            <div className="mt-10 space-y-12">
              {socialEvents.map((ev) => (
                <div key={ev.title} className="flex flex-col gap-4 md:flex-row md:items-center">
                  <div className="relative shrink-0 md:w-[38%]">
                    <img src={asset(ev.image)} alt={ev.imageAlt} className="h-auto w-full" />
                    {ev.credit ? (
                      <span className="absolute bottom-0 left-0 bg-black/50 px-2 py-1 text-[10px] text-white/80">{ev.credit}</span>
                    ) : null}
                  </div>
                  <div className="flex-1">
                    <div className="text-primary flex flex-wrap items-center gap-x-2 text-sm font-semibold tracking-wide uppercase">
                      {ev.meta.map((m, i) => (
                        <span key={m} className="contents">
                          {i > 0 ? <span className="text-muted-foreground">|</span> : null}
                          <span>{m}</span>
                        </span>
                      ))}
                    </div>
                    <h3 className="text-primary mt-3 text-2xl font-bold md:text-3xl">{ev.title}</h3>
                    <div className="text-container-foreground mt-4 leading-relaxed">{ev.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
