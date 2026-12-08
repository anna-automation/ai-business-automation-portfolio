import { Waves } from 'lucide-react'
import { cn } from '../../lib/utils.js'
import { usePrefs } from '../../lib/prefs.jsx'

/**
 * Přepínač omezení pohybu v hlavičce. Volba se ukládá do nastavení webu,
 * takže platí na všech stránkách.
 *
 * Přepínač světlého režimu je pryč: celý web běží v jednom tmavém neonovém
 * světě a tlačítko by nemělo co přepínat.
 */
export default function LandingPrepinace({ className }) {
  const { motion, setMotion, reducedMotion } = usePrefs()

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <button
        type="button"
        onClick={() => setMotion(motion === 'reduced' ? 'full' : 'reduced')}
        aria-pressed={motion === 'reduced'}
        aria-label={reducedMotion ? 'Zapnout animace' : 'Omezit pohyb na stránce'}
        title={reducedMotion ? 'Animace jsou vypnuté' : 'Omezit pohyb'}
        className={cn(
          'grid size-9 place-items-center rounded-xl border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
          motion === 'reduced'
            ? 'border-[rgb(255_20_102/0.5)] bg-[rgb(255_20_102/0.14)] text-white'
            : 'border-transparent text-white/60 hover:border-white/15 hover:bg-white/[0.07] hover:text-white'
        )}
      >
        <Waves size={17} strokeWidth={2} aria-hidden />
      </button>
    </div>
  )
}
