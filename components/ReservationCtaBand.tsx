'use client'

import AnimatedContent from '@/components/ui/effects/animated-content'
import CtaButton from '@/components/CtaButton'

interface ReservationCtaBandProps {
  title?: string
  policies?: string[]
}

export default function ReservationCtaBand({
  title = 'Secure Your Evening at Osteria Notte',
  policies = ['Smart elegant attire', '15-minute grace period', 'Cancellations 4 hours in advance'],
}: Partial<ReservationCtaBandProps>) {
  return (
    <AnimatedContent distance={36} direction="vertical" reverse={false} duration={0.7}>
      <section className="bg-[#DDA15E] py-10 text-[#09090b]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center md:px-6">
          <div>
            <h3 className="font-serif text-3xl">{title}</h3>
            <ul className="mt-3 flex flex-wrap gap-4 text-sm">
              {policies.map((policy) => (
                <li key={policy}>• {policy}</li>
              ))}
            </ul>
          </div>
          <CtaButton label="Reserve Now" href="#reservation" invert />
        </div>
      </section>
    </AnimatedContent>
  )
}
