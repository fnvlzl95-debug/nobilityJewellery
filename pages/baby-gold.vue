<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pageTitle = '종로 순금 돌반지 | 말띠·뱀띠 디자인·이름 각인 | 귀족'
const pageDescription = '종로3가 귀족에서 순금 돌반지와 백일반지를 상담하세요. 말띠·뱀띠 아기 반지의 실제 공개 사진을 비교하고 이름·날짜 각인, 선물 날짜를 정할 수 있습니다. 제작은 최소 4주를 기준으로 상담하며 가격과 수령 일정은 최종 주문 조건 확인 후 안내합니다.'

definePageMeta({
  layout: 'landing'
})

useHead({
  title: pageTitle,
  link: [
    { rel: 'canonical', href: `${siteConfig.url}/baby-gold` }
  ],
  meta: [
    { name: 'description', content: pageDescription },
    // Open Graph
    { property: 'og:title', content: pageTitle },
    { property: 'og:description', content: pageDescription },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: `${siteConfig.url}/baby-gold` },
    { property: 'og:image', content: `${siteConfig.url}/Image/ring/SB0101.webp` },
    { property: 'og:locale', content: 'ko_KR' },
    { property: 'og:site_name', content: '귀족' },
    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: pageTitle },
    { name: 'twitter:description', content: pageDescription },
    { name: 'twitter:image', content: `${siteConfig.url}/Image/ring/SB0101.webp` },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: pageTitle,
        description: '24K 순금 돌반지, 백일반지, 아기반지 주문제작 안내 페이지입니다.',
        url: `${siteConfig.url}/baby-gold`,
        image: `${siteConfig.url}/Image/ring/SB0101.webp`,
        about: {
          '@type': 'Service',
          name: '순금 돌반지 주문제작 상담',
          serviceType: '돌반지 맞춤 제작',
          provider: {
            '@type': 'LocalBusiness',
            name: siteConfig.name,
            telephone: siteConfig.phoneFormatted,
            address: {
              '@type': 'PostalAddress',
              streetAddress: siteConfig.address.street,
              addressLocality: siteConfig.address.city,
              addressRegion: siteConfig.address.region,
              addressCountry: siteConfig.address.country
            }
          }
        }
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
        { name: '돌반지', path: '/baby-gold' },
      ]))
    }
  ]
})

const products = [
  {
    title: '순금 돌반지',
    material: '24K 순금 (99.9%)',
    description: '첫 돌을 축하하는 전통 순금 반지. 순도 99.9% 순금으로 제작하여 아이의 건강과 행복을 기원합니다.',
    features: ['순도 99.9%', '이름 각인', '띠별 디자인', '크기 맞춤']
  },
  {
    title: '백일반지',
    material: '24K 순금',
    description: '백일을 기념하는 소중한 선물. 작은 손가락에 맞는 정교한 사이즈로 제작합니다.',
    features: ['소형 사이즈', '가벼운 무게', '섬세한 디자인', '보관함 포함']
  },
  {
    title: '띠별 아기반지',
    material: '24K 순금',
    description: '태어난 해의 띠를 새긴 특별한 반지. 공개된 말띠·뱀띠 디자인을 참고하고, 다른 띠의 모티브는 제작 가능 범위를 상담하세요.',
    features: ['띠별 모티브 상담', '년도 각인', '맞춤 사이즈', '품질보증서']
  }
]

// resolve the component object: `:is="'NuxtLink'"` renders a literal <NuxtLink>
// element during prerender instead of an anchor
const NuxtLinkComponent = resolveComponent('NuxtLink')

const zodiacSigns = [
  { year: '2024', sign: '용띠', emoji: '🐉', to: '' },
  { year: '2025', sign: '뱀띠', emoji: '🐍', to: '/gallery/pure-gold-snake-baby-ring' },
  { year: '2026', sign: '말띠', emoji: '🐴', to: '/gallery/pure-gold-horse-baby-ring' },
  { year: '2027', sign: '양띠', emoji: '🐑', to: '' }
]

const processSteps = [
  { num: '01', title: '상담', desc: '디자인, 무게, 각인 내용 결정' },
  { num: '02', title: '제작', desc: '장인이 직접 순금 세공' },
  { num: '03', title: '검수', desc: '순도 검사 및 품질 확인' },
  { num: '04', title: '전달', desc: '보관함과 품질보증서 함께 제공' }
]

</script>

<template>
  <div class="container">
    <!-- Header -->
    <div class="page-header">
          <span class="label">Baby Gold Ring</span>
          <h1 class="title">종로 순금 돌반지·백일반지</h1>
          <p class="desc">
            아이의 첫 돌을 축하하는 24K 순금 반지.<br>
            종로3가 금은방 귀족에서 30년 경력 장인이 정성껏 제작합니다.<br>
            말띠·뱀띠 디자인을 비교하고 이름 각인과 선물 날짜를 알려주세요. 제작은 최소 4주를 기준으로 상담합니다.
          </p>
        </div>

        <!-- Hero Image -->
        <div class="hero-image">
          <ServiceImage src="/Image/ring/SB0101.webp" alt="24K 순금 돌반지 세트 - 돌잔치 선물용 말띠 아기반지" layout="banner" loading="eager" fetchpriority="high" />
        </div>

        <!-- Why Choose -->
        <div class="why-section">
          <h2 class="section-title">왜 귀족 돌반지인가요?</h2>
          <div class="why-grid">
            <div class="why-item">
              <span class="why-number">01</span>
              <h3>99.9% 순금</h3>
              <p>순도 99.9% 24K 순금만 사용합니다</p>
            </div>
            <div class="why-item">
              <span class="why-number">02</span>
              <h3>직접 제작</h3>
              <p>30년 경력 장인이 매장에서 직접 세공</p>
            </div>
            <div class="why-item">
              <span class="why-number">03</span>
              <h3>도매가 제공</h3>
              <p>종로 도매상가 가격으로 합리적 구매</p>
            </div>
            <div class="why-item">
              <span class="why-number">04</span>
              <h3>품질보증</h3>
              <p>품질보증서 제공, A/S 가능</p>
            </div>
          </div>
        </div>

        <!-- Products -->
        <div class="products-section">
          <h2 class="section-title">돌반지 종류</h2>
          <div class="products-grid">
            <div
              v-for="(product, index) in products"
              :key="index"
              class="product-card"
            >
              <div class="product-header">
                <h3 class="product-title">{{ product.title }}</h3>
                <span class="product-material">{{ product.material }}</span>
              </div>
              <p class="product-desc">{{ product.description }}</p>
              <ul class="product-features">
                <li v-for="(feature, i) in product.features" :key="i">{{ feature }}</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Zodiac Signs -->
        <div class="zodiac-section">
          <h2 class="section-title">띠별 돌반지</h2>
          <p class="section-desc">태어난 해의 띠를 새긴 특별한 돌반지</p>
          <div class="zodiac-grid">
            <component
              :is="zodiac.to ? NuxtLinkComponent : 'div'"
              v-for="zodiac in zodiacSigns"
              :key="zodiac.year"
              :to="zodiac.to || undefined"
              class="zodiac-card"
              :class="{ 'is-linked': zodiac.to }"
            >
              <span class="zodiac-emoji">{{ zodiac.emoji }}</span>
              <span class="zodiac-year">{{ zodiac.year }}년생</span>
              <span class="zodiac-sign">{{ zodiac.sign }}</span>
              <span v-if="zodiac.to" class="zodiac-link">
                디자인 보기
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </component>
          </div>
          <p class="zodiac-note">* 모든 12간지 디자인 주문제작 가능합니다</p>
        </div>

        <!-- Process -->
        <div class="process-section">
          <h2 class="section-title">주문 과정</h2>
          <div class="process-grid">
            <div
              v-for="step in processSteps"
              :key="step.num"
              class="process-step"
            >
              <span class="step-num">{{ step.num }}</span>
              <h3 class="step-title">{{ step.title }}</h3>
              <p class="step-desc">{{ step.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Gallery Preview -->
        <div class="gallery-section">
          <h2 class="section-title">제품 갤러리</h2>
          <div class="gallery-grid">
            <NuxtLink to="/gallery/pure-gold-horse-baby-ring">
              <ServiceImage src="/Image/ring/SB0101.webp" alt="24K 순금 말띠 돌반지 - 돌잔치용 귀금속 선물" layout="square" loading="lazy" />
            </NuxtLink>
            <NuxtLink to="/gallery/pure-gold-horse-baby-ring">
              <ServiceImage src="/Image/ring/SB0102.webp" alt="순금 말띠 돌반지 각인 디테일 - 이름 각인 가능" layout="square" loading="lazy" />
            </NuxtLink>
            <NuxtLink to="/gallery/pure-gold-snake-baby-ring">
              <ServiceImage src="/Image/ring/pure-gold-snake-baby-ring-01.webp" alt="왕관을 쓴 뱀 캐릭터의 뱀띠 아기 돌반지" layout="square" loading="lazy" />
            </NuxtLink>
            <NuxtLink to="/gallery/pure-gold-snake-baby-ring">
              <ServiceImage src="/Image/ring/pure-gold-snake-baby-ring-02.webp" alt="입체 밴드를 조합한 왕관 뱀 캐릭터 돌반지" layout="square" loading="lazy" />
            </NuxtLink>
          </div>
          <div class="gallery-cta">
            <NuxtLink to="/gallery" class="btn-text">
              <span>더 많은 제품 보기</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </NuxtLink>
          </div>
        </div>

        <!-- 돌반지 가이드 클러스터 -->
        <ServiceQuestions path="/baby-gold" />

        <GuideClusterLinks cluster-id="baby-gold" />

        <ConsultationNextStep path="/baby-gold" />

        <!-- CTA -->
        <LandingCTA
          title="돌반지 상담"
          description="아이의 첫 돌을 위한 특별한 순금 반지.<br>카카오톡으로 문의하거나 매장을 방문하시면 상세히 안내해드립니다."
        />

    <!-- Location -->
    <LandingLocation />
  </div>
</template>

<style scoped>
/* 페이지 전용 스타일 - 공통 스타일은 layouts/landing.vue에서 관리 */

/* Products */
.products-section {
  margin-bottom: 80px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 40px;
}

@media (max-width: 800px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}

.product-card {
  padding: 32px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
  transition: all 0.3s;
}

.product-card:hover {
  border-color: rgba(201, 162, 39, 0.3);
}

.product-header {
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(245, 240, 230, 0.1);
}

.product-title {
  font-size: 20px;
  font-weight: 700;
  color: #f5f0e6;
  margin-bottom: 4px;
}

.product-material {
  font-size: 12px;
  color: #c9a227;
}

.product-desc {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.6);
  line-height: 1.7;
  margin-bottom: 20px;
}

.product-features {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.product-features li {
  font-size: 11px;
  color: #c9a227;
  padding: 6px 12px;
  background: rgba(201, 162, 39, 0.1);
  border: 1px solid rgba(201, 162, 39, 0.2);
}

/* Zodiac Section */
.zodiac-section {
  margin-bottom: 80px;
}

.zodiac-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-top: 40px;
}

@media (max-width: 600px) {
  .zodiac-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.zodiac-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
  color: inherit;
  text-decoration: none;
  transition: all 0.3s;
}

.zodiac-card:hover {
  border-color: rgba(201, 162, 39, 0.3);
}

.zodiac-card.is-linked {
  border-color: rgba(201, 162, 39, 0.22);
}

.zodiac-card.is-linked:hover {
  background: rgba(245, 240, 230, 0.04);
  border-color: rgba(201, 162, 39, 0.5);
}

.zodiac-card.is-linked:focus-visible {
  outline: 2px solid #c9a227;
  outline-offset: 2px;
}

.zodiac-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 10px;
  font-size: 12px;
  font-weight: 700;
  color: #c9a227;
  transition: gap 0.3s;
}

.zodiac-card.is-linked:hover .zodiac-link {
  gap: 10px;
}

.zodiac-emoji {
  font-size: 32px;
  margin-bottom: 12px;
}

.zodiac-year {
  font-size: 12px;
  color: rgba(245, 240, 230, 0.5);
  margin-bottom: 4px;
}

.zodiac-sign {
  font-size: 16px;
  font-weight: 700;
  color: #f5f0e6;
}

.zodiac-note {
  font-size: 13px;
  color: rgba(245, 240, 230, 0.5);
  text-align: center;
  margin-top: 24px;
}

/* Related Guide */
.guide-links-section {
  margin-bottom: 80px;
}

.guide-links-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-top: 24px;
}

@media (max-width: 900px) {
  .guide-links-grid {
    grid-template-columns: 1fr;
  }
}

.guide-link-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px;
  text-decoration: none;
  border: 1px solid rgba(201, 162, 39, 0.3);
  background: rgba(201, 162, 39, 0.05);
  transition: border-color 0.2s, transform 0.2s;
}

.guide-link-card:hover {
  border-color: #c9a227;
  transform: translateY(-2px);
}

.guide-link-card strong {
  font-size: 15px;
  color: #f5f0e6;
}

.guide-link-card span {
  font-size: 13px;
  color: rgba(245, 240, 230, 0.7);
  line-height: 1.6;
}

</style>
