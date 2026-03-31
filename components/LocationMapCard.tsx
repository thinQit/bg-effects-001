'use client'

import { MapPin, Train } from 'lucide-react'
import AnimatedContent from '@/components/ui/effects/animated-content'
import { Card } from '@/components/ui/card'
import CtaButton from '@/components/CtaButton'

interface LocationMapCardProps {
  mapSrc?: string
}

export default function LocationMapCard({
  mapSrc = 'https://www.google.com/maps?q=New+York+NY&output=embed',
}: Partial<LocationMapCardProps>) {
  return (
    <AnimatedContent distance={36} direction="vertical" reverse={false} duration={0.8}>
      <section id="contact" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Card className="overflow-hidden rounded-xl border-[#DDA15E]/20 bg-[#111114]/90">
            <div className="grid md:grid-cols-2">
              <iframe src={mapSrc} className="h-80 w-full md:h-full" loading="lazy" />
              <div className="p-6 text-[#fafafa]">
                <h3 className="font-serif text-3xl">Visit Osteria Notte</h3>
                <p className="mt-4 flex items-start gap-2 text-sm text-[#fafafa]/85">
                  <MapPin size={16} className="mt-0.5 text-[#DDA15E]" />
                  245 Via della Luna, Arts District, New York, NY 10013
                </p>
                <p className="mt-3 text-sm text-[#fafafa]/80">Dinner service daily with curated tasting menus.</p>
                <p className="mt-3 flex items-start gap-2 text-sm text-[#fafafa]/85">
                  <Train size={16} className="mt-0.5 text-[#DDA15E]" />
                  4 min walk from Canal St station. Valet available after 6 PM.
                </p>
                <CtaButton label="Get Directions" href="https://maps.google.com" className="mt-6" />
              </div>
            </div>
          </Card>
        </div>
      </section>
    </AnimatedContent>
  )
}
