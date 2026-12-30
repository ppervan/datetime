import { Link } from 'react-router'
import { categoryName } from '../data/categories'
import type { Idea } from '../data/types'
import { SEASON_LABELS } from '../lib/season'
import { CategoryIcon } from './CategoryIcon'
import { HeartButton } from './Heart'

/** Short facts shown next to the category, e.g. "besplatno, za toplije dane". */
export const ideaFacts = (idea: Idea) =>
  [idea.free && 'besplatno', idea.season && SEASON_LABELS[idea.season]].filter(Boolean)

export function IdeaList({ ideas, search = '' }: { ideas: Idea[]; search?: string }) {
  return (
    <ul className="idea-list">
      {ideas.map((idea) => (
        <li key={idea.id}>
          <Link to={`/ideja/${idea.id}${search}`}>
            <CategoryIcon id={idea.category} />
            <span>
              <strong>{idea.title}</strong>
              <small>
                {[categoryName(idea.category), `${idea.min} do ${idea.max} min`, ...ideaFacts(idea)].join(', ')}
              </small>
            </span>
          </Link>
          <HeartButton idea={idea} />
        </li>
      ))}
    </ul>
  )
}
