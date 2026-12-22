import { WEDDING_CONFIG } from '../../config/weddingConfig'
import { OrnamentalDivider } from '../ui/OrnamentalDivider'

interface ReceptionHallSceneProps {
  opacity: number
}

/**
 * Scene 02 — Narrative overlay welcoming guests inside the grand reception hall
 * as the camera glides down the crimson aisle toward the groom on stage.
 */
export function ReceptionHallScene({ opacity }: ReceptionHallSceneProps) {
  const translateY = (1 - opacity) * 24

  return (
    <section
      id="scene-02"
      aria-label="Entering the Reception Hall"
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end px-6 pb-20 text-center sm:pb-16"
      style={{
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
        willChange: 'opacity, transform',
        visibility: opacity <= 0.01 ? 'hidden' : 'visible',
      }}
    >
      <div className="glass-mandapam max-w-xl rounded-2xl px-7 py-6 sm:px-10 sm:py-7">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#dfb560]">
          {WEDDING_CONFIG.copy.hall.eyebrow}
        </p>
        <h2 className="mt-2 font-[var(--font-display)] text-2xl font-medium tracking-[0.06em] text-[#fff8e7] sm:text-4xl">
          {WEDDING_CONFIG.copy.hall.title}
        </h2>
        <OrnamentalDivider className="my-3" />
        <p className="font-[var(--font-serif)] text-lg leading-relaxed text-[#f6e8cb] sm:text-xl">
          {WEDDING_CONFIG.copy.hall.subtitle}
        </p>
      </div>
    </section>
  )
}
