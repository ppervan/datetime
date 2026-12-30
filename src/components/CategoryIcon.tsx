import type { ReactNode } from 'react'
import type { CategoryId } from '../data/types'

/** Every icon is a pair: one shape in each person's colour, pale where they meet. */
const ICONS: Record<CategoryId, ReactNode> = {
  igre: (
    <>
      <g transform="rotate(-12 22 26)">
        <rect className="one" x="6" y="10" width="32" height="32" rx="7" />
        <g className="dot"><circle cx="15" cy="19" r="3" /><circle cx="29" cy="33" r="3" /><circle cx="22" cy="26" r="3" /></g>
      </g>
      <g transform="rotate(14 44 42)">
        <rect className="two" x="30" y="28" width="28" height="28" rx="6" />
        <g className="dot"><circle cx="38" cy="36" r="2.7" /><circle cx="50" cy="48" r="2.7" /><circle cx="38" cy="48" r="2.7" /><circle cx="50" cy="36" r="2.7" /></g>
      </g>
    </>
  ),
  razgovor: (
    <>
      <path className="one" d="M14 8h24a10 10 0 0 1 10 10v10a10 10 0 0 1-10 10H20L8 47V37a10 10 0 0 1-4-9V18A10 10 0 0 1 14 8z" />
      <path className="two" d="M32 26h18a10 10 0 0 1 10 10v8a10 10 0 0 1-4 8v9l-10-7H32a10 10 0 0 1-10-10v-8a10 10 0 0 1 10-10z" />
      <path className="both" d="M32 26h16v2a10 10 0 0 1-10 10H22v-2a10 10 0 0 1 10-10z" />
    </>
  ),
  dodir: (
    <>
      <g className="hooks" transform="rotate(-14 32 32)">
        <path stroke="var(--one)" d="M7 19h20a13 13 0 0 1 0 26h-3" />
        <path stroke="var(--two)" d="M57 45H37a13 13 0 0 1 0-26h3" />
        <path stroke="var(--one)" strokeLinecap="butt" d="M39 36.5a13 13 0 0 1-12 8.5h-3" />
      </g>
    </>
  ),
  kretanje: (
    <>
      <g transform="rotate(-10 20 36)">
        <ellipse className="one" cx="20" cy="28" rx="10" ry="14" />
        <ellipse className="one" cx="21" cy="52" rx="7" ry="7.5" />
      </g>
      <g transform="rotate(10 45 26)">
        <ellipse className="two" cx="45" cy="18" rx="10" ry="14" />
        <ellipse className="two" cx="44" cy="42" rx="7" ry="7.5" />
      </g>
    </>
  ),
  kuhinja: (
    <>
      <g transform="rotate(-35 32 32)">
        <ellipse className="one" cx="32" cy="14" rx="9.5" ry="12.5" />
        <rect className="one" x="29" y="24" width="6" height="38" rx="3" />
      </g>
      <g transform="rotate(35 32 32)">
        <ellipse className="two" cx="32" cy="14" rx="9.5" ry="12.5" />
        <rect className="two" x="29" y="24" width="6" height="38" rx="3" />
      </g>
      <circle className="both" cx="32" cy="32" r="3.6" />
    </>
  ),
  stvaranje: (
    <>
      <g transform="rotate(20 20 32)">
        <path className="one" d="M13 8a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v36l-7 14-7-14z" />
        <path className="both" d="M13 44h14l-7 14z" />
      </g>
      <g transform="rotate(20 44 32)">
        <path className="two" d="M37 56a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4V20L44 6l-7 14z" />
        <path className="both" d="M37 20h14L44 6z" />
      </g>
    </>
  ),
  izlazak: (
    <>
      <circle className="both" cx="46" cy="15" r="8" />
      <path className="one" d="M2 56 21 18q3-5 6 0l19 38z" />
      <path className="two" d="M24 56l16-25q3-4 6 0l16 25z" />
    </>
  ),
  uspomene: (
    <>
      <g transform="rotate(-10 24 28)">
        <rect className="one" x="7" y="7" width="32" height="38" rx="4" />
        <rect className="both" x="12" y="12" width="22" height="22" rx="2" />
      </g>
      <g transform="rotate(9 42 38)">
        <rect className="two" x="27" y="20" width="31" height="37" rx="4" />
        <rect className="both" x="32" y="25" width="21" height="21" rx="2" />
      </g>
    </>
  ),
}

export function CategoryIcon({ id }: { id: CategoryId }) {
  return (
    <svg className="icon" viewBox="0 0 64 64" aria-hidden="true">
      {ICONS[id]}
    </svg>
  )
}
