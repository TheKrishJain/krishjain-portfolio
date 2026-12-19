import { useEffect, useState } from 'react'
import { contact } from '../content'

const links = [
  ['about', 'About'],
  ['work', 'Work'],
  ['stage', 'On stage'],
  ['experience', 'Experience'],
  ['certificates', 'Receipts'],
  ['contact', 'Contact'],
]

export default function Nav() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'night')
  const [active, setActive] = useState('')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('kj-theme', theme) } catch { /* storage unavailable */ }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'day' ? '#F2EEF9' : '#08060F')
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
      <a className="nav-mark" href="#top">KRISH JAIN</a>
      <ul className="nav-links">
        {links.map(([id, label]) => (
          <li key={id}><a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a></li>
        ))}
      </ul>
      <div className="nav-actions">
        <button className="icon-btn" onClick={() => setTheme(next)} aria-label={next === 'day' ? 'Switch to light mode' : 'Switch to dark mode'}>
          {theme === 'night' ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" /></svg>
          )}
        </button>
        <a className="pill small solid" href={contact.resume} download>Resume</a>
      </div>
    </nav>
  )
}
