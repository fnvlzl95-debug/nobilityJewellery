// Offline regression tests for local search, inquiry intent and store policies.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { guidePosts } from '../data/guide-posts.ts'
import { galleryItems } from '../data/gallery-items.ts'
import { guideConsultation } from '../data/consultation-paths.ts'
import { siteConfig } from '../config/site.ts'
import { guideShortcut, searchGuidePosts as search } from '../utils/guide-search.ts'
import { guideCardImage, guideCardWidths } from '../utils/guide-card.ts'
import { storeDetails, thirdTuesdays } from '../utils/store-schema.ts'
import { inquiryLink } from '../utils/inquiry-link.ts'
import { collapseInlineStyles, markInlineStyles, prioritizeAssets } from './inline-styles.ts'

// Only remove a blocking request when all its rules are already present.
// The last copy must stay in cascade order, including intervening blocks.
{
  const a = '<style>a{color:red}</style>'
  const b = '<style>b{color:blue}</style>'
  const other = '<style>a{color:black}</style>'
  const css = 'a{color:red}b{color:blue}'
  const link = '<link rel="stylesheet" href="/_nuxt/part.hash.css" crossorigin>'
  const original = a + other + b + link + '</head>' + a + b + link
  const readChunk = name => name === 'part.hash.css' ? css : undefined
  const result = collapseInlineStyles(original, readChunk)
  assert.equal(result, other + a + b + '</head>' + a + b + link)
  assert.equal(collapseInlineStyles(result, readChunk), result)
  const chunks = new Map([['part.hash.css', css], ['not-present.css', 'body{color:black}']])
  const marker = '<link rel="stylesheet" disabled href="/_nuxt/part.hash.css" crossorigin>'
  const marked = markInlineStyles(result, chunks)
  assert.equal(marked, other + a + b + marker + '</head>' + a + b + link)
  assert.equal(markInlineStyles(marked, chunks), marked)
  for (const head of [a, b + a, a + other + b, a + b + link, '<base href="/nested/">' + a + b]) {
    assert.equal(markInlineStyles(head + '</head>', chunks), head + '</head>')
  }
  const relative = 'p{background:url(../a.webp)}'
  const relativePage = '<style>' + relative + '</style></head>'
  assert.equal(markInlineStyles(relativePage, new Map([['picture.css', relative]])), relativePage)
  assert.equal(collapseInlineStyles(original, () => undefined), original)
  const font = '<link rel="preload" as="font" type="font/woff2" href="/fonts/a.woff2" crossorigin>'
  const photo = '<link rel="preload" as="image" fetchpriority="high" imagesrcset="/_ipx/photo.webp 352w">'
  const title = '<title>귀족</title>'
  const example = title + a + font + photo + link + '</head>' + photo
  const reordered = title + font + photo + a + link + '</head>' + photo
  assert.equal(prioritizeAssets(example), reordered)
  assert.equal(prioritizeAssets(reordered), reordered)
  const withBase = '<base href="/nested/">' + example
  assert.equal(prioritizeAssets(withBase), withBase)
  for (const head of [a + link, b + a + link, link + a + b, a + b + link.replace('crossorigin', 'media="print"')]) {
    assert.equal(collapseInlineStyles(head + '</head>', readChunk), head + '</head>')
  }
  for (const rule of ['@layer base{a{color:red}}', '@import "x";', 'a{background:url(img.png)}', '@font-face{font-family:x}']) {
    const protectedHead = '<style>' + rule + '</style>' + link + '</head>'
    assert.equal(collapseInlineStyles(protectedHead, () => rule), protectedHead)
  }
}

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const topics = {
  'ring-size-measuring-method': ['반지사이즈', '반지 사이즈', '반지   호수'],
  'jongno-ring-size-repair': ['반지 늘리기', '반지 사이즈 조절', '반지 사이즈 줄이기'],
  'gold-one-don-gram': ['금 무게', '금 한돈', '금 한 돈', '1돈 몇그램', '금1돈', '１돈 몇 G'],
  'plated-jewelry-discoloration-care-guide': ['도금 변색'],
  'white-gold-discoloration-care': ['화이트 골드', '화이트골드 변색'],
  'ring-finger-meaning-guide': ['오른손 약지 반지', '반지 손가락 의미'],
  'jongno-14k-couple-ring-quote-checklist': ['커플링 14k', '14K 커플링'],
  'wedding-ring-vs-couple-ring-choice': ['결혼 반지', '웨딩링'],
  'wedding-ring-production-time': ['결혼반지 제작기간', '웨딩밴드 제작 기간'],
  'jongno-baby-gold-ring-purchase-checklist': ['돌 반지', '아기 돌반지'],
  'baby-ring-half-don-one-don-selection': ['반돈 돌반지'],
  'necklace-bracelet-chain-repair': ['체인 수리', '끊어진 목걸이', '목걸이 잠금장치 교체'],
  'pearl-necklace-restringing': ['진주목걸이', '진주 목걸이 줄 교체'],
  'gold-jewelry-remodeling-cost': ['금리폼', '리폼 비용'],
  'bracelet-size-measuring-guide': ['손목둘레 재는법'],
  'gold-price-how-to-check': ['금매입', '금 매입'],
  'earring-types-guide': ['드롭 귀걸이'],
  'gold-585-vs-750-selection': ['14Ｋ', ' １８k '],
}
const original = guidePosts.map(p => p.slug)
assert.equal(search(guidePosts, '   '), guidePosts)
for (const [slug, terms] of Object.entries(topics)) {
  for (const term of terms) {
    const result = search(guidePosts, term)
    assert.equal(result[0]?.slug, slug, term)
    assert.equal(new Set(result).size, result.length)
    const subset = guidePosts.filter(p => p.category !== result[0].category)
    assert.ok(search(subset, term).every(p => subset.includes(p)), term)
  }
}
for (const q of ['사이즈 수리', '금 1돈', '커플링 손가락 위치', '커플링', '돌반지 가격',
  '수리', '목걸이 끊어짐', '목걸이 수리', '목걸이 길이', '금목걸이 수리', '은반지 세척',
  '금 리폼', '손목 둘레', '종로 금은방', '귀걸이', '로즈골드', '각인', '도매', '주문제작', '결혼예물']) {
  assert.ok(search(guidePosts, q).length, q)
}
assert.deepEqual(search(guidePosts, '일치하지않는질문XYZ999'), [])
assert.equal(guideShortcut('종로 귀족')?.to, '/contact')
assert.equal(guideShortcut('말띠 돌반지')?.to, '/gallery/pure-gold-horse-baby-ring')
assert.equal(guideShortcut('수리할 수 있는지'), undefined)
assert.deepEqual(guidePosts.map(p => p.slug), original)

const minimum = '최소 4주'
const checkPeriod = (file) => assert.doesNotMatch(read(file), /최소\s*(?:[23]\s*주|(?:14|21)\s*일)/u, file)
for (const item of galleryItems) assert.ok(item.delivery.includes(minimum), item.slug)
for (const file of ['pages/index.vue', 'data/faq-items.ts', 'pages/custom.vue', 'pages/baby-gold.vue', 'pages/couple-ring.vue', 'pages/wedding.vue',
  'pages/guide/wedding-ring-production-time.vue', 'tools/guide-manager/scripts/prepare-seo-audit-update.js',
  'operations/production-period.md', 'data/consultation-paths.ts']) {
  checkPeriod(file)
  assert.ok(read(file).includes(minimum), file)
}
const oneDon = '/guide/gold-one-don-gram'
for (const [type, to] of [['repair', '/repair'], ['custom', '/baby-gold'], ['other', '/buy-gold']]) {
  const step = guideConsultation(oneDon, type)
  assert.equal(step.type, type)
  assert.ok(step.links.some(link => link.to === to))
  if (type === 'repair') assert.deepEqual(step.gallerySlugs, [])
}
const slugs = new Set(galleryItems.map(p => p.slug))
for (const post of guidePosts) {
  const file = 'pages' + post.path + '.vue'
  checkPeriod(file)
  const source = read(file)
  const type = post.path === oneDon ? 'other' :
    source.match(/const gmInquiryType = '(\w+)'/)?.[1] || source.match(/\sinquiry-type="(\w+)"/)?.[1]
  assert.ok(['custom', 'repair', 'wholesale', 'other'].includes(type), post.path)
  const step = guideConsultation(post.path, type, post.keyword)
  assert.equal(step.type, type, post.path)
  assert.ok(step.prompts.length && (step.links?.length || step.gallerySlugs.length), post.path)
  assert.ok(step.gallerySlugs.every(slug => slugs.has(slug)), post.path)
  assert.deepEqual(inquiryLink(type, post.path), {
    path: '/contact', query: { type, from: post.path }, hash: '#inquiry-form',
  })
  for (const width of guideCardWidths) {
    assert.equal(guideCardImage(post.image, width), '/_ipx/q_85&s_' + width + 'x' + width * 9 / 16 + post.image)
  }
}

const now = new Date('2026-12-12T00:00:00Z')
const days = thirdTuesdays(now)
assert.equal(days[0], '2026-12-15')
assert.equal(days.at(-1), '2027-11-16')
assert.equal(thirdTuesdays(new Date('2026-12-31T14:59:59Z'))[0], '2026-12-15')
assert.equal(thirdTuesdays(new Date('2026-12-31T15:00:00Z'))[0], '2027-01-19')
for (let month = 0; month < 48; month++) {
  const dates = thirdTuesdays(new Date(Date.UTC(2026, month + 1, 0)))
  assert.equal(new Set(dates).size, 12)
  dates.forEach((value, i) => {
    const d = new Date(value)
    assert.equal(d.getUTCMonth(), (month + i) % 12)
    assert.equal(d.getUTCDay(), 2)
    assert.ok(d.getUTCDate() >= 15 && d.getUTCDate() <= 21)
  })
}
const shop = storeDetails(siteConfig, now)
assert.equal(shop['@id'], siteConfig.url)
assert.equal(shop.brand['@id'], siteConfig.url + '/#organization')
assert.equal(shop.openingHoursSpecification[0].opens, '10:30')
assert.equal(shop.openingHoursSpecification[0].closes, '18:30')
assert.equal(shop.openingHoursSpecification[0].dayOfWeek.length, 7)
assert.deepEqual(shop.specialOpeningHoursSpecification, days.map(date => ({
  '@type': 'OpeningHoursSpecification', validFrom: date, validThrough: date, opens: '00:00', closes: '00:00',
})))
console.log('PASS: search intent, category isolation, inquiry links, production lead time, 48 month ends.')
console.log(guidePosts.length + ' guides, ' + galleryItems.length + ' products, ' + Object.values(topics).flat().length + ' expected top results.')
