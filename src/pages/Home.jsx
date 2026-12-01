// src/pages/Home.jsx
import Hero from '../components/Hero/Hero'
import Services from '../components/Services/Services'
import Technologies from '../components/Technologies/Technologies'
import Projects from '../components/Projects/Projects'
import Faq from '../components/Faq/Faq'
import Contact from '../components/Contact/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Technologies />
      <Projects />
      <Faq />
      <Contact />
    </>
  )
}
