'use client'

import Link from 'next/link';
import { cn } from '@/lib/utils';

interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}
interface FooterProps {
  brand: string;
  description: string;
  columns: FooterColumn[];
  copyright: string;
}

export default function Footer({
  brand = 'Osteria Notte',
  description = 'Premium Italian dining in a candlelit room—crafted for nights worth remembering.',
  columns = [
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
  ],
  copyright = "© 2026 Osteria Notte. All rights reserved.",
}: FooterProps) {
  return (
    <footer className="mt-20 bg-background border-t border-border relative z-10">
      {/* Gold Divider */}
      <div className="h-1 w-full bg-gradient-to-r from-accent/0 via-accent/50 to-accent/0" />
      <div className="container max-w-7xl mx-auto px-4">
        <div className="py-14 flex flex-col md:flex-row md:items-start md:justify-between gap-12 md:gap-16">
          <div className="md:max-w-xs">
            <Link
              href="/"
              className="font-serif text-2xl font-bold text-accent tracking-wide hover:underline"
              aria-label={brand}
            >
              {brand}
            </Link>
            <p className="mt-4 text-muted-foreground text-base">{description}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 flex-1">
            {columns.map((col, i) => (
              <div key={i}>
                <h4 className="font-semibold text-accent text-lg mb-3">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((l, j) => {
                    const isExternal = /^(https?:|mailto:|tel:)/.test(l.href);
                    return (
                      <li key={j}>
                        {isExternal ? (
                          <a
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-accent transition-colors text-foreground/80"
                          >
                            {l.label}
                          </a>
                        ) : (
                          <Link href={l.href} className="hover:text-accent transition-colors text-foreground/80">
                            {l.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-border py-6 flex flex-col md:flex-row md:justify-between items-center text-xs text-muted-foreground">
          <span>{copyright}</span>
        </div>
      </div>
    </footer>
  );
}
