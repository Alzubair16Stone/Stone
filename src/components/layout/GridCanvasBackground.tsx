import { useEffect, useRef } from 'react'

const BASE = { r: 5, g: 5, b: 5 }
const ACCENT = { r: 0, g: 80, b: 180 }

export function GridCanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const startRef = useRef(performance.now())
  const pointerRef = useRef({ x: 0.5, y: 0.5 })
  const pointerTargetRef = useRef({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduced = mq.matches

    let raf = 0
    let w = 0
    let h = 0
    let dpr = 1

    const onPointer = (e: MouseEvent) => {
      pointerTargetRef.current = {
        x: e.clientX / Math.max(w, 1),
        y: e.clientY / Math.max(h, 1),
      }
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio ?? 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const grid = 56
    const flowX = 24
    const flowY = 11

    const mod = (v: number, m: number) => ((v % m) + m) % m

    const draw = (now: number) => {
      const t = (now - startRef.current) * 0.001

      const pr = pointerRef.current
      const pt = pointerTargetRef.current
      pr.x += (pt.x - pr.x) * 0.06
      pr.y += (pt.y - pr.y) * 0.06

      const phase = reduced ? 0 : t
      const br = BASE.r + Math.sin(phase * 0.22) * 1.8 + Math.sin(phase * 0.07) * 0.6
      const bg = BASE.g + Math.sin(phase * 0.18) * 1.2 + Math.cos(phase * 0.11) * 0.4
      const bb =
        BASE.b +
        Math.sin(phase * 0.31) * 3.2 +
        Math.sin(phase * 0.13) * 1.1 +
        (Math.sin(phase * 0.09) * 0.5 + 0.5) * 0.8

      const ar = ACCENT.r + Math.sin(phase * 0.15) * 4
      const ag = ACCENT.g + Math.sin(phase * 0.19) * 10
      const ab = ACCENT.b + Math.cos(phase * 0.17) * 14

      const mix = 0.045 + Math.sin(phase * 0.12) * 0.012
      const r = br * (1 - mix) + (br + ar) * mix
      const g = bg * (1 - mix) + (bg + ag) * mix
      const b = bb * (1 - mix) + (bb + ab) * mix

      ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`
      ctx.fillRect(0, 0, w, h)

      const parallaxX = reduced ? 0 : (pr.x - 0.5) * 36
      const parallaxY = reduced ? 0 : (pr.y - 0.5) * 28

      const driftX = reduced ? 0 : Math.sin(phase * 0.11) * 18 + parallaxX
      const driftY = reduced ? 0 : Math.cos(phase * 0.09) * 14 + parallaxY

      const scrollX = reduced ? 0 : (phase * flowX) % grid
      const scrollY = reduced ? 0 : (phase * flowY) % grid

      const startX = mod(scrollX + driftX, grid)
      const startY = mod(scrollY + driftY, grid)

      const wave = Math.sin(phase * 0.5) * 0.012 + 0.035

      ctx.lineWidth = 1
      ctx.strokeStyle = `rgba(255,255,255,${wave.toFixed(3)})`
      ctx.beginPath()
      for (let x = startX; x <= w + grid; x += grid) {
        ctx.moveTo(x + 0.5, 0)
        ctx.lineTo(x + 0.5, h)
      }
      for (let y = startY; y <= h + grid; y += grid) {
        ctx.moveTo(0, y + 0.5)
        ctx.lineTo(w, y + 0.5)
      }
      ctx.stroke()

      if (!reduced) {
        const s2x = mod(grid * 0.5 - scrollX * 0.65 + driftX * 0.4, grid)
        const s2y = mod(grid * 0.5 - scrollY * 0.55 + driftY * 0.35, grid)
        ctx.strokeStyle = 'rgba(0, 140, 255, 0.022)'
        ctx.beginPath()
        for (let x = s2x; x <= w + grid; x += grid) {
          ctx.moveTo(x + 0.5, 0)
          ctx.lineTo(x + 0.5, h)
        }
        for (let y = s2y; y <= h + grid; y += grid) {
          ctx.moveTo(0, y + 0.5)
          ctx.lineTo(w, y + 0.5)
        }
        ctx.stroke()
      }

      const cols = Math.ceil(w / grid) + 3
      const rows = Math.ceil(h / grid) + 3
      for (let iy = 0; iy < rows; iy++) {
        for (let ix = 0; ix < cols; ix++) {
          const baseX = startX + ix * grid - grid
          const baseY = startY + iy * grid - grid
          if (baseX < -grid * 2 || baseY < -grid * 2 || baseX > w + grid * 2 || baseY > h + grid * 2) {
            continue
          }

          const bobX = reduced ? 0 : Math.sin(phase * 1.1 + ix * 0.19 + iy * 0.07) * 4.2
          const bobY = reduced ? 0 : Math.cos(phase * 0.95 + iy * 0.21 + ix * 0.08) * 3.6
          const pxn = reduced ? 0 : (pr.x - 0.5) * 5 * Math.sin(ix * 0.4 + iy * 0.3)
          const pyn = reduced ? 0 : (pr.y - 0.5) * 5 * Math.cos(iy * 0.4 + ix * 0.3)

          const cx = baseX + bobX + pxn
          const cy = baseY + bobY + pyn

          const pulse =
            0.35 +
            0.45 *
              Math.sin(
                phase * 1.65 +
                  ix * 0.41 +
                  iy * 0.37 +
                  Math.sin(ix * 0.2 + phase * 0.35) * 0.5,
              )
          const alpha = reduced ? 0.22 : 0.08 + pulse * 0.42
          const radius = reduced ? 1.1 : 1 + pulse * 1.45

          ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.arc(cx, cy, radius, 0, Math.PI * 2)
          ctx.fill()

          const ax = 0.12 + pulse * 0.22
          ctx.fillStyle = `rgba(0, 160, 255, ${ax.toFixed(3)})`
          ctx.beginPath()
          ctx.arc(cx, cy, radius * 0.42, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const loop = (now: number) => {
      draw(now)
      if (!reduced) {
        raf = requestAnimationFrame(loop)
      }
    }

    const onMq = () => {
      reduced = mq.matches
      cancelAnimationFrame(raf)
      if (reduced) {
        draw(performance.now())
      } else {
        raf = requestAnimationFrame(loop)
      }
    }

    resize()
    window.addEventListener('mousemove', onPointer, { passive: true })
    mq.addEventListener('change', onMq)

    if (reduced) {
      draw(performance.now())
    } else {
      raf = requestAnimationFrame(loop)
    }

    const onResize = () => {
      resize()
      draw(performance.now())
      if (!reduced) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(loop)
      }
    }

    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('mousemove', onPointer)
      mq.removeEventListener('change', onMq)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-20 h-full w-full"
      aria-hidden
    />
  )
}
