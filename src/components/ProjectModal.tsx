import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import type { Project } from '../data/types'
import { useLang } from '../i18n/lang'

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { pick, t } = useLang()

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
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/80 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
        >
          <motion.article
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-2xl rounded-3xl border border-white/10 bg-ink-soft p-7 sm:p-10"
          >
            <button
              onClick={onClose}
              aria-label={t('close')}
              className="absolute right-5 top-5 rounded-full border border-white/15 px-3 py-1 text-sm text-cream/60 hover:border-accent-2 hover:text-accent-2 transition-colors"
            >
              ✕
            </button>

            <p className="text-xs uppercase tracking-[0.18em] text-accent-2">{pick(project.course)}</p>
            <h3 className="mt-2 text-3xl font-bold tracking-tight">{project.title}</h3>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white hover:brightness-110 transition"
                >
                  {t('sourceCode')}
                </a>
              ) : (
                <span className="rounded-full border border-white/10 px-5 py-2 text-sm text-cream/40">
                  {t('noRepo')}
                </span>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-5 py-2 text-sm font-semibold hover:border-accent-2 hover:text-accent-2 transition-colors"
                >
                  {t('viewDemo')}
                </a>
              )}
            </div>

            <h4 className="mt-8 text-xs uppercase tracking-[0.18em] text-cream/45">{t('builtWith')}</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-white/10 px-3 py-1 text-xs text-cream/75">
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
              <img key={src} src={src} alt="" className="mt-6 w-full rounded-xl border border-white/10" />
            ))}
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
