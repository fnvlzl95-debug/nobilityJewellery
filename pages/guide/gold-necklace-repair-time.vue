<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/gold-necklace-repair-time'
const pageTitle = '금목걸이 수리 기간, 맡기기 전에 꼭 확인할 것 | 귀족'
const pageDescription = '금목걸이 수리 기간은 끊어짐, 잠금장치 교체, 체인 연장, 광택 포함 여부에 따라 달라져요. 맡기기 전 일정 잡는 법을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/necklace/NC0301.webp`
const publishedAt = '2026-03-30'
const updatedAt = '2026-12-12'
const faqItems = [
  {
    question: '금목걸이 수리는 당일에도 가능한가요?',
    answer: '단순 연결이나 상태가 가벼운 작업은 가능할 때도 있지만, 손상 범위와 부속 준비 여부에 따라 달라집니다. 방문 전 사진 상담을 주시면 빠르게 안내드릴 수 있어요.',
  },
  {
    question: '잠금장치만 교체해도 수리 기간이 걸리나요?',
    answer: '잠금장치 종류와 재고 여부에 따라 달라져요. 바로 교체 가능한 부속이 있으면 빠르지만, 맞는 부속을 준비해야 하면 일정이 더 필요할 수 있습니다.',
  },
  {
    question: '수리 후 광택까지 같이 받을 수 있나요?',
    answer: '가능합니다. 다만 단순 수리만 하는 경우와 세척·광택 마감까지 포함하는 경우는 기간이 달라질 수 있으니 처음 상담 때 함께 말씀해주시는 것이 좋습니다.',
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
        { name: '금목걸이 수리 기간', path: pagePath },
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
      { label: '귀족 · 수리 접수와 사진 상담', url: 'https://noblessegold.com/repair', note: '접수일과 완료일은 다를 수 있습니다. 체인과 잠금장식 상태를 확인한 뒤 가능 일정을 안내합니다.' },
    ]"
    category="기간"
    inquiry-type="repair"
    keyword="금목걸이 수리 기간"
    title="금목걸이 수리 기간, 맡기기 전에 꼭 확인할 것"
    lead="목걸이 전체와 손상 부위 사진, 수령 희망일을 먼저 보내주세요. 접수일과 완료일은 다를 수 있습니다. 금목걸이 수리는 같은 끊어짐처럼 보여도 실제로는 체인 상태, 잠금장치, 보강 범위에 따라 기간이 크게 달라집니다. 급하게 필요한 일정이 있다면 맡기기 전에 어떤 정보를 알려줘야 하는지 먼저 정리해두시는 것이 좋습니다."
    :published-at="publishedAt"
    :updated-at="updatedAt"
    :hero-image="`${siteConfig.url}/Image/necklace/NC0301.webp`"
    hero-alt="금목걸이 수리 상담"
    :quick-answers="[
      '수리 기간은 끊어짐, 잠금장치 교체, 체인 연장 여부에 따라 달라져요.',
      '세척과 광택까지 함께 하면 일정이 더 필요할 수 있어요.',
      '급한 일정이면 수령 희망일을 가장 먼저 알려주셔야 합니다.'
    ]"
    :sections="[
      {
        title: '수리 기간이 달라지는 대표 작업',
        paragraphs: ['금목걸이 수리는 단순히 붙이는 작업으로 끝나지 않는 경우가 많아요. 손상 부위를 보강해야 하거나 부속을 교체해야 하면 기간이 더 길어질 수 있습니다.'],
        bullets: ['끊어진 체인 연결 — 손상 범위와 보강 필요 여부 확인', '잠금장치 교체 — 부속 종류와 재고 여부가 중요', '체인 연장·길이 조정 — 추가 자재와 연결 작업이 필요한 경우가 있음', '세척·광택 포함 — 마감 작업까지 하면 일정이 늘어날 수 있음']
      },
      {
        title: '맡기기 전에 꼭 확인할 정보',
        paragraphs: ['정확한 수리 기간을 안내받으려면 현재 상태를 최대한 구체적으로 전달해주시는 것이 좋아요. 목걸이 사진 한 장만 있어도 상담 속도가 많이 달라집니다.'],
        bullets: ['어느 부위가 끊어졌는지', '잠금장치 교체가 필요한지', '펜던트가 달린 목걸이인지', '언제까지 받아야 하는지']
      },
      {
        title: '급한 일정일 때 상담 요령',
        paragraphs: ['행사나 약속 일정이 정해져 있다면 수리 가능 여부보다 먼저 수령 희망일을 말씀해주시는 편이 좋아요. 가능한 작업부터 우선 안내받을 수 있습니다.'],
        bullets: ['수령 희망일을 먼저 전달할 것', '광택까지 필요한지 구분해서 말할 것', '사진으로 현재 상태를 먼저 보낼 것']
      }
    ]"
    :cautions="[
      '인터넷의 평균 기간보다 실제 일정은 손상 범위와 부속 준비 상황에 더 크게 좌우됩니다.',
      '펜던트나 추가 장식이 많은 목걸이는 일반 체인보다 점검 시간이 더 필요할 수 있어요.'
    ]"
    :faq-items="faqItems"
    :related-links="[
      { to: '/repair', label: '수리·AS 안내', description: '가능한 수리 범위를 먼저 확인하세요' },
      { to: '/guide/gold-ring-repair-cost', label: '금반지 수리 비용', description: '수리 상담 기준을 함께 보세요' },
      { to: '/contact', label: '문의하기', description: '사진으로 수리 일정 상담' }
    ]"
  />
</template>
