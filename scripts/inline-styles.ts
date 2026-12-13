// Give the preload scanner a head start before it reads the inline styles.
// Only reorder existing local font and responsive image hints after the title.
export function prioritizeAssets(html: string) {
  const end = html.indexOf('</head>')
  const title = html.indexOf('</title>')
  if (title < 0 || end < title || html.slice(0, end).includes('<base ')) return html
  const at = title + '</title>'.length
  const hints: string[] = []
  const head = html.slice(at, end).replace(
    /<link rel="preload" as="(?:font" type="font\/woff2" href="\/fonts\/|image" fetchpriority="high" imagesrcset="\/_ipx\/)[^>]+>/g,
    tag => { hints.push(tag); return '' },
  )
  return html.slice(0, at) + hints.join('') + head + html.slice(end)
}

// Nuxt can emit a stylesheet link even when it already inlined every
// component in that chunk. Only collapse exact matches on prerendered pages.
// Keep the last occurrence of each rule so CSS precedence stays unchanged.
export function collapseInlineStyles(html: string, read: (name: string) => string | undefined) {
  const end = html.indexOf('</head>')
  if (end < 0) return html
  const head = html.slice(0, end)
  const styles = [...head.matchAll(/<style>([\s\S]*?)<\/style>/g)]
  if (!styles.length) return html
  const replacements = new Map<number, { length: number, content: string }>()
  const links = /<link rel="stylesheet" href="\/_nuxt\/([\w.-]+\.css)" crossorigin>/g

  for (const link of head.matchAll(links)) {
    const css = read(link[1])?.trim()
    // Leave unfamiliar output, order-sensitive directives and relative URLs alone.
    if (!css || /@(?:import|layer|namespace|font-face)\b|url\s*\(/i.test(css)) continue
    const matches = []
    let offset = 0
    for (const style of styles) {
      if (style.index >= link.index || replacements.has(style.index)) continue
      const block = style[1].trim()
      if (block && css.startsWith(block, offset)) {
        matches.push(style)
        offset += block.length
        if (offset === css.length) break
      }
    }
    if (offset !== css.length) continue
    for (const style of matches) {
      replacements.set(style.index, { length: style[0].length, content: '' })
    }
    replacements.set(link.index, { length: link[0].length, content: matches.map(m => m[0]).join('') })
  }
  let result = head
  for (const [at, { length, content }] of [...replacements].sort(([a], [b]) => b - a)) {
    result = result.slice(0, at) + content + result.slice(at + length)
  }
  return result + html.slice(end)
}

// Nuxt's client imports check for a stylesheet link, even when the CSS was
// inlined by the server. Loading the chunk a second time can change the
// cascade after hydration. A disabled link records an exact inline copy
// without fetching it. Other routes can still load their own styles.
export function markInlineStyles(html: string, files: ReadonlyMap<string, string>) {
  const end = html.indexOf('</head>')
  if (end < 0 || !files.size) return html
  const head = html.slice(0, end)
  if (head.includes('<base ')) return html
  const blocks = [...head.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m => m[1].trim())
  if (!blocks.length) return html
  const matches = (css: string) => blocks.some((block, start) => {
    if (!block || !css.startsWith(block)) return false
    let offset = block.length
    for (let i = start + 1; offset < css.length && i < blocks.length; i++) {
      if (!css.startsWith(blocks[i], offset)) return false
      offset += blocks[i].length
    }
    return offset === css.length
  })
  const markers: string[] = []
  for (const [name, raw] of files) {
    if (!/^[\w.-]+\.css$/.test(name)) continue
    const href = '/_nuxt/' + name
    const css = raw.trim()
    if (!css || head.includes('href="' + href + '"')) continue
    if (/@(?:import|layer|namespace)\b|url\s*\(/i.test(css) || !matches(css)) continue
    markers.push('<link rel="stylesheet" disabled href="' + href + '" crossorigin>')
  }
  return markers.length ? head + markers.join('') + html.slice(end) : html
}
