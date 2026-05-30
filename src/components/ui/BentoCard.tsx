import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { ReactNode } from 'react'
import { useCallback, useRef } from 'react'

type BentoCardProps = {
  children: ReactNode
  className?: string
  glow?: boolean
  delay?: number
}

export function BentoCard({
  children,
  className = '',
  glow = true,
  delay = 0,
}: BentoCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 320, damping: 30, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 320, damping: 30, mass: 0.4 })

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      x.set((e.clientX - cx) * 0.1)
      y.set((e.clientY - cy) * 0.1)
    },
    [x, y],
  )

  const onLeave = useCallback(() => {
    x.set(0)
    y.set(0)
  }, [x, y])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.015 }}
      className={`group relative isolate h-full min-h-0 ${className}`}
    >
      {glow ? (
        <div
          className="pointer-events-none absolute -inset-[2px] overflow-hidden rounded-2xl opacity-[0.26] transition-opacity duration-500 group-hover:opacity-100 motion-reduce:opacity-0 motion-reduce:group-hover:opacity-100"
          aria-hidden
        >
          <div
            className="animate-border-glow-spin absolute left-1/2 top-1/2 h-[220%] w-[220%] -translate-x-1/2 -translate-y-1/2 opacity-90"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0%, rgba(0,112,243,0.55) 12%, rgba(255,255,255,0.18) 28%, transparent 40%, transparent 55%, rgba(0,140,255,0.45) 68%, rgba(255,255,255,0.12) 82%, transparent 100%)',
            }}
          />
          <div
            className="animate-border-glow absolute inset-0 rounded-2xl"
            style={{
              background:
                'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,112,243,0.35), transparent 72%)',
            }}
          />
          <div
            className="animate-border-glow-sheen pointer-events-none absolute inset-0 rounded-2xl"
            style={{
              background:
                'linear-gradient(125deg, transparent 30%, rgba(255,255,255,0.14) 48%, transparent 62%)',
            }}
          />
        </div>
      ) : null}
      <div className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[rgba(10,10,10,0.55)] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset] backdrop-blur-md sm:p-6">
        {children}
      </div>
    </motion.div>
  )
}
