import type { Metadata } from "next";
import "./globals.css";
import { Playfair_Display, Lato } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GrainOverlay from "@/components/GrainOverlay";
import { ScrollProgressBar } from "@/components/ui/effects/scroll-progress-bar";
import { SmoothScroll } from "@/components/ui/effects/smooth-scroll";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-heading",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Osteria Notte | Premium Italian Restaurant in New York",
  description:
    "Candlelit premium Italian dining in the heart of the Village. Handmade pasta, live-fire secondi, and a sommelier-led wine list. Reserve your table at Osteria Notte.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="bg-background text-foreground font-[var(--font-body)]">
        <GrainOverlay />
        <Navbar
          logo="Osteria Notte"
          navItems={[
            { label: "Home", href: "/" },
            { label: "Menu", href: "/menu" },
            { label: "About", href: "/about" },
            { label: "Gallery", href: "/gallery" },
            { label: "Private Dining", href: "/private-dining" },
            { label: "Reservations", href: "/reservations" },
            { label: "Contact", href: "/contact" },
          ]}
          ctaLabel="Reserve"
          ctaHref="/reservations"
        />
        <ScrollProgressBar />
        <SmoothScroll>{children}</SmoothScroll>
        <Footer
          brand="Osteria Notte"
          description="Premium Italian dining—candlelit, seasonal, unforgettable."
          columns={[
            {
              title: "Visit",
              links: [
                { label: "214 Via Luna, New York, NY 10012", href: "/contact" },
                { label: "Tue–Sun 5:00–11:00 PM", href: "/contact" },
                { label: "(212) 555-0198", href: "tel:+12125550198" },
              ],
            },
            {
              title: "Explore",
              links: [
                { label: "Menu", href: "/menu" },
                { label: "Private Dining", href: "/private-dining" },
                { label: "Gallery", href: "/gallery" },
                { label: "About", href: "/about" },
              ],
            },
            {
              title: "Connect",
              links: [
                { label: "reservations@osterianotte.com", href: "mailto:reservations@osterianotte.com" },
                { label: "press@osterianotte.com", href: "mailto:press@osterianotte.com" },
                { label: "Instagram: @osterianotte", href: "https://instagram.com/osterianotte" },
              ],
            },
          ]}
          copyright="© 2026 Osteria Notte. All rights reserved."
        />
      </body>
    </html>
  );
}
