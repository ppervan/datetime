import { useLocation } from 'react-router'
import { INTERFACE } from '../data/interface'
import type { Idea } from '../data/types'
import { ideaText, languageOf, pathIn } from './language'

/** The language of the current address, with everything needed to show a page in it. */
export function useLanguage() {
  const language = languageOf(useLocation().pathname)
  return {
    language,
    ui: INTERFACE[language],
    textOf: (idea: Idea) => ideaText(idea, language),
    path: (to: string) => pathIn(language, to),
  }
}
