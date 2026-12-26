<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pageTitle = '종로 주얼리 주문제작 | 디자인·각인·제작기간 | 귀족'
const pageDescription = '반지·목걸이·팔찌 주문제작을 종로3가 귀족에서 상담하세요. 공개 제품 사진에서 원하는 디자인과 변경할 부분을 고르고, 소재·색상·각인·희망일을 알려주세요. 제작은 최소 4주를 기준으로 상담하며 최종 견적과 일정은 사양 확인 후 안내합니다.'

definePageMeta({
  layout: 'landing'
})

useHead({
  title: pageTitle,
  link: [
    { rel: 'canonical', href: `${siteConfig.url}/custom` }
  ],
  meta: [
    { name: 'description', content: pageDescription },
    // Open Graph
    { property: 'og:title', content: pageTitle },
    { property: 'og:description', content: pageDescription },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: `${siteConfig.url}/custom` },
    { property: 'og:image', content: `${siteConfig.url}/Image/ring/NN0401.webp` },
    { property: 'og:locale', content: 'ko_KR' },
    { property: 'og:site_name', content: '귀족' },
    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: pageTitle },
    { name: 'twitter:description', content: pageDescription },
    { name: 'twitter:image', content: `${siteConfig.url}/Image/ring/NN0401.webp` },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: '귀금속 주문제작',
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
        },
        serviceType: '귀금속 맞춤제작',
        description: '커플링, 돌반지, 결혼반지, 예물 등 귀금속 주문제작. 30년 경력 장인이 직접 세공합니다.',
        areaServed: {
          '@type': 'Country',
          name: 'South Korea'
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
        { name: '주문제작', path: '/custom' },
      ]))
    }
  ]
})

const customTypes = [
  {
    title: '커플링 주문제작',
    to: '/couple-ring',
    linkLabel: '커플링 안내 보기',
    description: '두 분만의 특별한 커플링을 제작합니다. 이니셜 각인, 특별한 날짜, 원하시는 디자인으로 세상에 하나뿐인 반지를 만들어드립니다.',
    items: ['이니셜 각인', '날짜 각인', '디자인 맞춤', '사이즈 정밀 조절']
  },
  {
    title: '돌반지 주문제작',
    to: '/baby-gold',
    linkLabel: '돌반지 안내 보기',
    description: '아이의 첫 돌을 축하하는 순금 돌반지를 맞춤 제작합니다. 띠별 디자인, 이름 각인 등 정성을 담아 제작합니다.',
    items: ['24K 순금', '띠별 디자인', '이름 각인', '크기 맞춤']
  },
  {
    title: '결혼예물 맞춤',
    to: '/wedding',
    linkLabel: '결혼예물 안내 보기',
    description: '결혼을 준비하시는 분들을 위한 예물 세트를 맞춤 제작합니다. 반지, 목걸이, 귀걸이 세트를 일관된 디자인으로.',
    items: ['반지 + 목걸이 + 귀걸이', '디자인 통일', '소재 선택', '예산 맞춤']
  },
  {
    title: '리폼/리디자인',
    to: '/repair',
    linkLabel: '리폼·수리 안내 보기',
    description: '오래된 금제품을 새로운 디자인으로 다시 태어나게 합니다. 제품의 소재·상태를 확인해 활용 가능한 부분과 새 디자인을 상담합니다.',
    items: ['기존 금 활용', '새 디자인 적용', '크기 변경', '스타일 현대화']
  }
]

const process = [
  { num: '01', title: '상담', desc: '원하시는 디자인과 예산을 말씀해주세요' },
  { num: '02', title: '디자인 확정', desc: '샘플 확인 후 세부 사항 결정' },
  { num: '03', title: '제작', desc: '30년 경력 장인이 직접 세공' },
  { num: '04', title: '완성', desc: '최소 4주 이상 소요, 사양 확인 후 수령 일정 안내' }
]

const advantages = [
  { title: '제작 상담', desc: '원하는 디자인과 작업 가능한 범위 확인' },
  { title: '30년 경력', desc: '종로 귀금속 상가에서 쌓은 기술력' },
  { title: '합리적 가격', desc: '도매가로 주문제작을 진행합니다' },
  { title: '품질 보증', desc: '모든 제품 품질보증서 제공' }
]
</script>

<template>
  <div class="container">
    <!-- Header -->
        <div class="custom-header">
          <h1 class="title">종로 주얼리 주문제작</h1>
          <p class="desc">
            반지·목걸이·팔찌의 참고 사진과 바꾸고 싶은 부분을 알려주세요. <br>
            소재·색상·각인과 희망 수령일을 확인해 제작 가능 범위와 견적을 안내합니다.
          </p>
          <p class="custom-timing">제작은 최소 4주 이상 소요됩니다. 디자인과 사양이 정해지면 수령일을 안내합니다.</p>
        </div>

        <!-- Gallery -->
        <div class="gallery-section">
          <h2 class="section-title">주문제작 갤러리</h2>
          <div class="gallery-grid">
            <NuxtLink to="/gallery/diamond-solitaire-couple-ring">
              <ServiceImage src="/Image/ring/NS0102.webp" alt="다이아몬드 솔리테어 커플링 정면 디자인" layout="square" loading="eager" fetchpriority="high" />
            </NuxtLink>
            <NuxtLink to="/gallery/promise-couple-ring">
              <ServiceImage src="/Image/ring/NN0103.webp" alt="프라미스 각인 커플링의 레터링 디자인" layout="square" loading="eager" />
            </NuxtLink>
            <NuxtLink to="/gallery/pure-gold-horse-baby-ring">
              <ServiceImage src="/Image/ring/SB0101.webp" alt="24K 순금 돌반지 주문제작 - 띠별 디자인" layout="square" loading="lazy" />
            </NuxtLink>
            <NuxtLink to="/gallery/pure-gold-snake-baby-ring">
              <ServiceImage src="/Image/ring/pure-gold-snake-baby-ring-01.webp" alt="왕관을 쓴 뱀 캐릭터의 뱀띠 아기 돌반지" layout="square" loading="lazy" />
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

        <!-- 핵심 제작 조건과 디자인 확인 후 바로 상담을 시작할 수 있습니다. -->
        <ConsultationNextStep path="/custom" />

        <!-- Custom Types -->
        <div class="types-section">
          <h2 class="section-title">주문제작 종류</h2>
          <div class="types-grid">
            <NuxtLink
              v-for="(type, index) in customTypes"
              :key="index"
              :to="type.to"
              class="type-card"
            >
              <h3 class="type-title">{{ type.title }}</h3>
              <p class="type-desc">{{ type.description }}</p>
              <ul class="type-items">
                <li v-for="(item, i) in type.items" :key="i">{{ item }}</li>
              </ul>
              <span class="type-link">
                {{ type.linkLabel }}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </NuxtLink>
          </div>
        </div>

        <!-- Process -->
        <div class="process-section">
          <h2 class="section-title">제작 과정</h2>
          <div class="process-steps">
            <div
              v-for="(step, index) in process"
              :key="index"
              class="step"
            >
              <span class="step-num">{{ step.num }}</span>
              <h3 class="step-title">{{ step.title }}</h3>
              <p class="step-desc">{{ step.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Materials -->
        <div class="materials-section">
          <h2 class="section-title">사용 소재</h2>
          <div class="materials-list">
            <div class="material">
              <span class="material-name">24K 순금</span>
              <span class="material-desc">순도 99.9% 순금. 돌반지, 뱅글에 적합</span>
            </div>
            <div class="material">
              <span class="material-name">18K 골드</span>
              <span class="material-desc">순도 75%. 내구성이 좋아 일상 착용에 적합</span>
            </div>
            <div class="material">
              <span class="material-name">14K 골드</span>
              <span class="material-desc">순도 58.5%. 합리적인 가격의 골드 주얼리</span>
            </div>
            <div class="material">
              <span class="material-name">화이트골드</span>
              <span class="material-desc">은빛 광택. 다이아몬드와 잘 어울림</span>
            </div>
            <div class="material">
              <span class="material-name">로즈골드</span>
              <span class="material-desc">핑크빛 골드. 여성스러운 느낌</span>
            </div>
            <div class="material">
              <span class="material-name">백금(플래티넘)</span>
              <span class="material-desc">변색이 적고 묵직한 착용감. 예물 반지에 적합</span>
            </div>
            <div class="material">
              <span class="material-name">은(실버)</span>
              <span class="material-desc">가벼운 착용감. 데일리·선물용 주얼리에 적합</span>
            </div>
          </div>
        </div>

        <!-- Advantages -->
        <div class="advantages-section">
          <h2 class="sr-only">제작 상담과 품질 보증</h2>
          <div class="advantages-grid">
            <div
              v-for="(adv, index) in advantages"
              :key="index"
              class="advantage-item"
            >
              <h3 class="advantage-title">{{ adv.title }}</h3>
              <p class="advantage-desc">{{ adv.desc }}</p>
            </div>
          </div>
        </div>

        <ServiceQuestions path="/custom" />

        <GuideClusterLinks cluster-id="custom" :initial-visible="6" />

        <!-- CTA -->
        <LandingCTA
          title="주문제작 상담"
          description="원하시는 디자인을 카카오톡으로 보내주시거나 전화·방문으로 상담해주세요.<br>상담 후 견적과 주문 절차를 안내해드립니다."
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

.custom-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 clamp(20px, 5vw, 60px);
}

/* Header */
.custom-header {
  text-align: center;
  margin-bottom: 32px;
  word-break: keep-all;
}

.custom-timing {
  margin: 12px auto 0;
  color: #dfc487;
  font-size: 15px;
  line-height: 1.65;
}

.gallery-section .section-title { margin-bottom: 18px; }

@media (max-width: 600px) {
  .custom-header { text-align: left; margin-bottom: 24px; }
  .custom-header .title { font-size: clamp(25px, 7.4vw, 32px); }
  .custom-header .desc { line-height: 1.65; color: rgba(245, 240, 230, .84); }
  .custom-header br { display: none; }
  .gallery-section .section-title { text-align: left; font-size: 21px; margin-bottom: 12px; }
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
  margin-bottom: 40px;
}

/* Advantages */
.advantages-section {
  margin-bottom: 80px;
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

@media (max-width: 800px) {
  .advantages-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 500px) {
  .advantages-grid {
    grid-template-columns: 1fr;
  }
}

.advantage-item {
  text-align: center;
  padding: 32px 20px;
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.08) 0%, rgba(201, 162, 39, 0.02) 100%);
  border: 1px solid rgba(201, 162, 39, 0.2);
}

.advantage-title {
  font-size: 18px;
  font-weight: 700;
  color: #c9a227;
  margin-bottom: 8px;
}

.advantage-desc {
  font-size: 13px;
  color: rgba(245, 240, 230, 0.6);
  line-height: 1.5;
}

/* Types */
.types-section {
  margin-bottom: 80px;
}

.types-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

@media (max-width: 700px) {
  .types-grid {
    grid-template-columns: 1fr;
  }
}

.type-card {
  display: flex;
  flex-direction: column;
  padding: 32px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
  color: inherit;
  text-decoration: none;
  transition: all 0.3s;
}

.type-card:hover {
  background: rgba(245, 240, 230, 0.04);
  border-color: rgba(201, 162, 39, 0.3);
}

.type-card:focus-visible {
  outline: 2px solid #c9a227;
  outline-offset: 2px;
}

.type-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: 20px;
  font-size: 13px;
  font-weight: 700;
  color: #c9a227;
  transition: gap 0.3s;
}

.type-card:hover .type-link {
  gap: 12px;
}

.type-title {
  font-size: 20px;
  font-weight: 700;
  color: #f5f0e6;
  margin-bottom: 12px;
}

.type-desc {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.6);
  line-height: 1.7;
  margin-bottom: 20px;
}

.type-items {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.type-items li {
  font-size: 12px;
  color: #c9a227;
  padding: 6px 12px;
  background: rgba(201, 162, 39, 0.1);
  border: 1px solid rgba(201, 162, 39, 0.2);
}

/* Process */
.process-section {
  margin-bottom: 80px;
}

.process-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

@media (max-width: 800px) {
  .process-steps {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 500px) {
  .process-steps {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    max-width: 320px;
    margin: 0 auto;
  }

  .step {
    position: relative;
    text-align: left;
    padding: 24px 24px 24px 56px;
    background: transparent;
    border: none;
    border-left: 2px solid rgba(201, 162, 39, 0.3);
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

.step {
  text-align: center;
  padding: 24px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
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
  font-size: 16px;
  font-weight: 700;
  color: #f5f0e6;
  margin-bottom: 8px;
}

.step-desc {
  font-size: clamp(12px, 2.5vw, 14px);
  color: rgba(245, 240, 230, 0.5);
  line-height: 1.6;
}

/* Materials */
.materials-section {
  margin-bottom: 80px;
}

.materials-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.material {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
}

@media (max-width: 600px) {
  .material {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}

.material-name {
  font-size: 16px;
  font-weight: 700;
  color: #c9a227;
}

.material-desc {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.6);
}

/* Gallery */
.gallery-section {
  margin-bottom: 40px;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

@media (max-width: 600px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.gallery-grid img {
  height: auto;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border: 1px solid rgba(245, 240, 230, 0.1);
  transition: all 0.3s;
}

.gallery-grid img:hover {
  border-color: rgba(201, 162, 39, 0.3);
}

.gallery-cta {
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

/* CTA */
.custom-cta {
  text-align: center;
  padding: 60px 40px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
  margin-bottom: 40px;
}

.custom-cta h3 {
  font-size: 24px;
  font-weight: 300;
  color: #f5f0e6;
  margin-bottom: 12px;
}

.custom-cta p {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.6);
  margin-bottom: 32px;
  line-height: 1.7;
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
