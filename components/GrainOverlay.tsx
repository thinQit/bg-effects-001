'use client'

import AnimatedContent from '@/components/ui/effects/animated-content'

interface GrainOverlayProps {
  opacity?: number
}

export default function GrainOverlay({ opacity = 0.12 }: Partial<GrainOverlayProps>) {
  return (
    <AnimatedContent distance={4} direction="vertical" reverse={false} duration={0.4}>
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          opacity,
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12) 1px, transparent 1px), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '3px 3px, 4px 4px',
        }}
      />
    </AnimatedContent>
  )
}
