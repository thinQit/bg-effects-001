export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import Section from "@/components/Section";
import ReservationForm from "@/components/ReservationForm";
import CTABanner from "@/components/CTABanner";

export default function ReservationsPage() {
  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroAurora />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-muted border-b border-border">
          <ReservationForm />
        </Section>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-background">
          <CTABanner
            headline="Reservation policies"
            description="We hold tables for 15 minutes and can accommodate most dietary needs with 24-hour notice."
            ctaLabel="Contact Us"
            ctaHref="/contact"
            secondaryCtaLabel="Get Directions"
            secondaryCtaHref="https://maps.google.com/?q=Osteria%20Notte%20128%20W%2021st%20St%20New%20York%2C%20NY%2010011"
          />
        </Section>
      </AnimatedContent>
    </div>
  );
}
