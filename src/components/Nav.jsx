import { useEffect, useState } from 'react'
import { contact } from '../content'

const links = [
  ['build', 'Build'],
  ['inspection', 'Inspection'],
  ['floor', 'On the floor'],
  ['record', 'Track record'],
  ['certificates', 'Certificates'],
  ['contact', 'Contact'],
]

export default function Nav() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'night')
  const [active, setActive] = useState('')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('kj-theme', theme) } catch { /* storage unavailable */ }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'day' ? '#E8ECF0' : '#0F1B2D')
  }, [theme])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])

  const next = theme === 'night' ? 'day' : 'night'
  return (
    <nav className="nav" aria-label="Main">
      <a className="nav-mark" href="#top">Krish Jain<span>.</span></a>
      <ul className="nav-links">
        {links.map(([id, label]) => (
          <li key={id}><a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a></li>
        ))}
      </ul>
      <div className="nav-actions">
        <button className="shift" onClick={() => setTheme(next)} aria-label={`Switch to ${next} shift`}>
          <span className="shift-dot" aria-hidden="true" />
          {theme === 'night' ? 'Night shift' : 'Day shift'}
        </button>
        <a className="btn small primary" href={contact.resume} download>Resume</a>
      </div>
    </nav>
  )
}
