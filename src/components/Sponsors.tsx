import type { SponsorPackage, SponsorTier } from '@/lib/types'
import { asset } from '@/lib/site'

const iconFilter = { filter: 'brightness(0) invert(1) opacity(0.8)' }

function TierTab({ icon, title, sub }: { icon?: string; title: string; sub?: React.ReactNode }) {
  return (
    <div className="bg-primary relative z-10 mb-6 flex min-h-[90px] w-[90%] max-w-[500px] items-center gap-4 rounded-r-[100px] py-3 pr-8 pl-4 text-white shadow-md">
      {icon ? (
        <div className="flex h-12 w-12 items-center justify-center md:h-20 md:w-20">
          <img src={asset(icon)} alt="" className="h-full w-full object-contain" style={iconFilter} />
        </div>
      ) : null}
      <div className="flex flex-col justify-center">
        <h2 className="text-lg leading-tight font-semibold tracking-wide uppercase sm:text-xl md:text-2xl lg:text-[28px]">
          {title}
        </h2>
        {sub}
      </div>
    </div>
  )
}

export function SponsorTierSection({ tier }: { tier: SponsorTier }) {
  return (
    <section className={`relative w-full overflow-hidden ${tier.background}`}>
      <div className="mx-auto max-w-7xl py-12 md:px-4 lg:py-16">
        <TierTab icon={tier.icon} title={tier.tier} />
        <ul className={`grid items-center gap-6 px-6 sm:px-12 md:px-20 lg:px-0 ${tier.columns}`}>
          {tier.sponsors.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.name}
                className="focus-visible:ring-primary flex h-full items-center justify-center bg-white p-6 shadow-sm transition hover:shadow-md focus-visible:ring-2 focus-visible:outline-none"
              >
                <img src={asset(s.logo)} alt={`${s.name} logo`} className={`w-full ${tier.logoHeight} object-contain`} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function PackageSection({ pkg }: { pkg: SponsorPackage }) {
  return (
    <section className={`relative w-full overflow-hidden ${pkg.background}`}>
      <div className="mx-auto max-w-7xl py-12 md:px-4 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <TierTab
              icon={pkg.icon}
              title={pkg.title}
              sub={
                <p className="mt-1 leading-tight opacity-90">
                  <span className="text-lg font-bold sm:text-xl md:text-2xl lg:text-[28px]">{pkg.price}</span>
                  <span className="ml-2 text-xs font-normal sm:text-sm md:text-base">(excl. VAT)</span>
                </p>
              }
            />
            <div className="text-primary px-6 text-sm leading-relaxed sm:px-12 md:px-20 md:text-base lg:px-0">
              <ul className="marker:text-primary list-disc lg:pl-10">
                {pkg.features.map((f) => (
                  <li key={f} className="pl-2">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-1">
            <div
              className="relative aspect-square bg-contain bg-center bg-no-repeat opacity-90 lg:bg-top"
              style={{ backgroundImage: `url(${asset(pkg.icon)})` }}
              role="img"
              aria-label={`${pkg.title} emblem`}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
