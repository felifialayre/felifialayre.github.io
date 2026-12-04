import { useLang } from '../i18n/lang'
import { go } from '../router'
import type { Route } from '../router'
import { LangToggle } from './LangToggle'
import { ThemeToggle } from './ThemeToggle'

export function Nav({ route }: { route: Route }) {
  const { t } = useLang()

  const items = [
    { key: 'navHome' as const, onClick: go.home, active: route.view === 'home' && !route.anchor },
    { key: 'navProjects' as const, onClick: go.home, active: route.view === 'line' },
    { key: 'navAbout' as const, onClick: go.about, active: route.view === 'home' && route.anchor === 'sobre-mi' },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b-2 border-rail/70 bg-sky-top/85 backdrop-blur-md">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-center px-6 py-3">
        {/* enlaces, centrados */}
        <div className="flex items-center gap-7">
          {items.map((item) => (
            <button
              key={item.key}
              onClick={item.onClick}
              className={`font-pixel relative py-1 text-sm uppercase transition-colors ${
                item.active ? 'text-safety' : 'text-cream/65 hover:text-cream'
              }`}
            >
              {t(item.key)}
              {item.active && <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-safety" />}
            </button>
          ))}
        </div>

        {/* controles, a la derecha */}
        <div className="absolute right-6 flex items-center gap-2">
          <ThemeToggle />
          <LangToggle />
        </div>
      </nav>
    </header>
  )
}
