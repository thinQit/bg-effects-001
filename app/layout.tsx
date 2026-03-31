import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SmoothScroll } from "@/components/ui/effects/smooth-scroll";
import { ScrollProgressBar } from "@/components/ui/effects/scroll-progress-bar";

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
    "Osteria Notte is a candlelit premium Italian restaurant in New York serving handmade pasta, seasonal wood-fired dishes, and a sommelier-curated wine list. Reserve your table tonight.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="bg-background text-foreground antialiased">
        <div className="fixed inset-0 pointer-events-none z-[60] film-grain opacity-20" />
        <Navbar
          logo="Osteria Notte"
          navItems={[
            { label: "Home", href: "/" },
            { label: "Menu", href: "/menu" },
            { label: "Reservations", href: "/reservations" },
            { label: "About", href: "/about" },
            { label: "Gallery", href: "/gallery" },
            { label: "Private Dining", href: "/private-dining" },
            { label: "Contact", href: "/contact" },
          ]}
          ctaLabel="Reserve a Table"
          ctaHref="/reservations"
        />
        <SmoothScroll>
          <ScrollProgressBar />
          <main>{children}</main>
        </SmoothScroll>
        <Footer
          brand="Osteria Notte"
          description="Premium Italian dining in a candlelit room—crafted for nights worth remembering."
          columns={[
            {
              title: "Navigate",
              links: [
                { label: "Menu", href: "/menu" },
                { label: "Reservations", href: "/reservations" },
                { label: "About", href: "/about" },
                { label: "Gallery", href: "/gallery" },
              ],
            },
            {
              title: "Visit",
              links: [
                { label: "128 W 21st St, New York, NY 10011", href: "/contact" },
                { label: "(212) 555-0198", href: "tel:+12125550198" },
                { label: "hello@osterianotte.com", href: "mailto:hello@osterianotte.com" },
              ],
            },
            {
              title: "Social",
              links: [
                { label: "Instagram", href: "https://instagram.com/osterianotte" },
                { label: "Facebook", href: "https://facebook.com/osterianotte" },
              ],
            },
          ]}
          copyright="© 2026 Osteria Notte. All rights reserved."
        />
      </body>
    </html>
  );
}
