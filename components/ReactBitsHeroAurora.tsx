'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import AuroraBackground from '@/components/ui/backgrounds/aurora-background'
import AnimatedContent from '@/components/ui/effects/animated-content'
import CtaButton from '@/components/CtaButton'
import GrainOverlay from '@/components/GrainOverlay'

interface ReactBitsHeroAuroraProps {
  title?: string
  subtitle?: string
  imageSrc?: string
}

export default function ReactBitsHeroAurora({
  title = 'An Italian Night to Remember',
  subtitle = 'Handmade pasta, wood-fired aromas, and candlelit elegance in the heart of the city.',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577098/site-images/restaurant/11490352.jpg',
}: Partial<ReactBitsHeroAuroraProps>) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 120])

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-[#09090b]">
      <AuroraBackground className="absolute inset-0 opacity-70" />
      <GrainOverlay />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(221,161,94,0.25),transparent_45%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-[#09090b]" />

      <motion.div style={{ y }} className="absolute inset-0">
        <Image src={imageSrc} alt="Osteria Notte dining" fill className="object-cover opacity-30" unoptimized />
      </motion.div>

      <AnimatedContent distance={60} direction="vertical" reverse={false} duration={1}>
        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-start justify-center px-4 md:px-6">
          <h1 className="max-w-4xl font-serif text-5xl leading-tight text-[#fafafa] md:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-base text-[#fafafa]/85 md:text-lg">{subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CtaButton label="Reserve Your Table" href="#reservation" />
            <CtaButton label="Explore Menu" href="#menu" variant="ghost" />
          </div>
        </div>
      </AnimatedContent>
    </section>
  )
}
