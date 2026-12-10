import { useApp } from './context/AppContext'
import { profile, ui } from './data/content'
import { sectionIds } from './data/sections'
import { useActiveSection } from './hooks/useActiveSection'
import Sidebar from './components/Sidebar'
import SideNav from './components/SideNav'
import MobileNav from './components/MobileNav'
import Toggles from './components/Toggles'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'

export default function App() {
  const { t } = useApp()
  const active = useActiveSection(sectionIds)

  return (
    <>
      <Sidebar />
      <Toggles className="fixed top-6 right-6 z-30 hidden lg:flex" />
      <SideNav active={active} />

      <div className="lg:pl-80">
        <main className="mx-auto max-w-5xl px-6 pb-28 sm:px-10 lg:px-16 lg:pr-28 lg:pb-16">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Contact />
        </main>

        <footer className="mx-auto max-w-5xl px-6 pb-28 font-mono text-xs text-subtle sm:px-10 lg:px-16 lg:pr-28 lg:pb-10">
          <div className="border-t border-line pt-6">
            © {new Date().getFullYear()} {profile.name}
          </div>
        </footer>
      </div>

      <MobileNav active={active} />
    </>
  )
}
