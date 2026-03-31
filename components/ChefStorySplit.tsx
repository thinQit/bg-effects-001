'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import AnimatedContent from '@/components/ui/effects/animated-content'

interface ChefStorySplitProps {
  chefName?: string
  bio?: string
  imageSrc?: string
}

export default function ChefStorySplit({
  chefName = 'Chef Marco Bellini',
  bio = 'Raised in Modena and refined in Michelin kitchens across Florence, Chef Marco curates seasonal Italian menus with modern restraint and soulful tradition.',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577370/site-images/team-people/1181405.jpg',
}: Partial<ChefStorySplitProps>) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 900], [0, 70])

  return (
    <AnimatedContent distance={40} direction="vertical" reverse={false} duration={0.8}>
      <section id="chef" className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2 md:px-6">
          <motion.div style={{ y }} className="relative h-[460px] overflow-hidden rounded-xl border border-[#DDA15E]/25">
            <Image src={imageSrc} alt={chefName} fill className="object-cover" unoptimized />
          </motion.div>
          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-4xl text-[#fafafa] md:text-5xl">From Our Chef</h2>
            <h3 className="mt-4 font-serif text-2xl text-[#DDA15E]">{chefName}</h3>
            <p className="mt-5 text-[#fafafa]/80">{bio}</p>
          </div>
        </div>
      </section>
    </AnimatedContent>
  )
}
