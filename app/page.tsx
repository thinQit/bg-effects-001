export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import SectionContainer from "@/components/SectionContainer";
import MenuTabs from "@/components/MenuTabs";
import ReservationCtaBand from "@/components/ReservationCtaBand";
import ChefStorySplit from "@/components/ChefStorySplit";
import PhotoGalleryMasonry from "@/components/PhotoGalleryMasonry";
import TestimonialsAnimated from "@/components/TestimonialsAnimated";
import LocationMapCard from "@/components/LocationMapCard";

export default function HomePage() {
  return (
    <main className="bg-background text-foreground">
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ReactBitsHeroAurora
            headline="A candlelit osteria where every course glows."
            subheadline="Osteria Notte is a premium Italian dining room in the heart of the city—handmade pasta, live-fire secondi, and a cellar curated for long nights."
            primaryCta={{ label: "Reserve a Table", href: "/reservations" }}
            secondaryCta={{ label: "Explore the Menu", href: "/menu" }}
            imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577098/site-images/restaurant/11490352.jpg"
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
          <ReservationCtaBand />
        </SectionContainer>
      </AnimatedContent>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-muted animate-fade-in-up">
          <ChefStorySplit />
        </SectionContainer>
      </AnimatedContent>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-background animate-fade-in-up">
          <PhotoGalleryMasonry
            headline="A room made for long nights."
            subheadline="Warm light, dark wood, and the quiet theater of an open pasta station."
            images={[
              { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577090/site-images/restaurant/11368919.jpg", alt: "Candlelit dining room" },
              { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577084/site-images/restaurant/10918168.jpg", alt: "Fresh pasta station" },
              { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577102/site-images/restaurant/12387873.jpg", alt: "Plated branzino" },
              { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577061/site-images/restaurant/10375821.jpg", alt: "Wine wall" },
              { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577086/site-images/restaurant/10520478.jpg", alt: "Dessert course" },
              { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577093/site-images/restaurant/1224789.jpg", alt: "Chef counter" },
            ]}
          />
        </SectionContainer>
      </AnimatedContent>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-muted animate-fade-in-up">
          <TestimonialsAnimated
            title="Guests who stayed for dessert—and another glass."
            subtitle="A few words from regulars, travelers, and first dates that turned into anniversaries."
            autoplay
            testimonials={[
              {
                quote: "The room feels like a film—dark, warm, and intimate. The cacio e pepe was flawless, and the sommelier nailed the pairing.",
                name: "Marina K.",
                designation: "SoHo",
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577370/site-images/team-people/1181405.jpg",
              },
              {
                quote: "Tagliatelle al ragù tasted like Bologna. Deep, silky, and not heavy. We came for a birthday and ended up planning our next visit.",
                name: "Daniel R.",
                designation: "West Village",
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577327/site-images/team-people/12899112.jpg",
              },
              {
                quote: "Best branzino I’ve had in the city—perfectly roasted. Service was attentive without hovering. Dessert is non-negotiable.",
                name: "Aisha S.",
                designation: "Tribeca",
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577370/site-images/team-people/10375912.jpg",
              },
            ]}
          />
        </SectionContainer>
      </AnimatedContent>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-background animate-fade-in-up">
          <LocationMapCard />
        </SectionContainer>
      </AnimatedContent>
    </main>
  );
}
