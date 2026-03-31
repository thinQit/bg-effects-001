export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import SectionContainer from "@/components/SectionContainer";
import ReservationForm from "@/components/ReservationForm";
import CTABanner from "@/components/CTABanner";

export default function ReservationsPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="relative min-h-[80vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ReactBitsHeroAurora
            headline="Reservations"
            subheadline="Book your table in minutes. For chef’s counter and special requests, call the host."
            primaryCta={{ label: "Call (212) 555-0198", href: "tel:+12125550198" }}
            secondaryCta={{ label: "Private Dining", href: "/private-dining" }}
            imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577047/site-images/restaurant/10456027.jpg"
          />
        </div>
      </section>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-muted animate-fade-in-up">
          <ReservationForm />
        </SectionContainer>
      </AnimatedContent>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-background animate-fade-in-up">
          <CTABanner
            headline="Prefer a personal touch?"
            description="Call our host for chef’s counter availability and special arrangements."
            ctaLabel="Call Now"
            ctaHref="tel:+12125550198"
            secondaryCtaLabel="Contact"
            secondaryCtaHref="/contact"
          />
        </SectionContainer>
      </AnimatedContent>
    </main>
  );
}
