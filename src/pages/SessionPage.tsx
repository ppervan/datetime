import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { Circles } from '../components/Circles'
import { HeartButton } from '../components/Heart'
import { IDEAS } from '../data/ideas'
import type { Idea } from '../data/types'
import { clampSlot, clock, stepMinutes } from '../lib/duration'
import { readFilters, writeFilters } from '../lib/filters'
import { chime, useSession, useWakeLock } from '../lib/useSession'
import { NotFoundPage } from './NotFoundPage'

export function SessionPage() {
  const { id } = useParams()
  const idea = IDEAS.find((i) => i.id === id)
  return idea ? <Session idea={idea} /> : <NotFoundPage />
}

function Session({ idea }: { idea: Idea }) {
  const [params] = useSearchParams()
  const requested = readFilters(params)
  const slot = clampSlot(idea, requested.slot)
  const search = writeFilters({ ...requested, slot })
  const minutes = useMemo(() => stepMinutes(idea.steps, slot), [idea, slot])

  const session = useSession(minutes)
  const { step, done, running } = session
  const [sound, setSound] = useState(true)
  const [prompt, setPrompt] = useState(0)
  useWakeLock(running && !done)

  // One marker per step plus the end, so the chime also plays on the finish.
  const marker = done ? minutes.length : step
  const last = useRef(marker)
  useEffect(() => {
    if (marker > last.current && sound) chime()
    last.current = marker
  }, [marker, sound])

  if (done) {
    return (
      <main className="session">
        <title>{`Gotovo: ${idea.title}`}</title>
        <Circles together={1} />
        <div className="now">
          <h1>To je bilo vaše vrijeme.</h1>
          <p>Ako vam je lijepo, ostanite još malo. Nitko ne mjeri.</p>
        </div>
        <div className="controls">
          <HeartButton idea={idea} withText />
          <Link className="primary" to={`/${search}`}>Nova ideja</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="session">
      <title>{`${idea.title} | Date Time`}</title>
      <nav>
        <Link to={`/ideja/${idea.id}${search}`}>Prekini</Link>
        <button type="button" aria-pressed={sound} onClick={() => setSound(!sound)}>
          Zvuk: {sound ? 'uključen' : 'isključen'}
        </button>
      </nav>
      <Circles together={session.progress} />
      <div className="now">
        <p>{idea.title}, korak {step + 1} od {minutes.length}</p>
        <p className="clock" role="timer">{clock(session.stepLeft)}</p>
        <h1 aria-live="polite">{idea.steps[step]!.text}</h1>
        {idea.prompts && (
          <div className="prompt">
            <p aria-live="polite">{idea.prompts[prompt % idea.prompts.length]}</p>
            <button type="button" onClick={() => setPrompt(prompt + 1)}>Sljedeće pitanje</button>
          </div>
        )}
      </div>
      <div className="controls">
        <button type="button" onClick={session.back} disabled={step === 0}>Natrag</button>
        <button type="button" className="primary" onClick={session.toggle}>
          {running ? 'Pauza' : 'Nastavi'}
        </button>
        <button type="button" onClick={session.next}>
          {step === minutes.length - 1 ? 'Završi' : 'Dalje'}
        </button>
      </div>
    </main>
  )
}
