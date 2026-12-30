import type { Season } from '../data/types'

/** First and last day (month-day) an idea is suggested. A range may run over New Year. */
const RANGES: Record<Season, [from: string, to: string]> = {
  toplo: ['04-01', '10-31'],
  hladno: ['10-01', '03-31'],
  zima: ['12-01', '02-29'],
  blagdani: ['12-01', '01-06'],
}

export function inSeason(season: Season | undefined, date: Date): boolean {
  if (!season) return true
  const two = (n: number) => String(n).padStart(2, '0')
  const day = `${two(date.getMonth() + 1)}-${two(date.getDate())}`
  const [from, to] = RANGES[season]
  return from <= to ? day >= from && day <= to : day >= from || day <= to
}

export const SEASON_LABELS: Record<Season, string> = {
  toplo: 'za toplije dane',
  hladno: 'za hladnije dane',
  zima: 'za zimu',
  blagdani: 'za blagdane',
}
