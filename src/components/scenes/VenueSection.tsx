import { useState } from 'react'
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react'
import { WEDDING_CONFIG, type EventDetails } from '../../config/weddingConfig'
import { OrnamentalDivider } from '../ui/OrnamentalDivider'

function VenueCard({
  event,
  accentLabel,
  idSuffix,
}: {
  event: EventDetails
  accentLabel: string
  idSuffix: string
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${event.venueName}, ${event.address}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      // clipboard fallback ignored
    }
  }

  return (
    <div className="glass-mandapam flex h-full flex-col overflow-hidden rounded-3xl">
      <div className="p-6 sm:p-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#dfb560]">
          {accentLabel} · <span className="font-[var(--font-tamil)]">{event.tamilTitle}</span>
        </p>
        <h3 className="mt-2 font-[var(--font-display)] text-2xl font-medium text-[#fff8e7]">
          {event.venueName}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-[#f1d898]">
          {event.date} · {event.time}
        </p>

        <div className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#f0e3c7]">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#dfb560]" />
          <div>
            <p>{event.address}</p>
            <p className="mt-0.5 text-xs text-[#d7c29a]/75">{event.landmark}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            id={`btn-directions-${idSuffix}`}
            href={event.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b88628] via-[#dfb560] to-[#b88628] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#22080d] transition hover:brightness-110 active:scale-95"
          >
            <Navigation className="h-3.5 w-3.5" />
            Get Directions
            <ExternalLink className="h-3 w-3 opacity-80" />
          </a>

          <button
            id={`btn-copy-${idSuffix}`}
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-[#dfb560]/35 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#f1d898] transition hover:border-[#f1d898] hover:text-white active:scale-95"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy Address'}
          </button>
        </div>
      </div>

      {/* Embedded Google Map */}
      <div className="mt-auto h-56 w-full border-t border-[#dfb560]/20 bg-[#1a070a]">
        <iframe
          title={`${event.title} Google Map Location`}
          src={event.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0 grayscale-[20%] contrast-[1.05]"
        />
      </div>
    </div>
  )
}

/**
 * Scene 08 — Final wedding venue & Google Maps location section supporting
 * separate Reception and Wedding halls cleanly.
 */
export function VenueSection() {
  const { wedding, reception, hasSeparateReceptionVenue, copy, bride, groom, hashtag } = WEDDING_CONFIG

  return (
    <section
      id="venue"
      className="relative bg-gradient-to-b from-[#170609] to-[#120407] px-5 pb-20 pt-24 sm:px-8 sm:pt-32"
    >
      <div className="reveal-section mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#dfb560]">
            Scene 08 · Wedding Location
          </p>
          <h2 className="mt-3 font-[var(--font-display)] text-3xl font-medium tracking-[0.04em] text-[#fff8e7] sm:text-5xl">
            {copy.venue.heading}
          </h2>
          <OrnamentalDivider className="my-5" />
          <p className="font-[var(--font-serif)] text-xl italic text-[#f1e2c2]/90">
            {copy.venue.subheading}
          </p>
        </div>

        <div
          className={`mt-12 grid gap-7 ${hasSeparateReceptionVenue ? 'lg:grid-cols-2' : 'mx-auto max-w-2xl'}`}
        >
          {hasSeparateReceptionVenue && (
            <VenueCard event={reception} accentLabel="Reception Evening" idSuffix="reception" />
          )}
          <VenueCard event={wedding} accentLabel="Wedding Muhurtham" idSuffix="wedding" />
        </div>

        {/* Closing Auspicious Footer */}
        <footer className="mt-20 border-t border-[#dfb560]/20 pt-10 text-center">
          <p className="font-[var(--font-tamil)] text-base tracking-[0.18em] text-[#f1d898]">
            {WEDDING_CONFIG.auspiciousSymbol} · {WEDDING_CONFIG.sloka}
          </p>
          <p className="mt-3 font-[var(--font-display)] text-xl tracking-[0.1em] text-[#fff8e7]">
            {bride.firstName} &amp; {groom.firstName}
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.26em] text-[#dfb560]/80">{hashtag}</p>
          <p className="mt-5 text-[11px] text-[#d7c29a]/55">
            Traditional Tamil Nadu Hindu Wedding Invitation · Editable template prototype
          </p>
        </footer>
      </div>
    </section>
  )
}
