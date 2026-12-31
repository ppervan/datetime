import { Link } from 'react-router'
import { useLanguage } from '../lib/useLanguage'

export function NotFoundPage() {
  const { ui, path } = useLanguage()
  return (
    <main className="plain">
      <title>{`${ui.notFound} | Date Time`}</title>
      <h1>{ui.notFoundTitle}</h1>
      <p>{ui.notFoundText}</p>
      <Link className="primary" to={path('/')}>{ui.toStart}</Link>
    </main>
  )
}
