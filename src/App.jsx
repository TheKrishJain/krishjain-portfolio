import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, reduced } from './motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { Story, Work, Stage, Experience, Contact } from './components/Sections'
import { Board, Quotes } from './components/Board'
import Intro from './components/Intro'
import Cursor from './components/Cursor'

export default function App() {
  useEffect(() => {
    if (reduced()) return
    const lenis = new Lenis({ lerp: 0.11 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    // In-page links go through Lenis so the smooth scroll stays in sync
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const target = document.querySelector(a.getAttribute('href'))
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: a.getAttribute('href') === '#top' ? 0 : -60 })
    }
    document.addEventListener('click', onClick)
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      document.removeEventListener('click', onClick)
      window.removeEventListener('load', refresh)
    }
  }, [])

  return (
    <>
      <Intro />
      <Cursor />
      <a className="skip" href="#about">Skip to content</a>
      <Nav />
      <Hero />
      <main>
        <Story />
        <Work />
        <Stage />
        <Experience />
        <Quotes />
        <Board />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>© 2026 Krish Jain, Mumbai</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  )
}
