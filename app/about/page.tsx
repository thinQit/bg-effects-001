export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import Section from "@/components/Section";
import ChefStorySplit from "@/components/ChefStorySplit";
import CTABanner from "@/components/CTABanner";

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroAurora />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-muted border-b border-border">
          <ChefStorySplit />
        </Section>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-background">
          <CTABanner
            headline="Make it a night."
            description="Reserve a table, request a quiet corner, and let us take care of the rest."
            ctaLabel="Reserve a Table"
            ctaHref="/reservations"
            secondaryCtaLabel="Call (212) 555-0198"
            secondaryCtaHref="tel:+12125550198"
          />
        </Section>
      </AnimatedContent>
    </div>
  );
}
