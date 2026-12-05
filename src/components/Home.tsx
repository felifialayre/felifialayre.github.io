import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { useLang } from '../i18n/lang'
import { scrollToAnchor } from '../router'
import { AboutSection } from './AboutSection'
import { CabaMap } from './CabaMap'

export function Home() {
  const { pick, t } = useLang()

  return (
    <>
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-24">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-14">
        {/* ---- columna izquierda: quién soy ---- */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-pixel inline-flex items-center gap-2 border-2 border-rail bg-platform/70 px-3 py-1.5 text-sm uppercase text-cream/70"
          >
            <span className="h-2 w-2 bg-safety" />
            {pick(profile.role)}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="font-display mt-6 text-6xl font-bold leading-[0.9] tracking-tight sm:text-7xl"
          >
            Felipe
            <br />
            <span className="text-glow">Fialayre</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-6 max-w-md leading-relaxed text-cream/65"
          >
            {pick(profile.tagline)}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="font-pixel mt-8 flex items-center gap-2 text-sm uppercase text-safety/80"
          >
            <motion.span
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden
            >
              ▸
            </motion.span>
            {t('pickALine')}
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            onClick={() => scrollToAnchor('sobre-mi')}
            className="font-pixel mt-8 border-2 border-safety/70 px-7 py-3.5 text-base uppercase text-safety transition-colors hover:bg-safety hover:text-night"
          >
            {t('aboutCta')} →
          </motion.button>
        </div>

        {/* ---- columna derecha: la red, que ES el índice de proyectos ---- */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-4 border-2 border-safety/40 bg-platform/70 px-4 py-3"
          >
            <div className="flex items-center gap-2">
              <motion.span
                animate={{ opacity: [1, 0.25, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="block h-2.5 w-2.5 bg-safety"
                aria-hidden
              />
              <h2 className="font-display text-xl">{t('mapTitle')}</h2>
            </div>
            <p className="mt-2 text-base leading-relaxed text-cream/65">{t('mapHint')}</p>
          </motion.div>

          <CabaMap />
          <p className="font-pixel mt-2 text-center text-xs uppercase text-cream/25">
            {t('mapCaption')}
          </p>
        </div>
      </div>
    </div>

      <AboutSection />
    </>
  )
}
