import { Preloader } from '@/components/ui/Preloader'
import { BackgroundFX } from '@/components/layout/BackgroundFX'
import { CursorGlow } from '@/components/layout/CursorGlow'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { About } from '@/components/sections/About'
import { Achievements } from '@/components/sections/Achievements'
import { CareerPathway } from '@/components/sections/CareerPathway'
import { Certifications } from '@/components/sections/Certifications'
import { Contact } from '@/components/sections/Contact'
import { Education } from '@/components/sections/Education'
import { Events } from '@/components/sections/Events'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'

export default function App() {
  return (
    <>
      <Preloader />
      <BackgroundFX />
      <CursorGlow />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <CareerPathway />
        <Achievements />
        <Events />
        <Contact />
      </main>

      <Footer />
    </>
  )
}