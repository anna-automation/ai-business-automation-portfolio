import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import Navratnost from './Navratnost.jsx'
import './landing.css'

import LandingHero from './LandingHero.jsx'
import Integrations from './Integrations.jsx'
import BeforeAfter from './BeforeAfter.jsx'
import JakToFunguje from './JakToFunguje.jsx'
import FinalCta from './FinalCta.jsx'

import DvaPristupy from './DvaPristupy.jsx'
import WhatRunsItself from './WhatRunsItself.jsx'
import ProcOdNas from './ProcOdNas.jsx'
import ProKoho from './ProKoho.jsx'

const topics = [
  ['Kde poběží vaše AI', 'V cloudu zpracuje podklady poskytovatel. Na vašem serveru může AI pracovat i bez internetu.', DvaPristupy],
  ['Otevřete poštu. Odpověď už čeká.', 'AI připraví návrh, vy ho schválíte. Stejně můžete zrychlit tvorbu dokumentů, přenos dat i správu objednávek.', WhatRunsItself, '/ukazky/trideni-emailu'],
  ['Co máte pod kontrolou', 'U vlastní instalace určujete přístupy i pravidla. Za dalšího kolegu ani za každý vygenerovaný text nepřiplácíte.', ProcOdNas],
  ['Komu to pomůže', 'Výrobě a vývoji s technickými podklady, ordinacím, advokátům, účetním a personalistům s citlivými záznamy.', ProKoho],
  ['Kdy se investice vrátí', 'V kalkulačce si podle svého oboru, času a hodinové sazby spočítáte odhad měsíční úspory.', Navratnost],
]

const questions = [
  ['Kde má automatizace největší smysl?', 'Začněte úkolem, který se vrací každý týden. Třeba přepisem poptávek z e-mailu do tabulky. Na jednom příkladu společně projdeme, co může převzít automatizace a kde má rozhodovat člověk.', '/ukazky', 'Vyzkoušet ukázky'],
  ['Kde budou moje data?', 'U lokální varianty může AI zpracovávat podklady na vašem vlastním stroji. U cloudové varianty se do zpracování zapojí vybraný poskytovatel. Při návrhu projdeme, jaké údaje jednotlivé kroky potřebují a kam se posílají.', '/bezpecnost-ai', 'Podrobně o datech'],
  ['Kolik řešení stojí?', 'Cena se odvíjí od rozsahu práce a způsobu provozu. V ceníku si můžete porovnat služby i vybavení pro lokální provoz.', '/cenik', 'Otevřít ceník'],
  ['Jak začneme?', 'Pošlete nám příklad práce, která vás zdržuje. Stačí popsat, co dostanete na vstupu, co s tím dnes děláte ručně a jak má vypadat výsledek.', '/kontakt', 'Popsat svůj případ'],
]

export default function Landing() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) {
      const details = target.closest('details')
      if (details) details.open = true
      target.scrollIntoView()
    }
  }, [])

  return (
    <>
      <LandingHero />
      <section aria-label="Přehled nabídky" className="relative z-10 mx-auto w-full max-w-[82rem] px-5 pt-4 sm:px-8">
        {topics.map(([title, lead, Content, demo]) => (
          <details key={title} className="group border-t border-white/15">
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-5 sm:py-6 lg:grid-cols-[minmax(15rem,.75fr)_1.3fr_auto] [&::-webkit-details-marker]:hidden">
              <strong className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</strong>
              <span className="col-start-1 row-start-2 max-w-[58ch] text-base leading-relaxed text-white/80 sm:text-lg lg:col-start-2 lg:row-start-1">{lead}</span>
              <Plus aria-hidden="true" size={21} className="col-start-2 row-start-1 text-[var(--lp-pink-bright)] group-open:rotate-45 lg:col-start-3" />
            </summary>
            <Content />
            {demo && <Link to={demo} className="mb-6 inline-block text-lg underline underline-offset-4">Vyzkoušet na ukázkové poště ↗</Link>}
          </details>
        ))}
      </section>
      <Integrations />
      <BeforeAfter />
      <JakToFunguje />
      <FinalCta />
      <section id="faq" className="relative mx-auto max-w-5xl scroll-mt-28 px-5 py-16 sm:px-8">
        <h2 className="mb-6 text-3xl font-semibold sm:text-4xl">Časté dotazy</h2>
        {questions.map(([question, answer, to, label]) => (
          <details key={question} className="group border-t border-white/20">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-medium sm:text-xl">
              {question}<Plus aria-hidden="true" className="shrink-0 text-[var(--lp-pink)] group-open:rotate-45" />
            </summary>
            <div className="max-w-3xl pb-6 text-lg leading-relaxed text-white/85">
              <p>{answer}</p>
              <Link className="mt-3 inline-block underline underline-offset-4" to={to}>{label}</Link>
            </div>
          </details>
        ))}

      </section>
    </>
  )
}



