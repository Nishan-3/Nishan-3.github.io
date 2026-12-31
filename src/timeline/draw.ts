export type Palette = { ink: string; accent: string; bg: string }

/** Draws one frame at time `t` (seconds) in a fixed coordinate space, so scenes ignore the real size. */
export type Scene = { width: number; height: number; still: number; draw: (pen: Pen, t: number) => void }

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
/** 0 before `from`, 1 after `to`, eased in between. */
export const step = (t: number, from: number, to: number) => {
  const x = clamp((t - from) / (to - from))
  return x * x * (3 - 2 * x)
}
export const mix = (a: number, b: number, x: number) => a + (b - a) * x

type Style = { alpha?: number; fill?: string; stroke?: string; line?: number; dash?: number[] }

export class Pen {
  readonly ctx: CanvasRenderingContext2D
  readonly palette: Palette
  constructor(ctx: CanvasRenderingContext2D, palette: Palette) {
    this.ctx = ctx
    this.palette = palette
  }

  private paint({ alpha = 1, fill, stroke, line = 1.5, dash = [] }: Style) {
    const { ctx } = this
    ctx.globalAlpha = clamp(alpha)
    if (fill) { ctx.fillStyle = fill; ctx.fill() }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = line; ctx.setLineDash(dash); ctx.stroke() }
    ctx.globalAlpha = 1
  }
  circle(x: number, y: number, r: number, style: Style) {
    this.ctx.beginPath(); this.ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2); this.paint(style)
  }
  box(x: number, y: number, w: number, h: number, r: number, style: Style) {
    this.ctx.beginPath(); this.ctx.roundRect(x, y, Math.max(0, w), h, r); this.paint(style)
  }
  path(points: [number, number][], style: Style, close = false) {
    this.ctx.beginPath()
    points.forEach(([x, y], i) => (i ? this.ctx.lineTo(x, y) : this.ctx.moveTo(x, y)))
    if (close) this.ctx.closePath()
    this.paint(style)
  }
  text(value: string, x: number, y: number, { size = 15, alpha = 1, fill = this.palette.ink, align = 'left' }: { size?: number; alpha?: number; fill?: string; align?: CanvasTextAlign } = {}) {
    const { ctx } = this
    ctx.globalAlpha = clamp(alpha); ctx.fillStyle = fill; ctx.textAlign = align; ctx.textBaseline = 'middle'
    ctx.font = `500 ${size}px "JetBrains Mono", monospace`
    ctx.fillText(value, x, y); ctx.globalAlpha = 1
  }
  check(x: number, y: number, s: number, style: Style) {
    this.path([[x - s, y], [x - s * .25, y + s * .7], [x + s, y - s * .7]], { line: 3, ...style })
  }
}
