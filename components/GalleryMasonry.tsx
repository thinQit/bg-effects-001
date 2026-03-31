'use client';

import { useState } from 'react';
import Image from 'next/image';

interface GalleryImage {
  url: string;
  alt: string;
  caption?: string;
}

interface GalleryMasonryProps {
  headline: string;
  subheadline?: string;
  images: GalleryImage[];
}

export default function GalleryMasonry({
  headline = 'A Glimpse of the Experience',
  subheadline = 'From artful plating to intimate interiors, every detail is crafted for memorable evenings.',
  images = [
    {
      url: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577090/site-images/restaurant/11368919.jpg',
      alt: 'Elegant plated dish with warm lighting',
      caption: 'Seasonal tasting menu',
    },
    {
      url: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577086/site-images/restaurant/10148453.jpg',
      alt: 'Restaurant dining room ambiance',
      caption: 'Intimate evening ambiance',
    },
    {
      url: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577053/site-images/restaurant/12387879.jpg',
      alt: 'Chef preparing gourmet dish',
      caption: 'Crafted by our kitchen team',
    },
    {
      url: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577061/site-images/restaurant/10375821.jpg',
      alt: 'Signature cocktail on bar counter',
      caption: 'House signature cocktails',
    },
    {
      url: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577058/site-images/restaurant/12008103.jpg',
      alt: 'Close-up gourmet appetizer',
      caption: 'Locally sourced ingredients',
    },
    {
      url: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577056/site-images/restaurant/110813.jpg',
      alt: 'Fine dining table setup',
      caption: 'Designed for special occasions',
    },
  ],
}: Partial<GalleryMasonryProps>) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto max-w-7xl px-4 animate-fade-in-up">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map(function (img, i) {
            return (
              <div
                key={i}
                className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl card-hover"
                onClick={function () {
                  setSelectedImage(img);
                }}
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/0 transition-all group-hover:bg-primary/20" />
                {img.caption && (
                  <div className="absolute bottom-0 left-0 right-0 translate-y-full p-4 transition-transform group-hover:translate-y-0">
                    <p className="text-sm text-foreground">{img.caption}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4"
            onClick={function () {
              setSelectedImage(null);
            }}
          >
            <div className="relative h-[85vh] w-[90vw]">
              <Image src={selectedImage.url} alt={selectedImage.alt} fill unoptimized className="rounded-lg object-contain" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
