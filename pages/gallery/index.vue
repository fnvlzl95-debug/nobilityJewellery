<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import Lenis from 'lenis'
import { galleryItems, categories, getItemsByCategory, getLandingLinkForCategory, type GalleryItem } from '~/data/gallery-items'
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'
import { filterGalleryItems } from '~/utils/gallery-search'
import { galleryCardImage, galleryCardSizes, galleryCardSrcset } from '~/utils/gallery-card'

const { trackPageInquiryClick, trackEvent, trackMetaEvent } = useGtag()

const availableCategoryData = categories.filter((category) => getItemsByCategory(category.id).length > 0)
const firstPhoto = galleryItems.find(item => item.category === availableCategoryData[0]?.id)?.images[0]
// The preload and img must agree on the candidate, including on 2x phones.
if (import.meta.server && firstPhoto) {
  useHead({
    link: [{
      rel: 'preload', as: 'image', fetchpriority: 'high',
      imagesrcset: galleryCardSrcset(firstPhoto), imagesizes: galleryCardSizes,
    }],
  })
}

const consultationChecks = [
  '원하시는 카테고리와 비슷한 디자인 사진',
  '14K·18K 등 희망 소재와 색상',
  '선물용인지, 데일리용인지 같은 착용 목적',
  '희망 수령일과 예산 범위',
]

const buildGalleryInquiryLink = (collection?: string) => ({
  path: '/contact',
  hash: '#inquiry-form',
  query: {
    type: 'custom',
    from: '/gallery',
    ...(collection ? { collection } : {}),
  },
})

const handleInquiryAction = (placement = 'section_cta', topic?: string) => {
  trackPageInquiryClick('gallery', {
    placement,
    intent: 'custom',
    topic,
  })
}

useHead({
  title: '귀금속 갤러리 | 돌반지·커플링·예물 | 귀족',
  link: [
    { rel: 'canonical', href: `${siteConfig.url}/gallery` }
  ],
  meta: [
    { name: 'description', content: '종로 귀금속 도매 귀족 갤러리. 반지, 목걸이, 팔찌, 예물 세트를 카테고리별로 보고 주문제작·상담 포인트까지 한 번에 확인하실 수 있습니다.' },
    // Open Graph
    { property: 'og:title', content: '귀금속 갤러리 | 돌반지·커플링·예물 | 귀족' },
    { property: 'og:description', content: '반지, 목걸이, 팔찌, 세트 컬렉션과 주문제작 상담 포인트를 함께 볼 수 있는 귀족 갤러리입니다.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: `${siteConfig.url}/gallery` },
    { property: 'og:image', content: `${siteConfig.url}/Image/ring/NN0101.webp` },
    { property: 'og:locale', content: 'ko_KR' },
    { property: 'og:site_name', content: '귀족' },
    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: '귀금속 갤러리 | 돌반지·커플링·예물 | 귀족' },
    { name: 'twitter:description', content: '반지, 목걸이, 팔찌, 세트 컬렉션과 주문제작 상담 포인트를 함께 볼 수 있는 귀족 갤러리입니다.' },
    { name: 'twitter:image', content: `${siteConfig.url}/Image/ring/NN0101.webp` },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: '귀족 귀금속 갤러리',
        description: '반지, 목걸이, 팔찌, 예물 세트를 카테고리별로 모아둔 귀족 귀금속 컬렉션 페이지입니다.',
        url: `${siteConfig.url}/gallery`,
        hasPart: availableCategoryData.map((category) => ({
          '@type': 'ItemList',
          name: `${category.label} 컬렉션`,
          numberOfItems: getItemsByCategory(category.id).length,
        })),
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: '귀족 귀금속 갤러리',
        description: '종로 귀금속 전문점 귀족의 작품 갤러리. 반지, 목걸이, 팔찌, 세트 컬렉션.',
        url: `${siteConfig.url}/gallery`,
        numberOfItems: galleryItems.length,
        itemListElement: galleryItems.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'WebPage',
            '@id': `${siteConfig.url}/gallery/${item.slug}#webpage`,
            name: item.title,
            description: item.description,
            url: `${siteConfig.url}/gallery/${item.slug}`,
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: `${siteConfig.url}${item.images[0]}`,
              caption: item.imageAlts[0] ?? item.title,
            },
          }
        }))
      })
    }
  ]
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(buildBreadcrumbJsonLd([
        { name: '홈', path: '/' },
        { name: '갤러리', path: '/gallery' },
      ]))
    }
  ]
})

let lenis: Lenis | null = null
let rafId: number | null = null
let fallbackScrollHandler: (() => void) | null = null

const isScrolled = ref(false)
// Search stays in memory only: never add free text to URLs, storage or analytics.
const searchQuery = useState<string>('gallery-search', () => '')
const searchDraft = useSearchDraft('gallery-search', searchQuery)
const searchInput = ref<HTMLInputElement | null>(null)
const clearSearch = () => {
  searchQuery.value = ''
  searchInput.value?.focus()
}
const filteredItems = computed(() => filterGalleryItems(galleryItems, searchQuery.value))
const resultCount = computed(() => filteredItems.value.length)
const availableCategories = computed(() => availableCategoryData.filter(category => filteredItems.value.some(item => item.category === category.id)))
const categorySections = computed(() => availableCategories.value.map((category) => ({
  ...category,
  items: filteredItems.value.filter(item => item.category === category.id),
  cta: getLandingLinkForCategory(category.id),
})))
const categorySectionId = (categoryId: string) => `category-${categoryId}`

// 카드는 /gallery/<slug> 상세 페이지로 이동한다. 이미지 확대·문의는 상세 페이지가 담당.
const handleCardClick = (item: GalleryItem) => {
  trackEvent('gallery_item_view', {
    item_id: String(item.id),
    item_name: item.title,
    item_category: item.category,
  })
  trackMetaEvent('ViewContent', {
    content_name: item.title,
    content_category: `gallery_${item.category}`,
    content_id: String(item.id),
  })
}

const firstPaint = useInitialLayout()
onMounted(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!reduceMotion) {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    })

    function raf(time: number) {
      lenis?.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      isScrolled.value = scroll > 80
    })
  } else {
    fallbackScrollHandler = () => { isScrolled.value = window.scrollY > 80 }
    window.addEventListener('scroll', fallbackScrollHandler, { passive: true })
    fallbackScrollHandler()
  }

})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  lenis?.destroy()
  if (fallbackScrollHandler) {
    window.removeEventListener('scroll', fallbackScrollHandler)
    fallbackScrollHandler = null
  }
})
</script>

<template>
  <div class="page" :class="{ 'gallery-first-paint': firstPaint }">

    <div class="main">
      <div class="gallery-container">
        <header class="gallery-header">
          <h1 class="gallery-title">귀금속 갤러리</h1>
          <p id="gallery-search-results" role="status" aria-live="polite">{{ resultCount }}개 디자인</p>
        </header>

        <section class="gallery-search" aria-label="디자인 검색">
          <label for="gallery-search">어떤 디자인을 찾으세요?</label>
          <div class="gallery-search-controls">
            <input id="gallery-search" ref="searchInput" v-model="searchDraft" type="search" maxlength="80" autocomplete="off" placeholder="예: 커플링, 볼 비즈, 로즈골드" aria-describedby="gallery-search-help gallery-search-results">
            <button v-if="searchQuery" type="button" @click="clearSearch">검색 지우기</button>
          </div>
          <p id="gallery-search-help">상품명·디자인 설명·소재·색상으로 찾아보세요.</p>
          <p v-if="!resultCount" class="gallery-search-empty">일치하는 디자인이 없습니다. 다른 단어로 검색하거나 검색을 지워 전체 디자인을 확인해 주세요.</p>
        </section>

        <nav v-if="resultCount" class="tab-bar" aria-label="갤러리 카테고리">
          <a
            v-for="category in availableCategories"
            :key="category.id"
            class="tab-btn"
            :href="`#${categorySectionId(category.id)}`"
          >
            <span>{{ category.label }}</span>
            <strong>{{ filteredItems.filter(item => item.category === category.id).length }}</strong>
          </a>
        </nav>

        <section
          v-for="section in categorySections"
          :id="categorySectionId(section.id)"
          :key="section.id"
          class="category-section"
        >
          <div class="category-header">
            <div>
              <h2 class="category-title">{{ section.label }}</h2>
            </div>
            <NuxtLink :to="section.cta.to" class="category-link" prefetch-on="interaction">
              {{ section.cta.label }}
            </NuxtLink>
          </div>

          <div class="product-grid">
            <p class="category-description">{{ section.description }}</p>
            <article
              v-for="(item, itemIndex) in section.items"
              :key="item.id"
              class="product-card"
            >
              <NuxtLink
                class="product-card-button"
                :to="`/gallery/${item.slug}`"
                @click="handleCardClick(item)"
              >
                <div class="card-image">
                  <img
                    :src="galleryCardImage(item.images[0], 530)"
                    :srcset="galleryCardSrcset(item.images[0])"
                    :sizes="galleryCardSizes"
                    :alt="item.imageAlts[0] ?? item.title"
                    width="530"
                    height="530"
                    decoding="async"
                    :loading="section.id === availableCategories[0]?.id && itemIndex < 2 ? 'eager' : 'lazy'"
                    :fetchpriority="section.id === availableCategories[0]?.id && itemIndex === 0 ? 'high' : 'auto'"
                  />
                  <span v-if="item.images.length > 1" class="card-badge">+{{ item.images.length - 1 }}</span>
                </div>
                <div class="card-body">
                  <div class="card-info">
                    <span class="card-title">{{ item.title }}</span>
                    <span class="card-material">{{ item.colorOptions.length ? item.colorOptions.join(' · ') : item.material }}</span>
                  </div>
                  <p class="card-description">{{ item.description }}</p>
                  <dl class="card-meta-list">
                    <div>
                      <dt>제작</dt>
                      <dd>{{ item.workType }}</dd>
                    </div>
                    <div>
                      <dt>기간</dt>
                      <dd>{{ item.delivery }}</dd>
                    </div>
                  </dl>
                </div>
              </NuxtLink>
            </article>
          </div>

          <div class="category-actions">
            <NuxtLink
              :to="buildGalleryInquiryLink(section.id)"
              class="category-inquiry"
              @click="handleInquiryAction('section_cta', section.label)"
            >
              이 카테고리로 문의하기
            </NuxtLink>
          </div>
        </section>

        <section class="gallery-help">
          <div class="gallery-help-card">
            <h2>상담 전에 알려주시면 좋은 내용</h2>
            <p>가격과 제작 사양은 디자인별로 상담해 드립니다.</p>
            <ul>
              <li v-for="check in consultationChecks" :key="check">{{ check }}</li>
            </ul>
          </div>
          <div class="gallery-help-card">
            <h2>갤러리 다음 단계</h2>
            <p>마음에 드는 스타일을 2~3개 정도 고른 뒤 예산과 수령일을 알려주시면 비교 상담이 훨씬 빨라집니다.</p>
            <div class="gallery-help-links">
              <NuxtLink to="/custom" prefetch-on="interaction">주문제작 안내</NuxtLink>
              <NuxtLink to="/wedding" prefetch-on="interaction">예물 안내</NuxtLink>
              <NuxtLink :to="buildGalleryInquiryLink()" @click="handleInquiryAction('section_cta', '갤러리 상담')">문의하기</NuxtLink>
            </div>
            <p class="gallery-help-guides">
              가격과 기간이 궁금하시면
              <NuxtLink to="/guide/couple-ring-14k-18k-price-difference" prefetch-on="interaction">커플링 14K·18K 가격 차이</NuxtLink>,
              <NuxtLink to="/guide/baby-ring-price" prefetch-on="interaction">돌반지 가격 기준</NuxtLink>,
              <NuxtLink to="/guide/wedding-ring-production-time" prefetch-on="interaction">결혼반지 제작기간</NuxtLink>
              가이드를 먼저 읽어보세요.
            </p>
          </div>
        </section>

        <div class="gallery-footer">
          <p class="footer-note">
            모든 제품은 도매가로 제공됩니다.<br>
            디자인 상담은 카카오톡·전화·방문 또는 문의 양식으로 시작하실 수 있습니다.
          </p>
          <NuxtLink :to="buildGalleryInquiryLink()" class="footer-cta" @click="handleInquiryAction('footer_cta', '갤러리 상담')">
            <span>문의하기</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </NuxtLink>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.gallery-search { margin-bottom: 18px; }
.gallery-search input::placeholder { color: #c2b7a8; opacity: 1; }
#gallery-search-results { margin: 0; color: #dfc487; font-size: 14px; white-space: nowrap; }
.gallery-search label { display: block; margin-bottom: 10px; font-weight: 600; }
.gallery-search-controls { display: flex; flex-wrap: wrap; gap: 10px; }
.gallery-search input { flex: 1 1 0; min-width: 0; width: 100%; padding: 12px; border: 1px solid #6a645c; border-radius: 6px; color: #f5f0e6; background: #28231f; font-size: 16px; }
.gallery-search button { padding: 10px 14px; min-height: 44px; border: 1px solid #bfa26c; border-radius: 6px; color: #f5f0e6; background: #38322d; }
.gallery-search input:focus-visible, .gallery-search button:focus-visible { outline: 2px solid #dfc487; outline-offset: 3px; }
.gallery-search p { margin: 10px 0 0; color: #c2b7a8; font-size: 14px; line-height: 1.6; }
.gallery-search .gallery-search-empty { color: #e5d3ad; }
/* ===== Base ===== */
.page {
  background: #1a1613;
  color: #f5f0e6;
  min-height: 100vh;
  font-family: var(--font-body);
  overflow-x: hidden;
  max-width: 100vw;
  width: 100%;
}

.main {
  min-height: 100vh;
  padding-top: 100px;
}

/* ===== Container ===== */
.gallery-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 40px 120px;
}

/* ===== Header ===== */
.gallery-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}

.gallery-label {
  margin: 0 0 8px;
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #c9a227;
}

.gallery-title {
  font-family: var(--font-body);
  font-size: clamp(30px, 4vw, 44px);
  font-weight: 300;
  color: #f5f0e6;
  margin: 0;
}

.gallery-header-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-end;
}

.gallery-count {
  font-size: 13px;
  font-weight: 300;
  letter-spacing: 0.16em;
  color: rgba(245, 240, 230, 0.7);
  text-transform: uppercase;
}

.gallery-count-copy {
  font-size: 13px;
  line-height: 1.7;
  color: rgba(245, 240, 230, 0.62);
}

/* ===== Tab Bar ===== */
.tab-bar {
  display: flex;
  gap: 10px;
  border-bottom: 1px solid rgba(245, 240, 230, 0.1);
  margin-bottom: 32px;
  padding-bottom: 18px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.tab-bar::-webkit-scrollbar {
  display: none;
}

.tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  padding: 12px 18px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.08);
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 300;
  color: rgba(245, 240, 230, 0.8);
  text-decoration: none;
  transition: all 0.3s;
  white-space: nowrap;
}

.tab-btn:hover {
  color: #f5f0e6;
  border-color: rgba(201, 162, 39, 0.45);
  background: rgba(201, 162, 39, 0.08);
}

.tab-btn strong {
  color: #c9a227;
  font-size: 12px;
  font-weight: 700;
}

/* ===== Category Section ===== */
.category-section {
  margin-bottom: 42px;
  scroll-margin-top: 112px;
}

.category-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.category-title {
  margin: 0;
  font-size: 28px;
  font-weight: 300;
}

.category-link {
  color: #f5f0e6;
  text-decoration: none;
  border: 1px solid rgba(201, 162, 39, 0.35);
  padding: 10px 14px;
  font-size: 13px;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.category-link:hover {
  border-color: #c9a227;
  background: rgba(201, 162, 39, 0.1);
}

.category-description {
  grid-column: 1 / -1;
  grid-row: 2;
  margin: 4px 0 16px;
  max-width: 900px;
  font-size: 15px;
  line-height: 1.9;
  color: rgba(245, 240, 230, 0.78);
}

.category-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 18px;
}

.category-inquiry {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 18px;
  color: #1a1613;
  text-decoration: none;
  font-size: 14px;
  font-weight: 700;
  background: #c9a227;
  border: 1px solid #c9a227;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.category-inquiry:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(201, 162, 39, 0.22);
}

.category-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.category-meta span {
  border: 1px solid rgba(245, 240, 230, 0.08);
  background: rgba(245, 240, 230, 0.02);
  padding: 6px 10px;
  font-size: 12px;
  color: rgba(245, 240, 230, 0.64);
}

/* ===== Product Grid ===== */
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.product-card {
  display: flex;
  border: 1px solid rgba(245, 240, 230, 0.08);
  background: rgba(245, 240, 230, 0.02);
  transition: transform 0.3s, border-color 0.3s;
}

.product-card:hover {
  transform: translateY(-4px);
  border-color: rgba(201, 162, 39, 0.35);
}

.product-card-button {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  margin: 0;
  border: none;
  background: transparent;
  color: inherit;
  text-align: left;
}

.card-image {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  background: #211d19;
  border-bottom: 1px solid rgba(245, 240, 230, 0.06);
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.product-card:hover .card-image img {
  transform: scale(1.05);
}

.card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 16px;
}

/* Keep the images and links in normal flow. Only the offscreen captions can
   skip layout. The first row and the last, possibly unpaired card stay live.
   These are content-box estimates, not fixed heights or line limits. */
@media screen {
  .product-card:nth-child(n+5):not(:last-child) .card-body {
    content-visibility: auto;
    contain-intrinsic-block-size: auto var(--caption-space, 210.75px);
  }
}

@media (max-width: 1023px) { .product-grid { --caption-space: 203.08px; } }
@media (max-width: 620px) { .product-grid { --caption-space: 241px; } }
@media (max-width: 480px) { .product-grid { --caption-space: 244.56px; } }
@media (max-width: 420px) { .product-grid { --caption-space: 263.75px; } }
@media (max-width: 344px) { .product-grid { --caption-space: 284.55px; } }

/* Only during the initial phone layout, reserve one square image and
   the caption plus its vertical padding. Later rows stay in the HTML,
   and restore their natural heights for filtering and anchor navigation. */
@media screen and (scripting: enabled) and (max-width: 480px) {
  .gallery-first-paint:not(:has(:target)) .product-card:nth-of-type(n+5):not(:last-child),
  .gallery-first-paint:not(:has(:target)) .category-section ~ .category-section .product-card:not(:last-child) {
    content-visibility: auto;
    contain-intrinsic-block-size: auto calc(50vw - 23px + var(--caption-space) + 24px);
  }

  .gallery-first-paint:not(:has(:target)) .gallery-help {
    content-visibility: auto;
    contain-intrinsic-block-size: auto 523px;
  }
}

.card-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(26, 22, 19, 0.62); /* scrim — --black 기반, 상세 페이지 .media-zoom과 동일 */
  color: rgba(245, 240, 230, 0.8);
  font-size: 12px;
  font-weight: 300;
  padding: 3px 7px;
  letter-spacing: 0.05em;
}

.card-info {
  padding: 0;
}

.card-title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: calc(1.35em * 2); /* 1~2줄 제목 모두 같은 높이 확보 */
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 600;             /* 제목을 굵게 — 아래 텍스트와 위계 분리 */
  line-height: 1.35;
  color: #f5f0e6;               /* 가장 밝게 */
  margin: 0 0 4px;
}

.card-material {
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.6;
  color: rgba(245, 240, 230, 0.5);
  margin: 0 0 12px;
}

.card-description {
  margin: 0 0 14px;
  font-size: 13px;
  line-height: 1.7;
  color: rgba(245, 240, 230, 0.7);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: calc(1.7em * 2);  /* 설명도 항상 2줄 높이 */
}

.card-meta-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
  margin-top: auto;             /* 제작/기간을 카드 하단에 고정 정렬 */
}

.card-meta-list div {
  padding-top: 10px;
  border-top: 1px solid rgba(245, 240, 230, 0.06);
}

.card-meta-list dt {
  margin: 0 0 4px;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(245, 240, 230, 0.65);
}

.card-meta-list dd {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: rgba(245, 240, 230, 0.82);
}

/* ===== Help ===== */
.gallery-help {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 10px;
  margin-bottom: 32px;
}

.gallery-help-card {
  padding: 20px;
  border: 1px solid rgba(201, 162, 39, 0.25);
  background: rgba(201, 162, 39, 0.05);
}

.gallery-help-card h2 {
  margin: 0 0 12px;
  font-size: 20px;
}

.gallery-help-card p,
.gallery-help-card li {
  font-size: 14px;
  line-height: 1.85;
  color: rgba(245, 240, 230, 0.8);
}

.gallery-help-card ul {
  margin: 0;
  padding-left: 18px;
}

.gallery-help-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;
}

.gallery-help-links a {
  text-decoration: none;
  color: #f5f0e6;
  border: 1px solid rgba(201, 162, 39, 0.35);
  padding: 10px 14px;
  font-size: 13px;
}

.gallery-help-links a:hover {
  border-color: #c9a227;
  background: rgba(201, 162, 39, 0.08);
}

.gallery-help-guides {
  margin: 16px 0 0;
  font-size: 13px;
  line-height: 1.8;
  color: var(--gray);
}

.gallery-help-guides a {
  color: var(--gold);
  text-decoration: none;
  border-bottom: 1px solid rgba(201, 162, 39, 0.35);
  transition: color 0.2s var(--ease-out-quart);
}

.gallery-help-guides a:hover {
  color: var(--gold-light);
}

/* ===== Footer ===== */
.gallery-footer {
  margin-top: 64px;
  padding-top: 32px;
  border-top: 1px solid rgba(245, 240, 230, 0.08);
}

.footer-note {
  font-size: 13px;
  font-weight: 300;
  line-height: 1.8;
  color: rgba(245, 240, 230, 0.6);
  margin-bottom: 24px;
}

.footer-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #c9a227;
  text-decoration: none;
  transition: gap 0.3s;
}

.footer-cta:hover {
  gap: 12px;
}

/* ===== Tablet ===== */
@media (max-width: 1023px) {
  .main {
    padding-top: 70px;
  }

  .gallery-container {
    padding: 24px 20px 100px;
  }

  .gallery-help {
    grid-template-columns: 1fr;
  }

  .gallery-header {
    margin-bottom: 16px;
  }

  .tab-btn {
    padding: 12px 14px;
    font-size: 14px;
  }

  .tab-bar {
    margin-bottom: 20px;
  }

  .product-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }

  .card-info {
    padding: 0;
  }

  .card-title {
    font-size: 15px;
  }

  .card-material {
    font-size: 11px;
  }

  .card-description {
    font-size: 12px;
    -webkit-line-clamp: 2;
  }
}

/* ===== Small Mobile ===== */
@media (max-width: 480px) {
  .gallery-container {
    padding: 16px 16px 80px;
  }

  .gallery-header { gap: 10px; align-items: baseline; }
  .gallery-title { font-size: clamp(23px, 6.6vw, 30px); }
  .gallery-search label { font-size: 15px; margin-bottom: 8px; }
  .gallery-search p { font-size: 13px; }
  .tab-bar { gap: 6px; margin-bottom: 16px; padding-bottom: 12px; }
  .tab-btn { min-height: 44px; padding: 9px 10px; gap: 6px; font-size: 14px; }
  .category-header { align-items: center; gap: 8px; }
  .category-link { display: inline-flex; align-items: center; min-height: 44px; }
  .category-description { line-height: 1.7; font-size: 14px; margin-bottom: 8px; }

  .category-title {
    font-size: 24px;
  }

  .product-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .card-body {
    padding: 12px;
  }

  .card-title {
    font-size: 14px;
  }

  /* 모바일에서도 12px(fine) 아래로 내려가지 않게 한다.
     크기가 같아져도 위계는 순서와 명도(0.5 vs 0.7)가 계속 지탱한다. */
  .card-material {
    font-size: 12px;
  }

  .card-description {
    font-size: 12px;
  }

  .card-meta-list {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
/* ===== Lightbox (Global styles for Teleport) ===== */
/* Image Transition */
.image-fade-enter-active {
  transition: opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.image-fade-leave-active {
  transition: opacity 0.3s ease-out;
}

.image-fade-enter-from {
  opacity: 0;
}

.image-fade-leave-to {
  opacity: 0;
}

/* Lightbox Transition */
/* Mobile Lightbox */
@media (max-width: 768px) {
}
</style>
