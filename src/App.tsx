import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { Footer } from './components/Footer'
import { Home } from './components/Home'
import { LineView } from './components/LineView'
import { Nav } from './components/Nav'
import { PixelBackground } from './components/PixelBackground'
import { LangProvider } from './i18n/lang'
import { scrollToAnchor, useRoute } from './router'

export default function App() {
  const route = useRoute()

  /** Una clave por pantalla: cambiarla dispara la transición. */
  const viewKey = route.view === 'line' ? `line:${route.id}` : 'home'
  const anchor = route.view === 'home' ? route.anchor : undefined

  useEffect(() => {
    if (anchor) {
      // esperamos a que la sección esté montada antes de bajar
      requestAnimationFrame(() => scrollToAnchor(anchor))
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [viewKey, anchor])

  return (
    <LangProvider>
      <div className="min-h-screen">
        <PixelBackground />
        <Nav route={route} />

        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={viewKey}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              {route.view === 'home' && <Home />}
              {route.view === 'line' && <LineView id={route.id} openProject={route.project} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
        <div className="safety-line" aria-hidden="true" />
      </div>
    </LangProvider>
  )
}
