import { useEffect, useRef } from 'react'
import { gsap, reduced } from '../motion'

// Soft follower cursor on desktop: grows over anything clickable, says "Open" over documents.
export default function Cursor() {
  const dot = useRef(null)
  useEffect(() => {
    if (reduced() || !window.matchMedia('(pointer: fine)').matches) return
    const el = dot.current
    el.style.display = 'grid'
    const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })
    const move = (e) => {
      x(e.clientX); y(e.clientY)
      const t = e.target.closest && e.target.closest('a, button, [data-doc]')
      el.classList.toggle('hot', !!t)
      el.dataset.label = t && t.matches('[data-doc]') ? 'Open' : ''
    }
    const leave = () => el.classList.add('gone')
    const enter = () => el.classList.remove('gone')
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    document.addEventListener('pointerenter', enter)
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); document.removeEventListener('pointerenter', enter) }
  }, [])
  return <div className="cursor" ref={dot} aria-hidden="true" />
}
