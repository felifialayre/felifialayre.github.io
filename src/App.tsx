import { useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { GhostTrain } from './components/GhostTrain'
import { Hero } from './components/Hero'
import { LineProgress } from './components/LineProgress'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import type { CategoryId } from './data/types'
import { LangProvider } from './i18n/lang'

export default function App() {
  const [openCategory, setOpenCategory] = useState<CategoryId | null>('distributed')

  /** Desde el mapa del hero: abrir ese ramal y bajar a proyectos. */
  const pickFromMap = (id: CategoryId) => {
    setOpenCategory(id)
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <LangProvider>
      <div className="tunnel-bg">
        <Nav />
        <LineProgress />
        <GhostTrain />
        <main>
          <Hero onPick={pickFromMap} />
          <About />
          <Projects open={openCategory} setOpen={setOpenCategory} />
          <Contact />
        </main>
        <Footer />
        <div className="safety-line" aria-hidden="true" />
      </div>
    </LangProvider>
  )
}
