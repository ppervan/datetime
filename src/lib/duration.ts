import type { Idea, Step } from '../data/types'

/** Lengths a couple can pick, in minutes. */
export const SLOTS = [15, 30, 45, 60, 90, 120, 180] as const
export type Slot = (typeof SLOTS)[number]
export const DEFAULT_SLOT: Slot = 45

const LABELS: Record<Slot, string> = {
  15: '15 minuta',
  30: '30 minuta',
  45: '45 minuta',
  60: '1 sat',
  90: 'sat i pol',
  120: '2 sata',
  180: '3 sata',
}
export const slotLabel = (slot: Slot) => LABELS[slot]

export const fits = (idea: Idea, slot: Slot) => slot >= idea.min && slot <= idea.max

export const slotsFor = (idea: Idea) => SLOTS.filter((slot) => fits(idea, slot))

/** Closest length the idea supports. Covers shared or hand-edited links. */
export function clampSlot(idea: Idea, slot: Slot): Slot {
  return slotsFor(idea).reduce((best, s) =>
    Math.abs(s - slot) < Math.abs(best - slot) ? s : best,
  )
}

/** Splits `total` minutes across steps by share: whole minutes, at least one each, exact sum. */
export function stepMinutes(steps: Step[], total: number): number[] {
  const shares = steps.reduce((sum, s) => sum + s.share, 0)
  const spare = total - steps.length
  const exact = steps.map((s) => (s.share / shares) * spare)
  const minutes = exact.map((m) => 1 + Math.floor(m))
  let left = total - minutes.reduce((a, b) => a + b, 0)
  const byRemainder = exact
    .map((m, i) => ({ i, rest: m - Math.floor(m) }))
    .sort((a, b) => b.rest - a.rest)
  for (const { i } of byRemainder) {
    if (left-- <= 0) break
    minutes[i]! += 1
  }
  return minutes
}

export function clock(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const two = (n: number) => String(n).padStart(2, '0')
  return h > 0 ? `${h}:${two(m)}:${two(s % 60)}` : `${m}:${two(s % 60)}`
}
