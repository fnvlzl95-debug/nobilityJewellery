// Regression tests against the actual Nuxt output. No network or live property reads.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { parse } from '@vue/compiler-dom'
import { guidePosts } from '../data/guide-posts.ts'
import { galleryItems } from '../data/gallery-items.ts'
import { siteConfig } from '../config/site.ts'
import { guideCardWidths, guideCardImage } from '../utils/guide-card.ts'
import { galleryCardWidths, galleryCardImage, galleryCardSizes, galleryCardSrcset } from '../utils/gallery-card.ts'
import { collapseInlineStyles, prioritizeAssets } from './inline-styles.ts'

const base = siteConfig.url
const fonts = JSON.parse(readFileSync(resolve('dist/fonts/manifest.json'), 'utf8')).subsets.map(({ file }) => {
  const revision = createHash('sha256').update(readFileSync(resolve('dist/fonts', file))).digest('hex').slice(0, 12)
  return '/fonts/' + file + '?v=' + revision
})
const homeFont = fonts.find(path => path.startsWith('/fonts/noblesse-ui-home.woff2?'))
assert.ok(homeFont)
const inspect = path => {
  const file = resolve('dist', (path.slice(1) || 'index') + '.html')
  const raw = readFileSync(file, 'utf8')
  const deduplicated = collapseInlineStyles(raw, name => readFileSync(resolve('dist', '_nuxt', name), 'utf8'))
  assert.ok(raw === deduplicated, path + ': duplicate blocking stylesheet')
  assert.ok(raw === prioritizeAssets(raw), path + ': preload priority')
  const el = []
  const walk = node => {
    if (node.type === 1) el.push(node)
    node.children?.forEach(walk)
  }
  walk(parse(raw))
  const attr = (node, key) => node.props?.find(p => p.type === 6 && p.name === key)?.value?.content
  const tags = name => el.filter(n => n.tag === name)
  const fontHints = tags('link').filter(n => attr(n, 'rel') === 'preload' && attr(n, 'as') === 'font')
  assert.deepEqual(fontHints.map(n => attr(n, 'href')), [homeFont], path + ': font preload')
  for (const url of fonts) assert.ok(raw.includes(url), path + ': missing versioned font ' + url)
  const has = (node, name) => (attr(node, 'class') || '').split(/\s+/).includes(name)
  const json = tags('script').filter(n => attr(n, 'type') === 'application/ld+json').flatMap(n => {
    const data = JSON.parse(n.children.map(c => c.content).join(''))
    return Array.isArray(data) ? data : data['@graph'] || [data]
  })
  assert.equal(tags('h1').length, 1, path)
  assert.equal(tags('title').length, 1, path)
  const canonical = tags('link').filter(n => attr(n, 'rel') === 'canonical').map(n => attr(n, 'href'))
  assert.equal(canonical.length, 1, path)
  assert.equal(new URL(canonical[0]).href, new URL(path, base).href, path)
  if (path.startsWith('/gallery/') || ['/gallery', '/custom', '/wedding', '/couple-ring', '/baby-gold'].includes(path)) {
    const preloads = tags('link').filter(n => attr(n, 'rel') === 'preload' && attr(n, 'as') === 'image')
    const priority = tags('img').filter(n => attr(n, 'fetchpriority') === 'high')
    assert.equal(preloads.length, 1, path)
    assert.equal(priority.length, 1, path)
    if (path.startsWith('/gallery/')) {
      assert.equal(attr(preloads[0], 'fetchpriority'), 'high', path)
      assert.equal(attr(preloads[0], 'href'), undefined, path)
      assert.ok(attr(preloads[0], 'imagesrcset')?.includes(' 800w'), path)
      assert.equal(attr(priority[0], 'loading'), 'eager', path)
    }
    assert.equal(attr(preloads[0], 'imagesrcset'), attr(priority[0], 'srcset'), path)
    assert.equal(attr(preloads[0], 'imagesizes'), attr(priority[0], 'sizes'), path)
  }
  if (path === '/gallery') {
    const cards = tags('img').filter(n => attr(n, 'src')?.startsWith('/_ipx/f_webp&q_80&s_530x530/'))
    assert.equal(cards.length, galleryItems.length)
    assert.equal(attr(cards[0], 'fetchpriority'), 'high')
    assert.equal(attr(cards[0], 'loading'), 'eager')
    const images = new Map(cards.map(card => [attr(card, 'src'), card]))
    for (const item of galleryItems) {
      const photo = item.images[0]
      const card = images.get(galleryCardImage(photo, 530))
      assert.ok(card, photo)
      assert.equal(attr(card, 'alt'), item.imageAlts[0] ?? item.title)
      assert.equal(attr(card, 'sizes'), galleryCardSizes)
      assert.equal(attr(card, 'srcset'), galleryCardSrcset(photo))
      for (const width of galleryCardWidths) {
        const file = resolve('dist', galleryCardImage(photo, width).slice(1))
        assert.ok(statSync(file).size > 0, file)
      }
    }
  }
  const refs = tags('a').map(n => attr(n, 'href')).filter(x => x?.startsWith('/contact?'))
  for (const ref of refs) {
    const link = new URL(ref, base)
    assert.equal(link.hash, '#inquiry-form', ref)
    assert.equal(link.searchParams.get('from'), path, ref)
    assert.ok(['repair', 'custom', 'wholesale', 'other'].includes(link.searchParams.get('type')), ref)
    const keys = [...link.searchParams.keys()]
    assert.ok(keys.every(k => k === 'from' || k === 'type' || (path === '/gallery' && k === 'collection')), ref)
    assert.equal(keys.length, new Set(keys).size, ref)
  }
  return { raw, el, has, tags, attr, json, refs }
}

const variants = new Set()
for (const post of guidePosts) {
  const { raw, el, has, json, refs } = inspect(post.path)
  const articles = json.filter(n => n['@type'] === 'Article')
  assert.equal(articles.length, 1, post.path)
  const article = articles[0]
  const pages = json.filter(n => n['@type'] === 'WebPage')
  assert.equal(pages.length, 1, post.path)
  const page = pages[0]
  assert.equal(article.mainEntityOfPage, base + post.path, post.path)
  assert.equal(page['@id'], article.mainEntityOfPage, post.path)
  assert.equal(page.url, article.mainEntityOfPage, post.path)
  assert.ok(!('reviewedBy' in article), post.path)
  const reviewer = page.reviewedBy
  assert.equal(reviewer['@type'], 'Organization', post.path)
  assert.notEqual(reviewer['@id'], base + '/#organization', post.path)
  assert.equal(reviewer.parentOrganization['@id'], base + '/#organization', post.path)
  assert.ok(reviewer.name && raw.includes(reviewer.name + ' 검토'), post.path)
  for (const key of ['author', 'publisher']) {
    assert.equal(article[key]['@id'], base + '/#organization', post.path)
    assert.equal(article[key]['@type'], 'Organization', post.path)
    assert.equal(article[key].name, siteConfig.name, post.path)
  }
  assert.equal(article.datePublished.slice(0, 10), post.publishedAt, post.path)
  assert.equal(article.dateModified.slice(0, 10), post.updatedAt || post.publishedAt, post.path)
  assert.equal(refs.length, 3, post.path)
  assert.equal(new Set(refs).size, 1, post.path)
  const answer = el.findIndex(n => has(n, 'quick-answer'))
  assert.ok(answer !== -1 && answer < el.findIndex(n => has(n, 'guide-hero-image')), post.path)
  for (const width of guideCardWidths) {
    const variant = guideCardImage(post.image, width)
    const image = resolve('dist', variant.slice(1))
    assert.ok(statSync(image).size > 0, image)
    variants.add(variant)
  }
}

for (const product of galleryItems) {
  const path = '/gallery/' + product.slug
  const { raw, refs, el, has, attr } = inspect(path)
  assert.equal(refs.length, 1, path)
  assert.ok(raw.includes('최소 3주') && raw.includes('붙여넣어'), path)
  if (product.images.length > 1) {
    const controls = el.filter(n => has(n, 'thumb'))
    assert.equal(controls.length, product.images.length, path)
    assert.equal(controls.filter(n => attr(n, 'aria-pressed') === 'true').length, 1, path)
    assert.ok(controls.every(n => n.tag === 'button' && !attr(n, 'role')), path)
  }
}

let reference
for (const path of ['/', '/contact', '/wholesale']) {
  const { json, tags, attr } = inspect(path)
  if (path === '/') {
    // NuxtImg promotes the largest generated candidate to src. Keep the
    // existing sitemap image while allowing smaller mobile candidates.
    const trust = tags('img').find(n => attr(n, 'src')?.endsWith('/Image/main/home-trust-jewelry-still-life.webp'))
    assert.ok(trust)
    assert.equal(attr(trust, 'src'), '/_ipx/f_webp&q_90&s_1280x960/Image/main/home-trust-jewelry-still-life.webp')
    assert.ok(tags('link').every(n => attr(n, 'as') !== 'image' || !attr(n, 'href')?.endsWith('/Image/ring/NS0102.webp') || attr(n, 'imagesrcset')),
      'Avoid preloading a second hero file when the browser selects a smaller candidate')
  }
  const shop = json.flatMap(node => [node, node.mainEntity]).find(n => n?.['@id'] === base)
  assert.equal(shop.brand['@id'], base + '/#organization', path)
  assert.equal(shop.brand.name, siteConfig.name, path)
  const days = shop.specialOpeningHoursSpecification
  assert.equal(days.length, 12, path)
  assert.equal(new Set(days.map(d => d.validFrom.slice(0, 7))).size, 12, path)
  for (const day of days) {
    const date = new Date(day.validFrom)
    assert.equal(date.getUTCDay(), 2, path)
    assert.ok(date.getUTCDate() >= 15 && date.getUTCDate() <= 21, path)
    assert.equal(day.validFrom, day.validThrough, path)
    assert.equal(day.opens, '00:00', path)
    assert.equal(day.closes, day.opens, path)
  }
  const policy = [shop.brand, shop.openingHoursSpecification, days]
  if (reference) assert.deepEqual(policy, reference, path)
  reference = policy
}
for (const path of ['/baby-gold', '/buy-gold', '/couple-ring', '/custom', '/faq', '/gallery', '/privacy', '/repair', '/wedding']) inspect(path)
console.log('PASS: article attribution and dates, contact forms, ' + variants.size + ' card images, gallery controls, store identity and holidays.')
