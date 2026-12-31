import { useEffect, useRef } from 'react'

type Props = { value: number; decimals?: number; unit?: string }

/** Counts to the real value the first time it is seen. The text is always the real value for screen readers. */
export function CountUp({ value, decimals = 0, unit = '' }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const format = (n: number) => n.toFixed(decimals) + unit

  useEffect(() => {
    const node = ref.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      watch.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1100)
        node.textContent = (value * (1 - (1 - p) ** 3)).toFixed(decimals) + unit
        if (p < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 1 })
    watch.observe(node)
    return () => {
      watch.disconnect()
      cancelAnimationFrame(frame)
      node.textContent = value.toFixed(decimals) + unit
    }
  }, [value, decimals, unit])

  return <><span ref={ref} aria-hidden="true">{format(value)}</span><span className="visually-hidden">{format(value)}</span></>
}
