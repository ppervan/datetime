import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <main className="plain">
      <title>Nije pronađeno | Date Time</title>
      <h1>Ove stranice nema</h1>
      <p>Poveznica je možda stara ili nepotpuna.</p>
      <Link className="primary" to="/">Na početak</Link>
    </main>
  )
}
