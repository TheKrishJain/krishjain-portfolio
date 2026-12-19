import { useEffect, useRef, useState } from 'react'
import { gsap, reduced } from '../motion'
import { certificates, quotes } from '../content'

import { openDoc } from '../docs'

// Deterministic "pinned by hand" tilt and nudge for each card
const tilt = (i) => ((((i * 37) % 11) - 5) * 0.7).toFixed(2)
const nudge = (i) => ((((i * 53) % 7) - 3) * 5)

export function Board() {
  const dlg = useRef(null)
  const big = useRef(null)
  const back = useRef(null)
  const [open, setOpen] = useState(null) // { item, from: DOMRect, tilt }
  const closing = useRef(false)
  const srcEl = useRef(null)

  const show = (item, el, t) => {
    const from = el.querySelector('img').getBoundingClientRect()
    srcEl.current = el
    setOpen({ item, from, tilt: t })
    el.style.visibility = 'hidden'
    dlg.current.showModal()
  }

  // Animate from the card's spot on the board to the centre of the screen
  useEffect(() => {
    if (!open || !big.current) return
    const img = big.current
    const run = () => {
      const to = img.getBoundingClientRect()
      const f = open.from
      if (reduced()) return
      gsap.fromTo(back.current, { opacity: 0 }, { opacity: 1, duration: 0.4 })
      gsap.fromTo(img,
        { x: f.left + f.width / 2 - (to.left + to.width / 2), y: f.top + f.height / 2 - (to.top + to.height / 2), scale: f.width / to.width, rotate: open.tilt },
        { x: 0, y: 0, scale: 1, rotate: 0, duration: 0.75, ease: 'expo.out' })
      gsap.fromTo('.viewer-bar', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, delay: 0.35 })
    }
    if (img.complete) run(); else img.onload = run
  }, [open])

  const close = () => {
    if (!open || closing.current) return
    closing.current = true
    const done = () => {
      srcEl.current.style.visibility = ''
      dlg.current.close()
      setOpen(null)
      closing.current = false
    }
    if (reduced()) return done()
    const img = big.current
    const to = img.getBoundingClientRect()
    const f = srcEl.current.querySelector('img').getBoundingClientRect()
    gsap.to(back.current, { opacity: 0, duration: 0.35 })
    gsap.to('.viewer-bar', { opacity: 0, duration: 0.15 })
    gsap.to(img, {
      x: f.left + f.width / 2 - (to.left + to.width / 2), y: f.top + f.height / 2 - (to.top + to.height / 2),
      scale: f.width / to.width, rotate: open.tilt, duration: 0.55, ease: 'expo.inOut', onComplete: done,
    })
  }

  // Let quotes elsewhere on the page open a letter
  useEffect(() => {
    const onOpen = (e) => {
      const i = certificates.findIndex((c) => c.slug === e.detail)
      const el = document.querySelector(`[data-doc="${e.detail}"]`)
      if (i < 0 || !el) return
      el.scrollIntoView({ block: 'center', behavior: 'instant' })
      requestAnimationFrame(() => show(certificates[i], el, tilt(i)))
    }
    window.addEventListener('open-doc', onOpen)
    return () => window.removeEventListener('open-doc', onOpen)
  }, [])

  return (
    <section className="section" id="certificates" aria-labelledby="certs-h">
      <div className="wrap">
        <div className="board-head">
          <h2 className="section-title" id="certs-h">Receipts</h2>
          <p className="muted">Certificates, ranks and letters, pinned up. Click any of them to read it.</p>
        </div>
        <div className="board">
          {certificates.map((c, i) => (
            <button
              key={c.slug}
              className={`pin${c.tall ? ' tall' : ''}${i % 3 === 1 ? ' taped' : ''}`}
              style={{ '--r': `${tilt(i)}deg`, '--dy': `${nudge(i)}px` }}
              data-doc={c.slug}
              onClick={(e) => show(c, e.currentTarget, tilt(i))}
              aria-label={`Open ${c.title}: ${c.note}`}
            >
              <span className="paper"><img src={`/media/certs/${c.slug}-480.webp`} alt="" loading="lazy" /></span>
              <span className="label"><b>{c.title}</b> {c.note}</span>
            </button>
          ))}
        </div>
      </div>
      <dialog className="viewer" ref={dlg} onCancel={(e) => { e.preventDefault(); close() }} onClick={(e) => e.target.classList.contains('viewer-stage') && close()} aria-label={open ? `${open.item.title}: ${open.item.note}` : 'Document'}>
        <div className="viewer-back" ref={back} />
        <div className="viewer-stage">
          {open && (
            <>
              <img ref={big} src={`/media/certs/${open.item.slug}-1600.webp`} alt={`${open.item.title}: ${open.item.note}`} />
              <div className="viewer-bar"><span><b>{open.item.title}</b> {open.item.note}</span><button onClick={close} autoFocus>Close</button></div>
            </>
          )}
        </div>
      </dialog>
    </section>
  )
}

export function Quotes() {
  return (
    <section className="section quotes" id="words" aria-labelledby="words-h">
      <div className="wrap">
        <h2 className="section-title" id="words-h">In their words</h2>
        <ul className="qlist">
          {quotes.map((q) => (
            <li key={q.slug}>
              <blockquote>
                <p>“{q.text}”</p>
                <footer><b>{q.who}</b><span>{q.role}</span></footer>
              </blockquote>
              <button className="pill small" onClick={() => openDoc(q.slug)}>Read the letter</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
