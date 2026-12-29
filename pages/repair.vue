<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pageTitle = '종로 귀금속 수리 | 반지 사이즈·체인·도금 상담 | 귀족'
const pageDescription = '종로3가 귀족의 반지 사이즈 조절, 목걸이·팔찌 체인 수리, 귀걸이 침과 보석 세팅, 세척·광택·도금 상담 안내입니다. 제품 전체·손상 부위·각인 사진을 보내주세요. 작업 범위와 비용·완료 일정은 실물 상태를 확인한 뒤 안내합니다.'

definePageMeta({
  layout: 'landing'
})

useHead({
  title: pageTitle,
  link: [
    { rel: 'canonical', href: `${siteConfig.url}/repair` }
  ],
  meta: [
    { name: 'description', content: pageDescription },
    // Open Graph
    { property: 'og:title', content: pageTitle },
    { property: 'og:description', content: pageDescription },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: `${siteConfig.url}/repair` },
    { property: 'og:image', content: `${siteConfig.url}/Image/ring/pexels-leah-newhouse-50725-691046.webp` },
    { property: 'og:locale', content: 'ko_KR' },
    { property: 'og:site_name', content: '귀족' },
    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: pageTitle },
    { name: 'twitter:description', content: pageDescription },
    { name: 'twitter:image', content: `${siteConfig.url}/Image/ring/pexels-leah-newhouse-50725-691046.webp` },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: '귀금속 수리 서비스',
        description: '반지 사이즈 조절, 목걸이 체인 수리, 귀걸이 침 교체, 금 세척 및 광택 작업',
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
        areaServed: {
          '@type': 'City',
          name: '서울'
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
        { name: '수리/AS', path: '/repair' },
      ]))
    }
  ]
})

const { trackKakaoClick } = useGtag()

const handleKakaoClick = () => {
  trackKakaoClick('repair', {
    placement: 'repair_notice',
    intent: 'repair',
    topic: '수리 사진 상담',
  })
}

const repairServices = [
  {
    title: '반지 사이즈 조절',
    description: '반지가 헐겁거나 꽉 끼면 소재·밴드·보석 세팅을 확인해 늘리기나 줄이기 가능 범위를 상담합니다.',
    details: ['소재와 밴드 구조 확인', '늘리기·줄이기 범위 상담', '상태 확인 후 완료 일정 안내'],
    icon: 'ring',
    to: '/guide/jongno-ring-size-repair',
    linkLabel: '사이즈 수리 자세히'
  },
  {
    title: '체인 수리',
    description: '끊어진 목걸이·팔찌의 손상 위치와 연결 구조를 확인해 수리 또는 부품 교체를 상담합니다.',
    details: ['목걸이 체인 땜', '팔찌 체인 땜', '잠금장치 교체'],
    icon: 'chain',
    to: '/guide/necklace-bracelet-chain-repair',
    linkLabel: '체인 수리 자세히'
  },
  {
    title: '세척 및 광택',
    description: '표면 오염·흠집·도금 마모를 구분하고 소재와 보석에 맞는 작업을 확인합니다.',
    details: ['초음파 세척', '광택 복원', '로듐 도금 (화이트골드)'],
    icon: 'polish',
    to: '/guide/jongno-ring-polishing-cost',
    linkLabel: '광택 작업 자세히'
  },
  {
    title: '귀걸이 수리',
    description: '귀걸이 침 교체, 잠금장치 수리 등 다양한 귀걸이 수리 서비스.',
    details: ['침 교체 (피어싱/클립)', '잠금장치 수리', '큐빅/보석 재세팅'],
    icon: 'earring',
    to: '/guide/earring-post-bent-repair',
    linkLabel: '귀걸이 수리 자세히'
  },
  {
    title: '보석 세팅',
    description: '빠진 보석 재세팅, 보석 교체 등 세팅 관련 수리.',
    details: ['빠진 보석 재세팅', '보석 교체', '발 수리'],
    icon: 'gem',
    to: '/guide/ring-cubic-stone-repair',
    linkLabel: '보석 세팅 자세히'
  },
  {
    title: '기타 수리',
    description: '위에 없는 수리도 상담 가능합니다. 먼저 카카오톡으로 문의해주세요.',
    details: ['각인 추가/수정', '디자인 변경', '리폼/리세팅'],
    icon: 'tool',
    to: '/custom',
    linkLabel: '리폼·주문제작 안내'
  }
]

</script>

<template>
  <div class="container">
    <!-- Header -->
        <div class="repair-header">
          <span class="label">Repair & Service</span>
          <h1 class="title">종로 귀금속 수리·AS 상담</h1>
          <p class="desc">
            반지 사이즈 조절·끊어진 체인·세척과 도금, 필요한 작업을 먼저 확인하세요.<br>
            제품 전체와 손상 부위 사진을 보내주시면 실물 점검 전 준비사항을 안내합니다.
          </p>
        </div>

        <!-- Notice -->
        <div class="repair-notice">
          <div class="notice-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4M12 8h.01"/>
            </svg>
          </div>
          <div class="notice-content">
            <p><strong>수리 전 안내</strong></p>
            <p>수리 내용에 따라 소요 시간과 비용이 다를 수 있습니다. 당일 접수해도 완료일은 제품 상태를 확인한 뒤 안내합니다.<br>방문 전 제품 사진을 카톡으로 보내주세요.</p>
            <a
              :href="siteConfig.social.kakaoOpenChat"
              target="_blank"
              rel="noopener"
              class="notice-phone"
              @click="handleKakaoClick"
            >카톡으로 사진 상담</a>
          </div>
        </div>

        <!-- Services Grid -->
        <h2 class="sr-only">제품별 수리 안내</h2>
          <div class="services-grid">
          <NuxtLink
            v-for="(service, index) in repairServices"
            :key="index"
            :to="service.to"
            class="service-card"
          >
            <div class="service-header">
              <div class="service-icon">
                <svg v-if="service.icon === 'ring'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <circle cx="12" cy="12" r="9"/>
                  <circle cx="12" cy="12" r="5"/>
                </svg>
                <svg v-else-if="service.icon === 'chain'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                </svg>
                <svg v-else-if="service.icon === 'polish'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                </svg>
                <svg v-else-if="service.icon === 'earring'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <circle cx="12" cy="10" r="6"/>
                  <path d="M12 16v6"/>
                  <circle cx="12" cy="10" r="2"/>
                </svg>
                <svg v-else-if="service.icon === 'gem'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M6 3h12l4 6-10 13L2 9z"/>
                  <path d="M2 9h20M12 22V9M6 3l6 6 6-6"/>
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                </svg>
              </div>
              <h3 class="service-title">{{ service.title }}</h3>
            </div>
            <p class="service-desc">{{ service.description }}</p>
            <ul class="service-details">
              <li v-for="(detail, i) in service.details" :key="i">{{ detail }}</li>
            </ul>
            <span class="service-link">
              {{ service.linkLabel }}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </NuxtLink>
        </div>

        <ServiceQuestions path="/repair" />

        <GuideClusterLinks cluster-id="repair" current-path="/repair" />

        <ConsultationNextStep path="/repair" />

        <!-- CTA -->
        <LandingCTA
          title="수리 문의하기"
          description="수리가 필요한 부분을 찍어 카톡으로 보내주시면 더 빠르게 안내해드립니다."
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

.repair-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 clamp(20px, 5vw, 60px);
}

/* Header */
.repair-header {
  text-align: center;
  margin-bottom: 60px;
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

.section-desc {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.55);
  text-align: center;
}

/* Notice */
.repair-notice {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 24px;
  background: rgba(201, 162, 39, 0.08);
  border: 1px solid rgba(201, 162, 39, 0.2);
  margin-bottom: 60px;
}

.notice-icon {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  color: #c9a227;
}

.notice-icon svg {
  width: 100%;
  height: 100%;
}

.notice-content p {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.8);
  line-height: 1.7;
  margin-bottom: 8px;
}

.notice-content strong {
  color: #c9a227;
}

.notice-phone {
  display: inline-block;
  font-size: 18px;
  font-weight: 700;
  color: #c9a227;
  text-decoration: none;
  margin-top: 8px;
}

/* Services Grid */
.services-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-bottom: 80px;
}

@media (max-width: 768px) {
  .services-grid {
    grid-template-columns: 1fr;
  }
}

.service-card {
  display: flex;
  flex-direction: column;
  padding: 32px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
  color: inherit;
  text-decoration: none;
  transition: all 0.3s;
}

.service-card:focus-visible {
  outline: 2px solid #c9a227;
  outline-offset: 2px;
}

.service-link {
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

.service-card:hover .service-link {
  gap: 12px;
}

.service-card:hover {
  background: rgba(245, 240, 230, 0.04);
  border-color: rgba(201, 162, 39, 0.3);
}

.service-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.service-icon {
  width: 40px;
  height: 40px;
  color: #c9a227;
}

.service-icon svg {
  width: 100%;
  height: 100%;
}

.service-title {
  font-size: 20px;
  font-weight: 700;
  color: #f5f0e6;
}

.service-desc {
  font-size: 14px;
  font-weight: 300;
  line-height: 1.7;
  color: rgba(245, 240, 230, 0.6);
  margin-bottom: 16px;
}

.service-details {
  list-style: none;
  padding: 0;
}

.service-details li {
  position: relative;
  padding-left: 16px;
  font-size: 13px;
  color: rgba(245, 240, 230, 0.5);
  margin-bottom: 8px;
}

.service-details li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  width: 4px;
  height: 4px;
  background: #c9a227;
  border-radius: 50%;
}

/* CTA */
.repair-cta {
  text-align: center;
  padding: 60px 40px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
  margin-bottom: 40px;
}

.repair-cta h3 {
  font-size: 24px;
  font-weight: 300;
  color: #f5f0e6;
  margin-bottom: 12px;
}

.repair-cta p {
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


/* ===== 모바일 (유입 1위가 네이버 모바일 — 640px 이하 정밀 대응) ===== */
@media (max-width: 640px) {
  .main {
    padding-top: 96px;
    padding-bottom: 56px;
  }

  .repair-header {
    margin-bottom: 40px;
  }

  .desc {
    font-size: 15px;
  }

  /* 안내 배너: 아이콘·본문·전화를 세로로 */
  .repair-notice {
    flex-direction: column;
    gap: 12px;
    padding: 20px;
    margin-bottom: 40px;
  }

  .notice-phone {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
  }

  .services-grid {
    gap: 12px;
  }

  .service-card {
    padding: 20px;
  }

  .service-title {
    font-size: 18px;
  }

  /* CTA: 버튼을 전체폭 세로 스택으로 */
  .repair-cta {
    padding: 40px 20px;
  }

  .repair-cta h3 {
    font-size: 20px;
  }

  .cta-buttons {
    flex-direction: column;
    align-items: stretch;
    max-width: 320px;
    margin: 0 auto;
  }

  .btn-gold,
  .btn-outline {
    width: 100%;
    justify-content: center;
  }
}
</style>
