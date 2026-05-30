import { motion } from 'framer-motion'
import { ArrowDownRight, Copy, Mail } from 'lucide-react'
import { GlowButton, GlowLink } from '../ui/GlowButton'

type HeroSectionProps = {
  headline: string
  subheadline: string
  ctaPrimary: string
  ctaSecondary: string
  contactEmail?: string
}

export function HeroSection({
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  contactEmail,
}: HeroSectionProps) {
  const copyEmail = async () => {
    const email = contactEmail?.trim()
    if (!email) return
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      /* ignore */
    }
  }

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pb-14 sm:pt-20"
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 1 }}
        className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-white/45 sm:text-xs"
      >
        Senior engineer · Portfolio
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
      >
        {headline}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="mt-5 max-w-2xl text-pretty text-base leading-relaxed tracking-wide text-[#a3a3a3] sm:text-lg"
        style={{ letterSpacing: '0.02em' }}
      >
        {subheadline}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 1.2 }}
        className="mt-10 flex flex-wrap items-center gap-3"
      >
        <GlowLink variant="primary" href="#projects">
          {ctaPrimary}
          <ArrowDownRight className="h-4 w-4" aria-hidden />
        </GlowLink>
        <GlowButton variant="ghost" onClick={copyEmail} disabled={!contactEmail}>
          <Mail className="h-4 w-4 opacity-80" aria-hidden />
          {ctaSecondary}
          <Copy className="h-3.5 w-3.5 opacity-60" aria-hidden />
        </GlowButton>
      </motion.div>
    </section>
  )
}
