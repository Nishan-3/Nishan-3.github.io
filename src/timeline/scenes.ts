import type { Chapter } from '../content/timeline'
import { mix, step, type Scene } from './draw'

/** Listings leave the stores in different shapes and reach the catalog in one shape. */
const pricelens: Scene = {
  width: 600, height: 210, still: 3.1,
  draw(pen, t) {
    const { ink, accent } = pen.palette
    const stores = 6
    for (let i = 0; i < stores; i++) {
      const x = 50 + i * 100
      pen.box(x - 26, 22, 52, 32, 3, { stroke: ink, alpha: .45 })
      for (let s = 0; s < 4; s++) pen.box(x - 28 + s * 14, 14, 14, 12, 3, { fill: s % 2 ? accent : ink, alpha: s % 2 ? .8 : .3 })
      pen.box(x - 6, 36, 12, 18, 1, { fill: ink, alpha: .25 })
      pen.path([[x, 60], [x, 118]], { stroke: ink, alpha: .16, dash: [3, 6] })
      pen.path([[x, 146], [mix(x, 300, .55), 200]], { stroke: accent, alpha: .3 })
      for (let n = 0; n < 2; n++) {
        const p = (t * .28 + i * .37 + n * .5) % 1
        const fade = step(p, 0, .1) * (1 - step(p, .9, 1))
        if (p < .5) {
          const w = 26 + ((i * 17 + n * 23) % 30)
          pen.box(x - w / 2, mix(62, 122, p * 2), w, 9 + (i % 3) * 3, 2, { stroke: ink, alpha: .75 * fade })
        } else {
          const q = p * 2 - 1
          pen.box(mix(x, mix(x, 300, .55), q) - 13, mix(146, 192, q), 26, 11, 2, { fill: accent, alpha: fade })
        }
      }
    }
    pen.box(12, 120, 576, 26, 4, { fill: pen.palette.bg, stroke: accent, alpha: 1 })
    pen.text('set · number · language · finish · condition', 300, 134, { size: 14, align: 'center', fill: accent })
  },
}

/** Vessels report their position to the antenna on the quay, then take a berth. */
const portpower: Scene = {
  width: 600, height: 560, still: 6.2,
  draw(pen, t) {
    const { ink, accent } = pen.palette
    for (let r = 0; r < 9; r++) {
      const points: [number, number][] = []
      for (let x = 0; x <= 430; x += 10) points.push([x, 40 + r * 62 + Math.sin(x / 38 + t * .7 + r * 1.7) * 4])
      pen.path(points, { stroke: accent, alpha: .1 })
    }
    pen.path([[470, 0], [470, 560]], { stroke: accent, line: 3, alpha: .8 })
    pen.box(471, 0, 129, 560, 0, { fill: ink, alpha: .05 })
    const antenna = [540, 60] as const
    pen.path([[540, 110], [540, 60]], { stroke: ink, line: 3, alpha: .7 })
    for (let k = 0; k < 3; k++) pen.circle(...antenna, 5 + ((t * 14 + k * 14) % 42), { stroke: accent, alpha: .7 * (1 - ((t * 14 + k * 14) % 42) / 42) })
    pen.circle(...antenna, 5, { fill: accent })

    const berths = [190, 325, 460]
    berths.forEach((y, i) => {
      const cycle = 15
      const p = ((t + i * 5) % cycle) / cycle
      const go = step(p, 0, .5)
      const show = step(p, 0, .06) * (1 - step(p, .92, 1))
      const x = mix(-10, 398, go)
      const vy = mix(y + (i - 1) * 90 - 30, y, step(p, .1, .46))
      const docked = p > .5
      pen.box(462, y - 34, 16, 68, 2, { fill: docked ? accent : pen.palette.bg, stroke: accent, alpha: .9 })
      pen.text(`Berth ${i + 1}`, 492, y - 12)
      pen.text(docked ? 'occupied' : 'expected', 492, y + 10, { size: 14, alpha: .65 })
      pen.path([[x - 180, vy], [x - 52, vy]], { stroke: ink, alpha: .22 * show, dash: [2, 7] })
      pen.path([[x - 48, vy - 14], [x + 28, vy - 14], [x + 54, vy], [x + 28, vy + 14], [x - 48, vy + 14]], { fill: pen.palette.bg, stroke: ink, line: 2, alpha: show }, true)
      for (let c = 0; c < 4; c++) pen.box(x - 40 + c * 16, vy - 8, 13, 16, 1, { fill: accent, alpha: show * (c % 2 ? .45 : .8) })
      if (!docked) {
        const ping = (t * .8 + i * .3) % 1
        pen.circle(x, vy, 20 + ping * 34, { stroke: accent, alpha: (1 - ping) * .6 * show })
        const report = step(ping, 0, 1)
        pen.circle(mix(x, antenna[0], report), mix(vy, antenna[1], report), 4, { fill: accent, alpha: show })
      }
    })
    pen.text('AIS position reports', 20, 28, { size: 14, alpha: .65 })
  },
}

/** One swap: offer, reservation, a code from each person, exchange. */
const tradeit: Scene = {
  width: 600, height: 560, still: 5.6,
  draw(pen, t) {
    const { ink, accent, bg } = pen.palette
    const p = t % 11
    const out = 1 - step(p, 10.3, 11)
    const locked = step(p, 1.8, 2.3)
    const swap = step(p, 6, 7.6)
    const done = step(p, 7.8, 8.3)
    const sides = [130, 470]
    sides.forEach((x, i) => {
      pen.box(x - 100, 110, 200, 250, 10, { fill: '#ffffff', stroke: ink, alpha: .9 })
      pen.circle(x - 70, 142, 13, { fill: i ? accent : ink, alpha: .85 })
      pen.box(x - 48, 137, 84, 9, 4, { fill: ink, alpha: .2 })
      pen.box(x - 80, 172, 160, 116, 6, { fill: accent, alpha: .08 })
      pen.text('Code', x - 80, 322, { size: 15, alpha: .7 })
      for (let c = 0; c < 4; c++) {
        const typed = p > 3.2 + i * 1.2 + c * .22
        pen.box(x - 28 + c * 28, 309, 23, 26, 4, { fill: typed ? accent : bg, stroke: ink, alpha: (typed ? out : .5) })
        if (typed) pen.circle(x - 16.5 + c * 28, 322, 3.5, { fill: '#ffffff', alpha: out })
      }
    })
    pen.path([[234, 230], [366, 230]], { stroke: accent, line: 2, dash: [5, 6], alpha: step(p, .3, 1) * out })
    // Each item follows its own arc, so the two never overlap.
    const item = (i: number) => {
      const x = mix(sides[i], sides[1 - i], swap)
      const y = 230 + Math.sin(swap * Math.PI) * (i ? 130 : -130)
      return [x, y] as const
    }
    const [ax, ay] = item(0)
    pen.box(ax - 30, ay - 38, 60, 76, 4, { fill: ink, alpha: out })
    pen.box(ax - 20, ay - 26, 40, 5, 2, { fill: bg, alpha: .8 * out })
    pen.box(ax - 20, ay - 15, 26, 5, 2, { fill: bg, alpha: .5 * out })
    const [bx, by] = item(1)
    pen.circle(bx, by, 37, { fill: accent, alpha: out })
    pen.circle(bx, by, 12, { fill: bg, alpha: out })
    const lock = locked * (1 - swap) * out
    pen.box(278, 222, 44, 34, 5, { fill: ink, alpha: lock })
    pen.path([[288, 222], [288, 206], [312, 206], [312, 222]], { stroke: ink, line: 5, alpha: lock })
    pen.circle(300, 238, 4, { fill: bg, alpha: lock })
    const status = p < 1.8 ? 'Offer sent' : p < 3.2 ? 'Both items reserved' : p < 6 ? 'Waiting for both codes' : p < 7.8 ? 'Exchanging' : 'Exchange complete'
    pen.box(170, 420, 260, 48, 24, { fill: done ? accent : '#ffffff', stroke: accent, alpha: out })
    pen.text(status, 300, 445, { size: 17, align: 'center', fill: done ? '#ffffff' : ink, alpha: out })
  },
}

/** A plan document is read, and its treatments are laid out as three schedules. */
const benefitpilot: Scene = {
  width: 600, height: 560, still: 6.4,
  draw(pen, t) {
    const { ink, accent, bg } = pen.palette
    const p = t % 11
    const out = 1 - step(p, 10.3, 11)
    const scan = step(p, .3, 2.8)
    pen.box(190, 16, 220, 196, 6, { fill: ink, alpha: .06 })
    pen.box(190, 16, 220, 196, 6, { stroke: ink, alpha: .5 })
    const found = [2, 5, 8]
    for (let i = 0; i < 10; i++) {
      const y = 36 + i * 17
      const hit = found.includes(i) && scan * 176 > y - 24
      pen.box(210, y, hit ? 150 : 120 + ((i * 37) % 60), 7, 3, { fill: hit ? accent : ink, alpha: hit ? out : .22 })
    }
    if (p < 3) pen.path([[180, 24 + scan * 180], [420, 24 + scan * 180]], { stroke: accent, line: 2.5, alpha: 1 - step(p, 2.7, 3) })
    const lanes = [
      { name: 'Budget', at: [0, 170, 340] },
      { name: 'Balanced', at: [0, 125, 250] },
      { name: 'Fastest', at: [0, 82, 164] },
    ]
    lanes.forEach(({ name, at }, lane) => {
      const y = 290 + lane * 88
      pen.text(name, 12, y + 17, { size: 17, alpha: .9 })
      pen.path([[130, y + 42], [590, y + 42]], { stroke: ink, alpha: .25 })
      at.forEach((x, i) => {
        const q = step(p, 3 + lane * .5 + i * .3, 4.1 + lane * .5 + i * .3)
        const fromY = 39 + found[i] * 17
        pen.box(mix(285, 134 + x, q), mix(fromY, y, q), 74, mix(7, 34, q), 5, { fill: accent, alpha: (q > 0 ? .55 + i * .2 : 0) * out })
        pen.text(String(i + 1), mix(320, 171 + x, q), y + 18, { size: 16, align: 'center', fill: bg, alpha: step(q, .9, 1) * out })
      })
    })
    pen.text('time', 590, 546, { size: 14, align: 'right', alpha: .6 })
  },
}

/** Every refresh retires the old token and issues a new one. */
const auth: Scene = {
  width: 600, height: 560, still: 14.6,
  draw(pen, t) {
    const { ink, accent, bg } = pen.palette
    const turn = 4.5
    const n = Math.floor(t / turn)
    const p = t % turn
    pen.box(20, 60, 150, 90, 8, { stroke: ink, alpha: .6 })
    pen.text('Client', 95, 105, { size: 18, align: 'center' })
    pen.box(400, 60, 180, 90, 8, { fill: accent, alpha: .14 })
    pen.box(400, 60, 180, 90, 8, { stroke: accent })
    pen.text('Auth API', 490, 105, { size: 18, align: 'center' })
    pen.path([[178, 90], [392, 90]], { stroke: ink, alpha: .3, dash: [3, 6] })
    pen.path([[178, 122], [392, 122]], { stroke: ink, alpha: .3, dash: [3, 6] })
    const send = step(p, .2, 1.4)
    if (p < 1.5) pen.box(mix(182, 340, send), 81, 48, 18, 9, { fill: bg, stroke: ink, line: 2 })
    const back = step(p, 2.4, 3.6)
    if (p > 2.3 && p < 3.8) pen.box(mix(340, 182, back), 113, 48, 18, 9, { fill: accent })
    pen.text('refresh', 285, 66, { size: 15, align: 'center', alpha: .75 })
    pen.text('new pair', 285, 146, { size: 15, align: 'center', alpha: .75 })
    pen.path([[490, 156], [490, 226]], { stroke: accent, alpha: .3 + .7 * step(p, 1.4, 1.8) * (1 - step(p, 2.3, 2.7)), line: 2 })
    pen.box(120, 230, 460, 310, 8, { stroke: ink, alpha: .35 })
    pen.text('Sessions', 144, 258, { size: 16, alpha: .8 })
    const issued = step(p, 1.6, 2.3)
    pen.ctx.save()
    pen.ctx.beginPath(); pen.ctx.rect(121, 278, 458, 260); pen.ctx.clip()
    for (let row = -1; row < 5; row++) {
      const y = 292 + (row + issued) * 50
      const current = row === -1 || (row === 0 && issued < .5)
      const alpha = row === -1 ? issued : 1 - Math.max(0, row - 2) * .3
      pen.box(144, y, 412, 38, 5, { fill: current ? accent : ink, alpha: alpha * (current ? .9 : .07) })
      pen.text(`refresh token ${n + 5 - row}`, 162, y + 20, { size: 16, fill: current ? bg : ink, alpha: alpha * (current ? 1 : .6) })
      pen.text(current ? 'active' : 'revoked', 538, y + 20, { size: 15, align: 'right', fill: current ? bg : ink, alpha: alpha * (current ? 1 : .6) })
      if (!current) pen.path([[160, y + 20], [162 + `refresh token ${n + 5 - row}`.length * 9.6, y + 20]], { stroke: ink, alpha: alpha * .6 })
    }
    pen.ctx.restore()
  },
}

const random = (seed: number) => {
  const x = Math.sin(seed * 127.1) * 43758.5453
  return x - Math.floor(x)
}
const centers = [[150, 150], [440, 190], [270, 430]]
const samples = Array.from({ length: 66 }, (_, i) => {
  const [cx, cy] = centers[i % 3]
  const angle = random(i + 1) * Math.PI * 2
  const radius = Math.sqrt(random(i + 101)) * 115
  return { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius, group: i % 3 }
})

/** A real nearest-neighbor search: the moving point always links to its five closest samples. */
export const neighbors: Scene = {
  width: 600, height: 560, still: 3,
  draw(pen, t) {
    const { ink, accent } = pen.palette
    const x = 295 + Math.sin(t * .33) * 190
    const y = 270 + Math.sin(t * .47 + 1) * 185
    const nearest = samples.toSorted((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y)).slice(0, 5)
    for (const s of samples) {
      const near = nearest.includes(s)
      const style = near ? { fill: accent } : { stroke: ink, alpha: .5 }
      if (s.group === 0) pen.circle(s.x, s.y, near ? 7 : 5, style)
      else if (s.group === 1) pen.box(s.x - 5, s.y - 5, near ? 13 : 10, near ? 13 : 10, 1, style)
      else pen.path([[s.x, s.y - 7], [s.x + 7, s.y + 5], [s.x - 7, s.y + 5]], style, true)
    }
    for (const s of nearest) pen.path([[x, y], [s.x, s.y]], { stroke: accent, line: 2, alpha: .8 })
    const reach = Math.hypot(nearest[4].x - x, nearest[4].y - y) + 12
    pen.circle(x, y, reach, { stroke: accent, alpha: .35, dash: [4, 6] })
    pen.circle(x, y, 10, { fill: ink })
    pen.text('5 nearest neighbors', x, y - reach - 14, { size: 15, align: 'center', fill: accent })
  },
}

const worlds = [
  { name: 'PriceLens', x: 112, y: 96, color: '#7aa7ff' },
  { name: 'PortPower AI', x: 484, y: 76, color: '#4fd6c4' },
  { name: 'TradeIt', x: 540, y: 330, color: '#ff8db8' },
  { name: 'BenefitPilot', x: 408, y: 506, color: '#ff9d66' },
  { name: 'Secure Auth API', x: 104, y: 462, color: '#b49cff' },
]

/** The portrait sits at the center of this scene, with one node for each project. */
export const constellation: Scene = {
  width: 600, height: 560, still: 2.4,
  draw(pen, t) {
    const { ink } = pen.palette
    const at = worlds.map((w, i) => ({ ...w, x: w.x + Math.sin(t * .5 + i * 2) * 7, y: w.y + Math.cos(t * .43 + i * 1.3) * 7 }))
    at.forEach((w, i) => {
      const next = at[(i + 1) % at.length]
      pen.path([[w.x, w.y], [next.x, next.y]], { stroke: ink, alpha: .13, dash: [2, 7] })
      pen.path([[300, 280], [w.x, w.y]], { stroke: w.color, alpha: .4 })
      const p = (t * .32 + i * .2) % 1
      pen.circle(mix(300, w.x, p), mix(280, w.y, p), 3.5, { fill: w.color, alpha: 1 - step(p, .85, 1) })
      pen.circle(w.x, w.y, 13 + Math.sin(t * 1.6 + i) * 2, { stroke: w.color, alpha: .5 })
      pen.circle(w.x, w.y, 7, { fill: w.color })
      pen.text(w.name, w.x, w.y + 32, { size: 16, align: 'center', alpha: .9 })
    })
  },
}

export const scenes: Record<Chapter['id'], Scene> = { pricelens, portpower, tradeit, benefitpilot, auth }
