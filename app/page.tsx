export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import Section from "@/components/Section";
import GoldDivider from "@/components/GoldDivider";
import MenuTabs from "@/components/MenuTabs";
import ReservationCTA from "@/components/ReservationCTA";
import ChefStorySplit from "@/components/ChefStorySplit";
import PhotoGalleryMasonry from "@/components/PhotoGalleryMasonry";
import TestimonialsAnimated from "@/components/TestimonialsAnimated";
import LocationMapEmbed from "@/components/LocationMapEmbed";

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroAurora />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-muted border-b border-border">
          <MenuTabs />
        </Section>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-background border-b border-border">
          <GoldDivider />
          <ReservationCTA />
        </Section>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-muted border-b border-border">
          <ChefStorySplit />
        </Section>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-background border-b border-border">
          <PhotoGalleryMasonry />
        </Section>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-muted border-b border-border">
          <TestimonialsAnimated
            title="Guests linger for a reason."
            subtitle="A few words from diners who came for dinner—and stayed for the night."
            autoplay
            testimonials={[
              {
                quote:
                  "The cacio e pepe finished tableside is pure theater—silky, peppery, perfect. The room feels like a film scene.",
                name: "Maya R.",
                designation: "Google",
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577351/site-images/team-people/12903244.jpg",
              },
              {
                quote:
                  "Warm service, serious wine list, and a branzino that tasted like the coast. We celebrated an anniversary and they made it effortless.",
                name: "Daniel K.",
                designation: "OpenTable",
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577358/site-images/team-people/1181401.jpg",
              },
              {
                quote:
                  "Every plate was balanced and elegant. The tiramisu is the best I’ve had outside of Italy—no contest.",
                name: "Sofia L.",
                designation: "Resy",
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577321/site-images/team-people/1181622.jpg",
              },
            ]}
          />
        </Section>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-background">
          <LocationMapEmbed />
        </Section>
      </AnimatedContent>
    </div>
  );
}
