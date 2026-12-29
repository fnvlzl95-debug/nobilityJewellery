<script setup lang="ts">
import { storeDetails } from '~/utils/store-schema'
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'
import { getItemBySlug, categories } from '~/data/gallery-items'
import { cleanPublicPath, normalizeAnalyticsContactUrl, takeInquiryTopic } from '~/utils/analytics-policy'

type InquiryType = 'wholesale' | 'custom' | 'repair' | 'other'
type InquirySource = 'home' | 'gallery' | 'guide_article' | 'service'

useHead({
  title: '도매·주문제작·수리 상담 | 종로 | 귀족',
  link: [
    { rel: 'canonical', href: `${siteConfig.url}/contact` }
  ],
  meta: [
    { name: 'description', content: `종로 귀금속 도매 귀족 문의. 금반지 도매, 돌반지 주문제작, 결혼예물 상담, 귀금속 수리·세공. 반지 사이즈 조절. 전화 ${siteConfig.phone} / 종로3가 금은방.` },
    { name: 'keywords', content: '종로 금은방 문의, 귀금속 상담, 도매 문의, 주문제작 상담, 수리 문의, 금 매입 문의, 종로3가 금은방' },
    // Open Graph
    { property: 'og:title', content: '도매·주문제작·수리 상담 | 종로 | 귀족' },
    { property: 'og:description', content: '종로 귀금속 도매 귀족 문의. 금반지 도매, 돌반지 주문제작, 귀금속 수리·세공. 종로3가 금은방.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: `${siteConfig.url}/contact` },
    { property: 'og:image', content: `${siteConfig.url}/Image/ring/NN0201.webp` },
    { property: 'og:locale', content: 'ko_KR' },
    { property: 'og:site_name', content: '귀족' },
    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: '도매·주문제작·수리 상담 | 종로 | 귀족' },
    { name: 'twitter:description', content: '종로 귀금속 도매 귀족 문의. 금반지 도매, 돌반지 주문제작, 귀금속 수리·세공. 종로3가 금은방.' },
    { name: 'twitter:image', content: `${siteConfig.url}/Image/ring/NN0201.webp` },
  ],
  script: [
    // A native fragment jump in WebKit may blur an active field just
    // before Vue mounts. Restore it only when focus moved to this region.
    {
      key: 'inquiry-fragment-focus',
      innerHTML: `if (document.readyState === 'loading' && location.hash === '#inquiry-form') {
        document.addEventListener('DOMContentLoaded', () => {
          const form = document.getElementById('inquiry-form')
          const field = document.activeElement
          if (form?.contains(field) && field?.matches('input, select, textarea')) {
            setTimeout(() => {
              if (document.activeElement === form && field.isConnected) field.focus()
            }, 0)
          }
        }, { once: true })
      }`,
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: `문의하기 - ${siteConfig.name}`,
        description: '귀족 귀금속 도매 문의 페이지',
        url: `${siteConfig.url}/contact`,
        mainEntity: {
          '@type': 'LocalBusiness',
          name: siteConfig.name,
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
        { name: '문의하기', path: '/contact' },
      ]))
    }
  ]
})

const route = useRoute()
const { trackPhoneClick, trackKakaoClick, trackLeadSubmitted, trackFormError, trackEvent } = useGtag()

const inquiryTypes = [
  { value: 'wholesale', label: '도매 상담', labelEn: 'Wholesale' },
  { value: 'custom', label: '주문 제작', labelEn: 'Custom Order' },
  { value: 'repair', label: '수리/세공', labelEn: 'Repair' },
  { value: 'other', label: '기타', labelEn: 'Other' },
]

const inquirySourceLabels: Record<InquirySource, string> = {
  home: '홈',
  gallery: '갤러리',
  guide_article: '가이드',
  service: '서비스 안내',
}

const getQueryValue = (value: string | null | Array<string | null> | undefined) => {
  if (Array.isArray(value)) return value[0] || ''
  return value || ''
}

const parseQueryType = (): InquiryType | '' => {
  const type = getQueryValue(route.query.type)
  return inquiryTypes.some((item) => item.value === type) ? (type as InquiryType) : ''
}

const serviceTopics: Record<string, string> = {
  '/custom': '주문제작', '/repair': '수리·세공', '/wholesale': '도매 상담',
  '/wedding': '결혼예물 구성·일정', '/couple-ring': '커플링 제작', '/baby-gold': '돌 선물', '/buy-gold': '금·은 매입',
}

const parseQuerySource = (): InquirySource | '' => {
  const source = getQueryValue(route.query.source)
  if (source === 'wedding_overview') return 'service'
  if (!source) {
    const path = cleanPublicPath(getQueryValue(route.query.from))
    if (path === '/gallery' || path.startsWith('/gallery/')) return 'gallery'
    if (path.startsWith('/guide/')) return 'guide_article'
    if (serviceTopics[path]) return 'service'
  }
  return source === 'home' || source === 'gallery' || source === 'guide_article' || source === 'service'
    ? source
    : ''
}

const restoreInquiryTopic = () => {
  if (import.meta.server) return
  const form = formData.value
  // Only legacy links need temporary storage. A clean link must never inherit
  // a previous draft's topic, even when its path and type happen to match.
  if (getQueryValue(route.query.topic)) {
    // A legacy URL can mount while location.replace is pending. Only the
    // destination should restore context or fetch the guide catalogue.
    if (normalizeAnalyticsContactUrl(route.fullPath) !== route.fullPath) return
    let storage: Storage | undefined
    try { storage = window.sessionStorage } catch { /* optional context */ }
    const topic = takeInquiryTopic(getQueryValue(route.query.type), getQueryValue(route.query.from), storage, route.fullPath)
    if (topic) { form.topic = topic; return }
  }
  if (inquiryProduct.value) form.topic = inquiryProduct.value.title
  else if (form.sourcePath === '/gallery') {
    const collection = getQueryValue(route.query.collection)
    form.topic = categories.find(item => item.id === collection)?.label || '갤러리 상담'
  } else if (form.sourcePath.startsWith('/guide/')) {
    // Only an article referral needs to load the guide catalogue.
    void import('~/data/guide-posts').then(({ guidePosts }) => {
      if (formData.value !== form) return
      const post = guidePosts.find(post => post.path === form.sourcePath)
      if (post) form.topic = post.keyword || post.title
    }).catch(() => { /* the type and return path still work offline */ })
  } else if (!form.topic && serviceTopics[form.sourcePath]) form.topic = serviceTopics[form.sourcePath]
}
const buildInitialFormData = (withQuery = true) => ({
  name: '',
  phone: '',
  type: withQuery ? parseQueryType() : '',
  message: '',
  consent: false,
  source: withQuery ? parseQuerySource() : '',
  topic: withQuery ? inquiryTypes.find(item => item.value === getQueryValue(route.query.topic))?.label || '' : '',
  sourcePath: withQuery ? cleanPublicPath(getQueryValue(route.query.from)) : '',
  discoverySource: '',
  honeypot: '',
})

// /contact is pre-rendered once without a query. Restore context after hydration.
const formData = ref(buildInitialFormData(false))
const formReady = ref(false)
let earlyType: InquiryType | '' = ''

// Seed v-model from visible fields already edited in the server HTML.
// Route context and consent are handled separately, without saving drafts.
if (!import.meta.server && useNuxtApp().isHydrating) {
  const form = document.querySelector<HTMLFormElement>('#inquiry-form .contact-form')
  if (form) {
    const draft = formData.value
    draft.name = form.querySelector<HTMLInputElement>('#inquiry-name')?.value ?? ''
    draft.phone = form.querySelector<HTMLInputElement>('#inquiry-phone')?.value ?? ''
    draft.message = form.querySelector<HTMLTextAreaElement>('#inquiry-message')?.value ?? ''
    draft.discoverySource = form.querySelector<HTMLSelectElement>('#inquiry-discovery')?.value ?? ''
    const picked = form.querySelector<HTMLInputElement>('input[name="inquiry-type"]:checked')?.value
    if (picked && inquiryTypes.some(item => item.value === picked)) earlyType = picked as InquiryType
  }
}

const isSubmitting = ref(false)
const isSubmitted = ref(false)
const submittedInquiryId = ref('')
const isScrolled = ref(false)
const formError = ref('')
const successHeadingRef = ref<HTMLElement | null>(null)
const inquiryFormRef = ref<HTMLElement | null>(null)
const focusInquiryForm = () => inquiryFormRef.value?.focus({ preventScroll: true })
// Only known catalogue entries may become a return link, never a supplied URL.
const inquiryProduct = computed(() => {
  const match = /^\/gallery\/([a-z0-9-]+)$/.exec(formData.value.sourcePath)
  return match ? getItemBySlug(match[1]) : undefined
})
const inquiryContext = computed(() => {
  const sourceLabel = formData.value.source ? inquirySourceLabels[formData.value.source as InquirySource] : ''
  if (!sourceLabel && !formData.value.topic) return null

  return {
    sourceLabel,
    topic: formData.value.topic,
    description: formData.value.topic
      ? `${sourceLabel ? `${sourceLabel}에서 보신 ` : ''}${formData.value.topic} 관련 문의를 이어가고 있습니다.`
      : `${sourceLabel}에서 문의를 시작하셨습니다.`,
  }
})

const handleScroll = () => {
  isScrolled.value = window.scrollY > 80
}

const handlePhoneClick = () => {
  trackPhoneClick('contact', {
    placement: 'section_cta',
    intent: 'general',
    topic: '문의하기',
  })
}

const handleKakaoClick = () => {
  trackKakaoClick('contact', {
    placement: 'contact_primary',
    intent: 'general',
    topic: inquiryContext.value?.topic || '문의하기',
  })
}

watch(
  // A jump to the form must not clear fields, consent, or the restored topic.
  () => JSON.stringify({ path: route.path, query: route.query }),
  () => {
    formData.value = buildInitialFormData()
    restoreInquiryTopic()
    isSubmitted.value = false
    submittedInquiryId.value = ''
    formError.value = ''
  }
)

watch(() => route.hash, (hash) => {
  if (hash === '#inquiry-form') nextTick(focusInquiryForm)
})

onMounted(() => {
  const { type, source, sourcePath, topic } = buildInitialFormData()
  Object.assign(formData.value, { type: earlyType || type, source, sourcePath, topic })
  restoreInquiryTopic()
  formReady.value = true
  if (route.hash === '#inquiry-form' && !inquiryFormRef.value?.contains(document.activeElement)) {
    nextTick(focusInquiryForm)
  }
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const pendingSubmission = shallowRef<{ key: string; requestId: string; requestedAt: string; acquisition: ReturnType<ReturnType<typeof useInquiryContext>['capture']> } | null>(null)
const handleSubmit = async () => {
  if (!formReady.value || isSubmitting.value) return
  formError.value = ''

  if (!formData.value.type) {
    trackFormError('contact', 'missing_type', 'validation')
    formError.value = '문의 유형을 선택해주세요.'
    return
  }

  if (!formData.value.consent) {
    trackFormError('contact', 'missing_consent', 'validation')
    formError.value = '개인정보처리방침에 동의해주세요.'
    return
  }

  isSubmitting.value = true
  const submissionSnapshot = { ...formData.value }
  const key = JSON.stringify(submissionSnapshot)
  if (!pendingSubmission.value || pendingSubmission.value.key !== key || Date.now() - Date.parse(pendingSubmission.value.requestedAt) > 22 * 3600000) pendingSubmission.value = { key, requestId: crypto.randomUUID(), requestedAt: new Date().toISOString(), acquisition: useInquiryContext().capture() }

  try {
    const response = await $fetch<{ ok: boolean, inquiryId?: string }>('/api/inquiry', {
      method: 'POST',
      body: { ...submissionSnapshot, ...pendingSubmission.value, key: undefined },
    })

    if (!response.ok || !response.inquiryId) {
      throw new Error('접수번호를 확인할 수 없습니다.')
    }

    pendingSubmission.value = null
    submittedInquiryId.value = response.inquiryId
    trackLeadSubmitted(
      submissionSnapshot.type || 'other',
      submissionSnapshot.source || 'contact',
      submissionSnapshot.topic || undefined,
      response.inquiryId,
      submissionSnapshot.sourcePath || undefined,
    )
    isSubmitted.value = true
    formData.value = buildInitialFormData()
    restoreInquiryTopic()
    await nextTick()
    successHeadingRef.value?.focus()
  } catch (e: any) {
    const errorMessage = e.data?.message || '전송 중 오류가 발생했습니다. 전화로 문의해주세요.'
    const errorCode = e.data?.data?.code || e.data?.code || 'SUBMISSION_FAILED'
    trackFormError('contact', errorCode, e.statusCode ? 'api_error' : 'submission')
    formError.value = errorMessage
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="page">
    <!-- Custom Cursor -->

    <!-- Main Content -->
    <div class="main">
      <div class="contact-wrapper">
        <!-- Left Side: Info -->
        <div class="info-side">
          <div class="info-content">
            <span class="label">Contact</span>
            <h1 class="title">문의하기</h1>
            <p class="desc">
              도매 상담, 주문 제작, 수리 문의 등<br>
              사진과 함께 카톡으로 편하게 문의해주세요.
            </p>

            <a
              :href="siteConfig.social.kakaoOpenChat"
              target="_blank"
              rel="noopener"
              class="kakao-cta"
              @click="handleKakaoClick"
            >
              <div class="kakao-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3C6.48 3 2 6.58 2 11c0 2.84 1.87 5.33 4.67 6.75l-.95 3.53c-.08.31.26.56.52.38l4.16-2.76c.52.05 1.06.1 1.6.1 5.52 0 10-3.58 10-8s-4.48-8-10-8z"/>
                </svg>
              </div>
              <div class="kakao-text">
                <span class="kakao-label">카카오톡 문의</span>
                <span class="kakao-copy">사진과 문의 내용을 보내주세요</span>
              </div>
              <div class="kakao-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </a>

            <a href="#inquiry-form" class="form-shortcut" @click="focusInquiryForm">
              문의 양식으로 바로 가기 <span aria-hidden="true">↓</span>
            </a>

            <a :href="`tel:${siteConfig.phone}`" class="phone-link" @click="handlePhoneClick">
              <span>전화 상담</span>
              <strong class="store-phone-number">{{ siteConfig.phone }}</strong>
            </a>

            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">Hours</span>
                <span class="info-value">{{ siteConfig.hours.display }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Location</span>
                <span class="info-value">{{ siteConfig.address.full }}</span>
              </div>
            </div>

            <div class="prep-block">
              <h2 class="prep-title">상담 전에 준비하시면 좋아요</h2>
              <ul class="prep-list">
                <li>
                  <span class="prep-copy"><strong>원하시는 디자인 사진</strong><span>비슷한 스타일의 캡처 이미지도 좋습니다</span></span>
                </li>
                <li>
                  <span class="prep-copy"><strong>희망 소재와 색상</strong><span>화이트골드·로즈골드·옐로우골드 중 원하시는 색상</span></span>
                </li>
                <li>
                  <span class="prep-copy"><strong>착용 목적</strong><span>선물용·데일리용 등 착용하실 상황</span></span>
                </li>
                <li>
                  <span class="prep-copy"><strong>희망 수령일과 예산</strong><span>주문제작은 최소 4주 이상 소요됩니다</span></span>
                </li>
              </ul>
              <p class="prep-links">
                자주 묻는 내용은 <NuxtLink to="/faq" prefetch-on="interaction">FAQ</NuxtLink>와
                <NuxtLink to="/guide/couple-ring-14k-18k-price-difference" prefetch-on="interaction">가격 가이드</NuxtLink>,
                <NuxtLink to="/guide/wedding-ring-production-time" prefetch-on="interaction">제작기간 가이드</NuxtLink>에서
                미리 확인하실 수 있습니다.
              </p>
            </div>
          </div>

          <!-- Decorative elements -->
          <div class="info-decor">
            <div class="decor-line"></div>
            <div class="decor-orb"></div>
          </div>
        </div>

        <!-- Right Side: Form -->
        <div id="inquiry-form" ref="inquiryFormRef" class="form-side" tabindex="-1" role="region" aria-label="문의 양식">
          <!-- Success State -->
          <div v-if="isSubmitted" class="success-state">
            <div class="success-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h2 ref="successHeadingRef" tabindex="-1" class="success-title">문의가 접수되었습니다</h2>
            <p class="success-desc">확인 후 영업시간 내 순서대로 연락드리겠습니다.</p>
            <p v-if="submittedInquiryId" class="success-id">접수번호 {{ submittedInquiryId }}</p>
            <button @click="isSubmitted = false; submittedInquiryId = ''" class="btn-reset">
              <span>추가 문의하기</span>
            </button>
          </div>

          <!-- Form -->
          <form v-else class="contact-form" @submit.prevent="handleSubmit" @focusin.once="trackEvent('form_start', { form_id: 'contact_inquiry', source_path: '/contact' })">
            <div class="form-heading">
              <span>Inquiry Form</span>
              <h2>문의 내용을 남겨주세요</h2>
              <p>확인 후 영업시간 내 순서대로 연락드립니다.</p>
            </div>

            <div v-if="inquiryContext" class="inquiry-context">
              <span class="inquiry-context-label">현재 상담 흐름</span>
              <strong>{{ inquiryContext.topic || inquiryContext.sourceLabel }}</strong>
              <p>{{ inquiryContext.description }}</p>
              <NuxtLink
                v-if="inquiryProduct"
                :to="`/gallery/${inquiryProduct.slug}`"
                prefetch-on="interaction"
                class="inquiry-product-link"
                :aria-label="`${inquiryProduct.title} 디자인 다시 보기`"
              >선택한 디자인 다시 보기 <span aria-hidden="true">→</span></NuxtLink>
            </div>

            <input v-model="formData.source" type="hidden">
            <input v-model="formData.topic" type="hidden">
            <div class="honeypot-field" aria-hidden="true">
              <label>
                Leave this field empty
                <input v-model="formData.honeypot" type="text" tabindex="-1" autocomplete="off">
              </label>
            </div>

            <!-- Type Selection -->
            <fieldset class="form-group type-fieldset">
              <legend class="form-label">문의 유형</legend>
              <div class="type-grid">
                <label
                  v-for="type in inquiryTypes"
                  :key="type.value"
                  class="type-option"
                  :class="{ active: formData.type === type.value }"
                >
                  <input type="radio" v-model="formData.type" :value="type.value" name="inquiry-type">
                  <span class="type-label">{{ type.label }}</span>
                  <span class="type-label-en">{{ type.labelEn }}</span>
                </label>
              </div>
            </fieldset>

            <!-- Name & Phone -->
            <div class="form-row">
              <div class="form-group">
                <label class="form-label" for="inquiry-name">이름/업체명</label>
                <input
                  id="inquiry-name"
                  v-model="formData.name"
                  type="text"
                  class="form-input"
                  placeholder="이름 또는 업체명"
                  autocomplete="name"
                  required
                >
              </div>
              <div class="form-group">
                <label class="form-label" for="inquiry-phone">연락처</label>
                <input
                  id="inquiry-phone"
                  v-model="formData.phone"
                  type="tel"
                  class="form-input"
                  placeholder="010-0000-0000"
                  autocomplete="tel"
                  inputmode="tel"
                  aria-describedby="phone-format-help"
                  required
                >
                <p id="phone-format-help" class="field-help">예: 010-1234-5678 또는 02-123-4567. 하이픈 없이 입력해도 됩니다.</p>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="inquiry-discovery">귀족을 처음 알게 된 경로 <span>(선택)</span></label>
              <select id="inquiry-discovery" v-model="formData.discoverySource" class="form-input">
                <option value="">선택하지 않음</option>
                <option value="naver_search">네이버 검색</option>
                <option value="google_search">구글 검색</option>
                <option value="naver_place">네이버 지도·플레이스</option>
                <option value="ai">ChatGPT 등 AI 검색</option>
                <option value="recommendation">지인 추천</option>
                <option value="returning">이전 이용</option>
                <option value="other">기타</option>
              </select>
            </div>

            <!-- Message -->
            <div class="form-group">
              <label class="form-label" for="inquiry-message">문의 내용</label>
              <textarea
                id="inquiry-message"
                v-model="formData.message"
                class="form-textarea"
                placeholder="문의하실 내용을 입력해주세요"
                minlength="10"
                maxlength="2000"
                required
              ></textarea>
            </div>

            <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>

            <!-- Consent & Submit -->
            <div class="form-footer">
              <label class="consent-check">
                <input v-model="formData.consent" type="checkbox" :disabled="!formReady">
                <span class="check-box">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </span>
                <span class="check-label"><NuxtLink to="/privacy" target="_blank" rel="noopener" aria-label="개인정보처리방침 (새 탭)">개인정보처리방침</NuxtLink>에 동의합니다</span>
              </label>

              <button type="submit" class="btn-submit" :disabled="!formReady || isSubmitting">
                <span v-if="isSubmitting">전송 중...</span>
                <template v-else>
                  <span>문의 보내기</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </template>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
select.form-input { color-scheme: dark; }
/* ===== Base ===== */
.page {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: #1a1613;
  color: #f5f0e6;
  font-family: var(--font-body);
  overflow-x: hidden;
  max-width: 100vw;
  width: 100%;
}

/* ===== Main Content ===== */
.main {
  flex: 1;
  display: flex;
  align-items: flex-start;
  padding: clamp(112px, 10vw, 144px) clamp(20px, 5vw, 60px) clamp(72px, 8vw, 112px);
}

.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

@media (min-width: 900px) {
  .contact-wrapper {
    grid-template-columns: minmax(0, 0.92fr) minmax(520px, 1.08fr);
    gap: clamp(56px, 7vw, 88px);
    align-items: start;
  }
}

/* ===== Info Side ===== */
.info-side {
  position: relative;
  overflow: hidden;
  min-width: 0;
}

.info-content {
  position: relative;
  z-index: 1;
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
  font-family: var(--font-body);
  font-size: clamp(36px, 6vw, 52px);
  font-weight: 300;
  color: #f5f0e6;
  margin-bottom: 16px;
  line-height: 1.2;
}

.desc {
  font-size: 15px;
  font-weight: 300;
  line-height: 1.8;
  color: rgba(245, 240, 230, 0.5);
  margin-bottom: 32px;
}

.kakao-cta {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  background: #FEE500;
  border: 1px solid #FEE500;
  color: #3C1E1E;
  text-decoration: none;
  margin-bottom: 14px;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.kakao-cta:hover {
  transform: translateX(4px);
  box-shadow: 0 12px 32px rgba(26, 22, 19, 0.3);
}

.kakao-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(60, 30, 30, 0.1);
}

.kakao-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.kakao-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.kakao-copy {
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 600;
}

.kakao-arrow {
  transition: transform 0.3s;
}

.kakao-cta:hover .kakao-arrow {
  transform: translateX(4px);
}

.form-shortcut {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 48px;
  margin-bottom: 18px;
  padding: 12px 16px;
  color: #d4b44a;
  border: 1px solid rgba(201, 162, 39, 0.35);
  font-size: 14px;
  line-height: 1.5;
  text-decoration: none;
}

.form-shortcut:hover {
  background: rgba(201, 162, 39, 0.08);
}

.form-shortcut:focus-visible,
.inquiry-product-link:focus-visible {
  outline: 2px solid #d4b44a;
  outline-offset: 4px;
}

.phone-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 32px;
  color: rgba(245, 240, 230, 0.58);
  font-size: 13px;
  text-decoration: none;
  transition: color 0.2s ease;
}

.phone-link strong {
  color: #f5f0e6;
  font-weight: 600;
}

.field-help { margin-top: 8px; font-size: 12px; line-height: 1.6; color: rgba(245, 240, 230, 0.65); }

.phone-link:hover,
.phone-link:focus-visible {
  color: #c9a227;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(245, 240, 230, 0.6);
}

.info-value {
  font-size: 14px;
  font-weight: 300;
  line-height: 1.6;
  color: rgba(245, 240, 230, 0.8);
}

/* 상담 전 준비 안내 */
.prep-block {
  margin-top: 40px;
  padding-top: 32px;
  border-top: 1px solid rgba(245, 240, 230, 0.08);
}

.prep-title {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #f5f0e6;
  margin: 0 0 16px;
}

.prep-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0;
}

.prep-list li {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr);
  gap: 12px;
  align-items: start;
  padding: 12px 0;
  border-bottom: 1px solid rgba(245, 240, 230, 0.06);
}

.prep-list li::before {
  content: '';
  width: 6px;
  height: 6px;
  margin-top: 7px;
  background: #c9a227;
  justify-self: center;
}

.prep-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.prep-copy strong {
  display: block;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
  color: rgba(245, 240, 230, 0.9);
}

.prep-copy > span {
  display: block;
  font-size: 13px;
  line-height: 1.65;
  color: rgba(245, 240, 230, 0.58);
  word-break: keep-all;
}

.prep-links {
  margin: 20px 0 0;
  font-size: 13px;
  line-height: 1.8;
  color: rgba(245, 240, 230, 0.55);
}

.prep-links a {
  color: #c9a227;
  text-decoration: none;
  border-bottom: 1px solid rgba(201, 162, 39, 0.35);
}

.prep-links a:hover {
  color: #d4b44a;
}

.info-decor {
  position: absolute;
  top: -40px;
  right: 0;
  pointer-events: none;
  overflow: hidden;
}

.decor-line {
  position: absolute;
  top: 0;
  right: 0;
  width: 1px;
  height: 200px;
  background: linear-gradient(to bottom, rgba(201, 162, 39, 0.3), transparent);
}

.decor-orb {
  position: absolute;
  top: -50px;
  right: -50px;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(201, 162, 39, 0.08) 0%, transparent 60%);
  filter: blur(40px);
}

@media (min-width: 768px) {
  .info-decor {
    right: -40px;
  }
  .decor-orb {
    top: -100px;
    right: -100px;
    width: 300px;
    height: 300px;
  }
}

/* ===== Form Side ===== */
.form-side {
  scroll-margin-top: 112px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.06);
  padding: clamp(24px, 4vw, 40px);
  min-width: 0;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-heading {
  padding-bottom: 22px;
  border-bottom: 1px solid rgba(245, 240, 230, 0.08);
}

.form-heading > span {
  display: block;
  margin-bottom: 10px;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #c9a227;
}

.form-heading h2 {
  margin: 0 0 8px;
  font-size: clamp(22px, 3vw, 28px);
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.03em;
  color: #f5f0e6;
  word-break: keep-all;
}

.form-heading p {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: rgba(245, 240, 230, 0.56);
  word-break: keep-all;
}

.inquiry-context {
  padding: 18px 20px;
  border: 1px solid rgba(201, 162, 39, 0.35);
  background: linear-gradient(180deg, rgba(201, 162, 39, 0.12), rgba(201, 162, 39, 0.03));
}

.inquiry-product-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  margin-top: 8px;
  color: #d4b44a;
  font-size: 14px;
  line-height: 1.5;
  text-underline-offset: 4px;
}

.inquiry-context-label {
  display: inline-block;
  margin-bottom: 10px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #c9a227;
}

.inquiry-context strong {
  display: block;
  margin-bottom: 8px;
  font-size: 20px;
  font-weight: 300;
  color: #f5f0e6;
}

.inquiry-context p {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  color: rgba(245, 240, 230, 0.8);
}

.honeypot-field {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: rgba(245, 240, 230, 0.85);
}

.type-fieldset {
  border: 0;
  padding: 0;
  margin: 0;
}

.type-fieldset legend {
  padding: 0;
  margin-bottom: 10px;
}

.form-error {
  margin: 0;
  padding: 12px 16px;
  font-size: 14px;
  color: #d4b44a;
  background: rgba(201, 162, 39, 0.08);
  border-left: 2px solid #c9a227;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

@media (max-width: 600px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}

.type-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

@media (max-width: 700px) {
  .type-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.type-option {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 16px 12px;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.08);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.type-option:active,
.btn-submit:active:not(:disabled),
.kakao-cta:active {
  transform: scale(0.98);
}

.type-option input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  min-width: 0;
  min-height: 0;
  pointer-events: none;
}

.type-option:has(input:focus-visible) {
  outline: 2px solid #c9a227;
  outline-offset: 2px;
}

.type-option:hover {
  border-color: rgba(201, 162, 39, 0.3);
}

.type-option.active,
.type-option:has(input:checked) {
  background: #c9a227;
  border-color: #c9a227;
}

.type-label {
  font-size: 14px;
  font-weight: 700;
  color: #f5f0e6;
}

.type-label-en {
  font-size: 11px;
  font-weight: 300;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(245, 240, 230, 0.7);
}

.type-option.active .type-label,
.type-option:has(input:checked) .type-label {
  color: #1a1613;
}

.type-option.active .type-label-en,
.type-option:has(input:checked) .type-label-en {
  color: rgba(26, 22, 19, 0.6);
}

.form-input {
  width: 100%;
  min-height: 54px;
  padding: 16px 18px;
  font-size: 15px;
  font-family: inherit;
  font-weight: 300;
  color: #f5f0e6;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.1);
  outline: none;
  transition: all 0.3s;
}

.form-input:focus {
  border-color: rgba(201, 162, 39, 0.5);
  background: rgba(245, 240, 230, 0.04);
}

.form-input::placeholder {
  color: rgba(245, 240, 230, 0.5);
}

.form-textarea {
  width: 100%;
  padding: 16px 18px;
  font-size: 15px;
  font-family: inherit;
  font-weight: 300;
  color: #f5f0e6;
  background: rgba(245, 240, 230, 0.02);
  border: 1px solid rgba(245, 240, 230, 0.1);
  outline: none;
  resize: none;
  height: 120px;
  line-height: 1.6;
  transition: all 0.3s;
}

.form-textarea:focus {
  border-color: rgba(201, 162, 39, 0.5);
  background: rgba(245, 240, 230, 0.04);
}

.form-textarea::placeholder {
  color: rgba(245, 240, 230, 0.5);
}

.form-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 8px;
}

.consent-check {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

/* 시각적으로만 숨김 — display:none은 required 검증 포커스 실패로 submit 자체를 막음 */
.consent-check input {
  position: absolute;
  width: 1px;
  height: 1px;
  min-width: 0;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: 0;
  clip-path: inset(50%);
  overflow: hidden;
  white-space: nowrap;
}

.consent-check input:focus-visible + .check-box {
  outline: 2px solid #c9a227;
  outline-offset: 2px;
}

.check-box {
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid rgba(245, 240, 230, 0.2);
  color: transparent;
  transition: all 0.3s;
}

.consent-check input:checked + .check-box {
  background: #c9a227;
  border-color: #c9a227;
  color: #1a1613;
}

.check-label {
  font-size: 13px;
  line-height: 1.6;
  color: #f5f0e6;
}

.check-label a {
  color: #d4b44a;
  text-underline-offset: 3px;
}

.btn-submit {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 32px;
  font-size: 14px;
  font-weight: 700;
  color: #1a1613;
  background: linear-gradient(135deg, #d4b44a 0%, #c9a227 50%, #a68820 100%);
  border: none;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(201, 162, 39, 0.3);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* ===== Success State ===== */
.success-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 60px 20px;
  min-height: 400px;
}

.success-icon {
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #c9a227;
  color: #1a1613;
  margin-bottom: 24px;
}

.success-title {
  font-family: var(--font-body);
  font-size: 28px;
  font-weight: 300;
  color: #f5f0e6;
  margin-bottom: 8px;
}

.success-desc {
  font-size: 15px;
  color: rgba(245, 240, 230, 0.5);
  margin-bottom: 12px;
}

.success-id {
  margin: 0 0 28px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 13px;
  letter-spacing: 0.04em;
  color: rgba(245, 240, 230, 0.72);
}

.btn-reset {
  position: relative;
  padding: 14px 28px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #f5f0e6;
  background: transparent;
  border: 1px solid rgba(245, 240, 230, 0.3);
  cursor: pointer;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.btn-reset::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(245, 240, 230, 0.1);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.btn-reset span {
  position: relative;
  z-index: 1;
}

.btn-reset:hover {
  border-color: rgba(245, 240, 230, 0.6);
}

.btn-reset:hover::before {
  transform: scaleX(1);
}

/* ===== Mobile Responsive ===== */
@media (max-width: 900px) {
  .main {
    padding-top: 112px;
    padding-bottom: 120px;
    align-items: flex-start;
  }

  .contact-wrapper {
    gap: 56px;
  }

  .info-decor {
    display: none;
  }
}

@media (max-width: 600px) {
  .main {
    padding: 100px 20px 120px;
  }

  .contact-wrapper {
    gap: 44px;
  }

  .title {
    font-size: 38px;
  }

  .desc {
    margin-bottom: 26px;
    font-size: 14px;
  }

  .kakao-cta {
    gap: 12px;
    padding: 16px;
  }

  .kakao-icon {
    width: 42px;
    height: 42px;
    flex: 0 0 42px;
  }

  .kakao-copy {
    font-size: 15px;
    word-break: keep-all;
  }

  .info-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .prep-block {
    margin-top: 32px;
    padding-top: 26px;
  }

  .prep-links {
    word-break: keep-all;
  }

  .form-side {
    padding: 24px 18px;
  }

  .contact-form {
    gap: 22px;
  }

  .form-footer {
    align-items: stretch;
  }

  .consent-check {
    align-items: flex-start;
  }

  .check-box {
    flex: 0 0 22px;
  }

  .btn-submit {
    width: 100%;
    min-height: 52px;
    justify-content: center;
  }
}

</style>
