import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, reduced } from '../motion'
import SheetHead from './SheetHead'
import { spec, sonakshi, parts, inspection, floorShots, record, certificates, contact } from '../content'

/* Scrubs an SVG path drawn with pathLength=1 as the trigger scrolls through */
function useDraw(ref, opts = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const paths = el.querySelectorAll('[data-draw]')
    if (reduced()) { paths.forEach((p) => (p.style.strokeDashoffset = 0)); opts.onProgress && opts.onProgress(1); return }
    paths.forEach((p) => { p.style.strokeDasharray = 1; p.style.strokeDashoffset = 1 })
    const st = ScrollTrigger.create({
      trigger: el,
      start: opts.start || 'top 75%',
      end: opts.end || 'bottom 45%',
      scrub: 0.6,
      onUpdate: (self) => {
        paths.forEach((p) => (p.style.strokeDashoffset = 1 - self.progress))
        opts.onProgress && opts.onProgress(self.progress)
      },
    })
    return () => st.kill()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/* ---------------- Sheet 2: Specification ---------------- */
export function Spec() {
  const fig = useRef(null)
  useDraw(fig, { start: 'top 85%', end: 'top 35%' })
  return (
    <section className="sheet" id="spec" aria-labelledby="spec-h">
      <div className="wrap">
        <SheetHead id="spec" note="Measured, not claimed" />
        <figure className="spec-figure" ref={fig}>
          <svg className="spec-dim" viewBox="0 0 1000 44" preserveAspectRatio="none" aria-hidden="true">
            <path data-draw pathLength="1" d="M2 22 H998" stroke="currentColor" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
            <path data-draw pathLength="1" d="M2 4 V40 M998 4 V40" stroke="currentColor" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
          </svg>
          <p className="spec-number" aria-hidden="true">32<span className="of">/11,238</span></p>
          <figcaption className="spec-caption" id="spec-h">
            32nd of 11,238 students who sat Mumbai University’s B.Sc. IT finals in 2025. That is the top 0.28%,
            with a CGPA of 9.87.
          </figcaption>
        </figure>
        <table className="spec-table">
          <caption className="sr-only" style={{ position: 'absolute', left: '-9999px' }}>Academic specification</caption>
          <tbody>
            {spec.map(([k, v]) => (
              <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/* ---------------- Sheet 3: Build ---------------- */
function Flow() {
  const ref = useRef(null)
  const [lit, setLit] = useState(reduced() ? 99 : -1)
  const n = sonakshi.steps.length
  useDraw(ref, { start: 'top 70%', end: 'bottom 55%', onProgress: (t) => setLit(Math.floor(t * (n - 1) + 0.15)) })
  const rowH = 78, boxW = 300, boxH = 50
  const xs = sonakshi.steps.map((_, i) => (i % 2 ? 190 : 10))
  const ys = sonakshi.steps.map((_, i) => 10 + i * rowH)
  const wire = sonakshi.steps.map((_, i) => `${i ? 'L' : 'M'}${xs[i] + boxW / 2} ${ys[i] + boxH / 2}`).join(' ')
  return (
    <svg ref={ref} className="flow" viewBox={`0 0 500 ${10 + n * rowH}`} role="img" aria-label={`How Sonakshi works: ${sonakshi.steps.map((s) => s.label).join(', then ')}`}>
      <path className="wire" d={wire} />
      <path className="wire live" data-draw pathLength="1" d={wire} />
      {sonakshi.steps.map((s, i) => (
        <g key={s.label} className={`node${i <= lit ? ' on' : ''}`} transform={`translate(${xs[i]} ${ys[i]})`}>
          <rect width={boxW} height={boxH} />
          <text className="idx" x="14" y="30">{i + 1}</text>
          <text x="40" y="31">{s.label}</text>
        </g>
      ))}
    </svg>
  )
}

export function Build() {
  return (
    <section className="sheet" id="build" aria-labelledby="build-h">
      <div className="wrap">
        <SheetHead id="build" note="Parts I have designed and built" />
        <h2 className="sheet-title" id="build-h">Things I’ve built, from voice AI to quoting portals</h2>
        <div className="feature">
          <div>
            <p className="feature-label">P-01, flagship part</p>
            <h3>{sonakshi.name}</h3>
            <p className="lede">{sonakshi.summary}</p>
            <ul className="chips" aria-label="Built with">
              {sonakshi.stack.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <Flow />
        </div>
        <table className="bom">
          <caption>Parts list</caption>
          <thead>
            <tr><th>No.</th><th>Part</th><th>What it does</th><th>Built with</th><th>Year</th><th>Status</th></tr>
          </thead>
          <tbody>
            {parts.map((p) => (
              <tr key={p.no}>
                <td className="no">{p.no}</td>
                <td className="part">{p.url ? <a href={p.url} target="_blank" rel="noreferrer">{p.name}</a> : p.name}</td>
                <td>{p.does}</td>
                <td className="muted">{p.stack}</td>
                <td className="muted">{p.year}</td>
                <td><span className={`status${p.status === 'Shipped' ? ' shipped' : ''}`}>{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/* ---------------- Sheet 4: Inspection ---------------- */
export function Inspection() {
  const list = useRef(null)
  useEffect(() => {
    const items = list.current.querySelectorAll('li')
    if (reduced()) { items.forEach((li) => li.classList.add('done')); return }
    const sts = [...items].map((li) =>
      ScrollTrigger.create({ trigger: li, start: 'top 62%', onEnter: () => li.classList.add('done'), onLeaveBack: () => li.classList.remove('done') }),
    )
    return () => sts.forEach((s) => s.kill())
  }, [])
  return (
    <section className="sheet inspect" id="inspection" aria-labelledby="inspect-h">
      <div className="wrap">
        <SheetHead id="inspection" note="Quality assurance at Round Hole Square Peg" />
        <div className="inspect-grid">
          <div className="inspect-figure">
            <p className="big">100+</p>
            <p className="big-note">defects found and fixed before an enterprise platform reached its users.</p>
          </div>
          <div>
            <h2 className="sheet-title" id="inspect-h">I break things before your users do</h2>
            <p className="lede muted">{inspection.context}</p>
            <ol className="checklist" ref={list}>
              {inspection.checks.map((c) => (
                <li key={c}>
                  <svg viewBox="0 0 36 36" aria-hidden="true">
                    <rect className="box" x="2" y="2" width="32" height="32" />
                    <path className="tick" d="M9 19 L16 26 L28 10" />
                  </svg>
                  <span>{c}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Sheet 5: On the floor ---------------- */
export function Floor() {
  const root = useRef(null)
  const reel = useRef(null)
  useEffect(() => {
    if (reduced()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 761px)', () => {
      const r = reel.current
      const dist = () => r.scrollWidth - window.innerWidth
      const tween = gsap.to(r, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), pin: '.floor-pin', scrub: 0.8, invalidateOnRefresh: true },
      })
      r.querySelectorAll('.shot img').forEach((img) => {
        gsap.fromTo(img, { scale: 1.18, xPercent: -4 }, {
          scale: 1, xPercent: 4, ease: 'none',
          scrollTrigger: { trigger: img, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        })
      })
    })
    return () => mm.revert()
  }, [])
  return (
    <section className="floor" id="floor" ref={root} aria-labelledby="floor-h">
      <div className="floor-pin">
        <div className="floor-intro">
          <SheetHead id="floor" note="8th Manufacturing Leaders’ India Summit and Awards, 2026" />
          <h2 className="sheet-title" id="floor-h" style={{ maxWidth: '18ch' }}>Out where the factories are</h2>
        </div>
        <div className="reel" ref={reel}>
          <p className="floor-note">
            Round Hole Square Peg was the association partner. I represented the team, spoke with 10+ manufacturing
            leaders about their operational bottlenecks, and turned those conversations into a lead pipeline for
            founder-led solution meetings.
          </p>
          {floorShots.map((f, i) => (
            <figure className="frame" key={f.src}>
              <div className="shot">
                <img
                  src={`/media/${f.src}-1600.webp`}
                  srcSet={`/media/${f.src}-800.webp 800w, /media/${f.src}-1600.webp 1600w`}
                  sizes="(max-width: 760px) 100vw, 68vw"
                  alt={f.alt}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  width="1600" height="1200"
                />
              </div>
              <figcaption><span>Frame {i + 1} of {floorShots.length}</span><span>{f.caption}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Sheet 6: Track record ---------------- */
export function Record() {
  return (
    <section className="sheet" id="record" aria-labelledby="record-h">
      <div className="wrap">
        <SheetHead id="record" note="Before Round Hole Square Peg" />
        <h2 className="sheet-title" id="record-h">I’ve been shipping since 2021</h2>
        <ol className="log">
          {record.map((r) => (
            <li key={r.org}>
              <div className="years">{r.years}</div>
              <div>
                <h3>{r.org}</h3>
                <p className="role">{r.role}</p>
                <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              <div>
                <div className="figure">{r.figure}</div>
                <div className="figure-note">{r.figureNote}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Sheet 7: Certificates ---------------- */
export function Certificates() {
  const dlg = useRef(null)
  const [open, setOpen] = useState(null)
  const show = (c) => { setOpen(c); dlg.current.showModal() }
  return (
    <section className="sheet" id="certificates" aria-labelledby="certs-h">
      <div className="wrap">
        <SheetHead id="certificates" note="Select any document to read it in full" />
        <h2 className="sheet-title" id="certs-h">The paperwork behind the numbers</h2>
        {certificates.map((g) => (
          <div className="cert-group" key={g.group}>
            <h3>{g.group}</h3>
            <ul className="certs">
              {g.items.map((c) => (
                <li key={c.slug}>
                  <button className={`cert${c.tall ? ' tall' : ''}`} onClick={() => show(c)} aria-label={`Open ${c.title}: ${c.note}`}>
                    <span className="paper"><img src={`/media/certs/${c.slug}-480.webp`} alt="" loading="lazy" /></span>
                    <span className="t">{c.title}</span>
                    <span className="n">{c.note}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <dialog className="viewer" ref={dlg} onClick={(e) => e.target === dlg.current && dlg.current.close()} onClose={() => setOpen(null)}>
          {open && (
            <>
              <img src={`/media/certs/${open.slug}-1600.webp`} alt={`${open.title}: ${open.note}`} />
              <div className="viewer-bar">
                <span>{open.title}: {open.note}</span>
                <button onClick={() => dlg.current.close()} autoFocus>Close</button>
              </div>
            </>
          )}
        </dialog>
      </div>
    </section>
  )
}

/* ---------------- Sheet 8: Sign-off ---------------- */
export function Contact() {
  return (
    <section className="sheet" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <SheetHead id="contact" note="Open to full-time roles" />
        <div className="signoff">
          <div>
            <h2 id="contact-h">Need someone who builds it and checks it?</h2>
            <p className="lede">
              I’m looking for roles across software engineering, QA, business analysis and AI products. The quickest way
              to reach me is email.
            </p>
            <div className="actions">
              <a className="btn primary" href={`mailto:${contact.email}`}>Email Krish</a>
              <a className="btn" href={contact.resume} download>Download resume</a>
              <a className="btn" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
            <div className="titleblock contact-tb">
              <div>Email</div><div><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
              <div>Phone</div><div><a href={contact.phoneHref}>{contact.phone}</a></div>
              <div>Based in</div><div>Mumbai, India</div>
              <div>Approved by</div><div>Krish Jain</div>
            </div>
          </div>
          <figure className="signoff-photo" style={{ margin: 0 }}>
            <img src="/media/booth-1600.webp" srcSet="/media/booth-800.webp 800w, /media/booth-1600.webp 960w" sizes="(max-width: 860px) 24rem, 40vw" alt="Krish seated in a wooden meeting booth, ready for a conversation" loading="lazy" width="960" height="1280" />
          </figure>
        </div>
      </div>
    </section>
  )
}
