<script setup lang="ts">
import { storeDetails } from '~/utils/store-schema'
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

definePageMeta({
  layout: 'landing'
})

useHead({
  title: '귀금속 도매 안내 | 거래·주문 방법 | 귀족',
  link: [
    { rel: 'canonical', href: `${siteConfig.url}/wholesale` }
  ],
  meta: [
    { name: 'description', content: '종로 귀금속 도매 전문 귀족. 금반지 도매, 결혼예물 도매, 14K 18K 24K 순금 도매. 소량 도매 가능, 대량 주문 할인. 소매상, 온라인 셀러, 기업 납품. 종로3가 귀금속 도매상.' },
    { name: 'keywords', content: '귀금속 도매, 금반지 도매, 종로 도매, B2B 귀금속, 소매점 납품, 도매 거래, 결혼예물 도매' },
    // Open Graph
    { property: 'og:title', content: '귀금속 도매 안내 | 거래·주문 방법 | 귀족' },
    { property: 'og:description', content: '종로 귀금속 도매 전문. 금반지 도매, 결혼예물 도매. 소량 도매 가능, 대량 주문 할인. 종로3가 귀금속 도매상.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: `${siteConfig.url}/wholesale` },
    { property: 'og:image', content: `${siteConfig.url}/Image/necklace/pexels-pixabay-248077.webp` },
    { property: 'og:locale', content: 'ko_KR' },
    { property: 'og:site_name', content: '귀족' },
    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: '귀금속 도매 안내 | 거래·주문 방법 | 귀족' },
    { name: 'twitter:description', content: '종로 귀금속 도매 전문. 금반지 도매, 결혼예물 도매. 소량 도매 가능. 종로3가 귀금속 도매상.' },
    { name: 'twitter:image', content: `${siteConfig.url}/Image/necklace/pexels-pixabay-248077.webp` },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WholesaleStore',
        name: siteConfig.name,
        description: '종로 귀금속 도매 전문점. 금반지, 목걸이, 귀걸이, 팔찌 도매.',
        telephone: siteConfig.phoneFormatted,
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.region,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.country
        },
        ...storeDetails(siteConfig),
        geo: {
          '@type': 'GeoCoordinates',
          latitude: siteConfig.geo.latitude,
          longitude: siteConfig.geo.longitude
        },
        priceRange: '$$',
        paymentAccepted: 'Cash, Credit Card, Bank Transfer'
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
        { name: '도매 안내', path: '/wholesale' },
      ]))
    }
  ]
})

const highlights = [
  {
    title: '도매가 직거래',
    description: '30년 세공 경력 장인이 종로 귀금속 도매상가에서 직접 운영. 중간 마진 없이 도매가로 공급합니다.',
    icon: 'price'
  },
  {
    title: '직접 주문제작',
    description: '자체 세공 기술로 원하시는 디자인을 직접 제작해드립니다. 외주 없이 빠르고 정확하게.',
    icon: 'craft'
  }
]

// 전용 안내 페이지가 있는 품목만 링크한다. 나머지는 그대로 텍스트다.
const products: { category: string; items: { label: string; to?: string }[] }[] = [
  {
    category: '반지',
    items: [
      { label: '커플링', to: '/couple-ring' },
      { label: '결혼반지', to: '/wedding' },
      { label: '약혼반지' },
      { label: '돌반지', to: '/baby-gold' },
      { label: '패션링' },
    ],
  },
  {
    category: '목걸이',
    items: [{ label: '골드 체인' }, { label: '펜던트' }, { label: '진주 목걸이' }, { label: '초커' }],
  },
  {
    category: '귀걸이',
    items: [{ label: '스터드' }, { label: '드롭 이어링' }, { label: '후프' }, { label: '진주 귀걸이' }],
  },
  {
    category: '팔찌',
    items: [{ label: '뱅글' }, { label: '체인 팔찌' }, { label: '커프' }, { label: '테니스 팔찌' }],
  },
  {
    category: '세트',
    items: [
      { label: '웨딩 세트', to: '/wedding' },
      { label: '예물 세트', to: '/wedding' },
      { label: '주얼리 세트' },
    ],
  },
]

</script>

<template>
  <div class="container">
    <!-- Header -->
        <div class="wholesale-header">
          <span class="label">Wholesale</span>
          <h1 class="title">도매 안내</h1>
          <p class="desc">
            30년 세공 경력의 종로 귀금속 도매 전문점 귀족입니다.<br>
            소매상, 온라인 셀러, 기업 납품 모두 환영합니다.<br>
            매장 운영 시간은 {{ siteConfig.hours.display }}입니다.
          </p>
        </div>

        <!-- Highlights - 가격과 주문제작 강조 -->
        <div class="highlights-section">
          <h2 class="sr-only">도매 거래의 특징</h2>
          <div class="highlights-grid">
            <div
              v-for="(highlight, index) in highlights"
              :key="index"
              class="highlight-card"
            >
              <div class="highlight-icon">
                <svg v-if="highlight.icon === 'price'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="1" x2="12" y2="23"/>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                </svg>
              </div>
              <h3 class="highlight-title">{{ highlight.title }}</h3>
              <p class="highlight-desc">{{ highlight.description }}</p>
            </div>
          </div>
        </div>

        <!-- Custom Work CTA -->
        <div class="custom-cta">
          <NuxtLink to="/custom" class="custom-link">
            <span class="custom-label">주문제작 안내</span>
            <span class="custom-text">원하시는 디자인으로 직접 제작해드립니다</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </NuxtLink>
        </div>

        <!-- Products -->
        <div class="products-section">
          <h2 class="section-title">취급 품목</h2>
          <p class="section-desc">14K, 18K, 24K 순금 / 화이트골드 / 로즈골드 / 다이아몬드 / 진주</p>
          <div class="products-grid">
            <div
              v-for="(product, index) in products"
              :key="index"
              class="product-card"
            >
              <h3 class="product-category">{{ product.category }}</h3>
              <ul class="product-items">
                <li v-for="(item, i) in product.items" :key="i">
                  <NuxtLink v-if="item.to" :to="item.to" class="product-item-link">{{ item.label }}</NuxtLink>
                  <template v-else>{{ item.label }}</template>
                </li>
              </ul>
            </div>
          </div>
          <div class="products-cta">
            <NuxtLink to="/gallery" class="btn-text">
              <span>갤러리에서 제품 보기</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </NuxtLink>
          </div>
        </div>

        <!-- Trade Info: 거래 조건을 먼저 답해주는 섹션 -->
        <div class="trade-section">
          <h2 class="section-title">거래 안내</h2>
          <div class="trade-grid">
            <div class="trade-card">
              <h3 class="trade-title">누가 거래하나요</h3>
              <p class="trade-desc">소매점, 온라인 셀러, 공방, 기업 납품처와 거래합니다. 필요한 품목과 수량을 말씀해주시면 조건을 안내해드립니다.</p>
            </div>
            <div class="trade-card">
              <h3 class="trade-title">최소 주문 수량</h3>
              <p class="trade-desc">최소 주문 수량은 없습니다. 소량 도매도 가능하며, 대량 주문 시 추가 할인이 적용됩니다.</p>
            </div>
            <div class="trade-card">
              <h3 class="trade-title">가격 기준</h3>
              <p class="trade-desc">당일 금 시세에 공임을 더해 안내합니다. 시세가 매일 달라지므로 견적은 상담 시점 기준으로 확정됩니다.</p>
            </div>
          </div>
          <p class="trade-guides">
            처음 거래하신다면
            <NuxtLink to="/guide/jongno-jewelry-wholesale-method">종로 귀금속 도매 거래 방법</NuxtLink>과
            <NuxtLink to="/guide/jongno-jewelry-store-visit-guide">매장 방문 가이드</NuxtLink>,
            <NuxtLink to="/guide/gold-price-how-to-check">금 시세 보는 법</NuxtLink>을 먼저 읽어보세요.
          </p>
        </div>

        <!-- Process -->
        <div class="process-section">
          <h2 class="section-title">거래 절차</h2>
          <div class="process-steps">
            <div class="step">
              <span class="step-num">01</span>
              <h3 class="step-title">카카오톡/방문 상담</h3>
              <p class="step-desc">필요한 품목과 수량을 말씀해주세요</p>
            </div>
            <div class="step-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
            <div class="step">
              <span class="step-num">02</span>
              <h3 class="step-title">견적 확인</h3>
              <p class="step-desc">수량과 품목에 따른 견적 안내</p>
            </div>
            <div class="step-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
            <div class="step">
              <span class="step-num">03</span>
              <h3 class="step-title">주문/결제</h3>
              <p class="step-desc">현금, 카드, 계좌이체 가능</p>
            </div>
            <div class="step-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
            <div class="step">
              <span class="step-num">04</span>
              <h3 class="step-title">납품</h3>
              <p class="step-desc">주문제작은 최소 4주 이상 소요, 재고와 수령 일정은 상담 후 확정</p>
            </div>
          </div>
        </div>

        <!-- CTA -->
        <LandingCTA
          title="도매 상담 문의"
          description="도매 거래에 관심이 있으시면 카카오톡으로 문의하거나 매장을 방문해주세요."
        />

    <!-- Location Info -->
    <LandingLocation />
  </div>
</template>

<style scoped>
.page {
  background: #1a1613;
  color: #f5f0e6;
  font-family: var(--font-body);
  min-height: 100vh;
}

/* Navigation */
.nav-luxury {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px clamp(20px, 5vw, 60px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-luxury.scrolled {
  background: rgba(26, 22, 19, 0.95);
  backdrop-filter: blur(20px);
  padding: 16px clamp(20px, 5vw, 60px);
}

.nav-logo {
  text-decoration: none;
}

.logo-text {
  font-size: 24px;
  font-weight: 700;
  color: #f5f0e6;
  letter-spacing: 0.1em;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-link {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: rgba(245, 240, 230, 0.7);
  text-decoration: none;
  transition: color 0.3s;
}

.nav-link:hover,
.nav-link.active {
  color: #f5f0e6;
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }
}

/* Main */
.main {
  padding-top: 120px;
  padding-bottom: 80px;
}

.wholesale-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 clamp(20px, 5vw, 60px);
}

/* Header */
.wholesale-header {
  text-align: center;
  margin-bottom: 80px;
}

.label {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: #c9a227;
  margin-bottom: 16px;
}

.title {
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 300;
  color: #f5f0e6;
  margin-bottom: 20px;
}

.desc {
  font-size: 16px;
  font-weight: 300;
  line-height: 1.8;
  color: rgba(245, 240, 230, 0.6);
}

/* Section Title */
.section-title {
  font-size: 24px;
  font-weight: 300;
  color: #f5f0e6;
  text-align: center;
  margin-bottom: 16px;
}

.section-desc {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.5);
  text-align: center;
  margin-bottom: 40px;
}

/* Highlights - 가격/주문제작 강조 */
.highlights-section {
  margin-bottom: 60px;
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

@media (max-width: 600px) {
  .highlights-grid {
    grid-template-columns: 1fr;
  }
}

.highlight-card {
  padding: 40px 32px;
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.08) 0%, rgba(201, 162, 39, 0.02) 100%);
  border: 1px solid rgba(201, 162, 39, 0.2);
  transition: all 0.3s;
}

.highlight-card:hover {
  border-color: rgba(201, 162, 39, 0.4);
  transform: translateY(-4px);
}

.highlight-icon {
  width: 48px;
  height: 48px;
  margin-bottom: 20px;
  color: #c9a227;
}

.highlight-icon svg {
  width: 100%;
  height: 100%;
}

.highlight-title {
  font-size: 22px;
  font-weight: 700;
  color: #f5f0e6;
  margin-bottom: 12px;
}

.highlight-desc {
  font-size: 15px;
  font-weight: 300;
  color: rgba(245, 240, 230, 0.7);
  line-height: 1.7;
}

/* Custom Work CTA */
.custom-cta {
  margin-bottom: 80px;
}

.custom-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 32px;
  background: rgba(245, 240, 230, 0.03);
  border: 1px solid rgba(245, 240, 230, 0.1);
  text-decoration: none;
  transition: all 0.3s;
}

.custom-link:hover {
  background: rgba(245, 240, 230, 0.05);
  border-color: rgba(201, 162, 39, 0.3);
}

.custom-link:hover svg {
  transform: translateX(4px);
}

.custom-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #c9a227;
}

.custom-text {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.7);
}

.custom-link svg {
  color: rgba(245, 240, 230, 0.5);
  transition: transform 0.3s;
}

@media (max-width: 600px) {
  .custom-link {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .custom-link svg {
    display: none;
  }
}

/* Products */
.products-section {
  margin-bottom: 80px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}

@media (max-width: 900px) {
  .products-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 500px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.product-card {
  padding: 24px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
}

.product-category {
  font-size: 16px;
  font-weight: 700;
  color: #c9a227;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(245, 240, 230, 0.1);
}

.product-items {
  list-style: none;
  padding: 0;
}

.product-items li {
  font-size: 13px;
  color: rgba(245, 240, 230, 0.6);
  margin-bottom: 8px;
}

.product-item-link {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: rgba(201, 162, 39, 0.4);
  text-underline-offset: 4px;
  transition: color 0.3s, text-decoration-color 0.3s;
}

.product-item-link:hover {
  color: #c9a227;
  text-decoration-color: #c9a227;
}

.product-item-link:focus-visible {
  outline: 2px solid #c9a227;
  outline-offset: 2px;
}

.products-cta {
  text-align: center;
  margin-top: 32px;
}

.btn-text {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 700;
  color: #c9a227;
  text-decoration: none;
  transition: gap 0.3s;
}

.btn-text:hover {
  gap: 12px;
}

/* Trade Info */
.trade-section {
  margin-bottom: 80px;
}

.trade-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 32px;
}

.trade-card {
  padding: 24px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
}

.trade-title {
  font-size: 16px;
  font-weight: 700;
  color: #c9a227;
  margin: 0 0 10px;
}

.trade-desc {
  font-size: 14px;
  line-height: 1.75;
  color: rgba(245, 240, 230, 0.7);
  margin: 0;
}

.trade-guides {
  margin: 24px 0 0;
  font-size: 13px;
  line-height: 1.8;
  color: rgba(245, 240, 230, 0.55);
}

.trade-guides a {
  color: #c9a227;
  text-decoration: none;
  border-bottom: 1px solid rgba(201, 162, 39, 0.35);
}

.trade-guides a:hover {
  color: #d4b44a;
}

@media (max-width: 640px) {
  .trade-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .trade-section {
    margin-bottom: 56px;
  }
}

/* Process */
.process-section {
  margin-bottom: 80px;
}

.process-steps {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 16px;
  margin-top: 40px;
  flex-wrap: wrap;
}

.step {
  flex: 1;
  min-width: 140px;
  max-width: 180px;
  text-align: center;
}

.step-num {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  color: #c9a227;
  letter-spacing: 0.1em;
  margin-bottom: 12px;
}

.step-title {
  font-size: 15px;
  font-weight: 700;
  color: #f5f0e6;
  margin-bottom: 8px;
}

.step-desc {
  font-size: clamp(12px, 2.5vw, 14px);
  color: rgba(245, 240, 230, 0.5);
  line-height: 1.6;
}

.step-arrow {
  width: 24px;
  height: 24px;
  color: rgba(245, 240, 230, 0.6);
  margin-top: 24px;
}

.step-arrow svg {
  width: 100%;
  height: 100%;
}

@media (max-width: 768px) {
  .step-arrow {
    display: none;
  }

  .process-steps {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    max-width: 320px;
    margin: 40px auto 0;
  }

  .step {
    position: relative;
    max-width: 100%;
    padding: 24px 24px 24px 56px;
    background: transparent;
    border: none;
    border-left: 2px solid rgba(201, 162, 39, 0.3);
    text-align: left;
  }

  .step:last-child {
    border-left-color: transparent;
  }

  .step::before {
    content: '';
    position: absolute;
    left: -7px;
    top: 28px;
    width: 12px;
    height: 12px;
    background: #c9a227;
    border-radius: 50%;
  }

  .step-num {
    position: absolute;
    left: 20px;
    top: 24px;
  }

  .step-title {
    margin-bottom: 6px;
  }
}

/* CTA */
.wholesale-cta {
  text-align: center;
  padding: 60px 40px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
  margin-bottom: 40px;
}

.wholesale-cta h3 {
  font-size: 24px;
  font-weight: 300;
  color: #f5f0e6;
  margin-bottom: 12px;
}

.wholesale-cta p {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.6);
  margin-bottom: 32px;
}

.cta-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-gold {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 32px;
  font-size: 14px;
  font-weight: 700;
  color: #1a1613;
  background: linear-gradient(135deg, #d4b44a 0%, #c9a227 50%, #a68820 100%);
  text-decoration: none;
  transition: all 0.3s;
}

.btn-gold:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(201, 162, 39, 0.3);
}

.btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 32px;
  font-size: 14px;
  font-weight: 700;
  color: #f5f0e6;
  background: transparent;
  border: 1px solid rgba(245, 240, 230, 0.3);
  text-decoration: none;
  transition: all 0.3s;
}

.btn-outline:hover {
  border-color: #c9a227;
  color: #c9a227;
  transform: translateY(-2px);
}

/* Location Info */
.location-info {
  text-align: center;
  padding: 32px;
  border-top: 1px solid rgba(245, 240, 230, 0.06);
}

.location-info h4 {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #c9a227;
  margin-bottom: 16px;
}

.location-info .address {
  font-size: 16px;
  color: #f5f0e6;
  margin-bottom: 8px;
}

.location-info .hours {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.6);
}

/* Footer */
.footer {
  background: #15110f;
  padding: 48px clamp(20px, 5vw, 60px);
  border-top: 1px solid rgba(245, 240, 230, 0.05);
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
}

.footer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 24px;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(245, 240, 230, 0.05);
}

.footer-brand {
  font-size: 20px;
  font-weight: 700;
  color: #f5f0e6;
  text-decoration: none;
  letter-spacing: 0.1em;
}

.footer-nav {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.footer-nav a {
  font-size: 13px;
  color: rgba(245, 240, 230, 0.5);
  text-decoration: none;
  transition: color 0.3s;
}

.footer-nav a:hover {
  color: #f5f0e6;
}

.footer-info {
  margin-bottom: 16px;
}

.footer-info span {
  font-size: 12px;
  color: rgba(245, 240, 230, 0.65);
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
}

.copyright {
  font-size: 12px;
  color: rgba(245, 240, 230, 0.65);
}

.privacy-link {
  font-size: 12px;
  color: rgba(245, 240, 230, 0.65);
  text-decoration: none;
}

.privacy-link:hover {
  color: #f5f0e6;
}
</style>
