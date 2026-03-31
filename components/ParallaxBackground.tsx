'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import AnimatedContent from '@/components/ui/effects/animated-content'
import { cn } from '@/lib/utils'

interface ParallaxBackgroundProps {
  imageSrc?: string
  className?: string
  intensity?: number
}

export default function ParallaxBackground({
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577064/site-images/restaurant/11236818.jpg',
  className = '',
  intensity = 120,
}: Partial<ParallaxBackgroundProps>) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 1000], [0, intensity])

  return (
    <AnimatedContent distance={20} direction="vertical" reverse={false} duration={0.6}>
      <motion.div style={{ y }} className={cn('absolute inset-0 -z-10', className)}>
        <Image src={imageSrc} alt="Parallax background" fill className="object-cover opacity-25" unoptimized />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(221,161,94,0.25),transparent_45%)]" />
      </motion.div>
    </AnimatedContent>
  )
}
