export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroAurora from "@/components/ReactBitsHeroAurora";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import LocationMapEmbed from "@/components/LocationMapEmbed";

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroAurora />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <Section className="py-20 md:py-28 bg-muted border-b border-border">
          <ContactForm
            headline="Send a message"
            subheadline="For same-day reservation changes, please call. For events, include date, guest count, and budget."
            contactInfo={[
              { icon: "Phone", label: "Phone", value: "(212) 555-0198" },
              { icon: "Mail", label: "Email", value: "hello@osterianotte.com" },
              { icon: "MapPin", label: "Address", value: "128 W 21st St, New York, NY 10011" },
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
