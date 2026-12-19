import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger, reduced, themeColors } from '../motion'
import { drawScene } from './heroScene'

export default function Hero() {
  const root = useRef(null)
  const canvas = useRef(null)
  const [passed, setPassed] = useState(false)

  useEffect(() => {
    const cv = canvas.current
    const ctx = cv.getContext('2d')
    const still = reduced()
    let w = 0, h = 0, raf = 0
    let p = still ? 1 : 0
    let C = themeColors()

    const draw = () => drawScene(ctx, w, h, p, C)
    const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw() }) }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = cv.clientWidth; h = cv.clientHeight
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const st = still
      ? null
      : ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            p = self.progress
            setPassed(p > 0.88)
            schedule()
          },
        })
    if (still) setPassed(true)

    const mo = new MutationObserver(() => { C = themeColors(); draw() })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    window.addEventListener('resize', resize)
    resize()
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw)

    return () => {
      st && st.kill()
      mo.disconnect()
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <header className="hero" id="top" ref={root}>
      <div className="hero-stage">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="hero-copy">
          <h1 className="display">
            Krish
            <span className="surname">Jain</span>
          </h1>
          <p className="hero-line">I build software, then I make sure it works.</p>
          <p className="hero-sub">
            Full-stack builder, QA and business analyst in Mumbai. Ranked in the top 0.28% of
            Mumbai University’s B.Sc. IT finals.
          </p>
        </div>
        <p className={`hero-verdict${passed ? ' on' : ''}`} aria-live="polite">
          {passed ? 'Built, tested and ready to ship.' : ''}
        </p>
        <div className="hero-cue" aria-hidden="true"><i />Scroll to run the inspection</div>
        <div className="titleblock hero-tb">
          <div>Part</div><div>Krish Jain</div>
          <div>Based in</div><div>Mumbai, India</div>
          <div>Role</div><div>Junior full-stack builder, Round Hole Square Peg</div>
          <div>Status</div>
          <div className={`status${passed ? ' passed' : ''}`}>{passed ? 'Passed inspection' : 'Under inspection'}</div>
        </div>
      </div>
    </header>
  )
}
