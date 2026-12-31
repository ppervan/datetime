import { describe, expect, it } from 'vitest'
import { CATEGORIES } from '../data/categories'
import { IDEAS } from '../data/ideas.hr'
import { IDEAS_EN } from '../data/ideas.en'
import { INTERFACE } from '../data/interface'
import type { IdeaText } from '../data/types'
import { SLOTS, clampSlot, clock, slotsFor, stepMinutes } from './duration'
import { inSeason } from './season'
import { advance } from './useSession'
import { languageOf, pathIn } from './language'
import { matching, nextIdea, readFilters, writeFilters } from './filters'

describe('content', () => {
  it('has unique ids', () => {
    expect(new Set(IDEAS.map((i) => i.id)).size).toBe(IDEAS.length)
  })

  it.each(CATEGORIES)('%s has an idea for every length, all year', (id) => {
    for (const slot of SLOTS) {
      for (let month = 1; month <= 12; month++) {
        const filters = { slot, categories: [id], place: 'sve' as const, freeOnly: false }
        const pool = matching(IDEAS, filters, new Date(2026, month - 1, 15))
        expect(pool.length, `${id} / ${slot} min / month ${month}`).toBeGreaterThan(0)
      }
    }
  })

  it('has an English version of every idea, matching step for step', () => {
    const shape = ({ needs, steps, tip }: IdeaText) => ({
      needs: needs.length,
      questionsPerStep: steps.map((s) => s.prompts?.length ?? 0),
      tip: Boolean(tip),
    })
    for (const idea of IDEAS) {
      const english = IDEAS_EN[idea.id]
      expect(english, `Add an English version of "${idea.id}" to ideas.en.ts`).toBeDefined()
      expect(shape(english!), `English version of "${idea.id}" doesn't match`).toEqual(shape(idea))
    }
  })

  it('splits every idea into whole minutes that add up', () => {
    for (const idea of IDEAS) {
      expect(slotsFor(idea).length, idea.id).toBeGreaterThan(0)
      for (const slot of slotsFor(idea)) {
        const minutes = stepMinutes(idea.steps, slot)
        expect(minutes.reduce((a, b) => a + b, 0), idea.id).toBe(slot)
        expect(Math.min(...minutes), idea.id).toBeGreaterThanOrEqual(1)
      }
    }
  })
})

describe('filters', () => {
  it('survives a round trip through the URL', () => {
    const f = { slot: 90 as const, categories: ['igre' as const, 'dodir' as const], place: 'kuca' as const, freeOnly: true }
    expect(readFilters(new URLSearchParams(writeFilters(f)))).toEqual(f)
  })

  it('falls back to defaults on nonsense', () => {
    expect(readFilters(new URLSearchParams('t=7&k=xyz&g=mars'))).toEqual({
      slot: 45, categories: [], place: 'sve', freeOnly: false,
    })
  })

  it('suggests seasonal ideas only in their months', () => {
    const january = new Date(2026, 0, 15)
    const july = new Date(2026, 6, 15)
    expect(inSeason('toplo', january)).toBe(false)
    expect(inSeason('toplo', july)).toBe(true)
    expect(inSeason('hladno', january)).toBe(true)
    expect(inSeason('hladno', july)).toBe(false)
    expect(inSeason(undefined, january)).toBe(true)

    const ids = (date: Date) =>
      matching(IDEAS, { slot: 90, categories: [], place: 'sve', freeOnly: false }, date).map((i) => i.id)
    expect(ids(january)).not.toContain('veslanje-u-dvoje')
    expect(ids(july)).toContain('veslanje-u-dvoje')
  })

  it.each([
    ['blagdani', '2026-11-30', false],
    ['blagdani', '2026-12-01', true],
    ['blagdani', '2027-01-06', true],
    ['blagdani', '2027-01-07', false],
    ['zima', '2028-02-29', true],
    ['zima', '2027-03-01', false],
    ['hladno', '2027-03-31', true],
    ['hladno', '2027-04-01', false],
    ['toplo', '2027-10-31', true],
    ['toplo', '2027-11-01', false],
  ] as const)('%s on %s: %s', (season, day, expected) => {
    expect(inSeason(season, new Date(`${day}T12:00`))).toBe(expected)
  })

  it('leaves out anything that costs money when asked', () => {
    const filters = { slot: 90 as const, categories: [], place: 'sve' as const, freeOnly: true }
    const pool = matching(IDEAS, filters)
    expect(pool.length).toBeGreaterThan(0)
    expect(pool.every((i) => i.free)).toBe(true)
  })

  it('shows the whole pool before repeating', () => {
    const pool = IDEAS.slice(0, 5)
    const seen = new Set<string>()
    let id = pool[0]!.id
    const shown = [id]
    for (let i = 0; i < 4; i++) {
      id = nextIdea(pool, seen, id)!.id
      shown.push(id)
    }
    expect(new Set(shown).size).toBe(5)
    expect(nextIdea(pool, seen, id)).toBeDefined()
    expect(nextIdea(pool.slice(0, 1), new Set(), pool[0]!.id)).toBeUndefined()
  })
})

describe('session', () => {
  const step = (seconds: number, waits = false) => ({ seconds, waits })
  const start = { step: 0, elapsed: 0 }

  it('moves through ordinary steps by itself', () => {
    const steps = [step(60), step(120)]
    expect(advance(steps, start, 59)).toEqual({ step: 0, elapsed: 59 })
    expect(advance(steps, start, 60)).toEqual({ step: 1, elapsed: 0 })
    expect(advance(steps, start, 500)).toEqual({ step: 2, elapsed: 0 })
  })

  it('stops at a step that waits, however long it takes', () => {
    const steps = [step(60), step(120, true), step(60)]
    expect(advance(steps, start, 90)).toEqual({ step: 1, elapsed: 30 })
    expect(advance(steps, start, 99999)).toEqual({ step: 1, elapsed: 120 })
    expect(advance(steps, { step: 2, elapsed: 0 }, 99999)).toEqual({ step: 3, elapsed: 0 })
  })
})

describe('formatting', () => {
  it('counts ideas correctly in both languages', () => {
    const count = (n: number) => INTERFACE.hr.matches(n).split(' ').slice(0, 2).join(' ')
    expect([1, 2, 5, 11, 21, 22].map(count)).toEqual([
      '1 ideja', '2 ideje', '5 ideja', '11 ideja', '21 ideja', '22 ideje',
    ])
    expect(INTERFACE.en.matches(1)).toBe('1 idea matches your choices')
    expect(INTERFACE.en.matches(2)).toBe('2 ideas match your choices')
  })
  it('finds the same page in the other language', () => {
    expect(pathIn('en', '/')).toBe('/en/')
    expect(pathIn('en', '/ideja/enigma?t=30')).toBe('/en/ideja/enigma?t=30')
    expect(pathIn('en', '/en/spremljeno')).toBe('/en/spremljeno')
    expect(pathIn('hr', '/en/spremljeno')).toBe('/spremljeno')
    expect(pathIn('hr', '/en')).toBe('/')
    expect([languageOf('/en/'), languageOf('/energija'), languageOf('/')]).toEqual(['en', 'hr', 'hr'])
  })
  it('formats the clock', () => {
    expect(clock(61)).toBe('1:01')
    expect(clock(3600)).toBe('1:00:00')
    expect(clock(-3)).toBe('0:00')
  })
  it('clamps to a supported length', () => {
    const spa = IDEAS.find((i) => i.id === 'kucni-spa')!
    expect(clampSlot(spa, 15)).toBe(60)
  })
})
