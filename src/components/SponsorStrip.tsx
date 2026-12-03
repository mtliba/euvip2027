import type { SponsorTier } from '@/lib/types'
import { asset } from '@/lib/site'

/** Compact logo wall for the home page. */
export function SponsorStrip({ tiers }: { tiers: SponsorTier[] }) {
  const logos = tiers.flatMap((t) => t.sponsors)
  return (
    <ul className="mt-10 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-5">
      {logos.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            title={s.name}
            className="flex h-28 items-center justify-center bg-white p-4 shadow-sm transition hover:shadow-md"
          >
            <img src={asset(s.logo)} alt={`${s.name} logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
          </a>
        </li>
      ))}
    </ul>
  )
}
