import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLang } from '../i18n/lang'

const TRACK_HEIGHT = 288 // px — alto de la línea

const STATIONS = [
  { id: 'top', key: 'navHome' as const },
  { id: 'about', key: 'navAbout' as const },
  { id: 'projects', key: 'navProjects' as const },
  { id: 'contact', key: 'navContact' as const },
]

/** Línea vertical del subte: el tren avanza con el scroll y marca la estación actual. */
export function LineProgress() {
  const { t } = useLang()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4 })
  const trainY = useTransform(progress, [0, 1], [0, TRACK_HEIGHT])
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const sections = STATIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const idx = STATIONS.findIndex((s) => s.id === e.target.id)
          if (idx >= 0) setCurrent(idx)
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <aside
      className="pointer-events-none fixed right-8 top-1/2 z-30 hidden -translate-y-1/2 lg:block"
      aria-hidden="true"
    >
      <div className="relative w-px bg-rail" style={{ height: TRACK_HEIGHT }}>
        {/* tramo ya recorrido */}
        <motion.div
          className="absolute inset-x-0 top-0 h-full origin-top bg-safety/70"
          style={{ scaleY: progress }}
        />

        {/* el tren */}
        <motion.span
          className="absolute -left-[3px] block h-1.5 w-1.5 rounded-full bg-safety shadow-[0_0_10px_var(--color-safety)]"
          style={{ y: trainY, top: -3 }}
        />

        {STATIONS.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="pointer-events-auto absolute -left-[5px] block"
            style={{ top: `${(i / (STATIONS.length - 1)) * 100}%` }}
          >
            <span
              className={`block h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 transition-colors ${
                i <= current ? 'border-safety bg-safety' : 'border-rail bg-tunnel'
              }`}
            />
            <span
              className={`absolute right-5 top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-widest transition-colors ${
                i === current ? 'text-safety' : 'text-cream/30'
              }`}
            >
              {t(s.key)}
            </span>
          </a>
        ))}
      </div>
    </aside>
  )
}
