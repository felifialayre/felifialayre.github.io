import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import type { Category, Project } from '../data/types'
import { useLang } from '../i18n/lang'

/**
 * Ficha del proyecto. Se muestra DEBAJO del recorrido, sin taparlo:
 * las estaciones siguen a la vista para poder saltar a la siguiente.
 */
export function ProjectPanel({
  project,
  cat,
  onClose,
}: {
  project: Project
  cat: Category
  onClose: () => void
}) {
  const { pick, t } = useLang()
  const ref = useRef<HTMLDivElement>(null)

  // al abrir (o cambiar de estación) el panel se acomoda a la vista,
  // dejando el recorrido todavía visible arriba
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [project.id])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative mt-4 border-2 bg-platform/70 backdrop-blur-sm"
      style={{ borderColor: `${cat.hex}66` }}
    >
      {/* banda del ramal */}
      <div className="h-1.5 w-full" style={{ backgroundColor: cat.hex }} />

      <button
        onClick={onClose}
        aria-label={t('close')}
        className="font-pixel absolute right-3 top-5 border-2 border-rail px-2 py-1 text-sm text-cream/50 transition-colors hover:border-safety hover:text-safety"
      >
        ✕
      </button>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1fr]">
        {/* visual */}
        <div className="overflow-hidden border-2 border-rail">
          <div className="font-pixel flex items-center gap-2 border-b-2 border-rail bg-sky-bot/40 px-3 py-2 text-xs text-cream/50">
            <span className="h-2 w-2 bg-safety" />
            {project.title}
          </div>
          <div
            className="grid aspect-video w-full place-items-center"
            style={{ background: `linear-gradient(135deg, ${cat.hex}22, transparent 70%)` }}
          >
            {project.images?.[0] ? (
              <img src={project.images[0]} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="font-pixel text-xs uppercase text-cream/25">{t('noImage')}</span>
            )}
          </div>
        </div>

        {/* ficha */}
        <div>
          <p className="font-pixel text-xs uppercase text-cream/40">
            {pick(project.course)} · {project.year}
          </p>
          <h3 className="font-display mt-2 text-3xl font-bold tracking-tight">{project.title}</h3>
          <p className="mt-2 text-cream/60">{pick(project.summary)}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="border border-rail bg-sky-bot/30 px-2.5 py-1 text-xs text-cream/75">
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-pixel bg-safety px-4 py-2.5 text-sm uppercase text-night transition hover:brightness-110"
              >
                {t('sourceCode')} →
              </a>
            ) : (
              <span className="font-pixel border-2 border-rail px-4 py-2.5 text-sm uppercase text-cream/35">
                {t('noRepo')}
              </span>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-pixel border-2 border-rail px-4 py-2.5 text-sm uppercase transition-colors hover:border-safety hover:text-safety"
              >
                {t('viewDemo')}
              </a>
            )}
          </div>

          <div className="mt-6 space-y-3 text-sm leading-relaxed text-cream/70">
            {project.detail.map((p, i) => (
              <p key={i}>{pick(p)}</p>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
