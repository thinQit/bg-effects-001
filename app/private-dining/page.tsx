export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import Section from "@/components/Section";
import ParallaxFeatureSection from "@/components/ParallaxFeatureSection";
import CTABanner from "@/components/CTABanner";

export default function PrivateDiningPage() {
  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroAurora />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-muted border-b border-border">
          <ParallaxFeatureSection />
        </Section>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-background">
          <CTABanner
            headline="Tell us about your night."
            description="Date, guest count, and any dietary needs—we’ll craft a proposal within 48 hours."
            ctaLabel="Start an Inquiry"
            ctaHref="/contact?topic=Private%20Dining"
            secondaryCtaLabel="Email hello@osterianotte.com"
            secondaryCtaHref="mailto:hello@osterianotte.com"
          />
        </Section>
      </AnimatedContent>
    </div>
  );
}
