'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface AnimatedContentProps {
  children: ReactNode
  distance?: number
  direction?: 'vertical' | 'horizontal'
  reverse?: boolean
  duration?: number
  className?: string
}

export default function AnimatedContent({
  children,
  distance = 20,
  direction = 'vertical',
  reverse = false,
  duration = 0.6,
  className = '',
}: AnimatedContentProps) {
  const offset = reverse ? distance : -distance
  const initial = direction === 'horizontal' ? { x: offset, opacity: 0 } : { y: offset, opacity: 0 }
  const animate = direction === 'horizontal' ? { x: 0, opacity: 1 } : { y: 0, opacity: 1 }

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      transition={{ duration }}
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export { AnimatedContent }
