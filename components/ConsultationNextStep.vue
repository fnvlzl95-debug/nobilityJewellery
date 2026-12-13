<script setup lang="ts">
import { inquiryLink } from '~/utils/inquiry-link'
import { consultationPaths, guideConsultation, type ConsultationPath } from '~/data/consultation-paths'
import { getItemBySlug } from '~/data/gallery-items'
import { siteConfig } from '~/config/site'
import { normalizeGuidePath } from '~/data/guide-clusters'
const props = defineProps<{ path: string; inquiryType?: 'custom' | 'repair' | 'wholesale' | 'other'; topic?: string }>()
const sourcePath = computed(() => normalizeGuidePath(props.path))
const context = computed<ConsultationPath | null>(() => {
  const existing = consultationPaths[sourcePath.value]
  if (!sourcePath.value.startsWith('/guide/')) return existing || null
  return guideConsultation(sourcePath.value, props.inquiryType || existing?.type || 'other', props.topic)
})
const items = computed(() => context.value?.gallerySlugs.map(getItemBySlug).filter(item => !!item) || [])
const contextLinks = computed(() => context.value?.links?.filter(link => normalizeGuidePath(link.to) !== sourcePath.value) || [])
const { trackKakaoClick, trackInquiryClick, trackEvent } = useGtag()
const source = computed(() => sourcePath.value.startsWith('/guide/') ? 'guide_article' : 'service')
const contactLink = computed(() => inquiryLink(context.value?.type || 'other', sourcePath.value))
const brief = computed(() => context.value ? `${context.value.title}\n${siteConfig.url}${sourcePath.value}\n\n${context.value.prompts.map(p => `${p}: `).join('\n')}` : '')
const copied = ref(false)
const copyError = ref(false)
const briefField = ref<HTMLTextAreaElement | null>(null)
watch([sourcePath, () => props.inquiryType], () => { copied.value = false; copyError.value = false })
const copyBrief = async () => {
  const value = brief.value
  try {
    await navigator.clipboard.writeText(value)
  } catch {
    if (brief.value !== value) return
    copied.value = false
    copyError.value = true
    await nextTick()
    briefField.value?.focus()
    briefField.value?.select()
    return
  }
  if (brief.value !== value) return
  copied.value = true
  copyError.value = false
  trackEvent('consultation_brief_copy', { source_path: sourcePath.value, placement: 'consultation_next' })
}
</script>

<template>
  <section v-if="context" class="consultation-next" aria-label="관련 디자인과 상담 준비">
    <p class="eyebrow">상담 준비</p>
    <h2>{{ context.title }}</h2>
    <p>{{ context.description }}</p>
    <nav v-if="contextLinks.length" class="context-links" aria-label="상담 목적에 맞는 안내">
      <NuxtLink v-for="link in contextLinks" :key="link.to" :to="link.to" @click="trackEvent('consultation_path_click', { source_path: sourcePath, target_path: link.to, placement: 'consultation_next' })">{{ link.label }} →</NuxtLink>
    </nav>
    <div v-if="items.length" class="designs">
      <NuxtLink v-for="item in items" :key="item.slug" :to="`/gallery/${item.slug}`" @click="trackEvent('consultation_case_click', { source_path: sourcePath, item_id: String(item.id), target_path: `/gallery/${item.slug}`, placement: 'consultation_next' })">
        <NuxtImg :src="item.images[0]" :alt="item.imageAlts[0]" width="480" height="480" sizes="sm:45vw md:35vw lg:360px" loading="lazy" />
        <strong>{{ item.title }}</strong><span>디자인 자세히 보기 →</span>
      </NuxtLink>
    </div>
    <div v-if="context.priceGuidance?.length" class="price-guidance">
      <h3>예산 상담 전에 확인해 주세요</h3>
      <p v-for="note in context.priceGuidance" :key="note">{{ note }}</p>
    </div>
    <ul><li v-for="prompt in context.prompts" :key="prompt">{{ prompt }}</li></ul>
    <div class="actions">
      <a :href="siteConfig.social.kakaoOpenChat" target="_blank" rel="noopener" class="primary" @click="trackKakaoClick(source, { placement: 'consultation_next', intent: context.type, topic: context.title })">{{ context.kakaoLabel || '사진으로 카톡 상담' }}</a>
      <NuxtLink :to="contactLink" @click="trackInquiryClick(source, { placement: 'consultation_next', intent: context.type, topic: context.title })">문의 남기기</NuxtLink>
      <button type="button" @click="copyBrief">{{ copied ? '상담 내용 복사됨' : '상담 내용 복사' }}</button>
    </div>
    <p v-if="copied || copyError" class="copy-note" role="status">{{ copyError ? '아래 내용을 직접 복사해 카톡에 붙여넣어 주세요.' : '복사한 내용을 카톡에 붙여넣고 작성해주세요.' }}</p>
    <textarea
      v-if="copyError" ref="briefField" class="consultation-text"
      readonly rows="7" aria-label="직접 복사할 상담 내용" :value="brief"
      @focus="briefField?.select()"
    />
  </section>
</template>

<style scoped>
.consultation-next { color:#f5f0e6; margin:40px 0; padding:28px 0; border-top:1px solid rgba(201,162,39,.5); border-bottom:1px solid rgba(201,162,39,.25); text-align:left; }
.eyebrow { color:#d4b44a; font-size:12px; letter-spacing:.08em; margin:0 0 10px; }
h2 { font-size:clamp(22px,3.3vw,30px); line-height:1.45; margin:0 0 12px; word-break:keep-all; }
p,li { color:rgba(245, 240, 230, .8); line-height:1.8; font-size:15px; }
ul { padding-left:20px; list-style:disc; margin:20px 0; }
.designs { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px; margin:24px 0; }
.designs a { display:flex; flex-direction:column; gap:8px; color:inherit; text-decoration:none; }
.designs img { width:100%; aspect-ratio:1; height:auto; object-fit:cover; }
.designs span { font-size:13px; color:#d4b44a; }
.context-links { display:flex; gap:14px; flex-wrap:wrap; margin:18px 0; }
.context-links a { color:#d4b44a; text-underline-offset:4px; font-size:14px; padding:8px 0; }
.actions { display:flex; gap:10px; flex-wrap:wrap; }
.actions a,.actions button { min-height:44px; padding:11px 16px; border:1px solid rgba(201,162,39,.45); background:transparent; color:#f5f0e6; text-decoration:none; font:inherit; font-size:14px; cursor:pointer; }
.actions .primary { color:#1a1613; background:#c9a227; font-weight:700; }
.actions :focus-visible,.designs a:focus-visible { outline:2px solid #d4b44a; outline-offset:4px; }
.price-guidance { padding:18px; margin:20px 0; background:var(--surface-raised, rgba(245, 240, 230, .02)); border:1px solid var(--hairline, rgba(245, 240, 230, .08)); }
.price-guidance h3 { font-size:17px; margin:0 0 10px; }
.price-guidance p { margin:8px 0; }
.copy-note { font-size:13px; margin-bottom:0; }
.consultation-text {
  display:block; width:100%; margin-top:10px; padding:14px; resize:vertical;
  color:inherit; font:inherit; font-size:16px; line-height:1.6;
  background:#211d19; border:1px solid #a68820; overflow-wrap:anywhere;
}
.consultation-text:focus-visible { outline:2px solid #d4b44a; outline-offset:3px; }
@media(max-width:400px) { .designs { gap:10px; } .designs strong { font-size:14px; } }
</style>
