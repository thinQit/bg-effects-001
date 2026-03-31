export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import SectionContainer from "@/components/SectionContainer";
import MenuTabs from "@/components/MenuTabs";
import CTABanner from "@/components/CTABanner";

export default function MenuPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="relative min-h-[80vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ReactBitsHeroAurora
            headline="The Menu"
            subheadline="Seasonal Italian cooking with a live-fire heart—crafted nightly, refined constantly."
            primaryCta={{ label: "Reserve", href: "/reservations" }}
            secondaryCta={{ label: "Private Dining", href: "/private-dining" }}
            imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577064/site-images/restaurant/11236818.jpg"
          />
        </div>
      </section>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-muted animate-fade-in-up">
          <MenuTabs />
        </SectionContainer>
      </AnimatedContent>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-background animate-fade-in-up">
          <CTABanner
            headline="Let us cook the night for you."
            description="Reserve now, or call for chef’s counter availability."
            ctaLabel="Reserve a Table"
            ctaHref="/reservations"
            secondaryCtaLabel="Call (212) 555-0198"
            secondaryCtaHref="tel:+12125550198"
          />
        </SectionContainer>
      </AnimatedContent>
    </main>
  );
}
