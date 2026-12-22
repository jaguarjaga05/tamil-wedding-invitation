import { useMemo } from 'react'
import { WEDDING_CONFIG } from '../../config/weddingConfig'
import { OrnamentalDivider } from './OrnamentalDivider'

interface FallbackCinemaProps {
  progress: number
  prefersReducedMotion: boolean
}

/**
 * Pure CSS & geometric Kolam graceful fallback for older mobile WebViews,
 * disabled WebGL contexts, or users preferring reduced motion.
 */
export function FallbackCinema({ progress, prefersReducedMotion }: FallbackCinemaProps) {
  const petals = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        left: `${(i * 19 + 4) % 96}%`,
        delay: `${(i * 0.7) % 8}s`,
        duration: `${9 + (i % 5) * 1.8}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 14)}px`,
        color: i % 3 === 0 ? '#d63348' : i % 3 === 1 ? '#f29922' : '#faf6ea',
      })),
    []
  )

  const moodBg =
    progress < 0.45
      ? 'from-[#280b10] via-[#4a1a1c] to-[#170609]'
      : progress < 0.68
        ? 'from-[#3a2114] via-[#6e4624] to-[#1e0c0a]'
        : 'from-[#421218] via-[#7c3c18] to-[#1b080b]'

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-gradient-to-b ${moodBg} transition-colors duration-1000`}
    >
      {/* Rotating geometric Kolam backdrop */}
      <div className="absolute inset-0 flex items-center justify-center opacity-25">
        <img
          src="/assets/kolam-floor.jpg"
          alt="Traditional Tamil kolam motif"
          className="h-[min(92vw,760px)] w-[min(92vw,760px)] rounded-full object-cover mix-blend-screen"
          style={{
            transform: prefersReducedMotion
              ? undefined
              : `scale(${1 + progress * 0.25}) rotate(${progress * 28}deg)`,
          }}
        />
      </div>

      {/* Soft warm radial lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255, 206, 112, 0.24) 0%, rgba(23, 6, 9, 0.65) 75%)',
        }}
      />

      {/* CSS drifting flower petals */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {petals.map((p, i) => (
            <span
              key={i}
              className="petal-fallback absolute top-0 h-2.5 w-3.5 rounded-full opacity-80"
              style={
                {
                  left: p.left,
                  backgroundColor: p.color,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                  '--drift-x': p.drift,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Subtle top blessing mark */}
      <div className="pointer-events-none absolute inset-x-0 top-10 flex flex-col items-center opacity-70">
        <span className="font-[var(--font-tamil)] text-sm tracking-widest text-[#f1d898]">
          {WEDDING_CONFIG.auspiciousSymbol} · {WEDDING_CONFIG.tamilInvitationHeading}
        </span>
        <OrnamentalDivider className="mt-2 scale-75" />
      </div>
    </div>
  )
}
