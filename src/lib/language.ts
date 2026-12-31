import { IDEAS_EN } from '../data/ideas.en'
import type { Idea, IdeaText } from '../data/types'

/** Croatian is the default. English has the same addresses under /en. */
export const LANGUAGES = ['hr', 'en'] as const
export type Language = (typeof LANGUAGES)[number]

const PREFIX = /^\/en(?=\/|$)/

export const languageOf = (path: string): Language => (PREFIX.test(path) ? 'en' : 'hr')

/** The same page in the given language. Accepts a path in either language. */
export function pathIn(language: Language, path: string): string {
  const plain = path.replace(PREFIX, '') || '/'
  return language === 'en' ? `/en${plain}` : plain
}

/** An idea's texts. An idea that isn't translated yet shows its Croatian text. */
export const ideaText = (idea: Idea, language: Language): IdeaText =>
  (language === 'en' && IDEAS_EN[idea.id]) || idea

const KEY = 'datetime:language'

export function rememberLanguage(language: Language) {
  try {
    localStorage.setItem(KEY, language)
  } catch {
    // Private browsing: the choice still lives in the address.
  }
}

/** Opens the bare home address in the language chosen last time. Other links keep their own. */
export function restoreLanguage(home: string) {
  try {
    if (location.pathname === home && !location.search && localStorage.getItem(KEY) === 'en') {
      history.replaceState(null, '', `${home}en/`)
    }
  } catch {
    // Storage is blocked.
  }
}
