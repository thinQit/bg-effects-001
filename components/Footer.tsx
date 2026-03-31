'use client'

import Link from 'next/link'
import AnimatedContent from '@/components/ui/effects/animated-content'
import GrainOverlay from '@/components/GrainOverlay'
import CtaButton from '@/components/CtaButton'

interface FooterProps {
  restaurantName?: string
}

export default function Footer({ restaurantName = 'Osteria Notte' }: Partial<FooterProps>) {
  return (
    <AnimatedContent distance={40} direction="vertical" reverse={false} duration={0.8}>
      <footer className="relative overflow-hidden bg-[#09090b] text-[#fafafa]">
        <GrainOverlay opacity={0.08} />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-3 md:px-6">
          <div>
            <h3 className="font-serif text-2xl text-[#DDA15E]">{restaurantName}</h3>
            <p className="mt-4 text-sm text-[#fafafa]/80">
              245 Via della Luna, Arts District, New York, NY 10013
            </p>
            <p className="mt-2 text-sm text-[#fafafa]/80">+1 (212) 555-0146</p>
          </div>

          <div>
            <h4 className="font-serif text-xl">Hours</h4>
            <ul className="mt-4 space-y-2 text-sm text-[#fafafa]/80">
              <li>Mon - Thu: 5:00 PM - 10:00 PM</li>
              <li>Fri - Sat: 5:00 PM - 11:30 PM</li>
              <li>Sunday: 4:30 PM - 9:30 PM</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl">Explore</h4>
            <div className="mt-4 flex flex-col gap-2 text-sm text-[#fafafa]/80">
              <Link href="#menu">Menu</Link>
              <Link href="#chef">Chef Story</Link>
              <Link href="#gallery">Gallery</Link>
              <Link href="#contact">Contact</Link>
            </div>
            <CtaButton label="Reserve Tonight" href="#reservation" className="mt-5" />
          </div>
        </div>
      </footer>
    </AnimatedContent>
  )
}
