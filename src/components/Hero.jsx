import { useEffect, useRef } from 'react'
import { gsap, reduced } from '../motion'
import { roles } from '../content'

export default function Hero() {
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    if (reduced()) return

    // Pointer parallax: the glow and the figure lean toward the cursor
    const setX = gsap.quickTo(el, '--mx', { duration: 0.8, ease: 'power3' })
    const setY = gsap.quickTo(el, '--my', { duration: 0.8, ease: 'power3' })
    const onMove = (e) => {
      setX((e.clientX / window.innerWidth - 0.5) * 2)
      setY((e.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener('pointermove', onMove)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.9 },
      })
      // Act 1: the names pull apart, the camera pushes in
      tl.to('.h-back', { xPercent: -22, scale: 1.1, duration: 0.55 }, 0)
        .fromTo('.h-front', { xPercent: 45, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.4 }, 0.02)
        .to('.h-figure', { scale: 1.07, duration: 0.6 }, 0)
        .to('.h-glow', { scale: 1.3, opacity: 1, duration: 0.6 }, 0)
        .to('.h-intro', { opacity: 0, y: -40, duration: 0.15 }, 0.12)
        .to('.h-back', { opacity: 0.12, duration: 0.08 }, 0.2)
      // Act 2: opening credits roll
      const items = gsap.utils.toArray('.h-roles li')
      items.forEach((li, i) => {
        const at = 0.24 + i * 0.1
        tl.fromTo(li, { opacity: 0, y: 50, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.05 }, at)
        tl.to(li, { opacity: 0, y: -50, filter: 'blur(8px)', duration: 0.04 }, at + 0.07)
      })
      // Act 3: everything recedes and the headline number lands
      tl.to(['.h-figure', '.h-back', '.h-front'], { opacity: 0, scale: 0.88, duration: 0.12 }, 0.66)
        .fromTo('.h-outro', { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.12 }, 0.7)
        .to('.h-outro', { scale: 0.97, duration: 0.18 }, 0.82)
    }, el)

    return () => {
      window.removeEventListener('pointermove', onMove)
      ctx.revert()
    }
  }, [])

  return (
    <header className="hero" id="top" ref={root}>
      <div className="hero-stage">
        <div className="h-glow" aria-hidden="true" />
        <p className="h-back" aria-hidden="true">KRISH</p>
        <img className="h-figure" src="/media/krish-cut.webp" alt="Krish Jain in a black suit, pointing at his name" width="279" height="798" fetchPriority="high" />
        <p className="h-front" aria-hidden="true">JAIN</p>
        <h1 style={{ position: 'absolute', left: '-9999px' }}>Krish Jain</h1>
        <div className="h-intro">
          <p className="line">I build software, then I make sure it works.</p>
          <p className="sub">Full-stack builder, QA and business analyst in Mumbai.</p>
          <span className="h-scroll" aria-hidden="true"><i />Scroll</span>
        </div>
        <ul className="h-roles" aria-label="What I do">
          {roles.map((r) => <li key={r}>{r}</li>)}
        </ul>
        <div className="h-outro">
          <p className="big">Top 0.28%</p>
          <p>32nd of 11,238 students in Mumbai University’s B.Sc. IT finals. Here’s what I’ve done since.</p>
        </div>
      </div>
    </header>
  )
}
