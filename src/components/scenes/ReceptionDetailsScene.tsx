import { Calendar, Clock, MapPin } from 'lucide-react'
import { WEDDING_CONFIG } from '../../config/weddingConfig'
import { OrnamentalDivider } from '../ui/OrnamentalDivider'

interface ReceptionDetailsSceneProps {
  opacity: number
}

/**
 * Scene 03 — Reception details overlay revealing Bride, Groom, Date, Time,
 * and Venue smoothly as the camera settles beside the illuminated stage.
 */
export function ReceptionDetailsScene({ opacity }: ReceptionDetailsSceneProps) {
  const translateY = (1 - opacity) * 28
  const { reception, bride, groom, copy } = WEDDING_CONFIG

  return (
    <section
      id="scene-03"
      aria-label="Reception Information"
      className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 sm:justify-start sm:px-12 lg:px-20"
      style={{
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
        willChange: 'opacity, transform',
        visibility: opacity <= 0.01 ? 'hidden' : 'visible',
      }}
    >
      <div className="glass-mandapam w-full max-w-md rounded-2xl px-7 py-7 text-center sm:px-9 sm:py-8 sm:text-left">
        <p className="font-[var(--font-tamil)] text-xs tracking-[0.22em] text-[#dfb560]">
          {copy.receptionDetails.eyebrow}
        </p>
        <h2 className="mt-1.5 font-[var(--font-display)] text-3xl font-semibold uppercase tracking-[0.14em] text-[#fff8e7] sm:text-4xl">
          {reception.title}
        </h2>
        <OrnamentalDivider className="my-4 sm:justify-start" />

        <dl className="space-y-3 text-sm text-[#f7ecd2]">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#dfb560] sm:w-20">
              Bride
            </dt>
            <dd className="font-[var(--font-serif)] text-xl font-medium text-[#fffdf7]">
              {bride.name}
            </dd>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#dfb560] sm:w-20">
              Groom
            </dt>
            <dd className="font-[var(--font-serif)] text-xl font-medium text-[#fffdf7]">
              {groom.name}
            </dd>
          </div>

          <div className="silk-divider my-3 opacity-60" />

          <div className="flex items-start justify-center gap-2.5 sm:justify-start">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#dfb560]" />
            <div>
              <span className="sr-only">Date:</span>
              <p className="font-medium text-[#fffdf7]">{reception.date}</p>
            </div>
          </div>
          <div className="flex items-start justify-center gap-2.5 sm:justify-start">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#dfb560]" />
            <div>
              <span className="sr-only">Time:</span>
              <p className="text-[#f6e8cb]">{reception.time}</p>
            </div>
          </div>
          <div className="flex items-start justify-center gap-2.5 sm:justify-start">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#dfb560]" />
            <div>
              <span className="sr-only">Venue:</span>
              <p className="font-medium text-[#fffdf7]">{reception.venueName}</p>
              <p className="text-xs leading-relaxed text-[#e8d7b7]/85">{reception.address}</p>
            </div>
          </div>
        </dl>

        <p className="mt-5 font-[var(--font-serif)] text-base italic text-[#f1d898]/90">
          {copy.receptionDetails.note}
        </p>
      </div>
    </section>
  )
}
