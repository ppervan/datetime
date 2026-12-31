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

/** The words of an idea, which exist in every language. English is in ideas.en.ts. */
export interface IdeaText {
  title: string
  summary: string
  needs: string[]
  steps: Pick<Step, 'text' | 'prompts'>[]
  tip?: string
}

export interface Idea extends IdeaText {
  /** Used in the URL, so don't change it once published. */
  id: string
  category: CategoryId
  /** Shortest and longest sensible length, in minutes. */
  min: number
  max: number
  place: Place
  /** True if it needs only ordinary things from home: no tickets, rental, special gear or shopping. */
  free: boolean
  /** Leave out if it works all year. */
  season?: Season
  steps: Step[]
}
