'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import AnimatedContent from '@/components/ui/effects/animated-content'

interface CtaButtonProps {
  label?: string
  href?: string
  className?: string
  variant?: 'solid' | 'ghost'
  invert?: boolean
}

export default function CtaButton({
  label = 'Reserve',
  href = '#',
  className = '',
  variant = 'solid',
  invert = false,
}: Partial<CtaButtonProps>) {
  return (
    <AnimatedContent distance={10} direction="vertical" reverse={false} duration={0.5}>
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
        <Link
          href={href}
          className={cn(
            'inline-flex items-center rounded-lg px-6 py-3 text-sm font-medium tracking-wide transition focus:outline-none focus:ring-2 focus:ring-[#DDA15E]',
            invert
              ? 'bg-[#09090b] text-[#DDA15E]'
              : variant === 'ghost'
              ? 'border border-[#DDA15E]/50 text-[#DDA15E]'
              : 'bg-[#DDA15E] text-[#09090b]',
            className
          )}
        >
          {label}
        </Link>
      </motion.div>
    </AnimatedContent>
  )
}
