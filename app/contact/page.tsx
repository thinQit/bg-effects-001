export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import SectionContainer from "@/components/SectionContainer";
import ContactForm from "@/components/ContactForm";
import LocationMapCard from "@/components/LocationMapCard";

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="relative min-h-[80vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ReactBitsHeroAurora
            headline="Contact"
            subheadline="Questions, special requests, or private dining inquiries—reach out anytime."
            primaryCta={{ label: "Call (212) 555-0198", href: "tel:+12125550198" }}
            secondaryCta={{ label: "Email Us", href: "mailto:hello@osterianotte.com" }}
            imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577090/site-images/restaurant/11368919.jpg"
          />
        </div>
      </section>

      <AnimatedContent>
        <SectionContainer className="py-20 md:py-28 bg-muted animate-fade-in-up">
          <ContactForm
            headline="Send a message"
            subheadline="We typically respond within 24 hours."
            contactInfo={[
              { icon: "MapPin", label: "Address", value: "214 Via Luna, New York, NY 10012" },
              { icon: "Phone", label: "Phone", value: "(212) 555-0198" },
              { icon: "Mail", label: "Email", value: "hello@osterianotte.com" },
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
