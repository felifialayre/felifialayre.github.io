import { profile } from '../data/profile'
import { useLang } from '../i18n/lang'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useLang()

  return (
    <footer className="mx-auto max-w-5xl px-6 pb-16 text-sm text-cream/40">
      <div className="border-t border-rail pt-8">
        {/* el clásico del andén */}
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-safety/60">
          ⚠ {t('safetyWarning')}
        </p>
        <p className="mt-4">
          © {YEAR} {profile.name} — {t('footer')}
        </p>
      </div>
    </footer>
  )
}
