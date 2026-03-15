'use client';

import Link from 'next/link';
import { FuzzyText } from '@/components/ui/fuzzy-text';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-8 relative overflow-hidden">
      {/* Balatro-style background: dark with lime-green accents, reduced opacity */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.35,
          background: `
            radial-gradient(ellipse 80% 60% at 50% 40%, rgba(184, 255, 71, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse 60% 80% at 80% 20%, rgba(184, 255, 71, 0.1) 0%, transparent 45%),
            radial-gradient(ellipse 50% 50% at 20% 80%, rgba(184, 255, 71, 0.08) 0%, transparent 40%),
            linear-gradient(180deg, rgba(0,0,0,0.98) 0%, rgba(10, 20, 5, 0.95) 100%)
          `,
        }}
      />
      {/* Subtle scanline overlay (Balatro retro feel) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.04,
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(184, 255, 71, 0.2) 2px,
            rgba(184, 255, 71, 0.2) 4px
          )`,
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-4xl">
        {/* Title: FuzzyText with fallback so something always shows */}
        <div className="relative w-full max-w-2xl mx-auto flex items-center justify-center" style={{ height: 140 }}>
          <h1 className="absolute inset-0 flex items-center justify-center text-5xl md:text-6xl font-bold text-white tracking-tight text-center pointer-events-none" style={{ fontWeight: 900, zIndex: 0 }}>
            IDEA GRAVEYARD
          </h1>
          <div className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
            <FuzzyText
              className="w-full h-full min-h-0"
              fontSize={56}
              fontWeight={900}
              fontFamily="sans-serif"
              color="#ffffff"
              baseIntensity={0.06}
              hoverIntensity={0.14}
              fuzzRange={10}
              enableHover
              direction="horizontal"
            >
              IDEA GRAVEYARD
            </FuzzyText>
          </div>
        </div>

        <p className="text-gray-400 text-sm mt-6 uppercase tracking-[0.3em] font-light">
          Where ideas come to rest
        </p>
        <Link
          href="/app"
          className="mt-12 border-2 border-[#B8FF47] px-8 py-3 text-sm uppercase tracking-widest font-medium text-[#B8FF47] hover:bg-[#B8FF47] hover:text-black transition-colors"
        >
          Enter
        </Link>
      </div>
    </div>
  );
}
