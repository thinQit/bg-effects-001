export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import SectionContainer from "@/components/SectionContainer";
import HorizontalScrollGallery from "@/components/HorizontalScrollGallery";
import CTABanner from "@/components/CTABanner";

export default function GalleryPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="relative min-h-[80vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ReactBitsHeroAurora
            headline="Gallery"
            subheadline="Candlelight, craft, and the quiet drama of the pass."
            primaryCta={{ label: "Reserve", href: "/reservations" }}
            secondaryCta={{ label: "View Menu", href: "/menu" }}
            imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577058/site-images/restaurant/12008103.jpg"
          />
        </div>
      </section>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-muted animate-fade-in-up">
          <HorizontalScrollGallery />
        </SectionContainer>
      </AnimatedContent>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-background animate-fade-in-up">
          <CTABanner
            headline="Make it a night."
            description="Reserve now and let the evening unfold course by course."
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
