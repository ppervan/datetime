import { useId, type ReactNode } from 'react'

const R = 100

/** Two people as two circles. `together` runs from 0 (just touching) to 1 (one circle). */
export function Circles({ together, children }: { together: number; children?: ReactNode }) {
  const clip = useId()
  const shift = R * (1 - Math.min(1, Math.max(0, together)))
  const left = { transform: `translateX(${-shift}px)` }
  const right = { transform: `translateX(${shift}px)` }
  return (
    <div className="circles">
      <svg viewBox="0 0 400 200" aria-hidden="true">
        <clipPath id={clip}>
          <circle cx="200" cy="100" r={R} style={left} />
        </clipPath>
        <circle className="one" cx="200" cy="100" r={R} style={left} />
        <circle className="two" cx="200" cy="100" r={R} style={right} />
        <g clipPath={`url(#${clip})`}>
          <circle className="both" cx="200" cy="100" r={R} style={right} />
        </g>
      </svg>
      {children && <div className="circles-label">{children}</div>}
    </div>
  )
}
