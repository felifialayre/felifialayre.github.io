import { motion } from 'framer-motion'
import { useTheme } from '../theme'
import type { Theme } from '../theme'

const OPTIONS: { id: Theme; glyph: string }[] = [
  { id: 'light', glyph: '☀' },
  { id: 'dark', glyph: '☾' },
]

/** Día / noche: cambia el cielo, la ciudad y hasta quién vuela por el fondo. */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="relative flex items-center border-2 border-rail bg-platform/60 p-0.5" role="group" aria-label="Tema">
      {OPTIONS.map((option) => {
        const active = theme === option.id
        return (
          <button
            key={option.id}
            onClick={() => setTheme(option.id)}
            aria-pressed={active}
            aria-label={option.id}
            className={`relative px-2.5 py-1 text-sm transition-colors ${
              active ? 'text-night' : 'text-cream/45 hover:text-cream/80'
            }`}
          >
            {active && (
              <motion.span
                layoutId="theme-pill"
                className="absolute inset-0 bg-safety"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{option.glyph}</span>
          </button>
        )
      })}
    </div>
  )
}
