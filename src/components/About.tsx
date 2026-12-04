import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { useLang } from '../i18n/lang'

export function About() {
  const { pick, t } = useLang()

  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        className="text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {t('aboutTitle')}
      </motion.h2>

      <div className="mt-8 grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-cream/75 leading-relaxed">
          {profile.bio.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.08 }}
            >
              {pick(p)}
            </motion.p>
          ))}
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-2">
            {t('skillsTitle')}
          </h3>
          <div className="mt-5 space-y-5">
            {profile.skills.map((group) => (
              <div key={group.group.en}>
                <p className="text-xs uppercase tracking-wider text-cream/45">{pick(group.group)}</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/10 bg-ink-soft px-3 py-1 text-xs text-cream/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
