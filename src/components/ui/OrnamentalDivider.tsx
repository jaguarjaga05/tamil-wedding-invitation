interface OrnamentalDividerProps {
  tone?: 'gold' | 'maroon'
  className?: string
}

/**
 * Subtle traditional South Indian lotus & temple-line divider ornament.
 */
export function OrnamentalDivider({ tone = 'gold', className = '' }: OrnamentalDividerProps) {
  const stroke = tone === 'gold' ? '#dfb560' : '#8a1c2d'
  const fill = tone === 'gold' ? '#f1d898' : '#b88628'

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background:
            tone === 'gold'
              ? 'linear-gradient(90deg, transparent, rgba(223,181,96,0.75))'
              : 'linear-gradient(90deg, transparent, rgba(138,28,45,0.55))',
        }}
      />
      <svg width="26" height="16" viewBox="0 0 26 16" fill="none">
        <path
          d="M13 1C14.8 4.8 18 7.5 22 8C18 8.5 14.8 11.2 13 15C11.2 11.2 8 8.5 4 8C8 7.5 11.2 4.8 13 1Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill={fill}
          fillOpacity="0.22"
        />
        <circle cx="13" cy="8" r="2" fill={fill} />
      </svg>
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background:
            tone === 'gold'
              ? 'linear-gradient(90deg, rgba(223,181,96,0.75), transparent)'
              : 'linear-gradient(90deg, rgba(138,28,45,0.55), transparent)',
        }}
      />
    </div>
  )
}
