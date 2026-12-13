<script setup lang="ts">
// 랜딩 페이지 전용 레이아웃
// TheNavigation, TheFooter 자동 포함 (CustomCursor는 app.vue 전역)
// Let the browser paint the visible service information first. Restore
// normal layout at mount so anchor jumps do not depend on estimated sizes.
const firstPaint = useInitialLayout()
</script>

<template>
  <div class="page-landing" :class="{ 'landing-first-paint': firstPaint }">
    <a href="#main-content" class="skip-link">본문 바로가기</a>
    <TheNavigation />

    <main id="main-content" class="main">
      <slot />
    </main>

    <TheFooter />
  </div>
</template>

<style>
/* Keep the two service introductions from wrapping onto an extra line
   while the webfont loads. Hangul advances are 0.8643em in Noblesse UI,
   1em in Malgun Gothic, and 0.92em in Noto Sans KR. No extra downloads. */
@font-face {
  font-family: 'Noblesse Malgun';
  src: local('Malgun Gothic'), local('맑은 고딕');
  size-adjust: 86.43%;
  unicode-range: U+AC00-D7A3;
  font-display: swap;
}

@font-face {
  font-family: 'Noblesse Noto';
  src: local('Noto Sans KR'), local('Noto Sans CJK KR');
  size-adjust: 93.94%;
  unicode-range: U+AC00-D7A3;
  font-display: swap;
}

.page-landing :is(.custom-header, .repair-header) {
  --font-display: 'Noblesse UI', 'Noblesse Malgun', 'Noblesse Noto', -apple-system,
    BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Segoe UI', 'Malgun Gothic', 'Noto Sans KR', sans-serif;
  font-family: var(--font-display);
}

@media screen and (scripting: enabled) and (min-width: 1024px) {
  .landing-first-paint:not(:has(:target)) .buy-header ~ :is(.guide-links-section, .process-section, .price-info-section, .consultation-next, .cta-section) {
    content-visibility: auto;
    contain-intrinsic-block-size: auto 320px;
  }
}

@media screen and (scripting: enabled) {
  .landing-first-paint:not(:has(:target)) .custom-header ~ :is(.types-section, .process-section, .materials-section, .advantages-section, .service-questions),
  .landing-first-paint:not(:has(:target)) .repair-header ~ :is(.service-questions, .guide-cluster, .consultation-next) {
    content-visibility: auto;
    contain-intrinsic-block-size: auto var(--section-space);
  }

  .landing-first-paint .custom-header ~ .types-section { --section-space: 625px; }
  .landing-first-paint .custom-header ~ .process-section { --section-space: 220px; }
  .landing-first-paint .custom-header ~ .materials-section { --section-space: 600px; }
  .landing-first-paint .custom-header ~ .advantages-section { --section-space: 142px; }
  .landing-first-paint .custom-header ~ .service-questions { --section-space: 884px; }
  .landing-first-paint .repair-header ~ .service-questions { --section-space: 680px; }
  .landing-first-paint .repair-header ~ .guide-cluster { --section-space: 920px; }
  .landing-first-paint .repair-header ~ .consultation-next { --section-space: 343px; }
}

@media screen and (max-width: 700px) {
  .landing-first-paint .custom-header ~ .types-section { --section-space: clamp(1130px, 2100px - 180vw, 1450px); }
  .landing-first-paint .custom-header ~ .process-section { --section-space: 450px; }
  .landing-first-paint .custom-header ~ .materials-section { --section-space: 815px; }
  .landing-first-paint .custom-header ~ .advantages-section { --section-space: 540px; }
  .landing-first-paint .custom-header ~ .service-questions { --section-space: clamp(1000px, 2150px - 200vw, 1490px); }
  .landing-first-paint .repair-header ~ .service-questions { --section-space: clamp(700px, 1840px - 210vw, 1100px); }
  .landing-first-paint .repair-header ~ .guide-cluster { --section-space: 1760px; }
  .landing-first-paint .repair-header ~ .consultation-next { --section-space: 440px; }
}

.page-landing {
  background: #1a1613;
  color: #f5f0e6;
  font-family: var(--font-body);
  min-height: 100vh;
}

.page-landing .main {
  padding-top: 120px;
  padding-bottom: 80px;
}

.page-landing .container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 clamp(20px, 5vw, 60px);
}

/* 공통 랜딩 페이지 스타일 */
.page-landing .page-header {
  text-align: center;
  margin-bottom: 48px;
}

.page-landing .label {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: #c9a227;
  margin-bottom: 16px;
}

.page-landing .title {
  font-family: var(--font-display);
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 300;
  color: #f5f0e6;
  margin-bottom: 20px;
}

/* Page-specific scoped rules must win regardless of the order in which
   Nuxt loads the page and layout CSS on direct and client-side visits. */
:where(.page-landing) .desc {
  font-size: 16px;
  font-weight: 300;
  line-height: 1.8;
  color: rgba(245, 240, 230, 0.6);
}

.page-landing .hero-image {
  margin-bottom: 80px;
  aspect-ratio: 16/9;
  overflow: hidden;
  border: 1px solid rgba(245, 240, 230, 0.1);
}

.page-landing .hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

:where(.page-landing) .section-title {
  font-size: 24px;
  font-weight: 300;
  color: #f5f0e6;
  text-align: center;
  margin-bottom: 16px;
}

.page-landing .section-desc {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.5);
  text-align: center;
  margin-bottom: 40px;
}

/* Why/Advantage 그리드 */
.page-landing .why-grid,
.page-landing .advantages-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-top: 40px;
}

@media (max-width: 800px) {
  .page-landing .why-grid,
  .page-landing .advantages-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 500px) {
  .page-landing .why-grid,
  .page-landing .advantages-grid {
    grid-template-columns: 1fr;
  }
}

.page-landing .why-item,
.page-landing .advantage-item {
  text-align: center;
  padding: 32px 20px;
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.08) 0%, rgba(201, 162, 39, 0.02) 100%);
  border: 1px solid rgba(201, 162, 39, 0.2);
}

.page-landing .why-number {
  display: block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #c9a227;
  margin-bottom: 16px;
}

:where(.page-landing) .why-item h3,
.page-landing .advantage-item h3 {
  font-size: 18px;
  font-weight: 700;
  color: #f5f0e6;
  margin-bottom: 8px;
}

.page-landing .advantage-item h3 {
  color: #c9a227;
}

.page-landing .why-item p,
.page-landing .advantage-item p {
  font-size: 13px;
  color: rgba(245, 240, 230, 0.6);
  line-height: 1.5;
}

/* 프로세스 그리드 */
:where(.page-landing) .process-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-top: 40px;
}

@media (max-width: 800px) {
  :where(.page-landing) .process-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 500px) {
  :where(.page-landing) .process-grid {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    max-width: 320px;
    margin: 40px auto 0;
  }

  .page-landing .process-step {
    position: relative;
    text-align: left;
    padding: 24px 24px 24px 56px;
    background: transparent;
    border: none;
    border-left: 2px solid rgba(201, 162, 39, 0.3);
  }

  .page-landing .process-step:last-child {
    border-left-color: transparent;
  }

  .page-landing .process-step::before {
    content: '';
    position: absolute;
    left: -7px;
    top: 28px;
    width: 12px;
    height: 12px;
    background: #c9a227;
    border-radius: 50%;
  }

  .page-landing .process-step .step-num {
    position: absolute;
    left: 20px;
    top: 24px;
  }

  .page-landing .process-step .step-title {
    margin-bottom: 6px;
  }
}

.page-landing .process-step {
  text-align: center;
  padding: 24px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
}

.page-landing .step-num {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  color: #c9a227;
  letter-spacing: 0.1em;
  margin-bottom: 12px;
}

:where(.page-landing) .step-title {
  font-size: 16px;
  font-weight: 700;
  color: #f5f0e6;
  margin-bottom: 8px;
}

.page-landing .step-desc {
  font-size: clamp(12px, 2.5vw, 14px);
  color: rgba(245, 240, 230, 0.5);
  line-height: 1.6;
}

/* 갤러리 그리드 */
.page-landing .gallery-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-top: 40px;
}

@media (max-width: 600px) {
  .page-landing .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.page-landing .gallery-grid img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border: 1px solid rgba(245, 240, 230, 0.1);
  transition: all 0.3s;
}

.page-landing .gallery-grid img:hover {
  border-color: rgba(201, 162, 39, 0.3);
}

/* 갤러리 썸네일은 해당 제품 상세로 들어가는 입구다 */
.page-landing .gallery-grid a {
  display: block;
  text-decoration: none;
}

.page-landing .gallery-grid a:hover img {
  border-color: rgba(201, 162, 39, 0.3);
}

.page-landing .gallery-grid a:focus-visible {
  outline: 2px solid #c9a227;
  outline-offset: 2px;
}

.page-landing .gallery-cta {
  text-align: center;
  margin-top: 32px;
}

.page-landing .btn-text {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 700;
  color: #c9a227;
  text-decoration: none;
  transition: gap 0.3s;
}

.page-landing .btn-text:hover {
  gap: 12px;
}

/* 관련 제품 */
.page-landing .related-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

@media (max-width: 600px) {
  .page-landing .related-grid {
    grid-template-columns: 1fr;
  }
}

.page-landing .related-card {
  padding: 32px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
  text-decoration: none;
  transition: all 0.3s;
}

.page-landing .related-card:hover {
  border-color: rgba(201, 162, 39, 0.3);
}

.page-landing .related-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #c9a227;
  display: block;
  margin-bottom: 8px;
}

.page-landing .related-card h3 {
  font-size: 20px;
  font-weight: 700;
  color: #f5f0e6;
  margin-bottom: 8px;
}

.page-landing .related-card p {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.5);
}

/* 섹션 마진 */
.page-landing .why-section,
.page-landing .advantages-section,
.page-landing .products-section,
.page-landing .sets-section,
.page-landing .materials-section,
.page-landing .process-section,
.page-landing .checklist-section,
:where(.page-landing) .gallery-section,
.page-landing .related-section,
.page-landing .zodiac-section {
  margin-bottom: 80px;
}
</style>
