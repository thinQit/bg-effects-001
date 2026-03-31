'use client'

import { useState } from 'react'
import Image from 'next/image'
import AnimatedContent from '@/components/ui/effects/animated-content'

interface PhotoGalleryMasonryProps {
  images?: string[]
}

export default function PhotoGalleryMasonry({
  images = [
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577047/site-images/restaurant/10456027.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577058/site-images/restaurant/12008103.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577090/site-images/restaurant/11368919.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577086/site-images/restaurant/10520478.jpg',
  ],
}: Partial<PhotoGalleryMasonryProps>) {
  const [lightbox, setLightbox] = useState<string>('')

  return (
    <AnimatedContent distance={30} direction="vertical" reverse={false} duration={0.8}>
      <section id="gallery" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="font-serif text-4xl text-[#fafafa] md:text-5xl">Gallery</h2>
          <div className="mt-8 columns-1 gap-4 space-y-4 md:columns-2 lg:columns-3">
            {images.map((src, i) => (
              <button key={src + i} onClick={() => setLightbox(src)} className="relative w-full overflow-hidden rounded-xl border border-[#DDA15E]/20">
                <Image src={src} alt="Gallery photo" width={800} height={600} className="h-auto w-full transition-transform duration-500 hover:scale-105" unoptimized />
              </button>
            ))}
          </div>
        </div>

        {lightbox && (
          <button onClick={() => setLightbox('')} className="fixed inset-0 z-50 bg-black/80 p-6">
            <div className="relative mx-auto h-full max-w-5xl">
              <Image src={lightbox} alt="Lightbox" fill className="object-contain" unoptimized />
            </div>
          </button>
        )}
      </section>
    </AnimatedContent>
  )
}
