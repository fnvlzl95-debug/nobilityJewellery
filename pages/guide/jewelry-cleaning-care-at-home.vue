<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/jewelry-cleaning-care-at-home'
const pageTitle = '금·은 주얼리 집에서 세척·보관하는 법 | 귀족'
const pageDescription = '칙칙해진 금·은 반지와 목걸이는 대부분 집에서 간단히 관리할 수 있어요. 소재·보석별 주의점과 집에서 하면 안 되는 경우까지 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/jewelry-cleaning-care.webp`
const publishedAt = '2026-06-03'
const faqItems = [
  {
    question: '치약으로 닦아도 되나요?',
    answer: '권하지 않아요. 치약의 연마 성분이 표면에 미세한 흠집을 낼 수 있어요. 중성세제와 부드러운 솔이 안전합니다.',
  },
  {
    question: '은이 까맣게 변했는데 집에서 되돌릴 수 있나요?',
    answer: '가벼운 변색은 은세척천이나 전용 세척제로 어느 정도 돌아와요. 심하면 전문 세척이 더 깨끗합니다.',
  },
  {
    question: '화이트골드도 집에서 닦아도 되나요?',
    answer: '부드럽게 물세척은 괜찮지만, 도금이 닳아 누렇게 비치면 세척이 아니라 재도금이 필요해요.',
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
        { name: '주얼리 세척·보관', path: pagePath },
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
      { label: 'Jewelers of America · 주얼리 관리', url: 'https://www.jewelers.org/find-a-jeweler/repair-care/care-cleaning-tips/', note: '제품의 소재와 상태에 따라 다른 세척·보관 기준을 확인하세요.' },
      { label: 'GIA · 진주 관리', url: 'https://www.gia.edu/pearl-care-cleaning', note: '진주와 실에 무리가 갈 수 있는 세척 방법을 설명합니다.' },
    ]"
    category="관리"
    keyword="금 세척 방법"
    inquiry-type="repair"
    inquiry-topic="주얼리 세척·관리 상담"
    title="금·은 주얼리 집에서 세척하고 보관하는 법"
    lead="매일 끼던 반지나 목걸이가 칙칙해졌다면, 대부분은 집에서 간단히 관리할 수 있어요. 소재별로 조심할 점과, 집에서 하면 안 되는 경우까지 정리했습니다."
    :published-at="publishedAt"
    hero-image="/Image/guide/jewelry-cleaning-care.webp"
    hero-alt="주얼리 세척과 관리 도구"
    :quick-answers="[
      '가벼운 변색·이물은 미지근한 물과 중성세제로 대부분 해결돼요.',
      '보석·진주·도금 제품은 세게 문지르면 안 돼요.',
      '변형·심한 변색·도금 벗겨짐은 집보다 전문 세척이 안전해요.'
    ]"
    :sections="[
      {
        title: '집에서 하는 기본 세척',
        paragraphs: ['대부분의 금·은 제품은 미지근한 물에 중성세제를 약간 풀고 부드러운 솔(유아 칫솔 등)로 살살 닦은 뒤 물기를 완전히 말리면 돼요. 마른 극세사 천으로 마무리하면 광이 살아납니다.'],
        bullets: ['미지근한 물 + 중성세제 소량', '부드러운 솔로 결을 따라 살살', '헹군 뒤 물기를 완전히 제거(특히 은)']
      },
      {
        title: '소재·보석별로 조심할 것',
        paragraphs: ['보석이 박힌 제품, 진주, 도금 제품은 세게 문지르거나 화학약품에 닿으면 손상될 수 있어요. 특히 진주는 산·알코올에 약하고, 화이트골드 같은 도금은 마찰에 도금이 벗겨질 수 있습니다.'],
        bullets: ['진주·유색 보석 — 화학약품·초음파 세척은 피하기', '도금(화이트골드 등) — 세게 문지르지 않기', '은 — 변색되면 전용 은세척천 사용']
      },
      {
        title: '보관과 집에서 하면 안 되는 경우',
        paragraphs: ['제품끼리 부딪히면 흠집이 나니 따로 보관하고, 습기를 피하면 변색이 늦어져요. 다만 변형, 알 빠짐, 심한 변색, 도금 벗겨짐은 집에서 무리하게 손대면 더 손상될 수 있어 전문 세척·수리가 안전합니다.'],
        bullets: ['보관 — 하나씩 따로, 습기·직사광선 피하기', '은 — 공기 접촉을 줄이면 변색이 늦어져요(지퍼백 등)', '전문가에게 — 변형·알 빠짐·심한 변색·도금 손상']
      }
    ]"
    :cautions="[
      '치약·베이킹소다 등으로 세게 문지르면 표면에 미세 흠집이 생길 수 있어요.',
      '진주·유색 보석·도금 제품은 가정용 초음파 세척기 사용을 피하세요.'
    ]"
    :faq-items="faqItems"
    :related-links="[
      { to: '/guide/diamond-ring-cleaning-care', label: '다이아 반지 세척 방법', description: '세팅 점검부터 안전한 헹굼까지' },
      { to: '/repair', label: '수리·AS 안내', description: '전문 세척·재도금' },
      { to: '/guide/white-gold-discoloration-care', label: '화이트골드 변색 관리', description: '재도금이 필요할 때' },
    ]"
  />
</template>
