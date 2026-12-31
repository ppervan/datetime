export type CategoryId =
  | 'igre'
  | 'razgovor'
  | 'dodir'
  | 'kretanje'
  | 'kuhinja'
  | 'stvaranje'
  | 'izlazak'
  | 'uspomene'

/** Where an idea can be done. "svugdje" matches both filters. */
export type Place = 'kuca' | 'vani' | 'svugdje'

/** Part of the year an idea needs. Dates are set in lib/season.ts. */
export type Season = 'toplo' | 'hladno' | 'zima' | 'blagdani'

export interface Step {
  text: string
  /** Relative weight. Minutes are computed from the length the couple picks. */
  share: number
  /** Questions for this step, shown one at a time during the session. */
  prompts?: string[]
}

export interface Idea {
  /** Used in the URL, so don't change it once published. */
  id: string
  category: CategoryId
  title: string
  summary: string
  /** Shortest and longest sensible length, in minutes. */
  min: number
  max: number
  place: Place
  /** True if it needs only ordinary things from home: no tickets, rental, special gear or shopping. */
  free: boolean
  /** Leave out if it works all year. */
  season?: Season
  needs: string[]
  steps: Step[]
  tip?: string
}
