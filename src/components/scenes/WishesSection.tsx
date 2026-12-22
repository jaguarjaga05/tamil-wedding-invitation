import { useEffect, useState, type FormEvent } from 'react'
import { Heart, Send, Sparkles, CheckCircle2 } from 'lucide-react'
import { WEDDING_CONFIG, type WishEntry } from '../../config/weddingConfig'
import { OrnamentalDivider } from '../ui/OrnamentalDivider'

const STORAGE_KEY = 'tamil-wedding-wishes-v1'

/**
 * Scene 07 — Interactive Congratulations and Wishes guestbook with validation,
 * thank-you feedback, and localStorage persistence.
 */
export function WishesSection() {
  const [wishes, setWishes] = useState<WishEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore storage read errors
    }
    return [...WEDDING_CONFIG.initialWishes]
  })

  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes))
    } catch {
      // ignore quota errors
    }
  }, [wishes])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedMsg = message.trim()

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).')
      return
    }
    if (trimmedMsg.length < 6) {
      setError('Please write a short blessing or wish for the couple.')
      return
    }

    const newWish: WishEntry = {
      id: `wish-${Date.now()}`,
      name: trimmedName,
      message: trimmedMsg,
      timestamp: 'Just now · With Blessings',
    }

    setWishes((prev) => [newWish, ...prev])
    setName('')
    setMessage('')
    setError('')
    setSubmitted(true)

    window.setTimeout(() => setSubmitted(false), 6000)
  }

  return (
    <section
      id="wishes"
      className="relative bg-gradient-to-b from-[#1d080c] via-[#260b10] to-[#170609] px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="reveal-section mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#dfb560]">
            Scene 07 · Blessings &amp; Wishes
          </p>
          <h2 className="mt-3 font-[var(--font-display)] text-3xl font-medium leading-tight tracking-[0.04em] text-[#fff8e7] sm:text-5xl">
            {WEDDING_CONFIG.copy.wishes.heading}
          </h2>
          <OrnamentalDivider className="my-5" />
          <p className="font-[var(--font-serif)] text-xl italic leading-relaxed text-[#f1e2c2]/90">
            {WEDDING_CONFIG.copy.wishes.subheading}
          </p>
        </div>

        {/* Wishes Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-mandapam mx-auto mt-12 max-w-xl rounded-3xl p-6 sm:p-8"
        >
          <div className="space-y-4">
            <div>
              <label
                htmlFor="wish-name"
                className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.24em] text-[#f1d898]"
              >
                Your Name
              </label>
              <input
                id="wish-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (error) setError('')
                }}
                maxLength={80}
                placeholder="e.g., Meena & Ramesh Family"
                className="w-full rounded-xl border border-[#dfb560]/30 bg-[#170609]/65 px-4 py-3 text-sm text-[#fff8e7] placeholder-[#d7c29a]/45 outline-none transition focus:border-[#f1d898] focus:ring-2 focus:ring-[#dfb560]/25"
              />
            </div>

            <div>
              <label
                htmlFor="wish-message"
                className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.24em] text-[#f1d898]"
              >
                Congratulations &amp; Blessings
              </label>
              <textarea
                id="wish-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value)
                  if (error) setError('')
                }}
                maxLength={400}
                placeholder="Share your blessings, memories, or warm wishes for Ananya & Karthikeyan..."
                className="w-full resize-none rounded-xl border border-[#dfb560]/30 bg-[#170609]/65 px-4 py-3 text-sm leading-relaxed text-[#fff8e7] placeholder-[#d7c29a]/45 outline-none transition focus:border-[#f1d898] focus:ring-2 focus:ring-[#dfb560]/25"
              />
              <p className="mt-1 text-right text-[11px] text-[#d7c29a]/60">
                {message.length}/400
              </p>
            </div>

            {error && (
              <p role="alert" className="rounded-lg border border-[#e05263]/40 bg-[#4a1019]/70 px-3.5 py-2 text-xs text-[#ffd2d7]">
                {error}
              </p>
            )}

            {submitted && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-[#dfb560]/45 bg-[#3e260c]/60 px-4 py-3 text-left text-xs text-[#fbf4e4]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f1d898]" />
                <div>
                  <p className="font-semibold text-[#f1d898]">
                    {WEDDING_CONFIG.copy.wishes.thankYouTitle}
                  </p>
                  <p className="mt-0.5 text-[#f0e3c7]">
                    {WEDDING_CONFIG.copy.wishes.thankYouBody}
                  </p>
                </div>
              </div>
            )}

            <button
              id="btn-submit-wish"
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b88628] via-[#dfb560] to-[#b88628] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#22080d] shadow-lg transition hover:brightness-110 active:scale-[0.99]"
            >
              <Send className="h-3.5 w-3.5" />
              Send Blessings
            </button>
          </div>
        </form>

        {/* Displayed Wishes Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {wishes.map((wish) => (
            <article
              key={wish.id}
              className="glass-mandapam flex flex-col justify-between rounded-2xl p-6 transition hover:border-[#f1d898]/45"
            >
              <div>
                <Sparkles className="mb-3 h-4 w-4 text-[#dfb560]/80" />
                <p className="font-[var(--font-serif)] text-lg leading-relaxed text-[#f7ecd2]">
                  “{wish.message}”
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#dfb560]/18 pt-3.5">
                <div>
                  <p className="text-sm font-medium text-[#f1d898]">{wish.name}</p>
                  <p className="text-[11px] text-[#d7c29a]/70">{wish.timestamp}</p>
                </div>
                <Heart className="h-4 w-4 text-[#c93b4b]" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
