import type { ImportantDate } from '@/lib/types'

/**
 * Single source for every deadline (home countdown + Important Dates page).
 * Dates are ISO (YYYY-MM-DD), deadline 23:59 AoE. null = "TBA".
 * When a deadline is extended, move the old date into `was` — it is shown struck through.
 *   { event: 'Paper Submissions', date: '2027-06-15', was: ['2027-06-05'] }
 */
export const importantDates: ImportantDate[] = [
  { event: 'Tutorial Proposals', date: null },
  { event: 'Tutorial Notifications', date: null },
  { event: 'Special Sessions Proposals', date: null },
  { event: 'Paper Submissions', date: null },
  { event: 'Paper Notifications', date: null },
  { event: 'Demo Submissions', date: null },
  { event: 'Demo Notifications', date: null },
  { event: 'Student Session Submissions', date: null },
  { event: 'Camera Ready Paper Submissions', date: null },
]
