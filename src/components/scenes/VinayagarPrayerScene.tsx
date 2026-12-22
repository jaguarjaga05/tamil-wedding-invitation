import { WEDDING_CONFIG } from '../../config/weddingConfig'
import { OrnamentalDivider } from '../ui/OrnamentalDivider'

interface VinayagarPrayerSceneProps {
  opacity: number
}

/**
 * Scene 04 — Morning Vinayagar prayer overlay paired with golden sunrise beams
 * and the sculpted brass Vinayagar idol altar.
 */
export function VinayagarPrayerScene({ opacity }: VinayagarPrayerSceneProps) {
  const translateY = (1 - opacity) * 24

  return (
    <section
      id="scene-04"
      aria-label="Morning Vinayagar Prayer"
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end px-6 pb-20 text-center sm:pb-16"
      style={{
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
        willChange: 'opacity, transform',
        visibility: opacity <= 0.01 ? 'hidden' : 'visible',
      }}
    >
      <div className="glass-mandapam max-w-xl rounded-2xl px-7 py-6 sm:px-10 sm:py-7">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#f1d898]">
          {WEDDING_CONFIG.copy.vinayagar.eyebrow}
        </p>
        <p className="mt-1 font-[var(--font-tamil)] text-sm text-[#f7e2a8]">
          {WEDDING_CONFIG.copy.vinayagar.tamilTitle}
        </p>
        <h2 className="mt-1 font-[var(--font-display)] text-2xl font-medium tracking-[0.06em] text-[#fff8e7] sm:text-4xl">
          {WEDDING_CONFIG.copy.vinayagar.title}
        </h2>
        <OrnamentalDivider className="my-3" />
        <p className="font-[var(--font-serif)] text-lg leading-relaxed text-[#f7ecd2] sm:text-xl">
          {WEDDING_CONFIG.copy.vinayagar.subtitle}
        </p>
      </div>
    </section>
  )
}
