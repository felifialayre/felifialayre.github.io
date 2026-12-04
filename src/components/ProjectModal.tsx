import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { categories } from '../data/categories'
import type { Project } from '../data/types'
import { useLang } from '../i18n/lang'

/** El detalle del proyecto entra como un cartel de andén. */
export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { pick, t } = useLang()
  const cat = project ? categories.find((c) => c.id === project.category) : undefined

  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && cat && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-tunnel/85 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
        >
          <motion.article
            // el cartel baja desde arriba, como colgado del techo del andén
            initial={{ opacity: 0, y: -40, rotateX: -8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-rail bg-platform"
          >
            {/* banda de color del ramal */}
            <div className="h-1.5 w-full" style={{ backgroundColor: cat.hex }} />

            <div className="p-7 sm:p-10">
              <button
                onClick={onClose}
                aria-label={t('close')}
                className="absolute right-5 top-7 grid h-8 w-8 place-items-center rounded-full border border-rail text-cream/50 transition-colors hover:border-safety hover:text-safety"
              >
                ✕
              </button>

              <div className="flex items-center gap-3">
                <span
                  className="grid h-7 w-7 place-items-center rounded-full text-sm font-black text-tunnel"
                  style={{ backgroundColor: cat.hex }}
                >
                  {cat.line}
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/45">
                  {pick(project.course)}
                </p>
              </div>

              <h3 className="mt-4 text-3xl font-bold tracking-tight">{project.title}</h3>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-safety px-5 py-2 text-sm font-bold text-tunnel transition hover:brightness-110"
                  >
                    {t('sourceCode')}
                  </a>
                ) : (
                  <span className="rounded-full border border-rail px-5 py-2 text-sm text-cream/35">
                    {t('noRepo')}
                  </span>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-rail px-5 py-2 text-sm font-semibold transition-colors hover:border-safety hover:text-safety"
                  >
                    {t('viewDemo')}
                  </a>
                )}
              </div>

              <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-cream/40">
                {t('builtWith')}
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech} className="rounded-full border border-rail px-3 py-1 text-xs text-cream/75">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-4 leading-relaxed text-cream/75">
                {project.detail.map((p, i) => (
                  <p key={i}>{pick(p)}</p>
                ))}
              </div>

              {project.images?.map((src) => (
                <img key={src} src={src} alt="" className="mt-6 w-full rounded-xl border border-rail" />
              ))}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
