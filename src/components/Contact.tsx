import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { useLang } from '../i18n/lang'

export function Contact() {
  const { t } = useLang()
  const links = Object.entries(profile.links).filter(([, url]) => url)

  return (
    <section id="contact" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cream/40">
          {t('nextStation')}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t('contactTitle')}</h2>
        <p className="mt-3 text-cream/55">{t('contactIntro')}</p>

        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {links.map(([name, url]) => (
            <li key={name}>
              <a
                href={name === 'email' ? `mailto:${url}` : url}
                target={name === 'email' ? undefined : '_blank'}
                rel="noreferrer"
                className="inline-block rounded-full border border-rail px-6 py-2.5 text-sm font-semibold capitalize transition-colors hover:border-safety hover:text-safety"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
