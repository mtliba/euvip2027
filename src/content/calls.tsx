import type { Call } from '@/lib/types'
import { site } from '@/lib/site'

/**
 * Cards on /calls/. Each card opens in place and can be linked as /calls/#<id>.
 * Write description: 'TBC' to show "To be announced soon." (card can't be opened).
 * The Call for Papers topics below are the EUVIP series topics (2026) — review them each year.
 */
export const calls: Call[] = [
  {
    id: 'papers',
    title: 'Call for Papers',
    // pdf: '/media/docs/C4P.pdf',
    description: 'TBC',
    // description: `The ${site.fullTitle} will be held in ${site.city}. The first day will be dedicated to tutorials. ...`,
    sectionsTitle: 'Topics of interest include, but are not limited to:',
    sections: [
      {
        id: 'modalities',
        title: 'Modalities',
        bullets: [
          'Conventional image and video',
          'Stereoscopic, multi-view and 360º image and video',
          'Light fields, point clouds, meshes and holography',
          'Medical imaging',
          'Multimodal perception (vision, language, audio, depth)',
          'Multi-spectral and hyper-spectral imaging',
          'Synthetic / simulated vision',
          'Thermal, event-based and other unconventional sensing modalities',
        ],
      },
      {
        id: 'vip-tasks',
        title: 'Visual Information Processing Tasks',
        bullets: [
          'Sensing, representation, modelling and registration',
          'Computational vision modelling and processing',
          'Vision language modelling',
          '3D vision from sensors',
          'Visual anomaly detection',
          'Multimodal learning and cross-modal fusion',
          'Restoration, denoising and enhancement',
          'Detection, recognition, retrieval and classification',
          'Coding and transmission',
          'Analysis and understanding',
          'Efficient, scalable and distributed vision',
          'Synthesis, rendering and visualization',
        ],
      },
      {
        id: 'performance-assessment',
        title: 'Performance Assessment',
        bullets: [
          'Subjective and objective quality',
          'Multimodal quality',
          'Quality of experience',
          'Emerging performance assessment methods',
          'Benchmarking for various visual tasks',
          'Robustness, generalization and bias analysis',
          'Explainability and transparency of visual systems',
        ],
      },
      {
        id: 'applications',
        title: 'Applications, Services, Architectures and Systems',
        bullets: [
          'Biometrics, forensics, trust and security',
          'Humans: face, body, pose, gesture, movement',
          'Augmented and virtual reality',
          'Gaming and broadcasting',
          'Medical, education, cultural and industry',
          'Drones and autonomous vehicles',
          'Autonomous navigation and perception in space systems',
          'Emerging applications, services, architectures and systems',
        ],
      },
    ],
    footer: site.links.submission ? (
      <p>
        Papers are submitted through{' '}
        <a href={site.links.submission} target="_blank" rel="noreferrer" className="font-bold hover:underline">
          {site.links.submission}
        </a>
        .
      </p>
    ) : undefined,
  },
  { id: 'tutorials', title: 'Call for Tutorials', description: 'TBC' },
  { id: 'special-sessions', title: 'Call for Special Sessions', description: 'TBC' },
  { id: 'demos', title: 'Call for Demos', description: 'TBC' },
  { id: 'student-session', title: 'Call for Student Session', description: 'TBC' },
  { id: 'project-dissemination', title: 'Call for Project Dissemination Papers', description: 'TBC' },
]
