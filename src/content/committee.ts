import type { CommitteeGroup } from '@/lib/types'

/**
 * Committee, in display order. Photos go in /public/media/committee/ (square, ~400×400).
 *   { firstName: 'Jane', lastName: 'Doe', organization: 'University of ...', country: 'France',
 *     imageUrl: '/media/committee/JaneDoe.jpg', link: 'https://...' }
 * A group with no members shows "To be announced soon."
 */
export const committee: CommitteeGroup[] = [
  { title: 'General Chairs', members: [] },
  { title: 'Technical Programme Chairs', members: [] },
  { title: 'Keynote Chairs', members: [] },
  { title: 'Tutorial Chairs', members: [] },
  { title: 'Special Session Chairs', members: [] },
  { title: 'Student Session Chairs', members: [] },
  { title: 'Awards Chairs', members: [] },
  { title: 'Industry Liaison Chairs', members: [] },
  { title: 'Demo and Exhibition Chairs', members: [] },
  { title: 'Publication Chairs', members: [] },
  { title: 'Publicity Chairs', members: [] },
  { title: 'Web Chairs', members: [] },
]
