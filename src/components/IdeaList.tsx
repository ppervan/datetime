import { Link } from 'react-router'
import type { Idea } from '../data/types'
import { useLanguage } from '../lib/useLanguage'
import { CategoryIcon } from './CategoryIcon'
import { HeartButton } from './Heart'

/** Category and other short facts, e.g. "Kuhinja, besplatno, za toplije dane". */
export function IdeaFacts({ idea, withRange = false }: { idea: Idea; withRange?: boolean }) {
  const { ui } = useLanguage()
  return [
    ui.categories[idea.category].name,
    withRange && ui.range(idea.min, idea.max),
    idea.free && ui.free,
    idea.season && ui.seasons[idea.season],
  ]
    .filter(Boolean)
    .join(', ')
}

export function IdeaList({ ideas, search = '' }: { ideas: Idea[]; search?: string }) {
  const { path, textOf } = useLanguage()
  return (
    <ul className="idea-list">
      {ideas.map((idea) => (
        <li key={idea.id}>
          <Link to={path(`/ideja/${idea.id}${search}`)}>
            <CategoryIcon id={idea.category} />
            <span>
              <strong>{textOf(idea).title}</strong>
              <small><IdeaFacts idea={idea} withRange /></small>
            </span>
          </Link>
          <HeartButton idea={idea} />
        </li>
      ))}
    </ul>
  )
}
