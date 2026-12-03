import edition from '@/edition.config'

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/** Prefix a /public path with the base path (needed for <img>, <video>, PDFs). */
export function asset(path: string): string {
  if (!path) return ''
  if (/^(https?:)?\/\//.test(path) || path.startsWith('mailto:') || path.startsWith('#')) return path
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '')
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${base}${clean}`
}

export function ordinal(n: number): string {
  const rem100 = n % 100
  if (rem100 >= 11 && rem100 <= 13) return `${n}th`
  switch (n % 10) {
    case 1:
      return `${n}st`
    case 2:
      return `${n}nd`
    case 3:
      return `${n}rd`
    default:
      return `${n}th`
  }
}

function parseISO(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return { y, m, d }
}

/** "16 February 2027" */
export function formatDate(iso: string): string {
  const { y, m, d } = parseISO(iso)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

/** "Feb 16" — used for announcement labels */
export function formatShortDate(iso: string): string {
  const { m, d } = parseISO(iso)
  return `${MONTHS[m - 1].slice(0, 3)} ${String(d).padStart(2, '0')}`
}

/** "28th September – 1st October 2026" (2026 hero style) */
export function formatDateRange(start: string, end: string): string {
  const a = parseISO(start)
  const b = parseISO(end)
  const startPart = a.m === b.m ? ordinal(a.d) : `${ordinal(a.d)} ${MONTHS[a.m - 1]}`
  const yearPart = a.y === b.y ? '' : ` ${a.y}`
  return `${startPart}${yearPart} – ${ordinal(b.d)} ${MONTHS[b.m - 1]} ${b.y}`
}

export const site = {
  ...edition,
  shortName: `EUVIP ${edition.year}`,
  fullTitle: `${ordinal(edition.number)} ${edition.seriesName}`,
  place: `${edition.city}, ${edition.country}`,
  dateLine:
    edition.startDate && edition.endDate
      ? formatDateRange(edition.startDate, edition.endDate)
      : `Dates to be announced`,
  hasDates: Boolean(edition.startDate && edition.endDate),
}

export function isFilled(s: string | null | undefined): s is string {
  return typeof s === 'string' && s.trim().length > 0
}
