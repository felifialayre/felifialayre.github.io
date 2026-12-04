import { useLang } from '../i18n/lang'

export function Nav() {
  const { lang, toggle, t } = useLang()

  return (
    <header className="fixed inset-x-0 top-0 z-40 backdrop-blur-md bg-ink/60 border-b border-white/5">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-bold tracking-tight text-lg">
          felipe<span className="text-accent-2">.</span>
        </a>

        <div className="flex items-center gap-6 text-sm">
          <a href="#about" className="hover:text-accent-2 transition-colors">{t('navAbout')}</a>
          <a href="#projects" className="hover:text-accent-2 transition-colors">{t('navProjects')}</a>
          <button
            onClick={toggle}
            aria-label="Toggle language"
            className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold tracking-wider hover:border-accent-2 hover:text-accent-2 transition-colors"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
        </div>
      </nav>
    </header>
  )
}
