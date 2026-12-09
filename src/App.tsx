import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { useSmoothScroll } from './lib/useSmoothScroll'
import { Areas } from './sections/Areas'
import { Contact } from './sections/Contact'
import { Faq } from './sections/Faq'
import { Hero } from './sections/Hero'
import { Partners } from './sections/Partners'
import { Process } from './sections/Process'
import { Proof } from './sections/Proof'

export default function App() {
  useSmoothScroll()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Areas />
        <Partners />
        <Process />
        <Proof />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
