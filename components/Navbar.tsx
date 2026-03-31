'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu as MenuIcon, X, CalendarDays } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
}
interface NavbarProps {
  logo: string;
  navItems: NavItem[];
  ctaLabel: string;
  ctaHref: string;
}

export default function Navbar({
  logo = 'Osteria Notte',
  navItems = [
    { label: 'Home', href: '/' },
    { label: 'Menu', href: '/menu' },
    { label: 'Reservations', href: '/reservations' },
    { label: 'About', href: '/about' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Private Dining', href: '/private-dining' },
    { label: 'Contact', href: '/contact' },
  ],
  ctaLabel = 'Reserve a Table',
  ctaHref = '/reservations',
}: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className={cn(
      'sticky top-0 z-50 w-full shadow-sm bg-background/95 border-b border-border',
      'backdrop-blur-[2px]'
    )} aria-label="Main">
      <div className="container flex h-16 items-center justify-between max-w-7xl px-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-serif text-xl md:text-2xl font-bold text-accent transition-all hover:scale-105"
          aria-label="Go to home"
        >
          {logo}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2 lg:gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'relative px-4 py-2 rounded-lg font-medium transition-colors duration-150 text-base',
                pathname === item.href
                  ? 'text-accent'
                  : 'text-foreground/90 hover:text-accent',
              )}
            >
              {item.label}
              {/* Gold underline if active */}
              {pathname === item.href && (
                <span
                  className="absolute left-1/2 -bottom-1 w-6 h-0.5 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent/80 via-accent to-accent/80"
                  aria-hidden="true"
                />
              )}
            </Link>
          ))}
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="ml-2 hidden md:inline-flex h-10 min-w-[130px] px-6 font-semibold shadow-none hover:shadow-lg"
          >
            <Link href={ctaHref} className="flex items-center gap-1" aria-label={ctaLabel}>
              <CalendarDays className="w-4 h-4 -ml-1 shrink-0 text-accent" /> {ctaLabel}
            </Link>
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setOpen(true)}
            aria-label="Open mobile menu"
            className="h-10 w-10 border border-border bg-background/70"
          >
            <MenuIcon className="w-6 h-6 text-accent" />
          </Button>
        </div>
      </div>
      {/* Mobile Sheet Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-md flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <span className="font-serif text-xl font-bold text-accent">{logo}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setOpen(false)}
                aria-label="Close mobile menu"
                className="h-10 w-10 border border-border"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>
            <div className="flex-1 flex flex-col pt-6 gap-2 px-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'block rounded-lg px-4 py-3 text-lg font-medium transition-colors',
                    pathname === item.href
                      ? 'text-accent bg-accent/10'
                      : 'hover:bg-accent/10 text-foreground/90'
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="mt-6 h-12 w-full font-semibold"
              >
                <Link href={ctaHref} aria-label={ctaLabel} onClick={() => setOpen(false)}>
                  <CalendarDays className="w-5 h-5 -ml-1 shrink-0 text-accent" /> {ctaLabel}
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
