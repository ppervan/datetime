import type { Plugin } from 'vite'
import { IDEAS } from './src/data/ideas.hr'
import { INTERFACE } from './src/data/interface'
import { ideaText, LANGUAGES, pathIn, type Language } from './src/lib/language'

const LOCALES = { hr: 'hr_HR', en: 'en_GB' }

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * GitHub Pages only serves files that exist, so every address people share gets its own copy
 * of index.html with its own title and description, in both languages. Pages serves /ideja/x from ideja/x.html.
 * Everything else, such as a refresh during a session, falls back to 404.html.
 */
export function staticPages(site: string): Plugin {
  return {
    name: 'static-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') throw new Error('static-pages: index.html is missing')
      const template = String(index.source)

      const page = (language: Language, path: string, title: string, description: string) => {
        const address = (l: Language) => new URL(pathIn(l, `/${path}`).slice(1), site).href
        const head = [
          `<title>${escape(title)}</title>`,
          `<meta name="description" content="${escape(description)}" />`,
          `<link rel="canonical" href="${address(language)}" />`,
          ...LANGUAGES.map((l) => `<link rel="alternate" hreflang="${l}" href="${address(l)}" />`),
          `<meta property="og:type" content="website" />`,
          `<meta property="og:locale" content="${LOCALES[language]}" />`,
          `<meta property="og:site_name" content="Date Time" />`,
          `<meta property="og:title" content="${escape(title)}" />`,
          `<meta property="og:description" content="${escape(description)}" />`,
          `<meta property="og:url" content="${address(language)}" />`,
        ].join('\n    ')
        // Replacer functions, so a "$" in the text is not treated as a pattern.
        return template
          .replace('<html lang="hr">', `<html lang="${language}">`)
          .replace(/\s*<meta name="description"[^>]*>/, '')
          .replace(/<title>.*?<\/title>/, () => head)
      }
      const emit = (path: string, source: string) =>
        this.emitFile({ type: 'asset', fileName: `${path}.html`, source })

      emit('404', template)
      for (const language of LANGUAGES) {
        const ui = INTERFACE[language]
        const folder = language === 'hr' ? '' : `${language}/`

        const home = page(language, '', ui.title, ui.description)
        if (language === 'hr') index.source = home
        else emit(`${folder}index`, home)

        const saved = page(language, 'spremljeno', `${ui.saved} | Date Time`, ui.description)
        emit(`${folder}spremljeno`, saved)

        for (const idea of IDEAS) {
          const { title, summary } = ideaText(idea, language)
          const path = `ideja/${idea.id}`
          emit(folder + path, page(language, path, `${title} | Date Time`, summary))
        }
      }
    },
  }
}
