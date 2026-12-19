import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, reduced } from '../motion'
import { story, stats, sonakshi, work, stage, experience, education, certificates, contact } from '../content'

/* ---------------- Story: words light up as you scroll ---------------- */
export function Story() {
  const ref = useRef(null)
  const words = story.split(' ')
  useEffect(() => {
    const spans = ref.current.querySelectorAll('.w')
    if (reduced()) { spans.forEach((s) => s.classList.add('on')); return }
    const st = ScrollTrigger.create({
      trigger: ref.current, start: 'top 75%', end: 'bottom 45%', scrub: true,
      onUpdate: (self) => {
        const n = Math.round(self.progress * spans.length)
        spans.forEach((s, i) => s.classList.toggle('on', i < n))
      },
    })
    return () => st.kill()
  }, [])
  return (
    <section className="section story" id="about" aria-label="About">
      <div className="wrap">
        <p ref={ref} aria-label={story}>
          {words.map((w, i) => <span className="w" key={i} aria-hidden="true">{w} </span>)}
        </p>
        <ul className="stats">
          {stats.map((s) => <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>)}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- Sonakshi waveform ---------------- */
function Wave({ onStep }) {
  const cv = useRef(null)
  useEffect(() => {
    const canvas = cv.current
    const ctx = canvas.getContext('2d')
    const still = reduced()
    let w = 0, h = 0, raf = 0, visible = false, scrollP = 0, t0 = performance.now()
    const accent = () => getComputedStyle(document.documentElement)
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = (now) => {
      const s = accent()
      const a = s.getPropertyValue('--glow-a').trim(), b = s.getPropertyValue('--glow-b').trim(), ink = s.getPropertyValue('--muted').trim()
      ctx.clearRect(0, 0, w, h)
      const n = Math.max(32, Math.floor(w / 9)), bw = w / n
      const t = still ? 0 : (now - t0) / 1000
      const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, a); g.addColorStop(1, b)
      for (let i = 0; i < n; i++) {
        const x = i / n
        // The voice "speaks" across the width as you scroll through the card
        const env = Math.exp(-Math.pow((x - scrollP) * 3.2, 2))
        const v = 0.08 + env * (0.55 + 0.45 * Math.abs(Math.sin(i * 0.55 + t * 5) * Math.cos(i * 0.23 - t * 2.3)))
        const bh = Math.max(3, v * h)
        ctx.fillStyle = env > 0.25 ? g : ink
        ctx.globalAlpha = env > 0.25 ? 1 : 0.35
        const r = Math.min(bw * 0.3, 4)
        ctx.beginPath(); ctx.roundRect(i * bw + bw * 0.2, (h - bh) / 2, bw * 0.6, bh, r); ctx.fill()
      }
      ctx.globalAlpha = 1
    }
    const loop = (now) => { draw(now); raf = visible && !still ? requestAnimationFrame(loop) : 0 }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop) })
    io.observe(canvas)
    const st = ScrollTrigger.create({
      trigger: canvas, start: 'top 85%', end: 'bottom 20%',
      onUpdate: (self) => { scrollP = self.progress * 1.1 - 0.05; onStep(Math.floor(self.progress * 4.2) - 1); if (still) draw(0) },
    })
    resize(); draw(0)
    window.addEventListener('resize', resize)
    return () => { io.disconnect(); st.kill(); cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return <canvas ref={cv} className="wave" aria-hidden="true" />
}

/* ---------------- Work ---------------- */
export function Work() {
  const [step, setStep] = useState(-1)
  const peek = useRef(null)
  const [img, setImg] = useState('')
  useEffect(() => {
    if (reduced()) return
    const el = peek.current
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
    const move = (e) => { x(e.clientX + 24); y(e.clientY - 120) }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <section className="section" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <h2 className="section-title" id="work-h">Selected work</h2>
        <article className="feature">
          <div>
            <p className="kicker">{sonakshi.kicker}</p>
            <h3>{sonakshi.name}</h3>
            <p className="lede">{sonakshi.summary}</p>
            <ul className="chips" aria-label="Built with">{sonakshi.stack.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div>
            <Wave onStep={setStep} />
            <ol className="steps" aria-label="How it works">
              {sonakshi.steps.map((s, i) => <li key={s} className={i <= step || reduced() ? 'on' : ''}>{s}</li>)}
            </ol>
          </div>
        </article>
        <ul className="work">
          {work.map((p) => {
            const Tag = p.url ? 'a' : 'div'
            return (
              <li key={p.name} onPointerEnter={() => setImg(p.img)} onPointerLeave={() => setImg('')}>
                <Tag className="row" {...(p.url ? { href: p.url, target: '_blank', rel: 'noreferrer' } : {})}>
                  <span className="name">{p.name}</span>
                  <span className="does">{p.does}</span>
                  <span className="stack">{p.stack}</span>
                  <span className="year">{p.year}</span>
                </Tag>
              </li>
            )
          })}
        </ul>
        <div className={`peek${img ? ' on' : ''}`} ref={peek} aria-hidden="true">{img && <img src={img} alt="" />}</div>
      </div>
    </section>
  )
}

/* ---------------- On stage: pinned film strip ---------------- */
export function Stage() {
  const root = useRef(null)
  const strip = useRef(null)
  useEffect(() => {
    if (reduced()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 761px)', () => {
      const r = strip.current
      const dist = () => r.scrollWidth - window.innerWidth
      const tween = gsap.to(r, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), pin: '.stage-pin', scrub: 0.8, invalidateOnRefresh: true },
      })
      r.querySelectorAll('.shot').forEach((shot) => {
        gsap.fromTo(shot, { rotate: 2.5, scale: 0.92 }, { rotate: -2.5, scale: 1, ease: 'none', scrollTrigger: { trigger: shot, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
        gsap.fromTo(shot.querySelector('img'), { scale: 1.2, xPercent: -5 }, { scale: 1.02, xPercent: 5, ease: 'none', scrollTrigger: { trigger: shot, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
      })
    })
    return () => mm.revert()
  }, [])
  return (
    <section className="stage" id="stage" ref={root} aria-labelledby="stage-h">
      <div className="stage-pin">
        <div className="stage-head">
          <h2 className="section-title" id="stage-h">On stage</h2>
          <p><strong style={{ color: 'var(--ink)' }}>{stage.title}.</strong> {stage.text}</p>
        </div>
        <div className="strip" ref={strip}>
          {stage.shots.map((s, i) => (
            <figure className="shot" key={s.src}>
              <img src={`/media/${s.src}-1600.webp`} srcSet={`/media/${s.src}-800.webp 800w, /media/${s.src}-1600.webp 1600w`} sizes="(max-width: 760px) 100vw, 62vw" alt={s.alt} loading={i < 2 ? 'eager' : 'lazy'} width="1600" height="1200" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Experience ---------------- */
export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="xp-h">
      <div className="wrap">
        <h2 className="section-title" id="xp-h">Where I’ve worked</h2>
        <ol className="xp">
          {experience.map((x) => (
            <li key={x.org}>
              <div className="years">{x.years}</div>
              <div><h3>{x.org}</h3><p className="role">{x.role}</p></div>
              <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </li>
          ))}
        </ol>
        <table className="edu">
          <caption style={{ position: 'absolute', left: '-9999px' }}>Education and certifications</caption>
          <tbody>{education.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  )
}

/* ---------------- Certificates ---------------- */
export function Certificates() {
  const dlg = useRef(null)
  const [open, setOpen] = useState(null)
  return (
    <section className="section" id="certificates" aria-labelledby="certs-h">
      <div className="wrap">
        <h2 className="section-title" id="certs-h">Receipts</h2>
        <ul className="certs">
          {certificates.map((c) => (
            <li key={c.slug}>
              <button className={`cert${c.tall ? ' tall' : ''}`} onClick={() => { setOpen(c); dlg.current.showModal() }} aria-label={`Open ${c.title}: ${c.note}`}>
                <span className="paper"><img src={`/media/certs/${c.slug}-480.webp`} alt="" loading="lazy" /></span>
                <span className="t">{c.title}</span>
                <span className="n">{c.note}</span>
              </button>
            </li>
          ))}
        </ul>
        <dialog className="viewer" ref={dlg} onClick={(e) => e.target === dlg.current && dlg.current.close()} onClose={() => setOpen(null)}>
          {open && (
            <>
              <img src={`/media/certs/${open.slug}-1600.webp`} alt={`${open.title}: ${open.note}`} />
              <div className="viewer-bar"><span>{open.title}: {open.note}</span><button onClick={() => dlg.current.close()} autoFocus>Close</button></div>
            </>
          )}
        </dialog>
      </div>
    </section>
  )
}

/* ---------------- Contact ---------------- */
export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-h">
      <div className="glow" aria-hidden="true" />
      <div className="wrap">
        <div className="avatar"><img src="/media/head-cut.webp" alt="Portrait of Krish Jain" width="413" height="507" loading="lazy" /></div>
        <h2 id="contact-h">Let’s build something</h2>
        <p className="lede">I’m open to full-time roles in software engineering, QA, business analysis and AI products.</p>
        <div className="actions">
          <a className="pill solid" href={`mailto:${contact.email}`}>Email me</a>
          <a className="pill" href={contact.resume} download>Download resume</a>
          <a className="pill" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="pill" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <p className="direct"><a href={`mailto:${contact.email}`}>{contact.email}</a> &nbsp;/&nbsp; <a href={contact.phoneHref}>{contact.phone}</a></p>
      </div>
    </section>
  )
}
