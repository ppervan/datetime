import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { findIdeas, useFavourites } from '../lib/favourites'
import { Circles } from './Circles'
import { Heart } from './Heart'

export function Layout() {
  const saved = findIdeas(useFavourites()).length
  return (
    <>
      <header className="top">
        <Link to="/" className="brand">
          <Circles together={0.5} />
          Date Time
        </Link>
        <NavLink to="/spremljeno" className="saved-link">
          <Heart full={saved > 0} />
          Spremljeno{saved > 0 && ` (${saved})`}
        </NavLink>
      </header>
      <Outlet />
      <ScrollRestoration />
    </>
  )
}
