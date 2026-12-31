import { useState } from 'react'
import { Link } from 'react-router'
import { IdeaList } from '../components/IdeaList'
import { findIdeas, useFavourites } from '../lib/favourites'
import { useLanguage } from '../lib/useLanguage'

export function FavouritesPage() {
  const { ui, path } = useLanguage()
  const saved = useFavourites()
  // Un-hearted ideas stay listed until the page is left, so a slip can be undone.
  const [atOpen] = useState(saved)
  const added = saved.filter((id) => !atOpen.includes(id))
  const ideas = findIdeas([...added, ...atOpen])

  return (
    <main className="plain">
      <title>{`${ui.saved} | Date Time`}</title>
      <h1>{ui.savedTitle}</h1>
      {ideas.length > 0 ? (
        <>
          <p>{ui.savedNote}</p>
          <IdeaList ideas={ideas} />
        </>
      ) : (
        <>
          <p>{ui.savedEmpty}</p>
          <Link className="primary" to={path('/')}>{ui.findFirst}</Link>
        </>
      )}
    </main>
  )
}
