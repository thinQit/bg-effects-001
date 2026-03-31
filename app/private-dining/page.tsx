export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import SectionContainer from "@/components/SectionContainer";
import ParallaxFeatureSection from "@/components/ParallaxFeatureSection";
import CTABanner from "@/components/CTABanner";

export default function PrivateDiningPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="relative min-h-[80vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ReactBitsHeroAurora
            headline="Private Dining"
            subheadline="Celebrate with a tailored menu, dedicated service, and a room that glows."
            primaryCta={{ label: "Inquire Now", href: "/contact" }}
            secondaryCta={{ label: "Call (212) 555-0198", href: "tel:+12125550198" }}
            imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577084/site-images/restaurant/10918168.jpg"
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
          <CTABanner
            headline="Tell us what you’re celebrating."
            description="We’ll propose a menu and timing within 24 hours."
            ctaLabel="Contact Events"
            ctaHref="/contact"
            secondaryCtaLabel="Email events@osterianotte.com"
            secondaryCtaHref="mailto:events@osterianotte.com"
          />
        </SectionContainer>
      </AnimatedContent>
    </main>
  );
}
