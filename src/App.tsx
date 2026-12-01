import Nav from '@/sections/Nav'
import Hero from '@/sections/Hero'
import Marquee from '@/sections/Marquee'
import Brief from '@/sections/Brief'
import Work from '@/sections/Work'
import Journey, { Writing } from '@/sections/Journey'
import Builds from '@/sections/Builds'
import Contact from '@/sections/Contact'
import { useRevealAll } from '@/lib/hooks'

export default function App() {
  useRevealAll()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Brief />
        <Work />
        <Builds />
        <Writing />
        <Journey />
      </main>
      <Contact />
    </>
  )
}
