import { ChevronDown } from 'lucide-react'
import { WEDDING_CONFIG } from '../../config/weddingConfig'
import { OrnamentalDivider } from '../ui/OrnamentalDivider'

interface ReceptionEntranceSceneProps {
  opacity: number
}

/**
 * Scene 01 — Opening reception entrance overlay introducing the couple,
 * auspicious Tamil header, and warm invitation from both parents.
 */
export function ReceptionEntranceScene({ opacity }: ReceptionEntranceSceneProps) {
  const translateY = (1 - opacity) * -22

  return (
    <section
      id="scene-01"
      aria-label="Reception Entrance and Parental Welcome"
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between px-6 pb-20 pt-10 text-center sm:py-14"
      style={{
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
        willChange: 'opacity, transform',
        visibility: opacity <= 0.01 ? 'hidden' : 'visible',
      }}
    >
      {/* Top Auspicious Blessing */}
      <div className="flex flex-col items-center">
        <span className="font-[var(--font-tamil)] text-lg font-medium tracking-widest text-[#f1d898] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          {WEDDING_CONFIG.auspiciousSymbol}
        </span>
        <p className="mt-1 font-[var(--font-tamil)] text-xs tracking-[0.22em] text-[#f7e5bc] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-sm">
          {WEDDING_CONFIG.tamilInvitationHeading}
        </p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.34em] text-[#dfb560]/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          {WEDDING_CONFIG.englishInvitationTag}
        </p>
      </div>

      {/* Bottom Title & Warm Welcome */}
      <div className="flex max-w-2xl flex-col items-center pb-2 sm:pb-4">
        <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[0.06em] text-[#fff8e7] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-6xl">
          {WEDDING_CONFIG.copy.entrance.title}
        </h1>
        <OrnamentalDivider className="my-3.5" />
        <p className="max-w-lg font-[var(--font-serif)] text-lg italic leading-relaxed text-[#f7ecd2] drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] sm:text-xl">
          {WEDDING_CONFIG.copy.entrance.subtitle}
        </p>

        {/* Scroll Prompt */}
        <div className="animate-gentle-float mt-6 flex flex-col items-center gap-1.5 text-[#f1d898]">
          <span className="text-[10px] uppercase tracking-[0.32em] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {WEDDING_CONFIG.copy.entrance.scrollHint}
          </span>
          <ChevronDown className="h-4 w-4 opacity-90" />
        </div>
      </div>
    </section>
  )
}
