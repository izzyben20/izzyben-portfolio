import { Footer } from './components/layout/Footer'
import { SkipLink } from './components/layout/SkipLink'
import { Navbar } from './components/navigation/Navbar'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/hero/Hero'
import { Projects } from './components/sections/projects/Projects'
import { Skills } from './components/sections/Skills'

export default function App() {
  return (
    <div className="grain">
      <SkipLink />
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
