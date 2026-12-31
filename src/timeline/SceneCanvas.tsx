import { useEffect, useRef } from 'react'
import { Pen, type Scene } from './draw'

/** Decorative: the text beside each scene says the same thing, so screen readers skip the canvas. */
export function SceneCanvas({ scene }: { scene: Scene }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const style = getComputedStyle(canvas)
    const color = (name: string) => style.getPropertyValue(name).trim()
    const pen = new Pen(ctx, { ink: color('--ink'), accent: color('--accent'), bg: color('--bg') })
    let frame = 0
    let visible = false
    let elapsed = 0
    let last = 0

    const paint = () => {
      const scale = canvas.width / scene.width
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      ctx.clearRect(0, 0, scene.width, scene.height)
      scene.draw(pen, reduced.matches ? scene.still : elapsed)
    }
    const tick = (now: number) => {
      // A long gap means the tab was in the background, so the scene carries on from where it was.
      elapsed += Math.min(now - last, 100) / 1000
      last = now
      paint()
      frame = requestAnimationFrame(tick)
    }
    const update = () => {
      cancelAnimationFrame(frame)
      if (visible && !reduced.matches) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      } else paint()
    }

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2)
      canvas.width = Math.round(canvas.clientWidth * ratio)
      canvas.height = Math.round(canvas.clientHeight * ratio)
      paint()
    })
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    resize.observe(canvas)
    watch.observe(canvas)
    reduced.addEventListener('change', update)
    void document.fonts.ready.then(paint)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      watch.disconnect()
      reduced.removeEventListener('change', update)
    }
  }, [scene])

  return <canvas ref={ref} className="scene" style={{ aspectRatio: `${scene.width} / ${scene.height}` }} aria-hidden="true" />
}
