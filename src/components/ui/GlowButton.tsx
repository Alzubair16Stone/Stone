import type { HTMLMotionProps } from 'framer-motion'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const baseStyles =
  'relative inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold tracking-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0070f3]'

const variantStyles: Record<'primary' | 'ghost', string> = {
  primary:
    'border border-[rgba(255,255,255,0.12)] bg-white text-[#050505] shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset] hover:bg-white/95',
  ghost:
    'border border-[rgba(255,255,255,0.12)] bg-white/[0.04] text-white backdrop-blur-sm hover:bg-white/[0.08]',
}

type GlowLinkProps = {
  variant?: 'primary' | 'ghost'
  children: ReactNode
  className?: string
} & Omit<HTMLMotionProps<'a'>, 'children'>

export function GlowLink({
  variant = 'primary',
  className = '',
  children,
  ...motionProps
}: GlowLinkProps) {
  return (
    <motion.a
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`${baseStyles} ${variantStyles[variant]} ${className} no-underline`}
      {...motionProps}
    >
      {children}
    </motion.a>
  )
}

type GlowButtonProps = {
  variant?: 'primary' | 'ghost'
  children: ReactNode
  className?: string
} & Omit<HTMLMotionProps<'button'>, 'children'>

export function GlowButton({
  variant = 'primary',
  className = '',
  children,
  ...motionProps
}: GlowButtonProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...motionProps}
    >
      {children}
    </motion.button>
  )
}
