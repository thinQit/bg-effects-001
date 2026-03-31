'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import AnimatedContent from '@/components/ui/effects/animated-content'
import CtaButton from '@/components/CtaButton'

interface NavLink {
  label: string
  href: string
}

interface NavbarProps {
  logoText?: string
  links?: NavLink[]
  activeHref?: string
}

export default function Navbar({
  logoText = 'Osteria Notte',
  links = [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'Chef', href: '#chef' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ],
  activeHref = '#home',
}: Partial<NavbarProps>) {
  const [open, setOpen] = useState(false)

  return (
    <AnimatedContent distance={40} direction="vertical" reverse={false} duration={0.8}>
      <header className="sticky top-0 z-50 w-full border-b border-[#DDA15E]/20 bg-[#09090b]/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
          <Link href="#home" className="font-serif text-2xl text-[#fafafa]">
            {logoText}
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => {
              const active = link.href === activeHref
              return (
                <Link key={link.href} href={link.href} className="relative text-sm uppercase tracking-wider text-[#fafafa]/90">
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-2 left-0 h-[2px] w-full bg-[#DDA15E]"
                    />
                  )}
                </Link>
              )
            })}
          </div>

          <div className="hidden md:block">
            <CtaButton label="Reserve a Table" href="#reservation" />
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-md p-2 text-[#fafafa] md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {open && (
          <div className="border-t border-[#DDA15E]/20 bg-[#09090b] px-4 py-5 md:hidden">
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'text-sm uppercase tracking-wider text-[#fafafa]/90',
                    link.href === activeHref && 'text-[#DDA15E]'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <CtaButton label="Reserve a Table" href="#reservation" className="mt-2 w-full justify-center" />
            </div>
          </div>
        )}
      </header>
    </AnimatedContent>
  )
}
