import { useNavigate, useSearchParams } from 'react-router'
import { CategoryIcon } from '../components/CategoryIcon'
import { Circles } from '../components/Circles'
import { CATEGORIES } from '../data/categories'
import { IDEAS } from '../data/ideas.hr'
import type { CategoryId } from '../data/types'
import { SLOTS } from '../lib/duration'
import {
  matching,
  nextIdea,
  readFilters,
  writeFilters,
  type Filters,
  type PlaceFilter,
} from '../lib/filters'
import { useLanguage } from '../lib/useLanguage'

const PLACES: PlaceFilter[] = ['sve', 'kuca', 'vani']

export function HomePage() {
  const { ui, path } = useLanguage()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const filters = readFilters(params)
  const pool = matching(IDEAS, filters)
  const index = SLOTS.indexOf(filters.slot)
  const at = index / (SLOTS.length - 1)
  const [amount, unit] = ui.dial[filters.slot]

  const update = (patch: Partial<Filters>) =>
    setParams(writeFilters({ ...filters, ...patch }), { replace: true, preventScrollReset: true })

  const toggle = (id: CategoryId) =>
    update({
      categories: filters.categories.includes(id)
        ? filters.categories.filter((c) => c !== id)
        : [...filters.categories, id],
    })

  return (
    <main>
      <title>{ui.title}</title>
      <form
        className="home"
        onSubmit={(e) => {
          e.preventDefault()
          const idea = nextIdea(pool, new Set())
          if (idea) navigate(path(`/ideja/${idea.id}${writeFilters(filters)}`))
        }}
      >
        <section className="when">
          <h1>{ui.howLong}</h1>
          <Circles together={0.45 + at * 0.45}>
            <strong>{amount}</strong>
            <span>{unit}</span>
          </Circles>
          <input
            id="duration"
            type="range"
            min={0}
            max={SLOTS.length - 1}
            value={index}
            aria-label={ui.duration}
            aria-valuetext={ui.slots[filters.slot]}
            style={{ '--at': at }}
            onChange={(e) => update({ slot: SLOTS[Number(e.target.value)]! })}
          />
          <div className="ticks" aria-hidden="true">
            {SLOTS.map((slot) => (
              <span key={slot} className={slot === filters.slot ? 'on' : undefined}>{ui.ticks[slot]}</span>
            ))}
          </div>
        </section>

        <section className="what">
          <fieldset>
            <legend>{ui.whatKind}</legend>
            <p>{ui.whatKindHint}</p>
            <div className="categories">
              {CATEGORIES.map((id) => (
                <label key={id}>
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(id)}
                    onChange={() => toggle(id)}
                  />
                  <CategoryIcon id={id} />
                  <strong>{ui.categories[id].name}</strong>
                  <small>{ui.categories[id].hint}</small>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>{ui.where}</legend>
            <div className="segments">
              {PLACES.map((place) => (
                <label key={place}>
                  <input
                    type="radio"
                    name="place"
                    checked={filters.place === place}
                    onChange={() => update({ place })}
                  />
                  {ui.places[place]}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="switch">
            <span>
              <strong>{ui.freeOnly}</strong>
              <small>{ui.freeOnlyHint}</small>
            </span>
            <input
              id="free-only"
              type="checkbox"
              role="switch"
              checked={filters.freeOnly}
              onChange={(e) => update({ freeOnly: e.target.checked })}
            />
          </label>
        </section>

        <div className="go">
          <p aria-live="polite">
            {pool.length > 0 ? ui.matches(pool.length) : ui.noMatches}
          </p>
          <button className="primary" disabled={pool.length === 0}>{ui.suggest}</button>
        </div>
      </form>
    </main>
  )
}
