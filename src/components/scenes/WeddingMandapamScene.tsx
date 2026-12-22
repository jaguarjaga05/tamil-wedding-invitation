import { WEDDING_CONFIG } from '../../config/weddingConfig'
import { OrnamentalDivider } from '../ui/OrnamentalDivider'

interface WeddingMandapamSceneProps {
  opacity: number
  isFinale: boolean
}

/**
 * Scene 05 — Main Wedding Ceremony (Muhurtham) overlay highlighting the sacred
 * thaali-tying moment and transitioning smoothly into the wide celebratory finale.
 */
export function WeddingMandapamScene({ opacity, isFinale }: WeddingMandapamSceneProps) {
  const translateY = (1 - opacity) * 24
  const { muhurtham } = WEDDING_CONFIG.copy

  return (
    <section
      id="scene-05"
      aria-label="Main Wedding Ceremony Muhurtham"
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end px-6 pb-20 text-center sm:pb-16"
      style={{
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
        willChange: 'opacity, transform',
        visibility: opacity <= 0.01 ? 'hidden' : 'visible',
      }}
    >
      <div className="glass-mandapam max-w-2xl rounded-2xl px-7 py-6 sm:px-10 sm:py-7">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#f1d898]">
          {muhurtham.eyebrow}
        </p>
        <p className="mt-1 font-[var(--font-tamil)] text-sm text-[#f7e2a8]">
          {muhurtham.tamilTitle}
        </p>
        <h2 className="mt-1 font-[var(--font-display)] text-2xl font-semibold tracking-[0.06em] text-[#fff8e7] sm:text-4xl">
          {isFinale ? muhurtham.finaleTitle : muhurtham.title}
        </h2>
        <OrnamentalDivider className="my-3" />
        <p className="font-[var(--font-serif)] text-lg leading-relaxed text-[#f7ecd2] sm:text-xl">
          {isFinale ? muhurtham.finaleSubtitle : muhurtham.subtitle}
        </p>
      </div>
    </section>
  )
}
