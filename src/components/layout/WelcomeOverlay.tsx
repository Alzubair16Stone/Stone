import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import { useEffect } from 'react'
import { GlowButton } from '../ui/GlowButton'

export type WelcomeCopy = {
  greeting: string
  title: string
  subtitle: string
  cta: string
}

type WelcomeOverlayProps = {
  copy: WelcomeCopy
  open: boolean
  onClose: () => void
  onExitComplete?: () => void
}

export function WelcomeOverlay({ copy, open, onClose, onExitComplete }: WelcomeOverlayProps) {
  useEffect(() => {
    if (!open) return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prev
    }
  }, [open])

  const handleEnter = () => {
    onClose()
  }

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {open ? (
        <motion.div
          key="welcome"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-title"
          aria-describedby="welcome-desc"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030303]/92 px-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.98, transition: { duration: 0.4 } }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[rgba(8,8,8,0.75)] p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset] sm:p-10"
          >
            <div className="mb-6 flex justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[rgba(255,255,255,0.1)] bg-white/[0.05]">
                <Sparkles className="h-7 w-7 text-[#0070f3]" aria-hidden />
              </span>
            </div>
            <p className="text-center font-mono text-[11px] font-medium uppercase tracking-[0.35em] text-white/45">
              {copy.greeting}
            </p>
            <h1
              id="welcome-title"
              className="mt-3 text-center text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {copy.title}
            </h1>
            <p
              id="welcome-desc"
              className="mt-4 text-center text-sm leading-relaxed text-[#a3a3a3] sm:text-base"
            >
              {copy.subtitle}
            </p>
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <GlowButton variant="primary" onClick={handleEnter}>
                {copy.cta}
                <ArrowDown className="h-4 w-4" aria-hidden />
              </GlowButton>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="mt-8 text-center font-mono text-[10px] text-white/35"
            >
              Scroll is unlocked after you continue
            </motion.p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
