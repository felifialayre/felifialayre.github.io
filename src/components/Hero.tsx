import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { useLang } from '../i18n/lang'

export function Hero() {
  const { pick, t } = useLang()

  return (
    <section id="top" className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-sm uppercase tracking-[0.2em] text-accent-2"
      >
        {pick(profile.role)}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-4 text-5xl font-bold tracking-tight sm:text-7xl"
      >
        {profile.name}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-6 max-w-xl text-lg text-cream/70"
      >
        {pick(profile.tagline)}
      </motion.p>

      <motion.a
        href="#projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-white shadow-lg shadow-accent/25"
      >
        {t('heroCta')} <span aria-hidden>↓</span>
      </motion.a>
    </section>
  )
}
