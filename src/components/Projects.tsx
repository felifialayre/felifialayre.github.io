import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { categories } from '../data/categories'
import { projects } from '../data/projects'
import type { CategoryId, Project } from '../data/types'
import { useLang } from '../i18n/lang'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'

export function Projects() {
  const { pick, t } = useLang()
  const [open, setOpen] = useState<CategoryId | null>(categories[0].id)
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
      <p className="mt-3 max-w-lg text-cream/60">{t('projectsIntro')}</p>

      <div className="mt-10 space-y-3">
        {categories.map((cat) => {
          const items = projects.filter((p) => p.category === cat.id)
          if (items.length === 0) return null
          const isOpen = open === cat.id

          return (
            <div key={cat.id} className="overflow-hidden rounded-2xl border border-white/10 bg-ink-soft/40">
              <button
                onClick={() => setOpen(isOpen ? null : cat.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.03]"
              >
                <span className="text-xl text-accent-2" aria-hidden>{cat.glyph}</span>
                <span className="flex-1">
                  <span className="block font-semibold">{pick(cat.name)}</span>
                  <span className="block text-sm text-cream/50">{pick(cat.blurb)}</span>
                </span>
                <span className="shrink-0 text-xs text-cream/40">
                  {items.length} {t('projectCount')}
                </span>
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="text-cream/50" aria-hidden>
                  ▾
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="grid gap-4 px-6 pb-6 sm:grid-cols-2">
                      {items.map((p) => (
                        <ProjectCard key={p.id} project={p} onOpen={() => setSelected(p)} />
                      ))}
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
