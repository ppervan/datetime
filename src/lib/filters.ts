import { CATEGORIES } from '../data/categories'
import type { CategoryId, Idea } from '../data/types'
import { DEFAULT_SLOT, SLOTS, fits, type Slot } from './duration'
import { inSeason } from './season'

export type PlaceFilter = 'sve' | 'kuca' | 'vani'

export interface Filters {
  slot: Slot
  /** Empty means "surprise us": every category. */
  categories: CategoryId[]
  place: PlaceFilter
  freeOnly: boolean
}

/** Choices live in the URL, so back, reload and shared links all work. */
export function readFilters(params: URLSearchParams): Filters {
  const slot = SLOTS.find((s) => String(s) === params.get('t')) ?? DEFAULT_SLOT
  const wanted = (params.get('k') ?? '').split(',')
  const place = params.get('g')
  return {
    slot,
    categories: CATEGORIES.map((c) => c.id).filter((id) => wanted.includes(id)),
    place: place === 'kuca' || place === 'vani' ? place : 'sve',
    freeOnly: params.get('b') === '1',
  }
}

export function writeFilters({ slot, categories, place, freeOnly }: Filters): string {
  const parts = [`t=${slot}`]
  if (categories.length) parts.push(`k=${categories.join(',')}`)
  if (place !== 'sve') parts.push(`g=${place}`)
  if (freeOnly) parts.push('b=1')
  return `?${parts.join('&')}`
}

/** Ideas that fit the couple's choices and the time of year. */
export function matching(
  ideas: Idea[],
  { slot, categories, place, freeOnly }: Filters,
  date = new Date(),
): Idea[] {
  return ideas.filter(
    (idea) =>
      fits(idea, slot) &&
      (categories.length === 0 || categories.includes(idea.category)) &&
      (place === 'sve' || idea.place === 'svugdje' || idea.place === place) &&
      (!freeOnly || idea.free) &&
      inSeason(idea.season, date),
  )
}

/** Random idea, without repeats until the whole pool has been shown. Updates `seen`. */
export function nextIdea(
  pool: Idea[],
  seen: Set<string>,
  currentId?: string,
  random: () => number = Math.random,
): Idea | undefined {
  if (currentId) seen.add(currentId)
  const others = pool.filter((idea) => idea.id !== currentId)
  let fresh = others.filter((idea) => !seen.has(idea.id))
  if (fresh.length === 0) {
    others.forEach((idea) => seen.delete(idea.id))
    fresh = others
  }
  return fresh[Math.floor(random() * fresh.length)]
}

const plural = new Intl.PluralRules('hr')
export function ideaCount(n: number): string {
  const form = plural.select(n)
  return `${n} ${form === 'one' ? 'ideja' : form === 'few' ? 'ideje' : 'ideja'}`
}
