import { About } from './components/About'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { LangProvider } from './i18n/lang'

export default function App() {
  return (
    <LangProvider>
      <div className="aurora">
        <Nav />
        <main>
          <Hero />
          <About />
          <Projects />
        </main>
        <Footer />
      </div>
    </LangProvider>
  )
}
