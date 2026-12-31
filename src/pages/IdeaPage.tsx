import { useState } from 'react'
import { Link, useHref, useNavigate, useParams, useSearchParams } from 'react-router'
import { CategoryIcon } from '../components/CategoryIcon'
import { HeartButton } from '../components/Heart'
import { IdeaFacts, IdeaList } from '../components/IdeaList'
import { IDEAS } from '../data/ideas.hr'
import type { Idea } from '../data/types'
import { clampSlot, slotsFor, stepMinutes } from '../lib/duration'
import { matching, nextIdea, readFilters, writeFilters } from '../lib/filters'
import { useLanguage } from '../lib/useLanguage'
import { NotFoundPage } from './NotFoundPage'

/** Ideas already shown since the app was opened. */
const seen = new Set<string>()

export function IdeaPage() {
  const { id } = useParams()
  const idea = IDEAS.find((i) => i.id === id)
  return idea ? <IdeaView key={idea.id} idea={idea} /> : <NotFoundPage />
}

function IdeaView({ idea }: { idea: Idea }) {
  const { ui, path, textOf } = useLanguage()
  const { title, summary, needs, steps, tip } = textOf(idea)
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const [copied, setCopied] = useState(false)
  const address = useHref(path(`/ideja/${idea.id}`))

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
    if (next) navigate(path(`/ideja/${next.id}${search}`))
  }

  async function share() {
    const url = `${location.origin}${address}?t=${filters.slot}`
    try {
      if (navigator.share) {
        await navigator.share({ title, text: summary, url })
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
      <title>{`${title} | Date Time`}</title>
      <article className="idea">
        <header>
          <div className="idea-top">
            <CategoryIcon id={idea.category} />
            <HeartButton idea={idea} withText />
          </div>
          <p><IdeaFacts idea={idea} /></p>
          <h1>{title}</h1>
          <p className="summary">{summary}</p>

          <div className="actions">
            <Link className="primary" to={path(`/ideja/${idea.id}/start${search}`)}>{ui.start}</Link>
            <button type="button" onClick={another} disabled={others.length === 0}>{ui.another}</button>
          </div>
          <div className="links">
            <button type="button" onClick={share}>
              <span aria-live="polite">{copied ? ui.copied : ui.share}</span>
            </button>
            <Link to={path(`/${search}`)}>{ui.changeChoices}</Link>
          </div>
        </header>

        <div className="sheet">
          <fieldset>
            <legend>{ui.duration}</legend>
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
                  {ui.slots[slot]}
                </label>
              ))}
            </div>
          </fieldset>

          {needs.length > 0 && (
            <section>
              <h2>{ui.prepare}</h2>
              <p>{needs.join(', ')}</p>
            </section>
          )}

          <section>
            <h2>{ui.howItGoes}</h2>
            <div className="bar" aria-hidden="true">
              {minutes.map((m, i) => <span key={i} style={{ flexGrow: m }} />)}
            </div>
            <ol className="steps">
              {steps.map((step, i) => (
                <li key={i}>
                  <strong>{minutes[i]} <small>min</small></strong>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {tip && <p className="tip">{tip}</p>}
        </div>
      </article>

      {others.length > 0 && (
        <section className="more">
          <h2>{ui.moreFor(ui.slots[filters.slot])}</h2>
          <IdeaList ideas={others.slice(0, 6)} search={search} />
        </section>
      )}
    </main>
  )
}
