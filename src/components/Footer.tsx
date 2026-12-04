import { profile } from '../data/profile'
import { useLang } from '../i18n/lang'

export function Footer() {
  const { t } = useLang()
  const links = Object.entries(profile.links).filter(([, url]) => url)

  return (
    <footer className="mx-auto max-w-5xl px-6 py-16 text-sm text-cream/45">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
        <p>© {new Date().getFullYear()} {profile.name} — {t('footer')}</p>
        <ul className="flex gap-5">
          {links.map(([name, url]) => (
            <li key={name}>
              <a
                href={name === 'email' ? `mailto:${url}` : url}
                target={name === 'email' ? undefined : '_blank'}
                rel="noreferrer"
                className="capitalize hover:text-accent-2 transition-colors"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
