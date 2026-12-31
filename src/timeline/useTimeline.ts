import { useEffect, useState, type RefObject } from 'react'
import { stops } from '../content/timeline'
import { clamp } from './draw'

/**
 * Follows the scroll position: which stop is current, how far along the page is, and how visible
 * each pinned chapter should be. Neighboring chapters are never both readable when the color changes.
 */
export function useTimeline(root: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(stops[0].id)

  useEffect(() => {
    const page = root.current
    if (!page) return
    const sections = stops.map(({ id }) => document.getElementById(id)!)
    let frame = 0

    const measure = () => {
      frame = 0
      const height = window.innerHeight
      let current = 0
      sections.forEach((section, i) => {
        const { top, bottom } = section.getBoundingClientRect()
        if (top <= height / 2) current = i
        const enter = i === 0 ? 1 : clamp((height * .47 - top) / (height * .32))
        const leave = i === sections.length - 1 ? 1 : clamp((bottom - height * .53) / (height * .32))
        section.style.setProperty('--shown', String(Math.min(enter, leave)))
      })
      setActive(stops[current].id)
      const end = document.documentElement.scrollHeight - height
      page.style.setProperty('--progress', String(end > 0 ? clamp(window.scrollY / end) : 0))
    }
    const request = () => { frame ||= requestAnimationFrame(measure) }

    measure()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [root])

  return active
}
