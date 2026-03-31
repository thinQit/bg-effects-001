"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxFeatureSectionProps {
  headline: string;
  description: string;
  imageUrl: string;
  imageOnRight?: boolean;
  features?: { icon: string; title: string; description: string }[];
  ctaLabel?: string;
  ctaHref?: string;
}

export default function ParallaxFeatureSection({
  headline = 'Crafted by Passion, Rooted in Tradition',
  description = 'Our kitchen blends timeless culinary heritage with modern creativity, bringing bold flavors and elegant plating to every course.',
  imageUrl = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577084/site-images/restaurant/10918168.jpg',
  imageOnRight = true,
  features = [
    { icon: '🔥', title: 'Wood-Fired Excellence', description: 'Deep, smoky notes from traditional fire cooking.' },
    { icon: '🥬', title: 'Locally Sourced', description: 'Seasonal produce and premium ingredients from nearby farms.' },
    { icon: '🍷', title: 'Curated Pairings', description: 'Sommelier-selected wines for each menu journey.' },
  ],
  ctaLabel = 'Explore Our Story',
  ctaHref = '#about',
}: Partial<ParallaxFeatureSectionProps>) {
  var ref = useRef<HTMLDivElement>(null);
  var { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  var imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  var textY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  var imageCol = (
    <motion.div style={{ y: imageY }} className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border card-hover">
      <Image src={imageUrl} alt={headline} width={900} height={1125} unoptimized className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
    </motion.div>
  );

  var textCol = (
    <motion.div style={{ y: textY }} className="flex flex-col justify-center">
      <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">{headline}</h2>
      <p className="mt-4 text-lg text-muted-foreground">{description}</p>
      {features && features.length > 0 && (
        <div className="mt-8 grid gap-4">
          {features.map(function (f, i) {
            return (
              <div key={i} className="flex gap-4">
                <span className="text-2xl">{f.icon}</span>
                <div>
                  <h3 className="font-semibold text-foreground">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
      {ctaLabel && ctaHref && (
        <div className="mt-8">
          <a
            href={ctaHref}
            className="inline-flex items-center rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90 transition-all duration-200 hover:scale-105"
          >
            {ctaLabel}
          </a>
        </div>
      )}
    </motion.div>
  );

  return (
    <section ref={ref} className="py-20 md:py-28 overflow-hidden bg-muted">
      <div className="container mx-auto max-w-7xl px-4 animate-fade-in-up">
        <div className={"grid items-center gap-12 md:gap-16 md:grid-cols-2 " + (imageOnRight ? "" : "md:[direction:rtl] md:[&>*]:[direction:ltr]")}>
          {imageOnRight ? <>{textCol}{imageCol}</> : <>{imageCol}{textCol}</>}
        </div>
      </div>
    </section>
  );
}
