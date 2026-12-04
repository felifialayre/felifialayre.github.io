import { motion } from 'framer-motion'
import { useLang } from '../i18n/lang'
import type { Lang } from '../i18n/lang'

const OPTIONS: Lang[] = ['es', 'en']

/** Toggle segmentado: se ven los dos idiomas y cuál está activo. */
export function LangToggle() {
  const { lang, setLang } = useLang()

  return (
    <div
      className="font-pixel relative flex items-center gap-0.5 border-2 border-rail bg-platform/60 p-0.5 text-sm"
      role="group"
      aria-label="Idioma / Language"
    >
      {OPTIONS.map((option) => {
        const active = lang === option
        return (
          <button
            key={option}
            onClick={() => setLang(option)}
            aria-pressed={active}
            className={`relative px-2.5 py-1 transition-colors ${
              active ? 'text-night' : 'text-cream/45 hover:text-cream/80'
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 bg-safety"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{option.toUpperCase()}</span>
          </button>
        )
      })}
    </div>
  )
}
