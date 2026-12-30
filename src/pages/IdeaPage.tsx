import { useState } from 'react'
import { Link, useHref, useNavigate, useParams, useSearchParams } from 'react-router'
import { CategoryIcon } from '../components/CategoryIcon'
import { HeartButton } from '../components/Heart'
import { IdeaList, ideaFacts } from '../components/IdeaList'
import { categoryName } from '../data/categories'
import { IDEAS } from '../data/ideas'
import type { Idea } from '../data/types'
import { clampSlot, slotLabel, slotsFor, stepMinutes } from '../lib/duration'
import { matching, nextIdea, readFilters, writeFilters } from '../lib/filters'
import { NotFoundPage } from './NotFoundPage'

/** Ideas already shown since the app was opened. */
const seen = new Set<string>()

export function IdeaPage() {
  const { id } = useParams()
  const idea = IDEAS.find((i) => i.id === id)
  return idea ? <IdeaView key={idea.id} idea={idea} /> : <NotFoundPage />
}

function IdeaView({ idea }: { idea: Idea }) {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const [copied, setCopied] = useState(false)
  const path = useHref(`/ideja/${idea.id}`)

  const requested = readFilters(params)
  const filters = { ...requested, slot: clampSlot(idea, requested.slot) }
  const search = writeFilters(filters)
  const pool = matching(IDEAS, filters)
  // Start after the current idea, so the list differs from page to page.
  const at = pool.indexOf(idea)
  const others = [...pool.slice(at + 1), ...pool.slice(0, Math.max(0, at))]
  const minutes = stepMinutes(idea.steps, filters.slot)

  function another() {
    const next = nextIdea(pool, seen, idea.id)
    if (next) navigate(`/ideja/${next.id}${search}`)
  }

  async function share() {
    const url = `${location.origin}${path}?t=${filters.slot}`
    try {
      if (navigator.share) {
        await navigator.share({ title: idea.title, text: idea.summary, url })
      } else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
      }
    } catch {
      // The share sheet was dismissed.
    }
  }

  return (
    <main>
      <title>{`${idea.title} | Date Time`}</title>
      <article className="idea">
        <header>
          <div className="idea-top">
            <CategoryIcon id={idea.category} />
            <HeartButton idea={idea} withText />
          </div>
          <p>{[categoryName(idea.category), ...ideaFacts(idea)].join(', ')}</p>
          <h1>{idea.title}</h1>
          <p className="summary">{idea.summary}</p>

          <div className="actions">
            <Link className="primary" to={`/ideja/${idea.id}/start${search}`}>Krenimo</Link>
            <button type="button" onClick={another} disabled={others.length === 0}>Druga ideja</button>
          </div>
          <div className="links">
            <button type="button" onClick={share}>
              <span aria-live="polite">{copied ? 'Poveznica je kopirana' : 'Pošalji drugoj osobi'}</span>
            </button>
            <Link to={`/${search}`}>Promijeni odabir</Link>
          </div>
        </header>

        <div className="sheet">
          <fieldset>
            <legend>Trajanje</legend>
            <div className="chips">
              {slotsFor(idea).map((slot) => (
                <label key={slot}>
                  <input
                    type="radio"
                    name="slot"
                    checked={slot === filters.slot}
                    onChange={() =>
                      setParams(writeFilters({ ...filters, slot }), {
                        replace: true,
                        preventScrollReset: true,
                      })
                    }
                  />
                  {slotLabel(slot)}
                </label>
              ))}
            </div>
          </fieldset>

          {idea.needs.length > 0 && (
            <section>
              <h2>Pripremite</h2>
              <p>{idea.needs.join(', ')}</p>
            </section>
          )}

          <section>
            <h2>Kako ide</h2>
            <div className="bar" aria-hidden="true">
              {minutes.map((m, i) => <span key={i} style={{ flexGrow: m }} />)}
            </div>
            <ol className="steps">
              {idea.steps.map((step, i) => (
                <li key={step.text}>
                  <strong>{minutes[i]} <small>min</small></strong>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {idea.prompts && (
            <section>
              <h2>Prvo pitanje</h2>
              <p className="question">{idea.prompts[0]}</p>
              <p>Ostala se otvaraju kad krenete.</p>
            </section>
          )}
          {idea.tip && <p className="tip">{idea.tip}</p>}
        </div>
      </article>

      {others.length > 0 && (
        <section className="more">
          <h2>Još za {slotLabel(filters.slot)}</h2>
          <IdeaList ideas={others.slice(0, 6)} search={search} />
        </section>
      )}
    </main>
  )
}
