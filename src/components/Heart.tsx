import type { Idea } from '../data/types'
import { toggleFavourite, useFavourites } from '../lib/favourites'
import { useLanguage } from '../lib/useLanguage'

/** Outline when empty. When full, each half is one person's colour. */
export function Heart({ full }: { full: boolean }) {
  return (
    <svg className="heart-icon" viewBox="0 0 24 24" aria-hidden="true">
      {full ? (
        <>
          <path className="one" d="M12 20.8 3.9 12.9a5.1 5.1 0 0 1 7.2-7.2l.9.9z" />
          <path className="two" d="m12 20.8 8.1-7.9a5.1 5.1 0 0 0-7.2-7.2l-.9.9z" />
        </>
      ) : (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
          d="M12 20 4.6 12.7a4.6 4.6 0 0 1 6.5-6.5l.9.9.9-.9a4.6 4.6 0 0 1 6.5 6.5z"
        />
      )}
    </svg>
  )
}

export function HeartButton({ idea, withText = false }: { idea: Idea; withText?: boolean }) {
  const saved = useFavourites().includes(idea.id)
  const { ui, textOf } = useLanguage()
  const toggle = () => toggleFavourite(idea.id)
  return withText ? (
    <button type="button" className="heart-text" onClick={toggle}>
      <Heart full={saved} />
      {saved ? ui.saved : ui.save}
    </button>
  ) : (
    <button
      type="button"
      className="heart"
      aria-label={ui.saveIdea(textOf(idea).title)}
      aria-pressed={saved}
      onClick={toggle}
    >
      <Heart full={saved} />
    </button>
  )
}
