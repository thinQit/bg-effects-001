'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import AnimatedContent from '@/components/ui/effects/animated-content'
import TiltedCard from '@/components/ui/effects/tilted-card'

interface MenuItemCardProps {
  name?: string
  description?: string
  price?: string
  dietary?: string[]
  imageSrc?: string
}

export default function MenuItemCard({
  name = 'Dish Name',
  description = 'Elegant Italian preparation.',
  price = '$0',
  dietary = [],
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577101/site-images/restaurant/11669573.jpg',
}: Partial<MenuItemCardProps>) {
  return (
    <AnimatedContent distance={24} direction="vertical" reverse={false} duration={0.7}>
      <TiltedCard className="h-full">
        <Card className="group overflow-hidden rounded-xl border-[#DDA15E]/20 bg-[#111114]/90">
          <div className="relative h-52 overflow-hidden">
            <Image src={imageSrc} alt={name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" unoptimized />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          <div className="p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-serif text-2xl text-[#fafafa]">{name}</h3>
              <span className="text-[#DDA15E]">{price}</span>
            </div>
            <p className="mt-3 text-sm text-[#fafafa]/75">{description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {dietary.map((d) => (
                <span key={d} className="rounded-full border border-[#DDA15E]/40 px-2 py-1 text-xs text-[#DDA15E]">
                  {d}
                </span>
              ))}
            </div>
            <motion.div initial={{ width: 0 }} whileHover={{ width: '100%' }} className="mt-4 h-[2px] bg-[#DDA15E]" />
          </div>
        </Card>
      </TiltedCard>
    </AnimatedContent>
  )
}
