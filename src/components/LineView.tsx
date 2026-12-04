import { AnimatePresence, motion } from 'framer-motion'
import type { CSSProperties } from 'react'
import { categories } from '../data/categories'
import { projects } from '../data/projects'
import { useLang } from '../i18n/lang'
import { go } from '../router'
import { ProjectPanel } from './ProjectPanel'

const CARD = 236 // px — ancho de cada estación; fija el anclaje de la vía
const HALF = CARD / 2

export function LineView({ id, openProject }: { id: string; openProject?: string }) {
  const { pick, t } = useLang()
  const cat = categories.find((c) => c.id === id)

  if (!cat) {
    return (
      <div className="mx-auto max-w-5xl px-6 pt-32">
        <p className="text-cream/60">{t('notFound')}</p>
        <button onClick={go.home} className="font-pixel mt-4 text-sm uppercase text-safety underline">
          {t('backHome')}
        </button>
      </div>
    )
  }

  const items = projects.filter((p) => p.category === cat.id)
  const selected = items.find((p) => p.id === openProject)

  return (
    <div className="mx-auto max-w-6xl px-6 pb-28 pt-28">
      <button
        onClick={go.home}
        className="font-pixel flex items-center gap-2 text-sm uppercase text-cream/50 transition-colors hover:text-safety"
      >
        ← {t('back')}
      </button>

      {/* cabecera de la línea */}
      <motion.header initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mt-7 flex items-center gap-5">
        <span
          className="font-pixel grid h-16 w-16 shrink-0 place-items-center text-2xl font-bold text-night"
          style={{ backgroundColor: cat.hex, boxShadow: `0 0 40px ${cat.hex}55` }}
        >
          {cat.line}
        </span>
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {t('lineLabel')} {cat.line}
          </h1>
          <p className="mt-1 text-cream/55">{pick(cat.name)}</p>
        </div>
      </motion.header>

      <p className="mt-5 max-w-2xl text-sm text-cream/45">{pick(cat.blurb)}</p>

      {/* el recorrido */}
      <div
        className="track-scroll mt-10 overflow-x-auto pb-4"
        style={{ '--line': cat.hex } as CSSProperties}
      >
        <div className="relative flex gap-4" style={{ minWidth: 'max-content' }}>
          <motion.div
            className="absolute top-[8px] h-1.5"
            style={{ left: HALF, right: HALF, backgroundColor: cat.hex, originX: 0 }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />

          {items.map((p, i) => {
            const isOpen = p.id === openProject
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.07 }}
                className="shrink-0"
                style={{ width: CARD }}
              >
                {/* la estación */}
                <div className="flex justify-center">
                  <span
                    className="h-5 w-5 border-4 bg-platform transition-transform"
                    style={{
                      borderColor: cat.hex,
                      transform: isOpen ? 'scale(1.35)' : 'scale(1)',
                      boxShadow: isOpen ? `0 0 16px ${cat.hex}` : 'none',
                    }}
                  />
                </div>

                <button
                  onClick={() => (isOpen ? go.line(cat.id) : go.project(cat.id, p.id))}
                  className="group mt-5 w-full border-2 bg-platform/60 p-2.5 text-left transition-all hover:-translate-y-1"
                  style={{ borderColor: isOpen ? cat.hex : 'var(--color-rail)' }}
                >
                  <div
                    className="grid h-24 w-full place-items-center overflow-hidden border border-rail/60"
                    style={{ background: `linear-gradient(135deg, ${cat.hex}22, transparent 70%)` }}
                  >
                    {p.images?.[0] ? (
                      <img src={p.images[0]} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <span className="font-pixel text-2xl" style={{ color: `${cat.hex}55` }}>
                        {cat.line}
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-end justify-between gap-2 px-0.5">
                    <span className="font-display text-sm font-semibold leading-tight">{p.title}</span>
                    <span
                      className="shrink-0 text-xs transition-transform group-hover:translate-y-0.5"
                      style={{ color: cat.hex }}
                      aria-hidden
                    >
                      {isOpen ? '▴' : '▾'}
                    </span>
                  </div>
                </button>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* la ficha se abre acá abajo, el recorrido sigue arriba */}
      <AnimatePresence mode="wait">
        {selected && (
          <ProjectPanel
            key={selected.id}
            project={selected}
            cat={cat}
            onClose={() => go.line(cat.id)}
          />
        )}
      </AnimatePresence>

      {items.length === 0 && <p className="mt-10 text-cream/45">{t('emptyLine')}</p>}
    </div>
  )
}
