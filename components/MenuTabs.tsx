'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedContent from '@/components/ui/effects/animated-content'
import MenuItemCard from '@/components/MenuItemCard'

interface MenuItem {
  name: string
  description: string
  price: string
  dietary: string[]
  imageSrc: string
}

interface MenuTabsProps {
  categories?: Record<string, MenuItem[]>
}

export default function MenuTabs({
  categories = {
    Antipasti: [
      {
        name: 'Burrata al Tartufo',
        description: 'Creamy burrata, black truffle honey, grilled sourdough.',
        price: '$21',
        dietary: ['Vegetarian'],
        imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577058/site-images/restaurant/12008103.jpg',
      },
    ],
    Pasta: [
      {
        name: 'Tagliatelle al Ragù',
        description: 'Slow-braised veal ragù, parmigiano, rosemary pangrattato.',
        price: '$29',
        dietary: [],
        imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577090/site-images/restaurant/11368919.jpg',
      },
    ],
    Secondi: [
      {
        name: 'Branzino Arrosto',
        description: 'Roasted Mediterranean sea bass, olive tapenade, fennel salad.',
        price: '$38',
        dietary: ['Gluten Free'],
        imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577084/site-images/restaurant/10918168.jpg',
      },
    ],
  },
}: Partial<MenuTabsProps>) {
  const tabs = Object.keys(categories)
  const [active, setActive] = useState(tabs[0] || '')

  return (
    <AnimatedContent distance={40} direction="vertical" reverse={false} duration={0.8}>
      <section id="menu" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="font-serif text-4xl text-[#fafafa] md:text-5xl">Signature Menu</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className="relative rounded-lg px-5 py-2 text-sm uppercase tracking-wider text-[#fafafa]/90"
              >
                {tab}
                {active === tab && (
                  <motion.span layoutId="menu-indicator" className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#DDA15E]" />
                )}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(categories[active] || []).map((item) => (
              <MenuItemCard key={item.name} {...item} />
            ))}
          </div>
        </div>
      </section>
    </AnimatedContent>
  )
}
