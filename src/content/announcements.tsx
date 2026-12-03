import type { Announcement } from '@/lib/types'
// import { boardLink } from '@/components/Announcements'

/**
 * Home-page news, any order (sorted newest first on the page).
 *
 * Simple line:
 *   { date: '2027-02-16', body: <>The <a className={boardLink} href="/calls/#papers">Call for Papers</a> is out.</> }
 *
 * Sponsor / partner with logo and a collapsible description:
 *   {
 *     date: '2027-04-30',
 *     body: <>Sponsorship Announcement — We are pleased to welcome <a className={boardLink} href="https://...">Company</a> as a sponsor.</>,
 *     logo: { src: '/media/partners/company.png', alt: 'Company logo', href: 'https://...' },
 *     about: { label: 'About Company', text: 'Two or three sentences supplied by the sponsor.' },
 *   }
 */
export const announcements: Announcement[] = [
  {
    date: '2026-12-03', // TODO: set to the day the site goes public
    body: (
      <>
        The 15th edition of EUVIP will take place in Paris, France, in 2027, hosted by Université Sorbonne Paris
        Nord. The call for papers, dates and venue details will be published here.
      </>
    ),
  },
]
