<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/silver-ring-repair-cost'
const pageTitle = '은반지 수리 비용, 변색·찌그러짐·사이즈별 기준 | 귀족'
const pageDescription = '은반지 수리 비용은 광택, 형태 복원, 사이즈 조절, 땜 여부에 따라 달라져요. 맡기기 전 확인할 내용을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/ring/NN0401.webp`
const publishedAt = '2026-03-28'
const updatedAt = '2026-09-05'
const faqItems = [
  {
    question: '변색된 은반지는 세척만으로도 괜찮아지나요?',
    answer: '가벼운 변색은 세척과 광택만으로 개선될 수 있지만, 표면 손상이나 도금 벗겨짐이 있으면 추가 작업이 필요할 수 있습니다.',
  },
  {
    question: '큐빅이나 보석이 있는 은반지도 수리할 수 있나요?',
    answer: '가능하지만 세팅 상태를 먼저 확인해야 해요. 보석 탈락 위험이 있으면 재세팅이나 보강 작업이 함께 들어갈 수 있습니다.',
  },
  {
    question: '도금된 은반지는 수리 후 다시 도금해야 하나요?',
    answer: '작업 범위에 따라 달라집니다. 광택이나 사이즈 조절 후 표면 마감이 달라질 수 있어 재도금을 함께 안내드리는 경우가 있습니다.',
  },
]

useHead({
  title: pageTitle,
  link: [{ rel: 'canonical', href: `${siteConfig.url}${pagePath}` }],
  meta: [
    { name: 'description', content: pageDescription },
    { property: 'og:title', content: pageTitle },
    { property: 'og:description', content: pageDescription },
    { property: 'og:type', content: 'article' },
    { property: 'og:url', content: `${siteConfig.url}${pagePath}` },
    { property: 'og:image', content: ogImage },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: pageTitle },
    { name: 'twitter:description', content: pageDescription },
    { name: 'twitter:image', content: ogImage },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(buildBreadcrumbJsonLd([
        { name: '홈', path: '/' },
        { name: '귀금속 가이드', path: '/guide' },
        { name: '은반지 수리 비용', path: pagePath },
      ])),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: pageTitle,
        description: pageDescription,
        image: ogImage,
        datePublished: publishedAt,
        dateModified: updatedAt,
        mainEntityOfPage: `${siteConfig.url}${pagePath}`,
        author: { '@type': 'Organization', '@id': siteConfig.url + '/#organization', name: siteConfig.name, url: siteConfig.url },
        publisher: { '@type': 'Organization', '@id': siteConfig.url + '/#organization', name: siteConfig.name, url: siteConfig.url },
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      }),
    },
  ],
})
</script>

<template>
  <GuideArticleView
    source-note="귀족의 매장 상담과 작업 절차를 기준으로 정리했습니다. 개별 제품의 조건은 상담할 때 다시 확인하세요."
    :sources="[
      { label: '귀족 · 반지 수리 접수', url: 'https://noblessegold.com/repair', note: '반지 크기와 변형, 표면 마감을 보고 작업 범위를 정합니다.' },
    ]"
    :updated-at="updatedAt"
    category="비용"
    keyword="은반지 수리 비용"
    inquiry-type="repair"
    inquiry-topic="은반지 수리 비용"
    title="은반지 수리 비용, 변색·찌그러짐·사이즈별 기준"
    lead="은반지는 금반지보다 변색이나 미세한 변형 문의가 많은 편이에요. 다만 수리 비용은 단순 세척인지, 형태 복원인지, 사이즈 조절인지에 따라 완전히 달라지기 때문에 먼저 어떤 작업이 필요한지 구분해보시는 것이 좋습니다."
    :published-at="publishedAt"
    :hero-image="`${siteConfig.url}/Image/ring/NN0401.webp`"
    hero-alt="은반지 수리 상담"
    :quick-answers="[
      '비용은 광택, 형태 복원, 사이즈 조절 등 작업 종류별로 달라져요.',
      '변색만 있는 경우와 찌그러지거나 끊어진 경우는 작업 범위가 다릅니다.',
      '정확한 견적은 반지 상태와 도금·세팅 여부 확인 후 안내드려요.'
    ]"
    :sections="[
      {
        title: '비용이 달라지는 대표 작업',
        paragraphs: ['은반지 수리는 겉으로 보기엔 비슷해 보여도 실제 작업이 다를 수 있어요. 세척과 광택만으로 끝나는 경우가 있는 반면, 형태를 바로잡거나 연결 부위를 다시 땜해야 하는 경우도 있습니다.'],
        bullets: ['광택·세척 — 변색 제거와 표면 정리 중심', '형태 복원 — 찌그러지거나 휜 부분을 교정하는 작업', '사이즈 조절 — 호수 변경에 따라 작업량이 달라짐', '땜·연결 수리 — 끊어지거나 갈라진 부위를 보강하는 작업']
      },
      {
        title: '비용 전에 먼저 확인할 상태',
        paragraphs: ['수리 가능 여부와 비용은 반지의 현재 상태를 얼마나 정확히 파악하느냐에 따라 달라져요. 특히 도금 여부나 보석 세팅 유무는 꼭 같이 확인하는 것이 좋습니다.'],
        bullets: ['도금이 되어 있는지', '큐빅이나 보석이 세팅되어 있는지', '예전에 수리한 적이 있는지', '반지 안쪽 각인이나 재질 표기가 남아 있는지']
      },
      {
        title: '방문 전 알려주시면 좋은 정보',
        paragraphs: ['사진과 증상을 미리 보내주시면 대략적인 작업 방향을 먼저 안내드릴 수 있어요. 방문 일정이 정해져 있다면 수령 희망일도 꼭 함께 알려주세요.'],
        bullets: ['손상 부위가 잘 보이는 사진', '언제까지 받아야 하는지', '변색인지, 휨인지, 끊김인지 현재 증상', '도금이나 재세팅도 함께 원하는지']
      }
    ]"
    :cautions="[
      '도금이 벗겨진 은반지는 광택 후 재도금 여부에 따라 비용이 추가될 수 있어요.',
      '변형이 심한 반지는 단순 교정보다 보강 작업이 필요할 수 있습니다.'
    ]"
    :faq-items="faqItems"
    :related-links="[
      { to: '/guide/gold-ring-repair-cost', label: '금반지 수리 비용', description: '작업별 기준을 함께 비교해보세요' },
      { to: '/repair', label: '수리·AS 안내', description: '가능한 수리 범위를 확인하세요' },
      { to: '/contact', label: '문의하기', description: '사진으로 수리 상담받기' }
    ]"
  />
</template>
