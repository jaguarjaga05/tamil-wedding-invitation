import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { WeddingCanvas } from './three/WeddingCanvas'
import { ReceptionEntranceScene } from './components/scenes/ReceptionEntranceScene'
import { ReceptionHallScene } from './components/scenes/ReceptionHallScene'
import { ReceptionDetailsScene } from './components/scenes/ReceptionDetailsScene'
import { VinayagarPrayerScene } from './components/scenes/VinayagarPrayerScene'
import { WeddingMandapamScene } from './components/scenes/WeddingMandapamScene'
import { WeddingDetailsScene } from './components/scenes/WeddingDetailsScene'
import { WishesSection } from './components/scenes/WishesSection'
import { VenueSection } from './components/scenes/VenueSection'
import { FloatingControls } from './components/ui/FloatingControls'
import { FallbackCinema } from './components/ui/FallbackCinema'
import { clamp01, detectDeviceCapabilities, rangeFade } from './utils/deviceSupport'
import { ambientAudio } from './utils/ambientAudio'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const scrollTrackRef = useRef<HTMLDivElement>(null)
  const scrollProgressRef = useRef(0)

  const [uiProgress, setUiProgress] = useState(0)
  const [showStage, setShowStage] = useState(true)
  const [showSceneDots, setShowSceneDots] = useState(true)
  const [isAudioPlaying, setIsAudioPlaying] = useState(false)
  const [webglLost, setWebglLost] = useState(false)

  const caps = useMemo(() => detectDeviceCapabilities(), [])
  const use3D = caps.supportsWebGL && !caps.prefersReducedMotion && !webglLost

  const syncScrollProgress = useCallback(() => {
    const track = scrollTrackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight)
    const nextProgress = clamp01(-rect.top / scrollable)

    scrollProgressRef.current = nextProgress
    setUiProgress(nextProgress)

    // Keep the fixed 3D stage active until the editorial sections cover it completely
    const stageVisible = rect.bottom > 0
    setShowStage(stageVisible)
    setShowSceneDots(rect.bottom > window.innerHeight * 0.45)
  }, [])

  useEffect(() => {
    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        syncScrollProgress()
      })
    }

    syncScrollProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    // Keep GSAP ScrollTrigger solely for smooth entrance reveals on Scenes 06–08
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        )
      })
    })

    const timer = window.setTimeout(() => {
      syncScrollProgress()
      ScrollTrigger.refresh()
    }, 200)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      ctx.revert()
      ambientAudio.stop()
    }
  }, [syncScrollProgress])

  const handleToggleAudio = () => {
    const nowPlaying = ambientAudio.toggle()
    setIsAudioPlaying(nowPlaying)
  }

  const handleJumpToProgress = (targetProgress: number) => {
    const track = scrollTrackRef.current
    if (!track) return
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight)
    const trackTop = track.getBoundingClientRect().top + window.scrollY
    const targetY = trackTop + scrollable * targetProgress
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }

  const handleJumpToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  // Smooth, overlapping opacity windows across all 5 storytelling scenes (no blank gaps)
  const opEntrance = rangeFade(uiProgress, -0.05, 0.0, 0.14, 0.21)
  const opHall = rangeFade(uiProgress, 0.16, 0.22, 0.32, 0.38)
  const opReceptionDetails = rangeFade(uiProgress, 0.33, 0.39, 0.50, 0.56)
  const opVinayagar = rangeFade(uiProgress, 0.51, 0.57, 0.69, 0.75)
  const opMuhurtham = rangeFade(uiProgress, 0.70, 0.76, 0.96, 1.05)
  const isFinale = uiProgress >= 0.89

  return (
    <main className="relative min-h-screen w-full bg-[#170609] text-[#fbf4e4]">
      <FloatingControls
        activeProgress={uiProgress}
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={handleToggleAudio}
        onJumpToProgress={handleJumpToProgress}
        onJumpToSection={handleJumpToSection}
        showSceneDots={showSceneDots}
      />

      {/* Fixed Full-Viewport 3D Stage (works reliably across Safari, Android, iOS & WhatsApp WebView) */}
      <div
        aria-hidden={!showStage}
        className={`fixed inset-0 z-0 h-[100dvh] w-full overflow-hidden bg-[#170609] transition-opacity duration-300 ${
          showStage ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="absolute inset-0 z-0">
          {use3D ? (
            <WeddingCanvas
              scrollProgress={scrollProgressRef}
              dpr={caps.dpr}
              isLowEndMobile={caps.isLowEndMobile}
              onContextLost={() => setWebglLost(true)}
            />
          ) : (
            <FallbackCinema
              progress={uiProgress}
              prefersReducedMotion={caps.prefersReducedMotion}
            />
          )}
        </div>

        {/* Subtle cinematic vignette ensuring crisp readable text over all scenes */}
        <div className="scrim-vignette pointer-events-none absolute inset-0 z-10" />

        {/* Synchronized Scene Overlays (Scenes 01–05) */}
        <div className="pointer-events-none absolute inset-0 z-20">
          <ReceptionEntranceScene opacity={opEntrance} />
          <ReceptionHallScene opacity={opHall} />
          <ReceptionDetailsScene opacity={opReceptionDetails} />
          <VinayagarPrayerScene opacity={opVinayagar} />
          <WeddingMandapamScene opacity={opMuhurtham} isFinale={isFinale} />
        </div>

        {/* Subtle bottom scroll progress thread */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-[#dfb560]/15">
          <div
            className="h-full bg-gradient-to-r from-[#b88628] via-[#f1d898] to-[#dfb560]"
            style={{ width: `${Math.round(uiProgress * 100)}%` }}
          />
        </div>
      </div>

      {/* Scroll Spacer Track driving the 5 continuous 3D scenes */}
      <div
        ref={scrollTrackRef}
        className="pointer-events-none relative z-0 w-full"
        style={{ height: caps.prefersReducedMotion ? '500vh' : '600vh' }}
      />

      {/* Scenes 06–08: Editorial Wedding Details, Interactive Wishes & Venues slide cleanly over the stage */}
      <div className="relative z-30 bg-[#170609] shadow-[0_-24px_60px_rgba(0,0,0,0.65)]">
        <WeddingDetailsScene />
        <WishesSection />
        <VenueSection />
      </div>
    </main>
  )
}

export default App
