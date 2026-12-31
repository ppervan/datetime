import { useSyncExternalStore } from 'react'
import { IDEAS } from '../data/ideas.hr'
import type { Idea } from '../data/types'

const KEY = 'datetime:favourites'
const listeners = new Set<() => void>()

function load(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(value) ? value.filter((v) => typeof v === 'string') : []
  } catch {
    return []
  }
}

let current = load()

// Another tab changed the list (key is null when storage was cleared).
window.addEventListener('storage', (event) => {
  if (event.key !== KEY && event.key !== null) return
  current = load()
  listeners.forEach((notify) => notify())
})

export function toggleFavourite(id: string) {
  current = current.includes(id) ? current.filter((x) => x !== id) : [id, ...current]
  try {
    localStorage.setItem(KEY, JSON.stringify(current))
  } catch {
    // Private browsing: favourites last until the tab closes.
  }
  listeners.forEach((notify) => notify())
}

export function useFavourites(): string[] {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify)
      return () => listeners.delete(notify)
    },
    () => current,
  )
}

/** Newest first. Skips ids whose idea has since been removed. */
export const findIdeas = (ids: string[]): Idea[] =>
  ids.flatMap((id) => IDEAS.find((idea) => idea.id === id) ?? [])
