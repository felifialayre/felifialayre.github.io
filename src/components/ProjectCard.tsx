import { motion } from 'framer-motion'
import type { Project } from '../data/types'
import { useLang } from '../i18n/lang'

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { pick } = useLang()

  return (
    <motion.button
      layout
      onClick={onOpen}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-ink-soft p-5 text-left transition-colors hover:border-accent/60"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h4 className="font-semibold group-hover:text-accent-2 transition-colors">{project.title}</h4>
        <span className="shrink-0 text-xs text-cream/40">{project.year}</span>
      </div>

      <p className="mt-2 text-sm text-cream/60">{pick(project.summary)}</p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((tech) => (
          <li key={tech} className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-cream/60">
            {tech}
          </li>
        ))}
        {project.stack.length > 4 && (
          <li className="px-1 py-0.5 text-[11px] text-cream/40">+{project.stack.length - 4}</li>
        )}
      </ul>
    </motion.button>
  )
}
