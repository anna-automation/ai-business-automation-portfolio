import '../landing/landing.css'
import ContactHero from './ContactHero.jsx'
import ContactAbout from './ContactAbout.jsx'
import ContactBilling from './ContactBilling.jsx'
import ContactCta from './ContactCta.jsx'

/**
 * Kontaktní stránka podle předlohy v pages/kontakt: nahoře nadpis
 * s formulářem, dole „o mně“ se zátiším, mapa se sídlem, fakturační údaje
 * s vizitkou a závěrečná výzva. Rám (hlavička, patička, pozadí) je v App —
 * od sjednocení vzhledu je pro celý web stejný.
 */
export default function Kontakt() {
  return (
    <>
      <ContactHero />
      <ContactAbout />
      <ContactBilling />
      <ContactCta />
    </>
  )
}
