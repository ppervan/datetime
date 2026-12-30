import type { Plugin } from 'vite'
import { IDEAS } from './src/data/ideas'

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * GitHub Pages only serves files that exist, so every address people share gets its own copy
 * of index.html with its own title and description. Pages serves /ideja/x from ideja/x.html.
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

      const page = (path: string, title: string, description: string) => {
        const head = [
          `<title>${escape(title)}</title>`,
          `<meta name="description" content="${escape(description)}" />`,
          `<link rel="canonical" href="${site}${path}" />`,
          `<meta property="og:type" content="website" />`,
          `<meta property="og:locale" content="hr_HR" />`,
          `<meta property="og:site_name" content="Date Time" />`,
          `<meta property="og:title" content="${escape(title)}" />`,
          `<meta property="og:description" content="${escape(description)}" />`,
          `<meta property="og:url" content="${site}${path}" />`,
        ].join('\n    ')
        // Replacer functions, so a "$" in the text is not treated as a pattern.
        return template
          .replace(/\s*<meta name="description"[^>]*>/, '')
          .replace(/<title>.*?<\/title>/, () => head)
      }
      const emit = (fileName: string, source: string) =>
        this.emitFile({ type: 'asset', fileName, source })

      const title = /<title>(.*?)<\/title>/.exec(template)?.[1]
      const description = /<meta name="description" content="([^"]*)"/.exec(template)?.[1]
      if (!title || !description) throw new Error('static-pages: index.html needs a title and description')

      index.source = page('', title, description)
      emit('404.html', template)
      emit('spremljeno.html', page('spremljeno', 'Spremljeno | Date Time', description))
      for (const idea of IDEAS) {
        emit(`ideja/${idea.id}.html`, page(`ideja/${idea.id}`, `${idea.title} | Date Time`, idea.summary))
      }
    },
  }
}
