import type { AuthorsPage } from '@/lib/types'

/**
 * Pages under "For Authors" (besides Important Dates, which reads dates.ts).
 * Each becomes /information/<slug>/. `body` is plain JSX styled automatically
 * (h3, h4, p, ul, ol, table, a). Use null body to show "To be announced soon."
 */
export const authorsPages: AuthorsPage[] = [
  { slug: 'paper-kit-guidelines', menuLabel: 'Paper kit and guidelines', title: 'Paper Kit and Guidelines', body: null },
  { slug: 'paper-submission', menuLabel: 'Paper submission', title: 'Paper Submission', body: null },
  { slug: 'tutorial-submission', menuLabel: 'Tutorial submission', title: 'Tutorial Submission', body: null },
  {
    slug: 'camera-ready',
    menuLabel: 'Camera-ready instructions',
    title: 'Camera-Ready Paper Preparation and Submission',
    body: null,
  },
]
