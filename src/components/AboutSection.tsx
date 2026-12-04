import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { useLang } from '../i18n/lang'

/** Sección "Sobre mí": vive en la home, se llega scrolleando. */
export function AboutSection() {
  const { pick, t } = useLang()
  const links = Object.entries(profile.links).filter(([, url]) => url)

  return (
    <section id="sobre-mi" className="mx-auto max-w-4xl scroll-mt-24 px-6 pb-16 pt-24">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        className="font-display text-4xl font-bold tracking-tight sm:text-5xl"
      >
        {t('aboutTitle')}
      </motion.h2>

      <div className="mt-8 space-y-4 text-lg leading-relaxed text-cream/65">
        {profile.bio.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.07 }}
          >
            {pick(p)}
          </motion.p>
        ))}
      </div>

      <h3 className="font-pixel mt-14 text-sm uppercase text-safety/80">{t('skillsTitle')}</h3>
      <div className="mt-6 space-y-6">
        {profile.skills.map((group) => (
          <div key={group.group.en} className="sm:flex sm:gap-8">
            <p className="w-36 shrink-0 text-sm text-cream/40">{pick(group.group)}</p>
            <ul className="mt-2 flex flex-wrap gap-2 sm:mt-0">
              {group.items.map((item) => (
                <li key={item} className="border border-rail bg-platform px-2.5 py-1 text-xs text-cream/75">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="font-pixel mt-14 text-sm uppercase text-safety/80">{t('contactTitle')}</h3>
      <ul className="mt-5 flex flex-wrap gap-3">
        {links.map(([name, url]) => (
          <li key={name}>
            <a
              href={name === 'email' ? `mailto:${url}` : url}
              target={name === 'email' ? undefined : '_blank'}
              rel="noreferrer"
              className="font-pixel inline-block border-2 border-rail px-5 py-2.5 text-sm uppercase transition-colors hover:border-safety hover:text-safety"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
