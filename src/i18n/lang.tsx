import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Bilingual } from '../data/types'
import { ui } from './ui'

export type Lang = 'es' | 'en'

type Ctx = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
  /** Elige el idioma actual de un texto bilingüe de los datos. */
  pick: (b: Bilingual) => string
  /** Texto de interfaz, por clave. */
  t: (key: keyof typeof ui) => string
}

const LangContext = createContext<Ctx | null>(null)
const STORAGE_KEY = 'portfolio-lang'

function initialLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'es' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }, [lang])

  const toggle = useCallback(() => setLang((l) => (l === 'es' ? 'en' : 'es')), [])
  const pick = useCallback((b: Bilingual) => b[lang], [lang])
  const t = useCallback((key: keyof typeof ui) => ui[key][lang], [lang])

  const value = useMemo(() => ({ lang, setLang, toggle, pick, t }), [lang, toggle, pick, t])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang debe usarse dentro de <LangProvider>')
  return ctx
}
