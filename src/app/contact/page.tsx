import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Contact', alternates: { canonical: '/contact/' } }

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact" image={site.banners.contact} />
      <div className="bg-background text-container-foreground">
        <div className="mx-auto w-full max-w-7xl px-4 py-10">
          {site.contactEmail ? (
            <p className="text-lg opacity-80">
              Have a question or need more information? Please contact us at{' '}
              <a href={`mailto:${site.contactEmail}`} className="font-medium underline">
                {site.contactEmail}
              </a>
              .
            </p>
          ) : (
            <p className="text-lg text-gray-500 italic">The contact address will be announced soon.</p>
          )}
          {site.socials.length ? (
            <ul className="mt-6 flex flex-wrap gap-4">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-muted bg-background hover:bg-container inline-flex border px-4 py-2 text-sm font-semibold shadow-sm transition"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </>
  )
}
