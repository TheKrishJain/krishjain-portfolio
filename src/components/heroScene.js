// Draws the hero "inspection" animation for a given scroll progress p (0..1).
// A part is set out on the blueprint, drawn edge by edge, scanned, dimensioned and stamped.

const clamp = (x) => Math.max(0, Math.min(1, x))
const seg = (p, a, b) => clamp((p - a) / (b - a))
const ease = (t) => 1 - Math.pow(1 - t, 3)
const lerp = (a, b, t) => a + (b - a) * t

function withAlpha(color, a) {
  // accepts #RRGGBB
  if (color.startsWith('#') && color.length === 7) {
    const n = parseInt(color.slice(1), 16)
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`
  }
  return color
}

export function drawScene(ctx, w, h, p, C) {
  ctx.clearRect(0, 0, w, h)
  const mobile = w < 760

  // ---- Blueprint grid
  const gridA = 0.55 + 0.45 * seg(p, 0, 0.08)
  ctx.lineWidth = 1
  for (const [step, a] of [[24, 0.45], [120, 1]]) {
    ctx.strokeStyle = withAlpha(C.grid, a * gridA)
    ctx.beginPath()
    for (let x = 0.5; x < w; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, h) }
    for (let y = 0.5; y < h; y += step) { ctx.moveTo(0, y); ctx.lineTo(w, y) }
    ctx.stroke()
  }

  // ---- Geometry
  const cx = mobile ? w * 0.5 : w * 0.68
  const cy = mobile ? h * 0.6 : h * 0.47
  const s = Math.min(w, h) * (mobile ? 0.27 : 0.25)
  const cos = Math.cos(Math.PI / 6)
  const P = (x, y, z) => [cx + (x - y) * cos * s, cy + (x + y) * 0.5 * s - z * s]
  const H = 0.5

  const line = (a, b, t = 1) => {
    if (t <= 0) return
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], b[0], t), lerp(a[1], b[1], t)); ctx.stroke()
  }

  // ---- Construction lines (centre lines, dash-dot)
  // Present from the first frame so the sheet never looks empty, then firms up
  {
    const cA = 0.35 + 0.4 * seg(p, 0.0, 0.12)
    ctx.save()
    ctx.strokeStyle = withAlpha(C.strong, cA)
    ctx.setLineDash([14, 4, 2, 4])
    ctx.lineWidth = 1
    const r = 1.05
    line(P(0, 0, -r), P(0, 0, r))
    line(P(-r, 0, -H), P(r, 0, -H))
    line(P(0, -r, -H), P(0, r, -H))
    ctx.restore()
  }

  // ---- Faces (fill appears after the outline is drawn)
  const fA = ease(seg(p, 0.38, 0.52))
  if (fA > 0) {
    const face = (pts, col, a) => {
      ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath()
      ctx.fillStyle = withAlpha(col, a * fA); ctx.fill()
    }
    face([P(-H, -H, H), P(H, -H, H), P(H, H, H), P(-H, H, H)], C.strong, 0.32) // top
    face([P(H, -H, -H), P(H, H, -H), P(H, H, H), P(H, -H, H)], C.strong, 0.14) // right
    face([P(-H, H, -H), P(H, H, -H), P(H, H, H), P(-H, H, H)], C.strong, 0.22) // left
  }

  // ---- Edges, drawn one after another
  const V = [
    [[H, H, -H], [H, -H, -H]], [[H, H, -H], [-H, H, -H]], [[H, H, -H], [H, H, H]],
    [[H, -H, -H], [H, -H, H]], [[-H, H, -H], [-H, H, H]],
    [[H, H, H], [H, -H, H]], [[H, H, H], [-H, H, H]], [[-H, -H, H], [H, -H, H]], [[-H, -H, H], [-H, H, H]],
  ]
  const HID = [[[-H, -H, -H], [H, -H, -H]], [[-H, -H, -H], [-H, H, -H]], [[-H, -H, -H], [-H, -H, H]]]
  const e0 = 0.08, e1 = 0.42, n = V.length + HID.length
  const ghost = 0.28 * (1 - seg(p, 0.1, 0.4))
  if (ghost > 0) {
    ctx.save()
    ctx.strokeStyle = withAlpha(C.strong, ghost)
    ctx.setLineDash([4, 6]); ctx.lineWidth = 1
    V.concat(HID).forEach((e) => line(P(...e[0]), P(...e[1])))
    ctx.restore()
  }
  ctx.lineCap = 'round'
  V.concat(HID).forEach((e, i) => {
    const t = ease(seg(p, e0 + (i / n) * (e1 - e0), e0 + ((i + 1.6) / n) * (e1 - e0)))
    if (t <= 0) return
    const hidden = i >= V.length
    ctx.save()
    ctx.strokeStyle = hidden ? withAlpha(C.strong, 0.6) : C.ink
    ctx.lineWidth = hidden ? 1 : 2
    if (hidden) ctx.setLineDash([6, 6])
    line(P(...e[0]), P(...e[1]), t)
    ctx.restore()
  })

  // ---- Scanner plane sweeping down, with a percentage readout on a gauge
  const sp = seg(p, 0.46, 0.72)
  if (sp > 0 && sp < 1) {
    const z = lerp(0.62, -0.62, sp)
    const k = 0.66
    const pts = [P(-k, -k, z), P(k, -k, z), P(k, k, z), P(-k, k, z)]
    ctx.save()
    ctx.strokeStyle = C.accent
    ctx.lineWidth = 2
    ctx.shadowColor = C.accent
    ctx.shadowBlur = 18
    ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.stroke()
    ctx.fillStyle = withAlpha(C.accent, 0.08); ctx.fill()
    ctx.restore()
  }
  const gA = seg(p, 0.44, 0.5) * (1 - seg(p, 0.76, 0.82))
  if (gA > 0 && !mobile) {
    const gx = cx + 1.25 * s, top = cy - 1.05 * s, bot = cy + 0.95 * s
    ctx.save()
    ctx.globalAlpha = gA
    ctx.strokeStyle = C.strong; ctx.lineWidth = 1
    line([gx, top], [gx, bot])
    for (let i = 0; i <= 20; i++) { const y = lerp(top, bot, i / 20); line([gx, y], [gx + (i % 5 ? 6 : 12), y]) }
    const my = lerp(top, bot, sp)
    ctx.fillStyle = C.accent
    ctx.beginPath(); ctx.moveTo(gx - 2, my); ctx.lineTo(gx - 12, my - 6); ctx.lineTo(gx - 12, my + 6); ctx.closePath(); ctx.fill()
    ctx.fillStyle = C.ink
    ctx.font = "600 14px 'Archivo Variable', sans-serif"
    ctx.fillText(`${Math.round(sp * 100)}% inspected`, gx + 18, my + 5)
    ctx.restore()
  }

  // ---- Dimension lines: build, test, ship
  const dims = [
    { a: [H, H, -H], b: [-H, H, -H], off: [0, 0.42, 0], label: 'Build', w: [0.6, 0.68] },
    { a: [H, H, -H], b: [H, -H, -H], off: [0.42, 0, 0], label: 'Test', w: [0.66, 0.74] },
    { a: [-H, H, -H], b: [-H, H, H], off: [-0.34, 0.34, 0], label: 'Ship', w: [0.72, 0.8] },
  ]
  dims.forEach((d) => {
    const t = ease(seg(p, d.w[0], d.w[1]))
    if (t <= 0) return
    const a = P(...d.a), b = P(...d.b)
    const ao = P(d.a[0] + d.off[0], d.a[1] + d.off[1], d.a[2] + d.off[2])
    const bo = P(d.b[0] + d.off[0], d.b[1] + d.off[1], d.b[2] + d.off[2])
    ctx.save()
    ctx.strokeStyle = C.accent; ctx.fillStyle = C.accent; ctx.lineWidth = 1.25
    line(a, ao, t); line(b, bo, t)
    const mid = [(ao[0] + bo[0]) / 2, (ao[1] + bo[1]) / 2]
    line(mid, ao, t); line(mid, bo, t)
    if (t > 0.95) {
      const ang = Math.atan2(bo[1] - ao[1], bo[0] - ao[0])
      const arrow = (q, dir) => {
        ctx.beginPath(); ctx.moveTo(q[0], q[1])
        ctx.lineTo(q[0] + Math.cos(dir + 0.35) * 10, q[1] + Math.sin(dir + 0.35) * 10)
        ctx.lineTo(q[0] + Math.cos(dir - 0.35) * 10, q[1] + Math.sin(dir - 0.35) * 10)
        ctx.closePath(); ctx.fill()
      }
      arrow(ao, ang); arrow(bo, ang + Math.PI)
    }
    ctx.globalAlpha = t
    ctx.font = `700 ${mobile ? 15 : 18}px 'Archivo Variable', sans-serif`
    const tw = ctx.measureText(d.label).width
    ctx.fillStyle = C.bg
    ctx.fillRect(mid[0] - tw / 2 - 6, mid[1] - 12, tw + 12, 24)
    ctx.fillStyle = C.accent
    ctx.fillText(d.label, mid[0] - tw / 2, mid[1] + 6)
    ctx.restore()
  })

  // ---- Inspection stamp
  const st = seg(p, 0.8, 0.92)
  if (st > 0) {
    const e = ease(st)
    const sx = cx + (mobile ? 0.62 : 0.95) * s, sy = cy - (mobile ? 1.12 : 1.0) * s
    const r = s * (mobile ? 0.36 : 0.34)
    ctx.save()
    ctx.translate(sx, sy)
    ctx.rotate(-0.22)
    ctx.scale(lerp(1.5, 1, e), lerp(1.5, 1, e))
    ctx.globalAlpha = e
    ctx.strokeStyle = C.accent; ctx.fillStyle = C.accent
    ctx.lineWidth = 3
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke()
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2); ctx.stroke()
    ctx.font = `800 ${Math.round(r * 0.46)}px 'Archivo Variable', sans-serif`
    ctx.fontStretch = 'condensed'
    const label = 'Passed'
    const tw = ctx.measureText(label).width
    ctx.fillText(label, -tw / 2, r * 0.16)
    ctx.font = `600 ${Math.max(10, Math.round(r * 0.13))}px 'Archivo Variable', sans-serif`
    const sub = 'QC  K. Jain'
    const sw = ctx.measureText(sub).width
    ctx.fillText(sub, -sw / 2, r * 0.48)
    ctx.restore()
  }
}
