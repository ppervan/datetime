import '@fontsource-variable/figtree'
import '@fontsource-variable/gabarito'
import './styles.css'
import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Outlet } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Layout } from './components/Layout'
import { restoreLanguage } from './lib/language'
import { useLanguage } from './lib/useLanguage'
import { FavouritesPage } from './pages/FavouritesPage'
import { HomePage } from './pages/HomePage'
import { IdeaPage } from './pages/IdeaPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SessionPage } from './pages/SessionPage'

function Root() {
  const { language } = useLanguage()
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])
  return <Outlet />
}

// One route for both languages, so switching keeps the page and its state.
const routes = [
  {
    element: <Root />,
    children: [
      {
        element: <Layout />,
        children: [
          { path: '/en?', element: <HomePage /> },
          { path: '/en?/ideja/:id', element: <IdeaPage /> },
          { path: '/en?/spremljeno', element: <FavouritesPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      { path: '/en?/ideja/:id/start', element: <SessionPage /> },
    ],
  },
]
restoreLanguage(import.meta.env.BASE_URL)
const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL })

// The built page has its own title for search and link previews. From here on React sets it.
document.querySelector('head > title')?.remove()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
