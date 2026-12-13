<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/jongno-ring-size-repair'
const pageTitle = '종로 반지 사이즈 줄이기·늘리기, 수리 맡기기 전 확인할 것 | 귀족'
const pageDescription = '종로에서 반지 사이즈 줄이기·늘리기를 맡기기 전 확인할 소재, 보석 세팅, 각인, 방문 전 상담 포인트를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/ring-size-measuring-method.webp`
const publishedAt = '2026-05-28'
const faqItems = [
  {
    question: '반지 사이즈는 무조건 줄이거나 늘릴 수 있나요?',
    answer: '대부분 상담은 가능하지만 반지 폭, 보석 세팅, 각인 위치, 소재에 따라 작업 가능 범위가 달라집니다. 사진을 먼저 보내주시면 확인이 빠릅니다.',
  },
  {
    question: '커플링도 사이즈 조절이 가능한가요?',
    answer: '가능한 경우가 많지만 두 반지의 디자인과 표면 마감이 다르면 작업 방식이 달라질 수 있습니다. 착용 중인 상태와 희망 사이즈를 함께 알려주세요.',
  },
  {
    question: '방문 전에 무엇을 준비하면 좋나요?',
    answer: '반지 전체 사진, 안쪽 각인 사진, 보석 세팅 부분 사진, 현재 착용감과 희망 사이즈를 알려주시면 상담이 수월합니다.',
  },
]

const gmSourceNote = 'GIA 자료는 보석이 있는 백금 밴드를 늘릴 때의 구조적 위험을 설명합니다. 모든 소재의 사이즈 조절 범위나 수리 가능 여부를 보장하는 자료는 아니며, 실제 작업은 소재와 세팅을 확인한 뒤 판단합니다.'
const gmSources = [
  {
    "label": "GIA — 백금 밴드 사이즈 확대 시 주의점",
    "url": "https://www.gia.edu/gia-website/quality-assurance-benchmark/sizing-up-a-platinum-band-by-stretching",
    "note": "보석이 있는 백금 밴드의 스트레칭과 보석 탈락 위험"
  }
]

const updatedAt = '2026-09-06'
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
        { name: '종로 반지 사이즈 수리', path: pagePath },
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
        dateModified: updatedAt || publishedAt,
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
    :updated-at="updatedAt || undefined"
    :sources="gmSources"
    :source-note="gmSourceNote"
    category="수리"
    keyword="종로 반지 사이즈 줄이기 늘리기"
    inquiry-type="repair"
    inquiry-topic="종로 반지 사이즈 수리"
    title="종로 반지 사이즈 줄이기·늘리기, 수리 맡기기 전 확인할 것"
    lead="반지가 헐겁거나 꽉 끼면 사이즈 조절부터 떠올리지만, 모든 반지가 같은 방식으로 작업되는 것은 아닙니다. 종로에서 반지 사이즈 수리를 맡기기 전 확인할 기준을 정리했습니다."
    :published-at="publishedAt"
    :hero-image="`${siteConfig.url}/Image/guide/ring-size-measuring-method.webp`"
    hero-alt="반지 사이즈 수리 상담"
    :quick-answers="[
      '반지 폭, 소재, 보석 세팅에 따라 줄이기·늘리기 가능 범위가 달라집니다.',
      '안쪽 각인이나 무늬가 있으면 작업 전 확인이 필요합니다.',
      '사진을 카톡으로 먼저 보내주시면 가능 여부를 더 빠르게 안내드립니다.'
    ]"
    :sections="[
      {
        title: '사이즈 조절 전 먼저 봐야 할 부분',
        links: [{ to: '/guide/thin-gold-ring-shank-repair', label: '호수를 바꾸기 전에 밴드 두께와 휘어짐 확인하기' }],
        paragraphs: ['반지 사이즈 수리는 단순히 금속을 늘리거나 줄이는 작업처럼 보이지만, 실제로는 디자인 구조와 마감 상태를 함께 봐야 합니다. 특히 커플링이나 보석이 있는 반지는 형태가 달라지지 않도록 확인이 필요합니다.'],
        bullets: ['반지 폭과 두께', '14K·18K·순금 등 소재', '보석 세팅 위치', '안쪽 각인과 바깥쪽 무늬', '현재 착용감과 원하는 호수']
      },
      {
        title: '사진 상담 때 보내면 좋은 컷',
        paragraphs: ['방문 전에 사진을 보내주시면 작업 가능 여부를 먼저 가늠할 수 있습니다. 흐릿한 사진 한 장보다 각도를 나눠 찍은 사진이 상담에 더 도움이 됩니다.'],
        bullets: ['반지 전체가 보이는 사진', '안쪽 각인이나 함량 표시 사진', '보석이 박힌 부분 확대 사진', '찌그러짐이나 끊어진 부위가 있다면 해당 부분 사진']
      },
      {
        title: '방문 전 정리하면 좋은 내용',
        paragraphs: ['사이즈 조절은 착용감과 관련된 작업이라 현재 상태를 구체적으로 알려주시는 것이 좋습니다. 어느 손가락에 착용할지, 어느 정도 불편한지까지 함께 말씀해 주세요.'],
        bullets: ['현재 반지가 헐거운지 꽉 끼는지', '몇 호 정도 조절을 원하는지', '행사 일정처럼 수령 희망일이 있는지', '세척이나 광택도 함께 원하는지']
      }
    ]"
    :cautions="[
      '디자인이 끊기면 안 되는 패턴 반지는 일반 민자 반지보다 확인할 부분이 많습니다.',
      '정확한 작업 가능 여부는 실물 확인 후 최종 안내됩니다.'
    ]"
    :faq-items="faqItems"
    :related-links="[
      { to: '/repair', label: '수리·AS 안내', description: '반지 외 수리 가능 범위 확인' },
      { to: '/guide/ring-size-measuring-method', label: '반지 사이즈 재는 법', description: '주문 전 사이즈 기준 보기' },
      { to: '/guide/ring-resizing-repair-time', label: '반지 사이즈 수리 기간', description: '당일 수리와 추가 작업 기준' }
    ]"
  />
</template>
