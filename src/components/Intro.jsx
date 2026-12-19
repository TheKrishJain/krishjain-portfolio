import { useEffect, useRef, useState } from 'react'
import { gsap, reduced } from '../motion'

// A short title card: a counter runs to 100, then the curtain lifts on the hero.
export default function Intro() {
  const root = useRef(null)
  const [done, setDone] = useState(() => reduced())
  useEffect(() => {
    if (done) return
    document.documentElement.style.overflow = 'hidden'
    const n = { v: 0 }
    const num = root.current.querySelector('.intro-num')
    const tl = gsap.timeline({
      onComplete: () => { document.documentElement.style.overflow = ''; setDone(true) },
    })
    tl.to(n, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => (num.textContent = Math.round(n.v)) })
      .to('.intro-name span', { yPercent: -110, duration: 0.5, ease: 'power3.in', stagger: 0.04 }, '-=0.15')
      .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut' }, '-=0.1')
    return () => { tl.kill(); document.documentElement.style.overflow = '' }
  }, [done])
  if (done) return null
  return (
    <div className="intro" ref={root} aria-hidden="true">
      <p className="intro-name">{'KRISH JAIN'.split('').map((c, i) => <span key={i}>{c === ' ' ? '\u00a0' : c}</span>)}</p>
      <p className="intro-num">0</p>
    </div>
  )
}
