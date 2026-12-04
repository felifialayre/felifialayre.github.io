import { profile } from '../data/profile'
import { useLang } from '../i18n/lang'

const YEAR = new Date().getFullYear()

/**
 * Vive al final del documento, con margen de sobra abajo para que el tren
 * del fondo pase por debajo sin pisarlo. Solo se ve al llegar al final.
 */
export function Footer() {
  const { t } = useLang()

  return (
    <footer className="relative z-10 mx-auto max-w-5xl px-6 pb-36 text-sm text-cream/40">
      <div className="border-t-2 border-rail pt-7">
        <p className="font-pixel text-sm uppercase text-safety/70">⚠ {t('safetyWarning')}</p>
        <p className="mt-3">© {YEAR} {profile.name}</p>
      </div>
    </footer>
  )
}
