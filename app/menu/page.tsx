export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import Section from "@/components/Section";
import GoldDivider from "@/components/GoldDivider";
import MenuTabs from "@/components/MenuTabs";
import CTABanner from "@/components/CTABanner";

export default function MenuPage() {
  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroAurora />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-muted border-b border-border">
          <GoldDivider />
          <MenuTabs />
        </Section>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-background">
          <CTABanner
            headline="Planning a celebration?"
            description="Ask about the Chef’s Tasting and wine pairing for birthdays, anniversaries, and client dinners."
            ctaLabel="Private Dining"
            ctaHref="/private-dining"
            secondaryCtaLabel="Reserve"
            secondaryCtaHref="/reservations"
          />
        </Section>
      </AnimatedContent>
    </div>
  );
}
