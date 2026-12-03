import type { ReactNode } from 'react'

/**
 * /attend/ page. Each block is optional JSX (null = "To be announced soon.").
 * Use <Callout title="...">…</Callout> from '@/components/Prose' for highlighted notes.
 */
export const registration: ReactNode = null

export const travel: ReactNode = (
  <>
    <p>
      Directions to the venue will be published once the venue is confirmed. Paris is reached easily by air and by
      high-speed rail.
    </p>
    <h3>By air</h3>
    <ul>
      <li>
        <strong>Paris–Charles de Gaulle (CDG)</strong> — the main international airport, north of Paris. The RER B
        suburban train runs to Gare du Nord and Châtelet–Les Halles in about 35–50 minutes.
      </li>
      <li>
        <strong>Paris–Orly (ORY)</strong> — south of Paris. Metro line 14 runs directly from the airport to the city
        centre.
      </li>
    </ul>
    <h3>By train</h3>
    <p>
      High-speed trains connect Paris with London, Brussels, Amsterdam, Cologne, Frankfurt, Geneva, Lyon, Marseille and
      many other cities. Each main station (Gare du Nord, Gare de l&apos;Est, Gare de Lyon, Gare Montparnasse) is linked
      to the metro and RER network.
    </p>
    <h3>Visa</h3>
    <p>
      France is part of the Schengen area. Please check whether you need a visa on the official{' '}
      <a href="https://france-visas.gouv.fr" target="_blank" rel="noopener noreferrer">
        France-Visas
      </a>{' '}
      website and apply early. Letters of invitation will be available to registered participants.
    </p>
  </>
)

export const accommodation: ReactNode = null

export const practical: ReactNode = (
  <table>
    <tbody>
      <tr>
        <td>
          <strong>Time zone</strong>
        </td>
        <td>Central European Time (UTC+1); summer time (UTC+2) from late March to late October.</td>
      </tr>
      <tr>
        <td>
          <strong>Currency</strong>
        </td>
        <td>Euro (€). Bank cards are accepted almost everywhere.</td>
      </tr>
      <tr>
        <td>
          <strong>Electricity</strong>
        </td>
        <td>230 V, 50 Hz, plug types C and E.</td>
      </tr>
      <tr>
        <td>
          <strong>Emergency</strong>
        </td>
        <td>112 (European emergency number) · 15 medical · 17 police · 18 fire.</td>
      </tr>
    </tbody>
  </table>
)
