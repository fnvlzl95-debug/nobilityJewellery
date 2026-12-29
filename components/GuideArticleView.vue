<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { inquiryLink } from '~/utils/inquiry-link'
import { findGuideClusterForPath, normalizeGuidePath } from '~/data/guide-clusters'

interface ArticleSection {
  title: string
  paragraphs: string[]
  links?: { to: string; label: string }[]
  bullets?: string[]
  table?: {
    headers: string[]
    rows: string[][]
  } | null
  image?: {
    src: string
    alt: string
    caption: string
    width?: number
    height?: number
  }
}

interface RelatedLink {
  to: string
  label: string
  description: string
}

interface FAQItem {
  question: string
  answer: string
}

interface SourceReference {
  label: string
  url: string
  note?: string
}

const props = withDefaults(defineProps<{
  category: string
  showGuideCluster?: boolean
  consultationAfterSection?: number
  title: string
  lead: string
  keyword: string
  inquiryType?: 'custom' | 'repair' | 'wholesale' | 'other'
  inquiryTopic?: string
  publishedAt: string
  updatedAt?: string
  heroImage: string
  heroAlt: string
  heroCaption?: string
  heroWidth?: number
  heroHeight?: number
  reviewedBy?: string
  quickAnswers: string[]
  sections: ArticleSection[]
  cautions?: string[]
  faqItems?: FAQItem[]
  relatedLinks: RelatedLink[]
  sourceNote?: string
  sources?: SourceReference[]
}>(), {
  showGuideCluster: true,
  consultationAfterSection: 0,
  inquiryType: 'custom',
  inquiryTopic: '',
  heroWidth: 1536,
  heroHeight: 1024,
  heroCaption: '',
  reviewedBy: '귀족 주얼리 상담팀',
  sourceNote: '귀족 매장 상담과 제작·수리 실무를 바탕으로 작성했으며, 제품 상태·시세·작업 가능 여부는 상담 시점에 다시 확인합니다.',
  sources: () => [],
})

const { trackPhoneClick, trackKakaoClick, trackInquiryClick, trackGuideToServiceClick } = useGtag()
const route = useRoute()
const optimizedHero = computed(() => {
  try { const url = new URL(props.heroImage, siteConfig.url); return url.origin === new URL(siteConfig.url).origin ? url.pathname : props.heroImage } catch { return props.heroImage }
})
const selectedPurpose = useState<'custom' | 'repair' | 'wholesale' | 'other' | null>('guide-consultation-purpose', () => null)
const purposeTypes = [ { type: 'other' as const, label: '금·은 매입' }, { type: 'custom' as const, label: '돌 선물·맞춤 제작' }, { type: 'repair' as const, label: '제품 수리' } ]
const articlePath = normalizeGuidePath(route.path)
const firstPaint = useInitialLayout()
// Match the article's mainEntityOfPage and keep the reviewing team
// distinct from its parent organization, the publisher.
const articleUrl = siteConfig.url + articlePath
useHead(() => ({
  script: [{
    key: 'guide-reviewed-page',
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': articleUrl,
      url: articleUrl,
      name: props.title,
      reviewedBy: {
        '@type': 'Organization',
        name: props.reviewedBy,
        parentOrganization: { '@id': siteConfig.url + '/#organization' },
      },
    }).replace(/</g, '\\u003c'),
  }],
}))
const effectiveType = computed(() => articlePath === '/guide/gold-one-don-gram' ? selectedPurpose.value || 'other' : props.inquiryType)
const guideInquiry = useGuideInquiry()
watch(effectiveType, (type) => {
  guideInquiry.value = { path: articlePath, type }
}, { immediate: true, flush: 'sync' })
const guideCluster = computed(() => findGuideClusterForPath(route.path))
const servicePaths = new Set(['/wedding', '/buy-gold', '/repair', '/custom', '/couple-ring', '/baby-gold', '/wholesale', '/gallery'])

const sectionAnchor = (index: number) => `sec-${index + 1}`
const formatSectionIndex = (index: number) => String(index + 1).padStart(2, '0')
const displaySectionTitle = (title: string) => String(title || '')
  .replace(/^\s*(?:\d{1,2}\s*[.)．:：-]\s+|[①-⑳]\s*)/u, '')
  .trim()
const inquiryActionLabel = computed(() => {
  if (effectiveType.value === 'repair') return '수리 문의'
  if (effectiveType.value === 'wholesale') return '도매 상담'
  if (effectiveType.value === 'other') {
    const topic = `${props.inquiryTopic} ${props.keyword}`
    if (route.path === '/guide/gold-one-don-gram' || topic.includes('매입')) return '매입 문의'
    if (topic.includes('구매')) return '구매 상담'
    return '일반 상담'
  }
  return '주문 상담'
})
const contactLink = computed(() => inquiryLink(effectiveType.value, articlePath))

const handlePhoneClick = (placement: 'section_cta' | 'guide_bottom') => {
  trackPhoneClick('guide_article', {
    placement,
    intent: effectiveType.value,
    topic: props.inquiryTopic || props.keyword,
  })
}

const handleKakaoClick = (placement: 'section_cta' | 'guide_bottom') => {
  trackKakaoClick('guide_article', {
    placement,
    intent: effectiveType.value,
    topic: props.inquiryTopic || props.keyword,
  })
}

const handleInquiryClick = (placement: 'section_cta' | 'guide_bottom') => {
  trackInquiryClick('guide_article', {
    placement,
    intent: effectiveType.value,
    topic: props.inquiryTopic || props.keyword,
  })
}

const handleGuideLinkClick = (event: MouseEvent) => {
  const target = event.target
  if (!(target instanceof Element)) return

  const link = target.closest<HTMLAnchorElement>('a[href]')
  if (!link) return

  const url = new URL(link.href, window.location.origin)
  if (url.origin !== window.location.origin || (!servicePaths.has(url.pathname) && !url.pathname.startsWith('/gallery/'))) return

  const placement = link.closest('.consultation-next')
    ? 'consultation_next'
    : link.closest('.related-card')
    ? 'related_links'
    : link.closest('.guide-cluster')
      ? 'topic_cluster'
      : link.closest('.guide-article')
        ? 'article_body'
        : 'guide_navigation'

  trackGuideToServiceClick({
    sourcePath: route.path,
    targetPath: url.pathname,
    anchorText: link.textContent?.trim().replace(/\s+/g, ' ').slice(0, 100) || url.pathname,
    placement,
    topicCluster: guideCluster.value?.id,
  })
}
</script>

<template>
  <div class="guide-page" :class="{ 'article-first-paint': firstPaint }" @click="handleGuideLinkClick">

    <div class="guide-wrap">
      <NuxtLink to="/guide" class="guide-back" prefetch-on="interaction">
        <span aria-hidden="true">←</span> 귀금속 가이드 전체보기
      </NuxtLink>

      <header class="guide-hero">
        <p class="guide-category">{{ props.category }}</p>
        <h1 class="guide-title">{{ props.title }}</h1>
        <p class="guide-lead">{{ props.lead }}</p>
        <div class="guide-meta">
          <span>{{ props.publishedAt }} 최초 작성</span>
          <span>{{ props.updatedAt || props.publishedAt }} {{ props.updatedAt ? '최종 수정' : '최종 검토' }}</span>
          <span>{{ props.reviewedBy }} 검토</span>
        </div>
        <slot name="hero-summary" />
        <fieldset v-if="route.path === '/guide/gold-one-don-gram'" class="guide-purpose">
          <legend>무게 확인 후 어떤 상담이 필요하세요?</legend>
          <button v-for="purpose in purposeTypes" :key="purpose.type" type="button" :aria-pressed="effectiveType === purpose.type" @click="selectedPurpose = purpose.type">{{ purpose.label }}</button>
        </fieldset>
        <section class="quick-answer">
          <h2>먼저 확인하세요</h2>
          <ul>
            <li v-for="answer in props.quickAnswers" :key="answer">{{ answer }}</li>
          </ul>
        </section>
        <NuxtImg
          :src="optimizedHero"
          :alt="props.heroAlt"
          :width="props.heroWidth"
          :height="props.heroHeight"
          sizes="sm:100vw md:100vw lg:960px"
          class="guide-hero-image"
          loading="eager"
          decoding="async"
        />
        <p class="guide-hero-caption">{{ props.heroCaption || '본문을 이해하기 위한 참고 이미지입니다. 실제 제작 사양과 수리 범위는 제품별로 확인합니다.' }}</p>
      </header>

      <div class="guide-cta-inline">
        <span class="guide-cta-inline-label">{{ props.inquiryTopic || props.keyword }} {{ inquiryActionLabel }}</span>
        <div class="guide-cta-inline-links">
          <a :href="siteConfig.social.kakaoOpenChat" target="_blank" rel="noopener" class="cta-pill cta-pill-primary" @click="handleKakaoClick('section_cta')">
            카톡 상담
          </a>
          <a :href="`tel:${siteConfig.phone}`" class="cta-pill" @click="handlePhoneClick('section_cta')">
            전화
          </a>
          <NuxtLink :to="contactLink" class="cta-pill" @click="handleInquiryClick('section_cta')">
            문의 남기기
          </NuxtLink>
        </div>
      </div>

      <nav class="guide-toc" aria-label="문서 목차">
        <p class="guide-toc-label">목차</p>
        <ol>
          <li v-for="(section, index) in props.sections" :key="section.title">
            <a :href="`#${sectionAnchor(index)}`">{{ displaySectionTitle(section.title) }}</a>
          </li>
        </ol>
      </nav>

      <article class="guide-article">
        <section
          v-for="(section, index) in props.sections"
          :id="sectionAnchor(index)"
          :key="section.title"
          class="article-section"
        >
          <h2 class="article-section-title">
            <span class="article-section-index">{{ formatSectionIndex(index) }}</span>
            <span>{{ displaySectionTitle(section.title) }}</span>
          </h2>
          <p v-for="paragraph in section.paragraphs" :key="paragraph">
            <template v-if="paragraph.includes(siteConfig.phone)">
              <template v-for="(part, i) in paragraph.split(siteConfig.phone)" :key="i">
                <span v-if="i" class="store-phone-number">{{ siteConfig.phone }}</span>{{ part }}
              </template>
            </template>
            <template v-else>{{ paragraph }}</template>
          </p>
          <p v-for="link in section.links" :key="link.to"><NuxtLink :to="link.to">{{ link.label }} →</NuxtLink></p>
          <ul v-if="section.bullets?.length" class="article-bullets">
            <li v-for="bullet in section.bullets" :key="bullet">{{ bullet }}</li>
          </ul>
          <div v-if="section.table?.headers.length && section.table.rows.length" class="article-table-scroll" role="region" :aria-label="`${displaySectionTitle(section.title)} 비교표`" tabindex="0">
            <table class="article-table">
              <caption>{{ displaySectionTitle(section.title) }} 비교</caption>
              <thead><tr><th v-for="(heading, column) in section.table.headers" :key="column" scope="col">{{ heading }}</th></tr></thead>
              <tbody><tr v-for="(row, rowIndex) in section.table.rows" :key="rowIndex"><td v-for="(cell, column) in row" :key="column">{{ cell }}</td></tr></tbody>
            </table>
          </div>
          <figure v-if="section.image" class="article-image">
            <NuxtImg
              :src="section.image.src"
              :alt="section.image.alt"
              :width="section.image.width || 1536"
              :height="section.image.height || 1024"
              sizes="sm:100vw md:100vw lg:960px"
              loading="lazy"
            />
            <figcaption>{{ section.image.caption }}</figcaption>
          </figure>
          <slot name="section-example" :index="index" />
          <ConsultationNextStep v-if="props.consultationAfterSection === index + 1" :path="route.path" :inquiry-type="effectiveType" :topic="props.inquiryTopic || props.keyword" />
        </section>
      </article>

      <ConsultationNextStep v-if="props.consultationAfterSection < 1 || props.consultationAfterSection > props.sections.length" :path="route.path" :inquiry-type="effectiveType" :topic="props.inquiryTopic || props.keyword" />

      <section v-if="props.cautions?.length" class="guide-caution">
        <h2>알아두시면 좋아요</h2>
        <ul>
          <li v-for="caution in props.cautions" :key="caution">{{ caution }}</li>
        </ul>
      </section>

      <section class="guide-sources" aria-labelledby="guide-sources-title">
        <h2 id="guide-sources-title">검토 및 정보 기준</h2>
        <p>{{ props.sourceNote }}</p>
        <ul v-if="props.sources.length">
          <li v-for="source in props.sources" :key="source.url">
            <a :href="source.url" target="_blank" rel="noopener noreferrer">{{ source.label }}</a>
            <span v-if="source.note"> — {{ source.note }}</span>
          </li>
        </ul>
      </section>

      <section v-if="props.faqItems?.length" class="guide-faq">
        <h2>자주 묻는 질문</h2>
        <div class="guide-faq-list">
          <article v-for="item in props.faqItems" :key="item.question" class="guide-faq-item">
            <h3>Q. {{ item.question }}</h3>
            <p>A. {{ item.answer }}</p>
          </article>
        </div>
      </section>

      <section class="guide-related">
        <h2>함께 보면 좋은 페이지</h2>
        <div class="related-grid">
          <NuxtLink
            v-for="link in props.relatedLinks"
            :key="link.to"
            :to="link.to"
            class="related-card"
          >
            <strong>{{ link.label }}</strong>
            <span>{{ link.description }}</span>
          </NuxtLink>
        </div>
      </section>

      <GuideClusterLinks
        v-if="props.showGuideCluster && guideCluster"
        :cluster-id="guideCluster.id"
        :current-path="route.path"
        :initial-visible="guideCluster.links.length > 24 ? 6 : undefined"
      />

      <section class="guide-bottom-cta">
        <h2>이것만 알려주시면 상담이 빨라져요</h2>
        <p v-if="effectiveType === 'repair'">제품 전체와 불편한 부분의 사진, 증상이 생기는 상황, 이전 수리 이력을 알려주세요. 작업 가능 여부와 일정은 제품 상태를 확인한 뒤 안내합니다.</p>
        <p v-else-if="articlePath === '/guide/gold-one-don-gram' && effectiveType === 'other'">매입할 제품의 전체 사진과 각인, 방문 희망일을 알려주세요. 최종 금액은 실물 확인 후 안내합니다.</p>
        <p v-else>예산 범위, 희망 수령일, 원하는 스타일(사진도 좋아요)을 알려주시면 상담이 수월합니다.</p>
        <div class="guide-bottom-links">
          <a :href="siteConfig.social.kakaoOpenChat" target="_blank" rel="noopener" @click="handleKakaoClick('guide_bottom')">카톡으로 {{ inquiryActionLabel }}</a>
          <a :href="`tel:${siteConfig.phone}`" @click="handlePhoneClick('guide_bottom')">전화로 문의하기</a>
          <NuxtLink :to="contactLink" @click="handleInquiryClick('guide_bottom')">문의 남기기</NuxtLink>
        </div>
      </section>

      <NuxtLink to="/guide" class="guide-back-bottom">
        <span aria-hidden="true">←</span> 가이드 목록으로 돌아가기
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
/* Keep the answer, photo, contents and opening sections in the first
   layout. These estimates apply only while a section is off screen. */
@media screen and (scripting: enabled) {
  .article-first-paint:not(:has(:target)) .guide-article .article-section:nth-of-type(n+3),
  .article-first-paint:not(:has(:target)) .guide-wrap > :is(.guide-caution, .guide-sources, .guide-related, .guide-bottom-cta),
  .article-first-paint:not(:has(:target)) .guide-wrap > :is(.guide-faq, .guide-cluster, .consultation-next) {
    content-visibility: auto;
    contain-intrinsic-block-size: auto var(--article-space, 280px);
  }
  .article-first-paint .article-section { --article-space: 520px; }
  .article-first-paint :is(.guide-faq, .consultation-next) { --article-space: 760px; }
  .article-first-paint .guide-cluster { --article-space: 740px; }
}

.guide-purpose { margin:24px 0; padding:16px 0; border:0; color:#f5f0e6; }
.guide-purpose legend { margin-bottom:12px; }
.guide-purpose button { padding:10px 14px; margin:0 8px 8px 0; border:1px solid #c9a227; background:transparent; color:inherit; min-height:44px; cursor:pointer; }
.guide-purpose button[aria-pressed="true"] { color:#1a1613; background:#c9a227; }

.guide-page {
  min-height: 100dvh;
  background: #1a1613;
  color: #f5f0e6;
  padding: 120px 20px 80px;
  /* 본문은 고딕(Pretendard)으로 — 장문 가독성, 제목은 아래에서 명조로 환원 */
  font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont,
    'Apple SD Gothic Neo', 'Segoe UI', 'Malgun Gothic', 'Noto Sans KR', sans-serif;
  font-weight: 400;
  font-size: 17px;
  /* 장문 가독성: 글자 다듬기 켜고, 한글은 어절 단위로 줄바꿈 */
  text-rendering: optimizeLegibility;
  word-break: keep-all;
  overflow-wrap: break-word;
}

/* 읽기 좋은 단일 컬럼(한 줄 ~40자) */
.guide-wrap {
  max-width: 720px;
  margin: 0 auto;
}

/* 목록으로 돌아가기 (상단 빵부스러기) */
.guide-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 20px;
  font-size: 14px;
  color: rgba(245, 240, 230, 0.65);
  text-decoration: none;
  transition: color 0.2s ease;
}

.guide-back:hover {
  color: #c9a227;
}

/* 목록으로 돌아가기 (하단 버튼) */
.guide-back-bottom {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 36px;
  padding: 12px 20px;
  border: 1px solid rgba(201, 162, 39, 0.45);
  color: #f5f0e6;
  text-decoration: none;
  font-size: 14px;
  transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
}

.guide-back-bottom:hover {
  border-color: #c9a227;
  background: rgba(201, 162, 39, 0.12);
  color: #c9a227;
}

.guide-hero {
  margin-bottom: 36px;
}

.guide-category {
  color: #c9a227;
  letter-spacing: 0.08em;
  font-size: 12px;
  margin-bottom: 10px;
}

.guide-title {
  font-size: clamp(28px, 5vw, 40px);
  line-height: 1.32;
  margin: 0 0 16px;
  text-wrap: balance;
}

.guide-lead {
  color: rgba(245, 240, 230, 0.88);
  font-size: clamp(16px, 1.06rem, 18px);
  line-height: 1.85;
  margin-bottom: 18px;
}

.guide-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 22px;
  font-size: 12px;
  color: rgba(245, 240, 230, 0.7);
}

.guide-hero-image {
  width: 100%;
  aspect-ratio: 16 / 8;
  object-fit: cover;
  border: 1px solid rgba(201, 162, 39, 0.3);
}

.guide-hero-caption {
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.6;
  color: rgba(245, 240, 230, 0.72);
}

/* ── 위젯 공통: 좌측 골드 액센트(테두리 박스 대신) ── */
.quick-answer {
  margin-bottom: 28px;
  padding: 20px 22px;
  border-top: 1px solid rgba(201, 162, 39, 0.7);
  border-bottom: 1px solid rgba(201, 162, 39, 0.22);
  background: rgba(201, 162, 39, 0.06);
}

.quick-answer h2 {
  font-size: 20px;
  margin: 0 0 12px;
}

.quick-answer ul {
  margin: 0;
  padding-inline-start: 1.35em;
  list-style: disc outside;
}

.quick-answer li {
  margin-bottom: 8px;
  line-height: 1.8;
  color: rgba(245, 240, 230, 0.92);
}

/* ── 슬림 인라인 CTA(상단 큰 박스 대체) ── */
.guide-cta-inline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 40px;
  padding: 12px 16px;
  border: 1px solid rgba(201, 162, 39, 0.28);
  background: rgba(201, 162, 39, 0.04);
}

.guide-cta-inline-label {
  font-size: 14px;
  color: rgba(245, 240, 230, 0.85);
}

.guide-cta-inline-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.cta-pill {
  text-decoration: none;
  color: #f5f0e6;
  border: 1px solid rgba(201, 162, 39, 0.45);
  padding: 8px 16px;
  font-size: 13px;
  display: inline-flex;
  align-items: center;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.cta-pill:hover {
  border-color: #c9a227;
  background: rgba(201, 162, 39, 0.12);
}

.cta-pill-primary {
  background: #c9a227;
  border-color: #c9a227;
  color: #1a1613;
  font-weight: 700;
}

/* ── 목차: 박스 대신 가는 구분선 ── */
.guide-toc {
  margin-bottom: 44px;
  padding: 16px 0;
  border-top: 1px solid rgba(250, 245, 236, 0.1);
  border-bottom: 1px solid rgba(250, 245, 236, 0.1);
}

.guide-toc-label {
  margin: 0 0 8px;
  font-size: 12px;
  letter-spacing: 0.1em;
  color: rgba(245, 240, 230, 0.55);
}

.guide-toc ol {
  margin: 0;
  padding-inline-start: 1.5em;
  list-style: decimal outside;
  display: grid;
  gap: 6px;
}

.guide-toc li::marker {
  color: #d4b44a;
  font-weight: 700;
}

.guide-toc a {
  color: rgba(245, 240, 230, 0.82);
  text-decoration: none;
  line-height: 1.7;
}

.guide-toc a:hover {
  color: #c9a227;
}

/* ── 본문: 테두리 없는 한 글줄, 제목 앞 인라인 번호 ── */
.article-section {
  margin-bottom: 48px;
  scroll-margin-top: 92px;
}

.article-section-title {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin: 0 0 18px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(201, 162, 39, 0.28);
  color: #f5f0e6;
  font-size: clamp(20px, 3.5vw, 28px);
  line-height: 1.4;
}

.article-section-index {
  flex: none;
  color: #c9a227;
  font-size: 0.72em;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.guide-article p {
  font-size: clamp(16px, 1.06rem, 18px);
  line-height: 1.9;
  margin: 0 0 16px;
  color: rgba(245, 240, 230, 0.92);
}

.article-section a {
  color: var(--gold);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.article-bullets {
  margin: 6px 0 16px;
  padding-inline-start: 1.35em;
  list-style: disc outside;
}

.article-table-scroll {
  max-width: 100%;
  overflow-x: auto;
  margin: 24px 0;
  border: 1px solid rgba(245, 240, 230, 0.18);
  border-radius: 6px;
}
.article-table-scroll:focus-visible { outline: 2px solid #d4b44a; outline-offset: 4px; }
.article-table { width: 100%; border-collapse: collapse; font-size: 15px; line-height: 1.75; }
.article-table caption { padding: 12px 16px; text-align: left; font-weight: 600; color: #d4b44a; }
.article-table th, .article-table td { min-width: 125px; padding: 14px 16px; vertical-align: top; text-align: left; border-top: 1px solid rgba(245, 240, 230, 0.15); }
.article-table th { background: rgba(245, 240, 230, 0.06); color: #f5f0e6; }
.article-table td { color: rgba(245, 240, 230, 0.9); }

.quick-answer li::marker,
.article-bullets li::marker,
.guide-sources li::marker {
  color: #d4b44a;
  font-size: 0.9em;
}

.article-bullets li {
  margin-bottom: 10px;
  line-height: 1.8;
  color: rgba(245, 240, 230, 0.9);
}

.article-image {
  margin: 24px 0 0;
}

.article-image img {
  width: 100%;
  height: auto;
  object-fit: cover;
  border: 1px solid rgba(201, 162, 39, 0.3);
}

.article-image figcaption {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.6;
  color: rgba(245, 240, 230, 0.72);
}

/* ── 주의: 좌측 경고색 액센트 ── */
.guide-caution {
  margin-bottom: 40px;
  padding: 18px 22px;
  border-top: 1px solid rgba(255, 168, 168, 0.6);
  border-bottom: 1px solid rgba(255, 168, 168, 0.18);
  background: rgba(255, 168, 168, 0.05);
}

.guide-caution h2 {
  font-size: 20px;
  margin: 0 0 12px;
}

.guide-caution ul {
  margin: 0;
  padding-inline-start: 1.35em;
  list-style: disc outside;
}

.guide-caution li::marker {
  color: #ffb4b4;
  font-size: 0.9em;
}

.guide-caution li {
  margin-bottom: 8px;
  line-height: 1.8;
  color: rgba(245, 240, 230, 0.9);
}

.guide-sources {
  margin-bottom: 44px;
  padding: 20px 0;
  border-top: 1px solid rgba(245, 240, 230, 0.1);
  border-bottom: 1px solid rgba(245, 240, 230, 0.1);
}

.guide-sources h2 {
  margin: 0 0 10px;
  font-size: 18px;
}

.guide-sources p,
.guide-sources li {
  color: rgba(245, 240, 230, 0.74);
  font-size: 13px;
  line-height: 1.75;
}

.guide-sources p {
  margin: 0;
}

.guide-sources ul {
  margin: 12px 0 0;
  padding-inline-start: 1.35em;
  list-style: disc outside;
}

.guide-sources a {
  color: #d4b44a;
  text-decoration: underline;
  text-underline-offset: 3px;
  overflow-wrap: anywhere;
}

/* ── FAQ: 이중 박스 제거, 구분선으로 ── */
.guide-faq {
  margin-bottom: 44px;
}

.guide-faq h2,
.guide-related h2 {
  font-size: 22px;
  margin: 0 0 14px;
}

.guide-faq-list {
  display: grid;
  gap: 0;
}

.guide-faq-item {
  padding: 18px 0;
  border-top: 1px solid rgba(250, 245, 236, 0.08);
}

.guide-faq-item:first-child {
  border-top: 0;
  padding-top: 4px;
}

.guide-faq-item h3 {
  margin: 0 0 8px;
  font-size: 16px;
  line-height: 1.6;
  color: #f5f0e6;
}

.guide-faq-item p {
  margin: 0;
  line-height: 1.8;
  color: rgba(245, 240, 230, 0.86);
}

/* ── 관련 페이지 ── */
.guide-related {
  margin-bottom: 8px;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.related-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  text-decoration: none;
  color: #f5f0e6;
  border: 1px solid rgba(201, 162, 39, 0.3);
  background: rgba(201, 162, 39, 0.05);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.related-card:hover {
  transform: translateY(-2px);
  border-color: #c9a227;
}

.related-card strong {
  font-size: 15px;
}

.related-card span {
  font-size: 13px;
  color: rgba(245, 240, 230, 0.8);
  line-height: 1.55;
}

/* ── 하단 CTA: 페이지에서 유일하게 강조되는 행동 영역 ── */
.guide-bottom-cta {
  margin-top: 44px;
  padding: 24px;
  border: 1px solid rgba(201, 162, 39, 0.35);
  background: linear-gradient(180deg, rgba(201, 162, 39, 0.1), rgba(201, 162, 39, 0.02));
}

.guide-bottom-cta h2 {
  margin: 0 0 10px;
  font-size: 22px;
}

.guide-bottom-cta p {
  margin: 0 0 16px;
  line-height: 1.85;
  color: rgba(245, 240, 230, 0.88);
}

.guide-bottom-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.guide-bottom-links a {
  text-decoration: none;
  color: #1a1613;
  background: #c9a227;
  border: 1px solid #c9a227;
  font-weight: 700;
  font-size: 14px;
  padding: 12px 18px;
}

.guide-bottom-links a:last-child {
  background: transparent;
  color: #f5f0e6;
}

@media (max-width: 720px) {
  .guide-page {
    padding: 88px 16px max(88px, calc(72px + env(safe-area-inset-bottom)));
    font-size: 16px;
  }

  .guide-back {
    min-height: 44px;
    margin-bottom: 12px;
  }

  .guide-hero {
    margin-bottom: 30px;
  }

  .guide-title {
    margin-bottom: 14px;
    font-size: clamp(28px, 7.6vw, 32px);
    line-height: 1.28;
    letter-spacing: -0.025em;
  }

  .guide-lead {
    margin-bottom: 16px;
    font-size: 16px;
    line-height: 1.75;
  }

  .guide-meta {
    gap: 6px 12px;
    margin-bottom: 18px;
    line-height: 1.6;
  }

  .guide-hero-image,
  .article-image img {
    aspect-ratio: 4 / 3;
  }

  .quick-answer {
    margin-bottom: 24px;
    padding: 18px 16px;
  }

  .quick-answer li,
  .article-bullets li,
  .guide-caution li {
    line-height: 1.72;
  }

  .guide-cta-inline {
    flex-direction: column;
    align-items: stretch;
    margin-bottom: 32px;
    padding: 14px;
  }

  .guide-cta-inline-links {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .cta-pill {
    justify-content: center;
    min-height: 44px;
    padding: 10px 12px;
  }

  .cta-pill:last-child {
    grid-column: 1 / -1;
  }

  .guide-toc {
    margin-bottom: 36px;
    padding: 14px 0;
  }

  .guide-toc ol {
    gap: 2px;
    padding-left: 1.2em;
  }

  .guide-toc a {
    display: block;
    padding: 5px 0;
    font-size: 15px;
    line-height: 1.55;
  }

  .article-section {
    margin-bottom: 40px;
  }

  .article-section-title {
    display: grid;
    grid-template-columns: 28px minmax(0, 1fr);
    align-items: start;
    gap: 8px;
    margin-bottom: 16px;
    padding-bottom: 10px;
    font-size: 20px;
    line-height: 1.45;
    text-wrap: pretty;
  }

  .article-section-index {
    padding-top: 0.18em;
  }

  .guide-article p {
    font-size: 16px;
    line-height: 1.82;
  }

  .article-image {
    margin-top: 20px;
  }

  .article-image figcaption {
    font-size: 12px;
  }

  .guide-caution {
    padding: 18px 16px;
  }

  .guide-faq-item {
    padding: 16px 0;
  }

  .related-grid {
    grid-template-columns: 1fr;
  }

  .related-card {
    min-height: 44px;
  }

  .guide-bottom-cta {
    padding: 20px 16px;
  }

  .guide-bottom-links {
    display: grid;
    grid-template-columns: 1fr;
  }

  .guide-bottom-links a {
    display: inline-flex;
    min-height: 44px;
    align-items: center;
    justify-content: center;
  }

  .guide-back-bottom {
    min-height: 44px;
  }
}
</style>
