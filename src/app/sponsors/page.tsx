import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { PackageSection, SponsorTierSection } from '@/components/Sponsors'
import { sponsorPackages, sponsorTiers } from '@/content/sponsors'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Sponsors', alternates: { canonical: '/sponsors/' } }

export default function SponsorsPage() {
  const empty = sponsorTiers.length === 0 && sponsorPackages.length === 0
  return (
    <>
      <PageBanner title="Sponsors" image={site.banners.sponsors} />
      <div className="bg-gray-50">
        {sponsorTiers.map((t) => (
          <SponsorTierSection key={t.tier} tier={t} />
        ))}
        {sponsorPackages.map((p) => (
          <PackageSection key={p.title} pkg={p} />
        ))}
        {empty ? (
          <div className="bg-background text-container-foreground">
            <div className="mx-auto max-w-7xl px-4 py-10 text-lg">
              <p className="opacity-80">
                Sponsorship packages for {site.shortName} will be published soon.
                {site.contactEmail ? (
                  <>
                    {' '}
                    Organisations interested in supporting the conference are welcome to write to{' '}
                    <a href={`mailto:${site.contactEmail}`} className="font-medium underline">
                      {site.contactEmail}
                    </a>
                    .
                  </>
                ) : null}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </>
  )
}
