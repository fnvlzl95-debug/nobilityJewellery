<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/gold-plating-repair'
const pageTitle = '금반지·화이트골드 도금 수리, 변색·광택 상담 전 기준 | 귀족'
const pageDescription = '금반지와 화이트골드 도금 수리 상담 전 변색 원인, 광택 마감, 로듐 도금, 사진 상담 시 확인할 내용을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/white-gold-rhodium-plating.webp`
const publishedAt = '2026-05-28'
const faqItems = [
  {
    question: '화이트골드가 누렇게 보이면 도금이 필요한가요?',
    answer: '화이트골드는 착용 중 로듐 도금층이 닳으면서 색이 달라 보일 수 있습니다. 변색 정도와 표면 상태를 확인한 뒤 상담합니다.',
  },
  {
    question: '금반지도 도금이나 광택 상담이 가능한가요?',
    answer: '가능합니다. 다만 소재, 표면 손상, 기존 마감 상태에 따라 필요한 작업이 달라지므로 사진과 실물 확인이 필요합니다.',
  },
  {
    question: '사진 상담 때 어떤 부분을 찍어야 하나요?',
    answer: '전체 색감, 변색이 심한 부위, 흠집이나 마모가 있는 부분, 보석 주변을 밝은 곳에서 찍어 보내주시면 좋습니다.',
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
        { name: '금반지·화이트골드 도금 수리', path: pagePath },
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
        dateModified: publishedAt,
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
    source-note="소재와 관리에 관한 기준은 아래 자료에서 확인할 수 있습니다. 귀족의 작업 범위와 견적, 소요 기간은 제품 상태와 상담 시점에 따라 달라집니다."
    :sources="[
      { label: '미국 연방거래위원회 · 귀금속 표시', url: 'https://consumer.ftc.gov/articles/buying-platinum-gold-and-silver-jewelry', note: '도금 제품과 금 합금의 표시 차이를 설명합니다. 개별 제품의 도금 가능 범위는 실물 확인이 필요합니다.' },
    ]"
    category="수리"
    keyword="금반지 화이트골드 도금 수리"
    inquiry-type="repair"
    inquiry-topic="금반지·화이트골드 도금 수리"
    title="금반지·화이트골드 도금 수리, 변색·광택 상담 전 기준"
    lead="금반지나 화이트골드 제품의 색이 탁해졌다면 도금, 광택, 세척 중 어떤 작업이 필요한지 먼저 확인해야 합니다. 상담 전에 확인하면 좋은 기준을 정리했습니다."
    :published-at="publishedAt"
    :hero-image="`${siteConfig.url}/Image/guide/white-gold-rhodium-plating.webp`"
    hero-alt="화이트골드 도금 수리 상담"
    :quick-answers="[
      '화이트골드는 로듐 도금층 마모로 색이 달라 보일 수 있습니다.',
      '흠집, 마모, 보석 세팅 여부에 따라 필요한 작업이 달라집니다.',
      '정확한 작업 방향은 사진 상담 후 실물 확인으로 안내됩니다.'
    ]"
    :sections="[
      {
        title: '변색처럼 보여도 원인이 다를 수 있습니다',
        paragraphs: ['제품이 누렇게 보이거나 광택이 줄었다고 해서 모두 같은 작업이 필요한 것은 아닙니다. 표면 오염, 생활 흠집, 도금층 마모, 세팅 주변 때 끼임 등 원인을 나눠 봐야 합니다.'],
        bullets: ['생활 오염과 세척 필요 여부', '표면 흠집과 광택 마감 상태', '화이트골드 로듐 도금층 마모', '보석 주변의 마모나 틈새 오염']
      },
      {
        title: '사진 상담 때 확인할 부분',
        paragraphs: ['밝은 곳에서 제품 전체와 문제가 되는 부위를 따로 찍어 보내주시면 상담이 빨라집니다. 색감 확인이 필요하므로 너무 어두운 사진은 피하는 것이 좋습니다.'],
        bullets: ['제품 전체 색감 사진', '변색이나 벗겨짐이 심한 부분', '보석 주변과 안쪽면', '함량 표시나 각인이 보이는 사진']
      },
      {
        title: '맡기기 전 알려주면 좋은 내용',
        paragraphs: ['도금이나 광택 상담은 제품을 언제, 어떤 용도로 착용하는지도 중요합니다. 데일리 착용 제품인지 예물인지에 따라 상담 포인트가 달라집니다.'],
        bullets: ['착용 기간과 사용 빈도', '예물·커플링·패션 제품 등 용도', '세척만 원하는지 광택까지 원하는지', '수령 희망일이 있는지']
      }
    ]"
    :cautions="[
      '도금과 광택은 제품 상태에 따라 작업 가능 범위가 달라질 수 있습니다.',
      '보석이 있는 제품은 세팅 상태를 함께 확인한 뒤 작업 방향을 안내합니다.'
    ]"
    :faq-items="faqItems"
    :related-links="[
      { to: '/guide/jongno-ring-polishing-cost', label: '종로 반지 광택 비용', description: '세척·폴리싱·재마감 견적 기준' },
      { to: '/repair', label: '수리·AS 안내', description: '도금 외 수리 가능 항목 보기' },
      { to: '/guide/white-gold-discoloration-care', label: '화이트골드 변색 관리', description: '변색 원인과 관리 기준 확인' },
    ]"
  />
</template>
