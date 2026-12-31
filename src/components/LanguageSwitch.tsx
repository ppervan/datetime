import { Link, useLocation } from 'react-router'
import { LANGUAGES, pathIn, rememberLanguage } from '../lib/language'
import { useLanguage } from '../lib/useLanguage'

const NAMES = { hr: 'Hrvatski', en: 'English' }

/** Stays on the same page, so a running session keeps its step and time. */
export function LanguageSwitch() {
  const { pathname, search } = useLocation()
  const { language, ui } = useLanguage()
  return (
    <div className="languages" role="group" aria-label={ui.language}>
      {LANGUAGES.map((l) => (
        <Link
          key={l}
          to={{ pathname: pathIn(l, pathname), search }}
          replace
          preventScrollReset
          lang={l}
          aria-label={`${l.toUpperCase()}, ${NAMES[l]}`}
          aria-current={l === language ? 'true' : undefined}
          onClick={() => rememberLanguage(l)}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  )
}
