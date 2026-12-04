import { useLang } from '../i18n/lang'

export function Nav() {
  const { lang, toggle, t } = useLang()

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rail/60 bg-tunnel/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-safety text-sm font-black text-tunnel">
            F
          </span>
          <span className="font-bold tracking-tight">fialayre</span>
        </a>

        <div className="flex items-center gap-6 text-sm">
          <a href="#about" className="hidden transition-colors hover:text-safety sm:inline">{t('navAbout')}</a>
          <a href="#projects" className="hidden transition-colors hover:text-safety sm:inline">{t('navProjects')}</a>
          <a href="#contact" className="hidden transition-colors hover:text-safety sm:inline">{t('navContact')}</a>
          <button
            onClick={toggle}
            aria-label="Toggle language"
            className="rounded border border-rail px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.15em] transition-colors hover:border-safety hover:text-safety"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
        </div>
      </nav>
    </header>
  )
}
