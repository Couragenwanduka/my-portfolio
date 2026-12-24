'use client'

import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; bx: number; by: number; col: number; r: number; glow: number }
type Edge = { a: number; b: number }
type Packet = { e: number; t: number; speed: number }

// A living system diagram: client → edge → API → data. Packets flow through it,
// the cursor wakes nodes up. Static frame when reduced motion is on.
const NetworkCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let nodes: Node[] = []
    let edges: Edge[] = []
    let packets: Packet[] = []
    let raf = 0
    const mouse = { x: -9999, y: -9999 }

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const cols = w < 700 ? 4 : 6
      const perCol = w < 700 ? [4, 3, 4, 3] : [6, 4, 5, 3, 5, 4]
      nodes = []
      const colIdx: number[][] = []
      for (let c = 0; c < cols; c++) {
        colIdx[c] = []
        const n = perCol[c]
        for (let i = 0; i < n; i++) {
          const bx = w * (0.08 + (0.84 * c) / (cols - 1)) + (Math.random() - 0.5) * 40
          const by = h * (0.14 + (0.72 * (i + 0.5)) / n) + (Math.random() - 0.5) * 50
          colIdx[c].push(nodes.length)
          nodes.push({ x: bx, y: by, bx, by, col: c, r: 1.4 + Math.random() * 1.6, glow: 0 })
        }
      }
      edges = []
      for (let c = 0; c < cols - 1; c++) {
        for (const a of colIdx[c]) {
          const targets = [...colIdx[c + 1]].sort(() => Math.random() - 0.5).slice(0, 2)
          for (const b of targets) edges.push({ a, b })
        }
      }
      packets = Array.from({ length: Math.round(edges.length * 0.35) }, () => ({
        e: Math.floor(Math.random() * edges.length),
        t: Math.random(),
        speed: 0.004 + Math.random() * 0.006,
      }))
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h)

      for (const n of nodes) {
        if (!reduce) {
          n.x = n.bx + Math.sin(time * 0.0004 + n.by) * 4
          n.y = n.by + Math.cos(time * 0.0005 + n.bx) * 4
        }
        const d = Math.hypot(n.x - mouse.x, n.y - mouse.y)
        const target = d < 160 ? 1 - d / 160 : 0
        n.glow += (target - n.glow) * 0.08
      }

      for (const e of edges) {
        const a = nodes[e.a]
        const b = nodes[e.b]
        const g = Math.max(a.glow, b.glow)
        ctx.strokeStyle = `rgba(${g > 0.05 ? '61,255,168' : '255,255,255'},${0.05 + g * 0.35})`
        ctx.lineWidth = 1
        ctx.beginPath()
        const mx = (a.x + b.x) / 2
        ctx.moveTo(a.x, a.y)
        ctx.bezierCurveTo(mx, a.y, mx, b.y, b.x, b.y)
        ctx.stroke()
      }

      for (const p of packets) {
        const e = edges[p.e]
        const a = nodes[e.a]
        const b = nodes[e.b]
        const t = p.t
        const mx = (a.x + b.x) / 2
        // cubic bezier point
        const u = 1 - t
        const x = u * u * u * a.x + 3 * u * u * t * mx + 3 * u * t * t * mx + t * t * t * b.x
        const y = u * u * u * a.y + 3 * u * u * t * a.y + 3 * u * t * t * b.y + t * t * t * b.y
        const grad = ctx.createRadialGradient(x, y, 0, x, y, 10)
        grad.addColorStop(0, 'rgba(61,255,168,0.9)')
        grad.addColorStop(1, 'rgba(61,255,168,0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(x, y, 10, 0, Math.PI * 2)
        ctx.fill()
        if (!reduce) {
          p.t += p.speed
          if (p.t >= 1) {
            // hop to an edge starting where this one ended, or restart
            const next = edges
              .map((ed, i) => ({ ed, i }))
              .filter(({ ed }) => ed.a === e.b)
            if (next.length) p.e = next[Math.floor(Math.random() * next.length)].i
            else p.e = Math.floor(Math.random() * edges.length)
            p.t = 0
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = `rgba(${n.glow > 0.05 ? '61,255,168' : '236,238,242'},${0.35 + n.glow * 0.65})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r + n.glow * 2.5, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      if (reduce) draw(0)
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    build()
    raf = requestAnimationFrame(draw)
    const ro = new ResizeObserver(() => {
      build()
      if (reduce) draw(0)
    })
    ro.observe(canvas)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />
}

export default NetworkCanvas
