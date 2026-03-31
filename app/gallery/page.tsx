export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import Section from "@/components/Section";
import GalleryMasonry from "@/components/GalleryMasonry";
import CTABanner from "@/components/CTABanner";

export default function GalleryPage() {
  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroAurora />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-muted border-b border-border">
          <GalleryMasonry
            headline="Food, room, and the glow of the bar."
            subheadline="Hover to reveal details. Tap to open full-screen."
            images={[
              {
                url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577056/site-images/restaurant/110813.jpg",
                alt: "Chef plating pasta under warm kitchen lights",
                caption: "Chef finishing a handmade pasta course",
              },
              {
                url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577102/site-images/restaurant/12387873.jpg",
                alt: "Wide view of the dining room with candlelit tables",
                caption: "Candlelit room with intimate table spacing",
              },
              {
                url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577093/site-images/restaurant/1224789.jpg",
                alt: "Pumpkin ravioli with sage brown butter",
                caption: "Ravioli di Zucca",
              },
              {
                url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577044/site-images/restaurant/1121480.jpg",
                alt: "Negroni cocktail with orange peel in low light",
                caption: "Negroni Notte at the bar",
              },
              {
                url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577099/site-images/restaurant/10445929.jpg",
                alt: "Burrata with roasted grapes and balsamic",
                caption: "Seasonal antipasti",
              },
              {
                url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577101/site-images/restaurant/1029601.jpg",
                alt: "Wine cellar shelves with Italian bottles",
                caption: "Italy-forward cellar curation",
              },
            ]}
          />
        </Section>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-background">
          <CTABanner
            headline="Ready for dinner?"
            description="Reserve a table and let the night unfold."
            ctaLabel="Reserve"
            ctaHref="/reservations"
            secondaryCtaLabel="Get Directions"
            secondaryCtaHref="https://maps.google.com/?q=Osteria%20Notte%20128%20W%2021st%20St%20New%20York%2C%20NY%2010011"
          />
        </Section>
      </AnimatedContent>
    </div>
  );
}
