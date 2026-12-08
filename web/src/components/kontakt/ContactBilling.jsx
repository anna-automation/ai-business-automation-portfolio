import { Building2 } from 'lucide-react'
import { fakturace } from '../../data/site.js'
import MapaSidla from './MapaSidla.jsx'
import Vizitka from './Vizitka.jsx'

/**
 * Spodek kontaktní stránky ve třech sloupcích: fakturační údaje, mapa sídla
 * a vizitka. Mapa stojí uprostřed — patří k adrese nalevo i ke kontaktu
 * napravo — a bere si z trojice nejvíc místa, protože je to jediný prvek,
 * ze kterého se dá něco vyčíst až po přiblížení. Fakturační údaje vedle ní
 * jsou jen pár řádků, které si nikdo nečte dvakrát, takže vystačí s úzkým
 * sloupcem a drobnějším písmem.
 */
export default function ContactBilling() {
  return (
    <section className="relative z-10">
      <div className="mx-auto w-full max-w-[82rem] px-5 sm:px-8">
        <div aria-hidden className="h-px w-full bg-white/[0.09]" />

        <div className="grid gap-x-9 gap-y-12 pt-12 lg:grid-cols-[minmax(0,16.5rem)_minmax(0,1fr)_minmax(0,19rem)] lg:pt-14">
          {/* ── Fakturační údaje ───────────────────────────────────── */}
          <div>
            <p className="lp-eyebrow flex items-center gap-4">
              Fakturační údaje
              <span aria-hidden className="h-px w-10 bg-[var(--lp-pink)]" />
            </p>

            <div className="mt-6 flex gap-3.5">
              <Building2
                size={20}
                strokeWidth={1.8}
                aria-hidden
                className="mt-0.5 shrink-0 text-[#a78bfa]"
              />
              <dl className="grid gap-y-4 text-[0.86rem] leading-[1.55]">
                <div>
                  <dt className="text-[0.95rem] font-semibold leading-snug text-white">
                    {fakturace.nazev}
                  </dt>
                  <dd className="mt-1.5 text-white/70">
                    {fakturace.ulice}
                    <br />
                    {fakturace.mesto}
                  </dd>
                </div>

                <div className="text-white/70">
                  <dt className="sr-only">Identifikace</dt>
                  <dd>
                    IČO: <span className="text-white/90">{fakturace.ico}</span>
                  </dd>
                  <dd>
                    DIČ: <span className="text-white/90">{fakturace.dic}</span>
                  </dd>
                  <dd className="mt-1.5 text-[0.8rem] leading-snug text-white/45">
                    {fakturace.spisovaZnacka}
                    <br />
                    {fakturace.dph}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* ── Mapa sídla ─────────────────────────────────────────── */}
          <div className="lg:border-l lg:border-white/[0.09] lg:pl-9">
            <p className="lp-eyebrow flex items-center gap-4">
              Kde nás najdete
              <span aria-hidden className="h-px w-10 bg-[var(--lp-cyan)]" />
            </p>

            <div className="mt-7">
              <MapaSidla kompaktni />
            </div>
          </div>

          {/* ── Vizitka do telefonu ────────────────────────────────── */}
          <div className="lg:border-l lg:border-white/[0.09] lg:pl-9">
            <p className="lp-eyebrow flex items-center gap-4">
              Vizitka do telefonu
              <span aria-hidden className="h-px w-10 bg-[#a78bfa]" />
            </p>

            <div className="mt-7">
              <Vizitka />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
