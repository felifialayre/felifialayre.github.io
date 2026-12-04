import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { categories } from '../data/categories'
import { projects } from '../data/projects'
import type { CategoryId, Project } from '../data/types'
import { useLang } from '../i18n/lang'
import { ProjectModal } from './ProjectModal'

type Props = {
  open: CategoryId | null
  setOpen: (id: CategoryId | null) => void
}

export function Projects({ open, setOpen }: Props) {
  const { pick, t } = useLang()
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        className="text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {t('projectsTitle')}
      </motion.h2>
      <p className="mt-3 max-w-xl text-cream/55">{t('projectsIntro')}</p>

      <div className="mt-12 space-y-2">
        {categories.map((cat) => {
          const items = projects.filter((p) => p.category === cat.id)
          if (items.length === 0) return null
          const isOpen = open === cat.id

          return (
            <div key={cat.id}>
              {/* cabecera del ramal */}
              <button
                onClick={() => setOpen(isOpen ? null : cat.id)}
                aria-expanded={isOpen}
                className="group flex w-full items-center gap-4 rounded-xl px-3 py-4 text-left transition-colors hover:bg-white/[0.03]"
              >
                {/* chapita de ramal, como en el subte */}
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg font-black text-tunnel"
                  style={{ backgroundColor: cat.hex }}
                >
                  {cat.line}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{pick(cat.name)}</span>
                  <span className="block truncate text-sm text-cream/45">{pick(cat.blurb)}</span>
                </span>

                <span className="hidden shrink-0 font-mono text-[11px] uppercase tracking-widest text-cream/35 sm:block">
                  {items.length} {t('stationCount')}
                </span>
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="shrink-0 text-cream/40" aria-hidden>
                  ▾
                </motion.span>
              </button>

              {/* el ramal se despliega dibujando la vía */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="branch"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="relative ml-[31px] pl-9 pt-2 pb-6">
                      {/* la vía */}
                      <motion.span
                        className="absolute left-0 top-0 w-[6px] rounded-full"
                        style={{ backgroundColor: cat.hex }}
                        initial={{ height: 0 }}
                        animate={{ height: '100%' }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                      />

                      <ul className="space-y-1">
                        {items.map((p, i) => (
                          <motion.li
                            key={p.id}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.12 + i * 0.07 }}
                          >
                            <button
                              onClick={() => setSelected(p)}
                              className="group/st relative flex w-full items-baseline gap-3 rounded-lg py-3 pl-2 pr-3 text-left transition-colors hover:bg-white/[0.04]"
                            >
                              {/* la estación */}
                              <span
                                className="absolute -left-[42px] top-5 h-3.5 w-3.5 rounded-full border-[3px] bg-tunnel transition-transform group-hover/st:scale-125"
                                style={{ borderColor: cat.hex }}
                              />
                              <span className="min-w-0 flex-1">
                                <span className="block font-semibold transition-colors group-hover/st:text-safety">
                                  {p.title}
                                </span>
                                <span className="block text-sm text-cream/50">{pick(p.summary)}</span>
                              </span>
                              <span className="shrink-0 font-mono text-xs text-cream/30">{p.year}</span>
                            </button>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
