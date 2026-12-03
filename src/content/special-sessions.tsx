import type { SpecialSession } from '@/lib/types'

/**
 * Each entry becomes /special-sessions/<slug>/ and an item in the menu.
 *   {
 *     slug: 'generative-3d-faces',
 *     title: 'Generative AI for 3D Face and Body Animation',
 *     organizers: [{ name: 'Jane Doe', affiliation: 'University of ...' }],
 *     abstract: <><p>...</p><p>...</p></>,
 *     topics: ['...', '...'],
 *     dates: [{ event: 'Paper Submission', date: '2027-05-15' }],
 *     submission: <p>Submit through ... and select the special session track.</p>,
 *   }
 */
export const specialSessions: SpecialSession[] = []
