"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

interface GalleryItem {
  imageUrl: string;
  title: string;
  description?: string;
  href?: string;
}

interface HorizontalScrollGalleryProps {
  headline?: string;
  items: GalleryItem[];
}

export default function HorizontalScrollGallery({
  headline = 'A Glimpse Into Our Kitchen & Dining Experience',
  items = [
    {
      imageUrl:
        'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577098/site-images/restaurant/11490352.jpg',
      title: 'Signature Entrées',
      description: 'Seasonal ingredients elevated with contemporary technique.',
    },
    {
      imageUrl:
        'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577064/site-images/restaurant/11236818.jpg',
      title: 'Candlelit Ambiance',
      description: 'Intimate interiors crafted for memorable evenings.',
    },
    {
      imageUrl:
        'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577101/site-images/restaurant/11669573.jpg',
      title: 'Chef’s Tasting Plates',
      description: 'Curated courses that celebrate flavor and artistry.',
    },
  ],
}: Partial<HorizontalScrollGalleryProps>) {
  var containerRef = useRef<HTMLDivElement>(null);
  var { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  var x = useTransform(scrollYProgress, [0, 1], ["1%", "-" + (items.length * 25 - 25) + "%"]);

  return (
    <section ref={containerRef} style={{ height: items.length * 60 + "vh" }} className="relative bg-background">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="container mx-auto px-4 animate-fade-in-up">
          {headline && (
            <h2 className="mb-8 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          )}
          <motion.div style={{ x: x }} className="flex gap-6">
            {items.map(function (item, i) {
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="min-w-[350px] md:min-w-[450px] lg:min-w-[550px] shrink-0"
                >
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border card-hover">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      width={1200}
                      height={900}
                      unoptimized
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-6 text-foreground">
                      <h3 className="font-serif text-xl font-bold md:text-2xl">{item.title}</h3>
                      {item.description && <p className="mt-2 text-sm text-foreground/80">{item.description}</p>}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
