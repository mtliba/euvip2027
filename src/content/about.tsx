import { site } from '@/lib/site'

/**
 * "About" text on the home page. Plain JSX: one <p> per paragraph.
 */
export const about = (
  <>
    <p>
      The {site.fullTitle} ({site.shortName}) will take place in {site.city}, {site.country}
      {site.hasDates ? ` from ${site.dateLine}` : ''}.
    </p>
    <p>
      {site.shortName} will bring together researchers and practitioners from academia and industry working in the
      field of visual information processing, an important branch of Artificial Intelligence (AI). EUVIP covers a broad
      range of visual modalities, processing tasks, performance assessment methodologies, and applications.
    </p>
    <p>
      The Conference Programme will feature keynote talks, tutorials, oral and poster sessions, special sessions, panel
      discussions, demos, and industry-oriented activities, offering a forum to present recent advances and discuss
      emerging challenges in the field.
    </p>
  </>
)

/**
 * Optional "Broadening Participation" section on the home page. Set to null to hide it.
 */
export const broadeningParticipation: React.ReactNode = null
