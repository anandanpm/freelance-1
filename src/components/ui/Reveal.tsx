import type { ReactNode } from 'react'
import { motion, type Variants } from 'framer-motion'
import { fadeUp } from '@/lib/motion'

export default function Reveal({
  children,
  variants = fadeUp,
  className = '',
  delay = 0,
  once = true,
  amount = 0.25,
}: {
  children: ReactNode
  variants?: Variants
  className?: string
  delay?: number
  once?: boolean
  amount?: number
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
