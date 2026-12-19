import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const themeColors = () => {
  const s = getComputedStyle(document.documentElement)
  const v = (n) => s.getPropertyValue(n).trim()
  return { bg: v('--bg'), bg2: v('--bg-2'), ink: v('--ink'), muted: v('--muted'), grid: v('--grid'), line: v('--line'), strong: v('--line-strong'), accent: v('--accent') }
}

export { gsap, ScrollTrigger }
