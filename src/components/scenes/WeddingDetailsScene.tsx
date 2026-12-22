import { Calendar, CalendarPlus, Clock, MapPin } from 'lucide-react'
import { WEDDING_CONFIG } from '../../config/weddingConfig'
import { OrnamentalDivider } from '../ui/OrnamentalDivider'

function downloadCalendarInvite() {
  const { wedding, bride, groom } = WEDDING_CONFIG
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Traditional Tamil Wedding//Invitation//EN',
    'BEGIN:VEVENT',
    `DTSTART:${wedding.isoStart}`,
    `DTEND:${wedding.isoEnd}`,
    `SUMMARY:${bride.firstName} & ${groom.firstName} — Muhurtham`,
    `DESCRIPTION:Traditional Tamil Nadu Hindu Wedding Muhurtham of ${bride.name} and ${groom.name}.`,
    `LOCATION:${wedding.venueName}, ${wedding.address}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${bride.firstName}-${groom.firstName}-Wedding.ics`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Scene 06 — Editorial Wedding Ceremony details card crafted on warm
 * sandalwood/ivory parchment with traditional lotus borders and calendar save.
 */
export function WeddingDetailsScene() {
  const { wedding, bride, groom, copy } = WEDDING_CONFIG

  return (
    <section
      id="wedding-details"
      className="relative overflow-hidden bg-gradient-to-b from-[#1e080c] via-[#2c0d13] to-[#1d080c] px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Subtle geometric Kolam watermark in background */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]">
        <img
          src="/assets/kolam-floor.jpg"
          alt=""
          className="h-[680px] w-[680px] rounded-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="reveal-section relative mx-auto max-w-3xl">
        <div className="parchment-panel rounded-3xl px-6 py-12 text-center sm:px-14 sm:py-16">
          <p className="font-[var(--font-tamil)] text-sm tracking-[0.2em] text-[#8a1c2d]">
            {WEDDING_CONFIG.auspiciousSymbol} · {WEDDING_CONFIG.sloka}
          </p>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#9f7024]">
            {copy.weddingDetails.eyebrow}
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-semibold uppercase tracking-[0.1em] text-[#46121b] sm:text-5xl">
            {wedding.title}
          </h2>
          <OrnamentalDivider tone="maroon" className="my-6" />

          {/* Couple names & parents */}
          <div className="grid gap-6 sm:grid-cols-2 sm:gap-10">
            <div className="space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9f7024]">
                Bride
              </p>
              <p className="font-[var(--font-serif)] text-2xl font-semibold text-[#46121b] sm:text-3xl">
                {bride.name}
              </p>
              <p className="font-[var(--font-tamil)] text-xs text-[#6e353d]">{bride.tamilName}</p>
              <p className="pt-1 text-xs leading-relaxed text-[#5c3d32]">{bride.parents}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9f7024]">
                Groom
              </p>
              <p className="font-[var(--font-serif)] text-2xl font-semibold text-[#46121b] sm:text-3xl">
                {groom.name}
              </p>
              <p className="font-[var(--font-tamil)] text-xs text-[#6e353d]">{groom.tamilName}</p>
              <p className="pt-1 text-xs leading-relaxed text-[#5c3d32]">{groom.parents}</p>
            </div>
          </div>

          <OrnamentalDivider tone="maroon" className="my-8" />

          {/* Key Event Details */}
          <div className="mx-auto grid max-w-2xl gap-5 text-left sm:grid-cols-3 sm:text-center">
            <div className="flex items-start gap-3 sm:flex-col sm:items-center sm:gap-1.5">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#8a1c2d]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9f7024]">
                  Date
                </p>
                <p className="font-[var(--font-serif)] text-lg font-semibold text-[#3a1219]">
                  {wedding.date}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:flex-col sm:items-center sm:gap-1.5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#8a1c2d]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9f7024]">
                  Muhurtham
                </p>
                <p className="font-[var(--font-serif)] text-lg font-semibold text-[#3a1219]">
                  {wedding.time}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:flex-col sm:items-center sm:gap-1.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8a1c2d]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9f7024]">
                  Venue
                </p>
                <p className="font-[var(--font-serif)] text-lg font-semibold text-[#3a1219]">
                  {wedding.venueName}
                </p>
              </div>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-[#5c3d32]">
            <span className="font-semibold text-[#46121b]">Address:</span> {wedding.address}
          </p>

          <p className="mt-4 font-[var(--font-serif)] text-lg italic text-[#6e1a28]">
            {copy.weddingDetails.note}
          </p>

          <div className="mt-8 flex justify-center">
            <button
              id="btn-save-calendar"
              type="button"
              onClick={downloadCalendarInvite}
              className="inline-flex items-center gap-2 rounded-full bg-[#661926] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#fbf4e4] shadow-lg transition hover:bg-[#46121b] active:scale-95"
            >
              <CalendarPlus className="h-4 w-4 text-[#f1d898]" />
              Save to Calendar
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
