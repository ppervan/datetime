import { useNavigate, useSearchParams } from 'react-router'
import { CategoryIcon } from '../components/CategoryIcon'
import { Circles } from '../components/Circles'
import { CATEGORIES } from '../data/categories'
import { IDEAS } from '../data/ideas'
import type { CategoryId } from '../data/types'
import { SLOTS, slotLabel, type Slot } from '../lib/duration'
import {
  ideaCount,
  matching,
  nextIdea,
  readFilters,
  writeFilters,
  type Filters,
  type PlaceFilter,
} from '../lib/filters'

const DIAL: Record<Slot, [string, string]> = {
  15: ['15', 'min'],
  30: ['30', 'min'],
  45: ['45', 'min'],
  60: ['1', 'sat'],
  90: ['1,5', 'sata'],
  120: ['2', 'sata'],
  180: ['3', 'sata'],
}
const TICKS = ['15', '30', '45', '1 h', '1,5 h', '2 h', '3 h']

const PLACES: { id: PlaceFilter; name: string }[] = [
  { id: 'sve', name: 'Svejedno' },
  { id: 'kuca', name: 'Kod kuće' },
  { id: 'vani', name: 'Vani' },
]

export function HomePage() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const filters = readFilters(params)
  const pool = matching(IDEAS, filters)
  const index = SLOTS.indexOf(filters.slot)
  const at = index / (SLOTS.length - 1)
  const [amount, unit] = DIAL[filters.slot]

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
      <title>Date Time: ideje za vas dvoje</title>
      <form
        className="home"
        onSubmit={(e) => {
          e.preventDefault()
          const idea = nextIdea(pool, new Set())
          if (idea) navigate(`/ideja/${idea.id}${writeFilters(filters)}`)
        }}
      >
        <section className="when">
          <h1>Koliko imate vremena jedno za drugo?</h1>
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
            aria-label="Trajanje"
            aria-valuetext={slotLabel(filters.slot)}
            style={{ '--at': at }}
            onChange={(e) => update({ slot: SLOTS[Number(e.target.value)]! })}
          />
          <div className="ticks" aria-hidden="true">
            {TICKS.map((tick, i) => (
              <span key={tick} className={i === index ? 'on' : undefined}>{tick}</span>
            ))}
          </div>
        </section>

        <section className="what">
          <fieldset>
            <legend>Što vam se radi?</legend>
            <p>Odaberite jedno ili više. Ako preskočite, iznenadit ćemo vas.</p>
            <div className="categories">
              {CATEGORIES.map((c) => (
                <label key={c.id}>
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(c.id)}
                    onChange={() => toggle(c.id)}
                  />
                  <CategoryIcon id={c.id} />
                  <strong>{c.name}</strong>
                  <small>{c.hint}</small>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Gdje?</legend>
            <div className="segments">
              {PLACES.map((p) => (
                <label key={p.id}>
                  <input
                    type="radio"
                    name="place"
                    checked={filters.place === p.id}
                    onChange={() => update({ place: p.id })}
                  />
                  {p.name}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="switch">
            <span>
              <strong>Samo besplatno</strong>
              <small>Bez ulaznica, najma, posebne opreme i kupovine</small>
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
            {pool.length > 0
              ? `${ideaCount(pool.length)} za vaš odabir`
              : 'Za ovaj odabir još nemamo ideju. Promijenite trajanje ili neki od uvjeta.'}
          </p>
          <button className="primary" disabled={pool.length === 0}>Predloži nam ideju</button>
        </div>
      </form>
    </main>
  )
}
