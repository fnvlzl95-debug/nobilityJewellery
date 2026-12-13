<script setup lang="ts">
import type { GuideClusterId } from '~/data/guide-clusters'
import { getGuideCluster, normalizeGuidePath } from '~/data/guide-clusters'

const props = withDefaults(defineProps<{
  clusterId: GuideClusterId
  currentPath?: string
  initialVisible?: number
}>(), {
  currentPath: '',
})

const route = useRoute()
const cluster = computed(() => getGuideCluster(props.clusterId))
// URL fragments are client-only. Both renders must resolve the same hub.
const resolvedCurrentPath = computed(() => props.currentPath || route.path)
const normalizedCurrentPath = computed(() => normalizeGuidePath(resolvedCurrentPath.value))
const allLinks = computed(() => cluster.value?.links.filter((link) => (
  normalizeGuidePath(link.to) !== normalizedCurrentPath.value
)) ?? [])
// Keep every link server-rendered; native disclosure reduces the initial reading load.
const initialLinkCount = computed(() => props.initialVisible === undefined
  ? allLinks.value.length
  : Math.max(1, Math.floor(props.initialVisible)))
// Preserve the editor's order on the hub. On a long article list, prefer
// shared subject words (e.g. pearl, clasp, bracelet) over generic page words.
const visibleLinks = computed(() => {
  const current = cluster.value?.links.find(link => link.to === normalizedCurrentPath.value)
  const limit = initialLinkCount.value
  if (!current || allLinks.value.length <= limit) return allLinks.value.slice(0, limit)
  const terms = (link: typeof current) => [
    ...link.to.split('/').pop()!.split('-').filter(term => !['guide', 'gold', 'custom', 'to', 'and', 'vs', 'order'].includes(term)),
    ...link.label.split(/[^가-힣]+/u).filter(term => term.length > 1 && !['주문제작', '제작', '확인', '기준'].includes(term)),
  ]
  const reference = new Set(terms(current))
  return allLinks.value
    .map(link => ({ link, score: terms(link).filter(term => reference.has(term)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(entry => entry.link)
})
const remainingLinks = computed(() => {
  const visible = new Set(visibleLinks.value)
  return allLinks.value.filter(link => !visible.has(link))
})
const isHub = computed(() => cluster.value && (
  normalizeGuidePath(cluster.value.hubPath) === normalizedCurrentPath.value
))
const titleId = computed(() => `guide-cluster-${props.clusterId}`)
</script>

<template>
  <section v-if="cluster" class="guide-cluster" :aria-labelledby="titleId">
    <div class="guide-cluster-heading">
      <div>
        <h2 :id="titleId">{{ cluster.title }}</h2>
        <p>{{ cluster.description }}</p>
      </div>
      <NuxtLink v-if="!isHub" :to="cluster.hubPath" class="guide-cluster-hub">
        {{ cluster.hubLabel }}
        <span aria-hidden="true">→</span>
      </NuxtLink>
    </div>

    <ul class="guide-cluster-list">
      <li v-for="link in visibleLinks" :key="link.to">
        <NuxtLink :to="link.to" prefetch-on="interaction">
          <strong>{{ link.label }}</strong>
          <span>{{ link.description }}</span>
        </NuxtLink>
      </li>
    </ul>

    <details v-if="remainingLinks.length" class="guide-cluster-more">
      <summary>
        <span class="more-label">가이드 더 보기 ({{ remainingLinks.length }}개)</span>
        <span class="less-label">추가 가이드 접기</span>
      </summary>
      <ul class="guide-cluster-list">
        <li
          v-for="link in remainingLinks"
          :key="link.to"
          :class="{ 'compact-link': link.label.length <= 28 && link.description.length <= 56 }"
        >
          <NuxtLink :to="link.to" prefetch-on="interaction">
            <strong>{{ link.label }}</strong>
            <span>{{ link.description }}</span>
          </NuxtLink>
        </li>
      </ul>
    </details>
  </section>
</template>

<style scoped>
.guide-cluster {
  margin: 52px 0;
  padding: 28px 0 0;
  border-top: 1px solid rgba(201, 162, 39, 0.42);
  color: #f5f0e6;
}

.guide-cluster-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 20px;
}

.guide-cluster h2 {
  margin: 0 0 8px;
  color: #f5f0e6;
  font-size: clamp(20px, 3vw, 24px);
}

.guide-cluster-heading p {
  max-width: 62ch;
  margin: 0;
  color: rgba(245, 240, 230, 0.72);
  font-size: 14px;
  line-height: 1.7;
}

.guide-cluster-hub {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 8px;
  color: #d4b44a;
  font-size: 13px;
  text-decoration: none;
}

.guide-cluster-hub:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.guide-cluster-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;
  padding: 0;
  border-bottom: 1px solid rgba(245, 240, 230, 0.08);
  list-style: none;
}

.guide-cluster-list li {
  min-width: 0;
  border-top: 1px solid rgba(245, 240, 230, 0.08);
}

.guide-cluster-list li:nth-child(odd) {
  padding-right: 18px;
}

.guide-cluster-list li:nth-child(even) {
  padding-left: 18px;
  border-left: 1px solid rgba(245, 240, 230, 0.08);
}

.guide-cluster-list a {
  display: grid;
  gap: 5px;
  padding: 16px 0;
  color: #f5f0e6;
  text-decoration: none;
}

.guide-cluster-list strong {
  font-size: 14px;
}

.guide-cluster-list span {
  color: rgba(245, 240, 230, 0.62);
  font-size: 12px;
  line-height: 1.55;
}

.guide-cluster-list a:hover strong {
  color: #d4b44a;
}

.guide-cluster-more summary {
  min-height: 48px;
  padding: 14px 0;
  color: #d4b44a;
  font-size: 14px;
  line-height: 1.5;
  cursor: pointer;
}

.guide-cluster-more summary:focus-visible,
.guide-cluster a:focus-visible {
  outline: 2px solid #d4b44a;
  outline-offset: 4px;
}

.guide-cluster-more .less-label,
.guide-cluster-more[open] .more-label {
  display: none;
}

.guide-cluster-more[open] .less-label {
  display: inline;
}

/* A long disclosure can contain 90 links. Keep the whole list in the HTML
   and reserve two lines of description without truncating larger text.
   Lay out long entries normally, including when the list is first opened. */
@media screen and (min-width: 320px) {
  .guide-cluster-more .guide-cluster-list .compact-link {
    content-visibility: auto;
    contain-intrinsic-block-size: auto 89px;
    overflow-clip-margin: 6px;
  }

  .guide-cluster-more .guide-cluster-list a {
    min-block-size: 89px;
    padding-block: 12px;
    align-content: center;
  }
}

@media (max-width: 680px) {
  .guide-cluster-heading {
    flex-direction: column;
    gap: 12px;
  }

  .guide-cluster-list {
    grid-template-columns: 1fr;
  }

  .guide-cluster-list li:nth-child(odd),
  .guide-cluster-list li:nth-child(even) {
    padding: 0;
    border-left: 0;
  }
}
</style>
