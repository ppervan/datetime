import { useState } from 'react'
import { Link } from 'react-router'
import { IdeaList } from '../components/IdeaList'
import { findIdeas, useFavourites } from '../lib/favourites'

export function FavouritesPage() {
  const saved = useFavourites()
  // Un-hearted ideas stay listed until the page is left, so a slip can be undone.
  const [atOpen] = useState(saved)
  const added = saved.filter((id) => !atOpen.includes(id))
  const ideas = findIdeas([...added, ...atOpen])

  return (
    <main className="plain">
      <title>Spremljeno | Date Time</title>
      <h1>Spremljeno za poslije</h1>
      {ideas.length > 0 ? (
        <>
          <p>Ideje se čuvaju samo u ovom pregledniku, na ovom uređaju.</p>
          <IdeaList ideas={ideas} />
        </>
      ) : (
        <>
          <p>Dodirnite srce uz ideju koja vam se sviđa i čekat će vas ovdje, na ovom uređaju.</p>
          <Link className="primary" to="/">Pronađi prvu ideju</Link>
        </>
      )}
    </main>
  )
}
