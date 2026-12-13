<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/jongno-jewelry-wholesale-method'
const pageTitle = '종로 귀금속 도매 거래 방법, 방문 상담 전 준비할 것 | 귀족'
const pageDescription = '종로 귀금속 도매 거래를 문의하기 전 품목, 수량, 소재, 제작 여부, 납품 일정 등 상담 준비 기준을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/necklace/pexels-pixabay-248077.webp`
const publishedAt = '2026-05-28'
const faqItems = [
  {
    question: '도매 상담 전에 무엇을 정리해야 하나요?',
    answer: '필요한 품목, 예상 수량, 소재, 납품 희망일, 재고 상품인지 주문제작인지 정도를 정리해두면 상담이 빨라집니다.',
  },
  {
    question: '소량 도매 상담도 가능한가요?',
    answer: '품목과 수량에 따라 상담 방향이 달라집니다. 먼저 필요한 제품군과 수량을 알려주시면 거래 가능 범위를 안내드립니다.',
  },
  {
    question: '카톡으로 도매 문의를 시작해도 되나요?',
    answer: '가능합니다. 원하는 품목 사진이나 참고 디자인, 수량, 소재를 카톡으로 보내주시면 방문 전 상담이 더 수월합니다.',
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
        { name: '종로 귀금속 도매 거래 방법', path: pagePath },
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
    source-note="귀족의 매장 상담과 작업 절차를 기준으로 정리했습니다. 개별 제품의 조건은 상담할 때 다시 확인하세요."
    :sources="[
      { label: '귀족 · 귀금속 도매 거래 안내', url: 'https://noblessegold.com/wholesale', note: '취급 품목과 거래 방식, 상담 순서를 확인하세요.' },
    ]"
    category="주문"
    keyword="종로 귀금속 도매 거래 방법"
    inquiry-type="wholesale"
    inquiry-topic="종로 귀금속 도매 거래"
    title="종로 귀금속 도매 거래 방법, 방문 상담 전 준비할 것"
    lead="귀금속 도매 상담은 품목과 수량만 정해도 훨씬 빠르게 진행됩니다. 종로 귀금속 도매 거래를 문의하기 전 준비하면 좋은 내용을 정리했습니다."
    :published-at="publishedAt"
    :hero-image="`${siteConfig.url}/Image/necklace/pexels-pixabay-248077.webp`"
    hero-alt="종로 귀금속 도매 거래 상담"
    :quick-answers="[
      '품목, 수량, 소재, 납품 희망일을 먼저 정리하면 상담이 빨라집니다.',
      '재고 상품인지 주문제작인지에 따라 거래 흐름이 달라집니다.',
      '참고 디자인이나 제품 사진을 카톡으로 보내주시면 방문 전 확인이 가능합니다.'
    ]"
    :sections="[
      {
        title: '먼저 정리할 품목과 수량',
        paragraphs: ['도매 상담은 어떤 제품이 필요한지부터 구체화하는 것이 중요합니다. 반지, 목걸이, 팔찌, 세트처럼 품목을 나누고 예상 수량을 정리해두면 상담 방향을 빠르게 잡을 수 있습니다.'],
        bullets: ['반지·목걸이·팔찌·귀걸이·세트 중 필요한 품목', '예상 수량과 반복 주문 가능성', '14K·18K·24K 등 희망 소재', '남성용·여성용·선물용 등 판매 목적']
      },
      {
        title: '재고 거래와 주문제작을 구분하세요',
        paragraphs: ['이미 있는 제품을 기준으로 상담하는 경우와 원하는 디자인을 제작하는 경우는 필요한 정보가 다릅니다. 참고 이미지가 있다면 카톡으로 먼저 보내주시는 편이 좋습니다.'],
        bullets: ['바로 필요한 재고 상품인지', '디자인을 맞춰 제작해야 하는지', '각인·사이즈·색상 변경이 필요한지', '샘플 확인 후 진행할지']
      },
      {
        title: '방문 전 상담 흐름',
        paragraphs: ['처음부터 모든 조건이 확정되어 있지 않아도 괜찮습니다. 다만 일정과 품목이 정리되어 있으면 방문 상담에서 확인해야 할 부분이 줄어듭니다.'],
        bullets: ['카톡으로 품목과 참고 사진 전달', '전화 또는 방문 일정 조율', '소재와 수량 기준 상담', '제작 또는 납품 가능 일정 확인']
      }
    ]"
    :cautions="[
      '도매 거래 조건은 품목, 수량, 제작 여부에 따라 달라질 수 있습니다.',
      '정확한 상담은 필요 품목과 일정 확인 후 안내됩니다.'
    ]"
    :faq-items="faqItems"
    :related-links="[
      { to: '/wholesale', label: '도매 안내', description: '귀족 도매 거래 기본 안내' },
      { to: '/gallery', label: '귀금속 갤러리', description: '취급 디자인과 제품군 확인' },
      { to: '/contact', label: '문의하기', description: '도매 거래 상담 남기기' }
    ]"
  />
</template>
