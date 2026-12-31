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
  const steps = useMemo(() => {
    const minutes = stepMinutes(idea.steps, slot)
    // Questions shouldn't be cut off mid-conversation, so those steps wait for the couple.
    return idea.steps.map((s, i) => ({ seconds: minutes[i]! * 60, waits: Boolean(s.prompts) }))
  }, [idea, slot])

  const session = useSession(steps)
  const { step, done, running, waiting } = session
  const [sound, setSound] = useState(true)
  // Questions passed in each step, so going back to a step picks up where it stopped.
  const [passed, setPassed] = useState<Record<number, number>>({})
  useWakeLock(running && !done)

  // Rises with every step, on the finish, and when the time of a waiting step is up.
  const marker = step + (waiting ? 0.5 : 0)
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

  const { text, prompts } = idea.steps[step]!
  const nextLabel = step === steps.length - 1 ? 'Završi' : 'Dalje'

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
        <p>{idea.title}, korak {step + 1} od {steps.length}</p>
        {waiting ? (
          <p className="clock no-rush">Bez žurbe</p>
        ) : (
          <p className="clock" role="timer">{clock(session.stepLeft)}</p>
        )}
        <p aria-live="polite">
          {waiting && `Vrijeme za ovaj korak je prošlo. Kad ste spremni, dodirnite „${nextLabel}”.`}
        </p>
        <h1 aria-live="polite">{text}</h1>
        {prompts && (
          <Questions
            list={prompts}
            passed={passed[step] ?? 0}
            onChange={(count) => setPassed({ ...passed, [step]: count })}
          />
        )}
      </div>
      <div className="controls">
        <button type="button" onClick={session.back} disabled={step === 0}>Natrag</button>
        <button
          type="button"
          className={waiting ? undefined : 'primary'}
          onClick={session.toggle}
          disabled={waiting}
        >
          {running ? 'Pauza' : 'Nastavi'}
        </button>
        <button type="button" className={waiting ? 'primary' : undefined} onClick={session.next}>
          {nextLabel}
        </button>
      </div>
    </main>
  )
}

interface QuestionsProps {
  list: string[]
  passed: number
  onChange: (passed: number) => void
}

function Questions({ list, passed, onChange }: QuestionsProps) {
  const question = list[passed]
  const isLast = passed === list.length - 1
  return (
    <div className="prompt">
      <div aria-live="polite">
        <p>{question ?? 'Prošli ste sva pitanja.'}</p>
        <small>{question ? `Pitanje ${passed + 1} od ${list.length}` : 'Nastavite razgovor ili krenite dalje.'}</small>
      </div>
      <button type="button" onClick={() => onChange(question ? passed + 1 : 0)}>
        {!question ? 'Pitanja ispočetka' : isLast ? 'Završi pitanja' : 'Sljedeće pitanje'}
      </button>
    </div>
  )
}
