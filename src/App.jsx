import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, reduced } from './motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { Spec, Build, Inspection, Floor, Record, Certificates, Contact } from './components/Sections'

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
      <a className="skip" href="#spec">Skip to content</a>
      <Nav />
      <Hero />
      <main>
        <Spec />
        <Build />
        <Inspection />
        <Floor />
        <Record />
        <Certificates />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>© 2026 Krish Jain. Drawn, built and checked in Mumbai.</span>
          <a href="#top">Back to sheet 1</a>
        </div>
      </footer>
    </>
  )
}
