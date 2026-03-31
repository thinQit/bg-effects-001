"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedContent } from "@/components/ui/effects/animated-content";

interface TestimonialItem {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface TestimonialsAnimatedProps {
  headline: string;
  subheadline?: string;
  testimonials: TestimonialItem[];
  autoplay?: boolean;
}

export default function TestimonialsAnimated({
  headline = 'What Our Guests Are Saying',
  subheadline = 'From romantic dinners to celebratory evenings, our guests return for flavor, atmosphere, and service.',
  testimonials = [
    {
      quote: 'Every dish felt like a work of art. The flavors were balanced, bold, and unforgettable.',
      name: 'Elena M.',
      designation: 'Food Critic',
      src: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577370/site-images/team-people/1181405.jpg',
    },
    {
      quote: 'The ambiance is stunning and intimate. Perfect for anniversaries and special occasions.',
      name: 'Marcus T.',
      designation: 'Local Guest',
      src: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577327/site-images/team-people/12899112.jpg',
    },
    {
      quote: 'Impeccable hospitality and a tasting menu that exceeded expectations from start to finish.',
      name: 'Sofia R.',
      designation: 'Frequent Diner',
      src: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577370/site-images/team-people/10375912.jpg',
    },
  ],
  autoplay = true,
}: Partial<TestimonialsAnimatedProps>) {
  var [current, setCurrent] = useState(0);

  useEffect(function () {
    if (!autoplay || testimonials.length === 0) return;
    var timer = setInterval(function () {
      setCurrent(function (c) {
        return (c + 1) % testimonials.length;
      });
    }, 5000);
    return function () {
      clearInterval(timer);
    };
  }, [autoplay, testimonials.length]);

  var t = testimonials.length > 0 ? testimonials[current] : null;

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto max-w-7xl px-4 animate-fade-in-up">
        <AnimatedContent animation="fadeUp">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
            {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
          </div>
        </AnimatedContent>
        <div className="mx-auto max-w-3xl">
          {t && (
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="mx-auto mb-6 h-16 w-16 overflow-hidden rounded-full border border-border">
                  <Image src={t.src} alt={t.name} width={64} height={64} unoptimized className="h-full w-full object-cover" />
                </div>
                <blockquote className="text-lg italic text-foreground md:text-xl">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-4">
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.designation}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map(function (_, i) {
              return (
                <button
                  key={i}
                  onClick={function () {
                    setCurrent(i);
                  }}
                  className={"h-2 rounded-full transition-all " + (i === current ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30")}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
