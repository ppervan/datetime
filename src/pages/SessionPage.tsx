import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { Circles } from '../components/Circles'
import { HeartButton } from '../components/Heart'
import { LanguageSwitch } from '../components/LanguageSwitch'
import { IDEAS } from '../data/ideas.hr'
import type { Idea } from '../data/types'
import { clampSlot, clock, stepMinutes } from '../lib/duration'
import { readFilters, writeFilters } from '../lib/filters'
import { useLanguage } from '../lib/useLanguage'
import { chime, useSession, useWakeLock } from '../lib/useSession'
import { NotFoundPage } from './NotFoundPage'

export function SessionPage() {
  const { id } = useParams()
  const idea = IDEAS.find((i) => i.id === id)
  return idea ? <Session idea={idea} /> : <NotFoundPage />
}

function Session({ idea }: { idea: Idea }) {
  const { ui, path, textOf } = useLanguage()
  const texts = textOf(idea)
  const { title } = texts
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
        <title>{`${ui.finished}: ${title}`}</title>
        <Circles together={1} />
        <div className="now">
          <h1>{ui.finishedTitle}</h1>
          <p>{ui.finishedText}</p>
        </div>
        <div className="controls">
          <HeartButton idea={idea} withText />
          <Link className="primary" to={path(`/${search}`)}>{ui.newIdea}</Link>
        </div>
      </main>
    )
  }

  const { text, prompts } = texts.steps[step]!
  const nextLabel = step === steps.length - 1 ? ui.finish : ui.next

  return (
    <main className="session">
      <title>{`${title} | Date Time`}</title>
      <nav>
        <Link to={path(`/ideja/${idea.id}${search}`)}>{ui.stop}</Link>
        <LanguageSwitch />
        <button type="button" aria-pressed={sound} onClick={() => setSound(!sound)}>
          {ui.sound(sound)}
        </button>
      </nav>
      <Circles together={session.progress} />
      <div className="now">
        <p>{title}, {ui.step(step + 1, steps.length)}</p>
        {waiting ? (
          <p className="clock no-rush">{ui.noRush}</p>
        ) : (
          <p className="clock" role="timer">{clock(session.stepLeft)}</p>
        )}
        <p aria-live="polite">
          {waiting && ui.timeUp(nextLabel)}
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
        <button type="button" onClick={session.back} disabled={step === 0}>{ui.back}</button>
        <button
          type="button"
          className={waiting ? undefined : 'primary'}
          onClick={session.toggle}
          disabled={waiting}
        >
          {running ? ui.pause : ui.resume}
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
  const { ui } = useLanguage()
  const question = list[passed]
  const isLast = passed === list.length - 1
  return (
    <div className="prompt">
      <div aria-live="polite">
        <p>{question ?? ui.allPassed}</p>
        <small>{question ? ui.question(passed + 1, list.length) : ui.carryOn}</small>
      </div>
      <button type="button" onClick={() => onChange(question ? passed + 1 : 0)}>
        {!question ? ui.restartQuestions : isLast ? ui.finishQuestions : ui.nextQuestion}
      </button>
    </div>
  )
}
