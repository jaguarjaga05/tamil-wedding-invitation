import { Volume2, VolumeX, CalendarHeart } from 'lucide-react'
import { WEDDING_CONFIG } from '../../config/weddingConfig'

interface FloatingControlsProps {
  activeProgress: number
  isAudioPlaying: boolean
  onToggleAudio: () => void
  onJumpToProgress: (progress: number) => void
  onJumpToSection: (id: string) => void
  showSceneDots: boolean
}

const SCENE_WINDOWS = [
  { start: 0.0, end: 0.18 },
  { start: 0.18, end: 0.35 },
  { start: 0.35, end: 0.53 },
  { start: 0.53, end: 0.72 },
  { start: 0.72, end: 1.05 },
]

export function FloatingControls({
  activeProgress,
  isAudioPlaying,
  onToggleAudio,
  onJumpToProgress,
  onJumpToSection,
  showSceneDots,
}: FloatingControlsProps) {
  const activeIdx = Math.max(
    0,
    SCENE_WINDOWS.findIndex((w) => activeProgress >= w.start && activeProgress < w.end)
  )

  return (
    <>
      {/* Minimal top-right audio & quick jump controls */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        <button
          id="btn-jump-details"
          type="button"
          onClick={() => onJumpToSection('wedding-details')}
          className="glass-mandapam flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#f1d898] transition hover:border-[#f1d898]/60 hover:text-white active:scale-95"
          title="Jump to Wedding Details"
        >
          <CalendarHeart className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Details</span>
        </button>

        <button
          id="btn-toggle-audio"
          type="button"
          onClick={onToggleAudio}
          aria-label={isAudioPlaying ? 'Mute temple ambience' : 'Play temple ambience'}
          title={isAudioPlaying ? 'Mute ambient drone' : 'Play gentle temple bell & drone'}
          className="glass-mandapam flex h-9 w-9 items-center justify-center rounded-full text-[#f1d898] transition hover:border-[#f1d898]/60 hover:text-white active:scale-95"
        >
          {isAudioPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
      </div>

      {/* Desktop vertical scene indicator rail visible during the 3D journey */}
      <nav
        aria-label="Wedding scene navigation"
        className={`fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 transition-opacity duration-500 md:flex ${
          showSceneDots ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {WEDDING_CONFIG.sceneMarkers.map((marker, idx) => {
          const isActive = idx === activeIdx
          return (
            <button
              key={marker.id}
              type="button"
              onClick={() => onJumpToProgress(marker.progress)}
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <span
                className={`text-[10px] uppercase tracking-[0.2em] transition ${
                  isActive
                    ? 'text-[#f1d898] opacity-100'
                    : 'text-[#fbf4e4]/70 opacity-0 group-hover:opacity-100'
                }`}
              >
                {marker.shortLabel}
              </span>
              <span
                className={`block rounded-full border transition-all duration-300 ${
                  isActive
                    ? 'h-3 w-3 border-[#f1d898] bg-[#dfb560] shadow-[0_0_10px_rgba(223,181,96,0.7)]'
                    : 'h-2 w-2 border-[#dfb560]/50 bg-[#2b0b11]/70 group-hover:border-[#f1d898]'
                }`}
              />
            </button>
          )
        })}
      </nav>

      {/* Mobile compact bottom chapter switcher pill so all 5 scenes are tappable on Android & iPhone */}
      <nav
        aria-label="Mobile wedding scenes"
        className={`glass-mandapam fixed bottom-3 left-1/2 z-40 flex max-w-[95vw] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full px-1.5 py-1 transition-opacity duration-500 md:hidden ${
          showSceneDots ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {WEDDING_CONFIG.sceneMarkers.map((marker, idx) => {
          const isActive = idx === activeIdx
          return (
            <button
              key={marker.id}
              type="button"
              onClick={() => onJumpToProgress(marker.progress)}
              className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] transition ${
                isActive
                  ? 'bg-[#dfb560] text-[#22080d]'
                  : 'text-[#f7ecd2]/80 hover:text-white'
              }`}
            >
              {marker.shortLabel}
            </button>
          )
        })}
      </nav>
    </>
  )
}
