import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import type { CategoryId } from '../data/types'
import { useLang } from '../i18n/lang'
import { NetworkMap } from './NetworkMap'

export function Hero({ onPick }: { onPick: (id: CategoryId) => void }) {
  const { pick, t } = useLang()

  return (
    <section id="top" className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pt-24 pb-16">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center text-xs uppercase tracking-[0.3em] text-cream/45"
      >
        {pick(profile.role)}
      </motion.p>

      <div className="mt-6">
        <NetworkMap onPick={onPick} />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="mx-auto mt-6 max-w-xl text-center text-cream/65"
      >
        {pick(profile.tagline)}
      </motion.p>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.75 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-safety px-6 py-3 font-bold text-tunnel"
      >
        {t('heroCta')} <span aria-hidden>↓</span>
      </motion.a>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.9 }}
        className="mt-5 text-center font-mono text-xs uppercase tracking-widest text-cream/35"
      >
        {t('nextStation')} {t('navAbout')}
      </motion.p>
    </section>
  )
}
