import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { findIdeas, useFavourites } from '../lib/favourites'
import { useLanguage } from '../lib/useLanguage'
import { Circles } from './Circles'
import { Heart } from './Heart'
import { LanguageSwitch } from './LanguageSwitch'

export function Layout() {
  const { ui, path } = useLanguage()
  const saved = findIdeas(useFavourites()).length
  return (
    <>
      <header className="top">
        <Link to={path('/')} className="brand">
          <Circles together={0.5} />
          Date Time
        </Link>
        <LanguageSwitch />
        <NavLink to={path('/spremljeno')} className="saved-link">
          <Heart full={saved > 0} />
          <span><span className="word">{ui.saved}</span>{saved > 0 && ` (${saved})`}</span>
        </NavLink>
      </header>
      <Outlet />
      <ScrollRestoration />
    </>
  )
}
