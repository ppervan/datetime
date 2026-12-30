import '@fontsource-variable/figtree'
import '@fontsource-variable/gabarito'
import './styles.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Layout } from './components/Layout'
import { FavouritesPage } from './pages/FavouritesPage'
import { HomePage } from './pages/HomePage'
import { IdeaPage } from './pages/IdeaPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SessionPage } from './pages/SessionPage'

const routes = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/ideja/:id', element: <IdeaPage /> },
      { path: '/spremljeno', element: <FavouritesPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  { path: '/ideja/:id/start', element: <SessionPage /> },
]
const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL })

// The built page has its own title for search and link previews. From here on React sets it.
document.querySelector('head > title')?.remove()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
