export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import SectionContainer from "@/components/SectionContainer";
import ParallaxFeatureSection from "@/components/ParallaxFeatureSection";
import ChefStorySplit from "@/components/ChefStorySplit";
import CTABanner from "@/components/CTABanner";

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="relative min-h-[80vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ReactBitsHeroAurora
            headline="An osteria for the modern night."
            subheadline="Osteria Notte blends regional Italian tradition with a cinematic dining room—warm, intimate, and quietly luxurious."
            primaryCta={{ label: "Reserve", href: "/reservations" }}
            secondaryCta={{ label: "View Menu", href: "/menu" }}
            imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577101/site-images/restaurant/11669573.jpg"
          />
        </div>
      </section>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-muted animate-fade-in-up">
          <ParallaxFeatureSection />
        </SectionContainer>
      </AnimatedContent>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-background animate-fade-in-up">
          <ChefStorySplit />
        </SectionContainer>
      </AnimatedContent>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-muted animate-fade-in-up">
          <CTABanner
            headline="Come for the pasta. Stay for the night."
            description="Reserve a table or ask about the chef’s counter."
            ctaLabel="Reserve"
            ctaHref="/reservations"
            secondaryCtaLabel="Call"
            secondaryCtaHref="tel:+12125550198"
          />
        </SectionContainer>
      </AnimatedContent>
    </main>
  );
}
